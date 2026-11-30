import { createResult, validInput } from "./quiz.ts";

const backendUrl = Deno.env.get("SUPABASE_URL") || "";
const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
const adminPin = Deno.env.get("ADMIN_PIN") || "";
const allowedOrigins = (Deno.env.get("ALLOWED_ORIGINS") || "").split(",").map(x => x.trim()).filter(Boolean);

function headers(request: Request) {
  const origin = request.headers.get("origin") || "";
  return {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": allowedOrigins.includes(origin) ? origin : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, x-admin-pin",
    "Vary": "Origin",
  };
}

function json(request: Request, data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: headers(request) });
}

async function database(path: string, body?: unknown, method = "POST") {
  if (!backendUrl || !serviceKey) throw Error("backend_unconfigured");
  const response = await fetch(`${backendUrl}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const result = await response.json();
  if (!response.ok) throw Error(String(result.message || "database_error"));
  return result;
}

function samePin(supplied: string) {
  if (!adminPin || supplied.length !== adminPin.length) return false;
  let difference = 0;
  for (let i = 0; i < adminPin.length; i++) difference |= adminPin.charCodeAt(i) ^ supplied.charCodeAt(i);
  return difference === 0;
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  if (origin && !allowedOrigins.includes(origin)) return json(request, { error: "不允许的访问来源" }, 403);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: headers(request) });
  if (request.method !== "POST") return json(request, { error: "不支持的请求" }, 405);
  if (Number(request.headers.get("content-length") || 0) > 12000) return json(request, { error: "请求内容过长" }, 413);
  const action = new URL(request.url).pathname.split("/garden-api/")[1] || "";
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json(request, { error: "请求格式错误" }, 400); }
  try {
    if (action === "start") {
      const code = String(body.code || "").trim().toUpperCase();
      if (!/^[A-Z0-9-]{6,24}$/.test(code)) return json(request, { error: "请输入有效的测试密码" }, 400);
      try { return json(request, await database("rpc/start_quiz", { p_code: code })); }
      catch (e) { if (String(e).includes("invalid_code")) return json(request, { error: "密码不存在或 3 次测试机会已用完" }, 403); throw e; }
    }
    if (action === "finish") {
      const attemptId = String(body.attemptId || "");
      if (!/^[0-9a-f-]{36}$/.test(attemptId) || !validInput(body.input)) return json(request, { error: "请完成全部题目" }, 400);
      try { return json(request, await database("rpc/finish_quiz", { p_attempt: attemptId, p_payload: createResult(body.input) })); }
      catch (e) { if (String(e).includes("invalid_attempt")) return json(request, { error: "测试已失效，请重新开始" }, 403); throw e; }
    }
    if (action === "result") {
      const id = String(body.id || "");
      if (!/^[0-9a-f-]{36}$/.test(id)) return json(request, { error: "结果不存在" }, 404);
      const rows = await database(`results?id=eq.${encodeURIComponent(id)}&select=payload&limit=1`, undefined, "GET") as Array<{ payload: unknown }>;
      return rows.length ? json(request, rows[0].payload) : json(request, { error: "结果不存在" }, 404);
    }
    if (action === "admin/list" || action === "admin/create") {
      const ip = (request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown").split(",")[0].trim().slice(0, 80);
      const allowed = await database("rpc/admin_gate", { p_ip: ip, p_match: samePin(request.headers.get("x-admin-pin") || "") });
      if (!allowed) return json(request, { error: "管理口令错误或尝试过于频繁" }, 401);
      if (action === "admin/create") {
        const count = Number(body.count);
        if (!Number.isInteger(count) || count < 1 || count > 50) return json(request, { error: "每次可生成 1 至 50 个密码" }, 400);
        const codes = Array.from({ length: count }, () => {
          const random = crypto.getRandomValues(new Uint8Array(8));
          return `FLEUR-${Array.from(random, byte => (byte % 36).toString(36).toUpperCase()).join("")}`;
        });
        await database("access_codes", codes.map(code => ({ code, max_uses: 3, uses: 0 })));
        return json(request, { codes });
      }
      const codes = await database("access_codes?select=code,max_uses,uses,created_at&order=created_at.desc", undefined, "GET");
      return json(request, { codes });
    }
    return json(request, { error: "接口不存在" }, 404);
  } catch (error) {
    console.error("garden-api", action, error instanceof Error ? error.message : String(error));
    return json(request, { error: "服务暂时不可用，请稍后重试" }, 500);
  }
});
