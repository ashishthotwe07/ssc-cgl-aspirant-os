"use client";
import { useState } from "react";
import { PageHeading } from "@/components/ui";
import { currentAffairs } from "@/lib/data";
import { Bookmark, Search } from "lucide-react";
export default function CurrentAffairs(){
 const [filter,setFilter]=useState("All");const [saved,setSaved]=useState<string[]>([]);
 const cats=["All","National","Economy","Science","International"];
 const items=currentAffairs.filter(x=>filter==="All"||x.category===filter);
 return <><PageHeading eyebrow="GENERAL AWARENESS" title="Current affairs desk." subtitle="A structured place to read, revise and save exam-relevant developments."/>
 <div className="card mb-5"><div className="flex flex-wrap gap-2">{cats.map(c=><button key={c} onClick={()=>setFilter(c)} className={`px-3 py-2 rounded-lg text-xs font-bold ${filter===c?"bg-blue-600 text-white":"bg-slate-100 text-slate-600"}`}>{c}</button>)}</div></div>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{items.map((x,i)=><article key={x.title} className="card"><div className="flex items-center justify-between"><span className="pill">{x.category}</span><span className="text-xs text-slate-400">{x.date}</span></div><h2 className="font-extrabold text-base mt-4">{x.title}</h2><p className="text-sm text-slate-600 leading-6 mt-2">{x.detail}</p><div className="text-[11px] text-slate-400 mt-4">Source: {x.source}</div><button onClick={()=>setSaved(s=>s.includes(x.title)?s.filter(y=>y!==x.title):[...s,x.title])} className="btn btn-secondary mt-4"><Bookmark size={14} fill={saved.includes(x.title)?"currentColor":"none"}/>{saved.includes(x.title)?"Saved for revision":"Save for revision"}</button></article>)}</div>
 <div className="card mt-5"><div className="font-bold text-sm">Content quality notice</div><p className="text-xs text-slate-500 leading-5 mt-2">These are editorial placeholders, not live news. Before launch, connect a verified news/editorial workflow, record publication dates and source URLs, and fact-check every item. Never present generated summaries as verified current affairs without source review.</p></div>
 </>;
}
