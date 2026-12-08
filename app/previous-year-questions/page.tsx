"use client";
import { useMemo, useState } from "react";
import { PageHeading } from "@/components/ui";
import { pyqs } from "@/lib/data";
export default function PYQ(){
 const [subject,setSubject]=useState("All");const [year,setYear]=useState("All");const [answers,setAnswers]=useState<Record<number,number>>({});
 const subjects=["All",...Array.from(new Set(pyqs.map(x=>x.subject)))];
 const list=useMemo(()=>pyqs.filter(q=>(subject==="All"||q.subject===subject)&&(year==="All"||q.year===year)),[subject,year]);
 return <><PageHeading eyebrow="QUESTION BANK" title="Previous-year question practice." subtitle="Filter a question bank by year and subject. The included questions are demonstration items; verify against official papers before publishing."/>
 <div className="card mb-5 grid grid-cols-1 sm:grid-cols-2 gap-3"><label className="text-xs font-bold text-slate-500">SUBJECT<select className="field mt-2" value={subject} onChange={e=>setSubject(e.target.value)}>{subjects.map(s=><option key={s}>{s}</option>)}</select></label><label className="text-xs font-bold text-slate-500">YEAR<select className="field mt-2" value={year} onChange={e=>setYear(e.target.value)}>{["All","2024","2023","2022","2021"].map(s=><option key={s}>{s}</option>)}</select></label></div>
 <div className="space-y-4">{list.map((q,i)=><div className="card" key={q.question}><div className="flex flex-wrap justify-between gap-2"><span className="pill">{q.paper} · {q.year}</span><span className="text-xs text-slate-400">{q.subject} / {q.topic}</span></div><h2 className="font-bold text-sm mt-4">{i+1}. {q.question}</h2><div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">{q.options.map((o,n)=><button key={o} onClick={()=>setAnswers(a=>({...a,[pyqs.indexOf(q)]:n}))} className={`question-option mt-0 ${answers[pyqs.indexOf(q)]===n?"selected":""}`}>{String.fromCharCode(65+n)}. {o}</button>)}</div>{answers[pyqs.indexOf(q)]!==undefined&&<p className={`text-xs font-bold mt-3 ${answers[pyqs.indexOf(q)]===q.answer?"text-green-700":"text-red-600"}`}>{answers[pyqs.indexOf(q)]===q.answer?"Correct":"Incorrect"} · Correct answer: {q.options[q.answer]}</p>}</div>)}</div>
 {list.length===0&&<div className="card text-sm muted">No questions match these filters.</div>}
 </>;
}
