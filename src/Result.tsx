"use client";
import { useEffect, useState } from "react";
import type { QuizInput } from "./quiz";
import { assetUrl, callApi } from "./api";

type Result = { input: QuizInput; name: { name:string; ipa:string; zh:string; origin:string; meaning:string; sourceUrl?:string }; image:string; palette:string; subtitle:string; originEssay:string; analysis:string };
const palette:Record<string,{paper:string;ink:string;line:string}> = {
  mist:{paper:"#e9f0f1",ink:"#344f5e",line:"#8099a5"},sage:{paper:"#e8eeeb",ink:"#435c54",line:"#90a79a"},
  rose:{paper:"#f0e9e9",ink:"#66515a",line:"#c6aeb6"},blue:{paper:"#e7edf5",ink:"#344d74",line:"#8fa4bd"},
};

export default function ResultPage({id}:{id:string}){
  const [result,setResult]=useState<Result|null>(null),[error,setError]=useState(""),[notice,setNotice]=useState(""),[gift,setGift]=useState(false),[saving,setSaving]=useState(false);
  useEffect(()=>{callApi<Result>("result",{id}).then(setResult).catch(e=>setError(e.message||"读取失败"));},[id]);
  const copy=async()=>{try{await navigator.clipboard.writeText(location.href);setNotice("结果链接已复制");}catch{setNotice("请复制浏览器地址栏中的链接");}};
  const save=async()=>{
    if(!result)return;setSaving(true);setNotice("");
    try{
      const w=1080,h=2550,canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;const c=canvas.getContext("2d");if(!c)throw Error("无法生成图片");
      const colors=palette[result.palette]||palette.mist;c.fillStyle=colors.paper;c.fillRect(0,0,w,h);
      c.strokeStyle=colors.line;c.lineWidth=3;c.strokeRect(45,45,w-90,h-90);c.strokeRect(57,57,w-114,h-114);
      c.fillStyle=colors.ink;c.textAlign="center";c.font="27px Georgia,serif";c.fillText("MAISON DES NOMS   ✳   THE NAME ATELIER",w/2,115);
      c.font="bold 102px Georgia,serif";c.fillText(result.name.name,w/2,240);
      c.font="34px Georgia,serif";c.fillText(`${result.name.ipa}    ·    ${result.name.zh}`,w/2,305);
      const img=new Image();img.src=assetUrl(result.image);await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject(Error("插画加载失败"));});
      const iw=760,ih=1064,x=(w-iw)/2,y=355,ratio=Math.max(iw/img.width,ih/img.height),sw=iw/ratio,sh=ih/ratio;
      c.save();c.beginPath();c.rect(x,y,iw,ih);c.clip();c.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,x,y,iw,ih);c.restore();
      c.strokeStyle=colors.line;c.lineWidth=2;c.strokeRect(x,y,iw,ih);
      c.fillStyle=colors.ink;c.textAlign="center";c.font="29px Georgia,serif";c.fillText(result.subtitle,w/2,1470);
      function section(title:string,content:string,start:number){c!.fillStyle=colors.ink;c!.textAlign="left";c!.font="bold 35px serif";c!.fillText(title,130,start);c!.font="27px sans-serif";let line="",yy=start+54;for(const char of content){const test=line+char;if(c!.measureText(test).width>820){c!.fillText(line,130,yy);yy+=46;line=char;}else line=test;}if(line)c!.fillText(line,130,yy);return yy+58;}
      let yy=section("名字来源与含义",result.originEssay,1540);yy=section("属于你的名字侧写",result.analysis,yy);
      c.textAlign="center";c.font="24px Georgia,serif";c.fillText("A NAME TO KEEP, A STORY TO GROW INTO",w/2,2470);
      const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error("图片生成失败")),"image/png"));
      const file=new File([blob],`${result.name.name}-名字角色卡.png`,{type:"image/png"});
      if(navigator.canShare?.({files:[file]})&&navigator.share){try{await navigator.share({files:[file],title:`${result.name.name} · 我的英文名角色卡`});setNotice("已打开系统分享与保存菜单");return;}catch(e){if((e as Error).name==="AbortError")return;}}
      const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);setNotice("长图已下载；手机上可从浏览器下载记录保存到相册");
    }catch(e){setNotice(e instanceof Error?e.message:"保存失败，请重试");}finally{setSaving(false);}
  };
  if(error)return <main className="result-loading">{error} <a href="#/">返回首页</a></main>;
  if(!result)return <main className="result-loading">正在打开你的名字卡片…</main>;
  const color=palette[result.palette]||palette.mist;
  return <main className="result-shell" style={{"--result-paper":color.paper,"--result-ink":color.ink,"--result-line":color.line} as React.CSSProperties}>
    <header className="topbar"><a className="brand" href="#/">✳ &nbsp; MAISON DES NOMS</a><span>YOUR NAME, YOUR STORY</span></header>
    <div className="result-wrap"><p className="eyebrow">A NAME FOUND IN THE GARDEN</p><div className="result-card"><div className="result-heading"><span>YOUR ENGLISH NAME</span><span>✳ &nbsp; ONE OF A KIND</span></div><h1>{result.name.name}</h1><p className="pronunciation">{result.name.ipa} <span>·</span> {result.name.zh}</p><div className={`portrait-frame portrait-${result.palette}`}><img src={assetUrl(result.image)} alt={`${result.name.name} 的法式插画角色卡`}/><div className="portrait-ribbon">{result.subtitle}</div></div><div className="result-body"><div className="divider">✦</div><section><p className="pretitle">L’ORIGINE DU NOM</p><h2>名字来源与含义</h2><p>{result.originEssay}</p>{result.name.sourceUrl&&<a className="source-link" href={result.name.sourceUrl} target="_blank" rel="noreferrer">查看名字资料来源</a>}</section><section><p className="pretitle">VOTRE PORTRAIT</p><h2>属于你的名字侧写</h2><p>{result.analysis}</p></section><div className="result-signature">A NAME TO KEEP, A STORY TO GROW INTO <span>✳</span></div></div></div>
    <div className="result-actions"><button className="primary-button" onClick={save} disabled={saving}>{saving?"正在绘制长图…":"保存结果长图"}</button><button className="outline-button" onClick={copy}>复制结果链接</button><a className="outline-button" href="#/?restart=1">再测一次</a><button className="outline-button" onClick={()=>setGift(true)}>好评有礼</button></div>{notice&&<p className="result-notice" role="status">{notice}</p>}<p className="share-tip">分享链接可直接打开此结果页，不需要再次输入密码。</p></div>
    {gift&&<div className="modal-backdrop" onClick={()=>setGift(false)}><div className="gift-modal" role="dialog" aria-modal="true" aria-label="好评有礼" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setGift(false)} aria-label="关闭">×</button><span className="gift-symbol">✳</span><h2>好评有礼</h2><p>店铺好评后，请联系客服并发送好评截图，即可获得 1 元返现。</p><button className="primary-button" onClick={()=>setGift(false)}>知道啦</button></div></div>}
  </main>;
}
