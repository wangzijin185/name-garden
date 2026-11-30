const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;

export async function callApi<T>(action: string, body?: unknown, pin?: string): Promise<T> {
  if (!url) throw new Error("网站服务尚未配置，请联系店主");
  const response = await fetch(`${url.replace(/\/$/, "")}/functions/v1/garden-api/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(pin ? { "x-admin-pin": pin } : {}) },
    body: JSON.stringify(body ?? {}),
  });
  let data: Record<string, unknown>;
  try { data = await response.json() as Record<string, unknown>; }
  catch { throw new Error("服务暂时无法连接，请稍后重试"); }
  if (!response.ok) throw new Error(String(data.error || "服务暂时无法连接，请稍后重试"));
  return data as T;
}

export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
