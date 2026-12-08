"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Target, Newspaper, BookOpenCheck, ClipboardList, ChartNoAxesCombined, CalendarDays, Library, Menu, X, Bell, Search } from "lucide-react";

const groups = [
  { label:"WORKSPACE", items:[
    {href:"/",label:"Overview",icon:LayoutDashboard},
    {href:"/daily-practice",label:"Daily practice",icon:Target},
    {href:"/current-affairs",label:"Current affairs",icon:Newspaper},
  ]},
  { label:"PREPARATION", items:[
    {href:"/previous-year-questions",label:"Previous-year questions",icon:BookOpenCheck},
    {href:"/mock-tests",label:"Mock tests",icon:ClipboardList},
    {href:"/analytics",label:"Performance analytics",icon:ChartNoAxesCombined},
    {href:"/study-plan",label:"Study planner",icon:CalendarDays},
    {href:"/resources",label:"Study resources",icon:Library},
  ]}
];

export function AppShell({children}:{children:React.ReactNode}) {
  const path=usePathname(); const [open,setOpen]=useState(false);
  return <div className="app-shell">
    <aside className={`sidebar ${open?"open":""}`}>
      <div className="brand"><div className="brand-mark">C</div><div>CGL DESK<div style={{fontSize:9,color:"#91a0bd",fontWeight:600,letterSpacing:1.1,marginTop:2}}>YOUR PREP WORKSPACE</div></div></div>
      {groups.map(g=><div key={g.label}><div className="nav-label">{g.label}</div>{g.items.map(item=>{const Icon=item.icon;const active=path===item.href;return <Link onClick={()=>setOpen(false)} className={`nav-link ${active?"active":""}`} href={item.href} key={item.href}><Icon size={17}/>{item.label}</Link>})}</div>)}
      <div className="sidebar-bottom">Stay consistent. Small daily improvements compound.<br/><span style={{color:"#6f83ba"}}>SSC CGL preparation workspace · v1.0</span></div>
    </aside>
    <div className="main-area">
      <header className="topbar">
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <button className="mobile-menu btn btn-secondary" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X size={17}/>:<Menu size={17}/>}</button>
          <div className="hide-mobile" style={{fontSize:12,color:"#8791a4"}}>Preparation / <strong style={{color:"#34415e"}}>Workspace</strong></div>
          <div style={{display:"flex",alignItems:"center",gap:7,color:"#7b879c",fontSize:12}}><Search size={15}/><span className="hide-mobile">Focused preparation starts here</span></div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:15}}>
          <button aria-label="Notifications" style={{border:0,background:"transparent",color:"#69758b",cursor:"pointer"}}><Bell size={18}/></button>
          <div style={{width:33,height:33,borderRadius:11,background:"#e9edff",color:"#3157d5",display:"grid",placeItems:"center",fontWeight:800,fontSize:12}}>S</div>
          <div className="hide-mobile" style={{fontSize:12,fontWeight:700}}>Student</div>
        </div>
      </header>
      <main className="content">{children}</main>
    </div>
  </div>;
}
