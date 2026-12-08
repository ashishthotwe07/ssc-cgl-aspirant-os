"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Flame, Target, Clock3, Trophy, BookOpen, CalendarCheck, CheckCircle2 } from "lucide-react";
import { PageHeading,StatCard } from "@/components/ui";
const tasks=["Solve 10 quantitative aptitude questions","Revise 15 vocabulary words","Read today's current affairs brief","Review one weak reasoning topic"];
export default function Dashboard(){
 const [done,setDone]=useState<string[]>([]);
 useEffect(()=>{const saved=localStorage.getItem("cgl-tasks");if(saved)setDone(JSON.parse(saved));},[]);
 function toggle(t:string){const next=done.includes(t)?done.filter(x=>x!==t):[...done,t];setDone(next);localStorage.setItem("cgl-tasks",JSON.stringify(next));}
 return <><PageHeading eyebrow="TUESDAY · YOUR DAILY COMMAND CENTRE" title="Good morning, aspirant." subtitle="A clear plan for today. Focus on consistency, accuracy and steady improvement." action={<Link className="btn" href="/daily-practice">Start daily practice <ArrowRight size={15}/></Link>}/>
 <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
 <StatCard label="Study streak" value="4 days" change="Build a consistent routine" icon={<Flame size={18}/>}/>
 <StatCard label="Today's tasks" value={`${done.length}/${tasks.length}`} change="Tasks checked off today" icon={<CheckCircle2 size={18}/>}/>
 <StatCard label="Practice accuracy" value="76%" change="Sample dashboard metric" icon={<Target size={18}/>}/>
 <StatCard label="Study time" value="2h 15m" change="Illustrative progress metric" icon={<Clock3 size={18}/>}/>
 </div>
 <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
 <section className="xl:col-span-2 card">
  <div className="flex items-center justify-between mb-5"><div><div className="card-title">Today&apos;s study targets</div><p className="muted text-xs mt-1">Check off each task as you complete it.</p></div><span className="pill">{Math.round(done.length/tasks.length*100)}% complete</span></div>
  <div className="progress mb-4"><span style={{width:`${done.length/tasks.length*100}%`}}/></div>
  <div className="space-y-3">{tasks.map((t,i)=><button onClick={()=>toggle(t)} key={t} className="w-full flex items-center gap-3 text-left p-3 rounded-xl border border-slate-100 hover:bg-slate-50"><span className={`w-5 h-5 rounded-full border flex items-center justify-center ${done.includes(t)?"bg-blue-600 border-blue-600 text-white":"border-slate-300"}`}>{done.includes(t)&&<CheckCircle2 size={14}/>}</span><span className={`text-sm ${done.includes(t)?"line-through text-slate-400":"text-slate-700"}`}>{t}</span><span className="ml-auto text-xs text-slate-400">{["30 min","20 min","15 min","25 min"][i]}</span></button>)}</div>
 </section>
 <section className="card">
  <div className="card-title mb-1">Your next best action</div><p className="muted text-xs mb-4">A short, focused session is better than an unfocused long one.</p>
  <div className="rounded-xl p-4" style={{background:"#f0f3ff"}}><div className="text-xs font-bold text-blue-700 mb-2">RECOMMENDED · 15 MIN</div><div className="font-extrabold text-lg">Daily practice set</div><p className="text-xs text-slate-500 mt-2 leading-5">Attempt a mixed set, review every explanation and note one concept to revise.</p><Link href="/daily-practice" className="btn mt-4 w-full">Practice now <ArrowRight size={14}/></Link></div>
  <div className="mt-5"><div className="card-title text-sm mb-3">Quick access</div>{[{label:"Previous-year questions",href:"/previous-year-questions",icon:<BookOpen size={15}/>},{label:"Mock tests",href:"/mock-tests",icon:<Trophy size={15}/>},{label:"Study planner",href:"/study-plan",icon:<CalendarCheck size={15}/>}].map(x=><Link href={x.href} key={x.href} className="flex items-center gap-2 py-2 text-xs text-slate-600 hover:text-blue-700">{x.icon}{x.label}<ArrowRight size={13} className="ml-auto"/></Link>)}</div>
 </section>
 </div>
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
  <div className="card"><div className="flex justify-between items-center mb-3"><div className="card-title">Preparation areas</div><Link href="/analytics" className="text-xs text-blue-700">View analytics</Link></div>{[{n:"Quantitative Aptitude",v:68},{n:"Reasoning",v:82},{n:"English",v:74},{n:"General Awareness",v:51}].map(x=><div key={x.n} className="mb-4"><div className="flex justify-between text-xs mb-2"><span className="text-slate-600">{x.n}</span><b>{x.v}%</b></div><div className="progress"><span style={{width:`${x.v}%`}}/></div></div>)}</div>
  <div className="card"><div className="card-title mb-2">A note on your progress</div><p className="text-sm text-slate-600 leading-6">Your dashboard starts with sample progress so you can explore the experience. Connect real attempt history and exam data before using these numbers to make study decisions.</p><div className="pill green mt-4">Designed for deliberate practice</div></div>
 </div>
 </>;
}
