"use client";
import { useState } from "react";
import { PageHeading } from "@/components/ui";
import { dailyQuestions } from "@/lib/data";
import { CheckCircle2, RotateCcw } from "lucide-react";
export default function DailyPractice(){
 const [index,setIndex]=useState(0);const [answers,setAnswers]=useState<Record<number,number>>({});const [submitted,setSubmitted]=useState(false);
 const q=dailyQuestions[index];const selected=answers[q.id];const score=dailyQuestions.filter(x=>answers[x.id]===x.answer).length;
 function choose(n:number){if(!submitted)setAnswers(a=>({...a,[q.id]:n}));}
 function next(){if(index<dailyQuestions.length-1){setIndex(i=>i+1);setSubmitted(false);}else setSubmitted(true);}
 return <><PageHeading eyebrow="DAILY PRACTICE" title="Build exam-ready accuracy." subtitle="A short mixed practice set across the four SSC CGL Tier-I sections."/>
 <div className="grid grid-cols-1 lg:grid-cols-3 gap-5"><div className="lg:col-span-2 card">
 {submitted?<div className="py-8 text-center"><CheckCircle2 size={42} className="mx-auto text-green-600 mb-3"/><h2 className="text-xl font-extrabold">Practice completed</h2><p className="muted text-sm mt-2">You scored {score} out of {dailyQuestions.length}. Review explanations and revisit missed concepts.</p><button className="btn mt-5" onClick={()=>{setIndex(0);setAnswers({});setSubmitted(false)}}><RotateCcw size={14}/> Try again</button></div>:<>
 <div className="flex justify-between items-center mb-5"><span className="pill">{q.subject}</span><span className="text-xs text-slate-400">Question {index+1} of {dailyQuestions.length}</span></div><div className="progress mb-6"><span style={{width:`${(index+1)/dailyQuestions.length*100}%`}}/></div>
 <div className="text-xs text-slate-400 mb-3">{q.topic} · {q.difficulty}</div><h2 className="text-lg font-bold leading-7">{q.question}</h2>
 <div className="mt-4">{q.options.map((o,i)=><button key={o} onClick={()=>choose(i)} className={`question-option ${selected===i?"selected":""} ${selected!==undefined&&i===q.answer?"correct":""} ${selected===i&&selected!==q.answer?"wrong":""}`}><span className="inline-flex w-7 h-7 rounded-lg bg-slate-100 items-center justify-center mr-3 text-xs font-bold">{String.fromCharCode(65+i)}</span>{o}</button>)}</div>
 {selected!==undefined&&<div className="mt-4 rounded-xl bg-slate-50 p-4"><div className="font-bold text-sm">{selected===q.answer?"Correct answer":"Review this concept"}</div><p className="text-xs text-slate-600 leading-5 mt-1">{q.explanation}</p></div>}
 <div className="flex justify-between mt-6"><button className="btn btn-secondary" disabled={index===0} onClick={()=>{setIndex(i=>i-1)}}>Previous</button><button className="btn" disabled={selected===undefined} onClick={next}>{index===dailyQuestions.length-1?"Finish set":"Next question"}</button></div>
 </>}
 </div><aside className="card h-fit"><div className="card-title mb-3">Session summary</div><div className="flex justify-between text-xs py-3 border-b border-slate-100"><span className="muted">Questions</span><b>{dailyQuestions.length}</b></div><div className="flex justify-between text-xs py-3 border-b border-slate-100"><span className="muted">Attempted</span><b>{Object.keys(answers).length}</b></div><div className="flex justify-between text-xs py-3"><span className="muted">Correct so far</span><b>{score}</b></div><p className="text-xs text-slate-400 leading-5 mt-4">Tip: Do not memorise the answer alone. Understand the method and record recurring mistakes.</p></aside></div></>;
}
