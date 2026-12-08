"use client";
import { useState } from "react";
import { PageHeading } from "@/components/ui";
import { mockTests } from "@/lib/data";
import { Clock3, ListChecks, Play, X } from "lucide-react";
export default function Mocks(){
 const [selected,setSelected]=useState<string|null>(null);
 return <><PageHeading eyebrow="EXAM SIMULATION" title="Mock tests." subtitle="Practise under time constraints and review your decision-making. Full-length tests can be added to this catalogue."/>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{mockTests.map(m=><div className="card" key={m.name}><div className="flex justify-between"><span className="pill">{m.level}</span><span className={`pill ${m.status==="Available"?"green":"orange"}`}>{m.status}</span></div><h2 className="font-extrabold text-lg mt-4">{m.name}</h2><p className="text-xs muted mt-2">{m.desc}</p><div className="flex gap-5 mt-5 text-xs text-slate-500"><span className="flex items-center gap-1"><Clock3 size={14}/>{m.duration}</span><span className="flex items-center gap-1"><ListChecks size={14}/>{m.questions} questions</span></div><button disabled={m.status!=="Available"} onClick={()=>setSelected(m.name)} className="btn mt-5 w-full disabled:opacity-40"><Play size={14}/> Preview test</button></div>)}</div>
 {selected&&<div className="fixed inset-0 z-50 bg-slate-950/50 grid place-items-center p-4"><div className="bg-white rounded-2xl p-6 max-w-md w-full"><div className="flex justify-between"><h2 className="font-extrabold">Test preview</h2><button onClick={()=>setSelected(null)}><X size={18}/></button></div><p className="text-sm text-slate-600 mt-4">{selected} is ready to be connected to a timed test engine.</p><p className="text-xs text-slate-400 mt-2">The current project includes a working daily practice quiz. This mock-test catalogue is a UI foundation; timed full-length test delivery, autosave and server-side scoring are not implemented yet.</p><button className="btn mt-5 w-full" onClick={()=>setSelected(null)}>Got it</button></div></div>}
 </>;
}
