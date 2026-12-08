import { ReactNode } from "react";
export function PageHeading({eyebrow,title,subtitle,action}:{eyebrow:string;title:string;subtitle:string;action?:ReactNode}) {
 return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1 className="page-title">{title}</h1><p className="page-subtitle">{subtitle}</p></div>{action}</div>;
}
export function StatCard({label,value,change,icon}:{label:string;value:string;change:string;icon:ReactNode}) {
 return <div className="card"><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span className="muted" style={{fontSize:12,fontWeight:700}}>{label}</span><span style={{width:34,height:34,display:"grid",placeItems:"center",background:"#f0f3ff",color:"#4565d7",borderRadius:10}}>{icon}</span></div><div className="stat-value">{value}</div><div className="stat-label">{change}</div></div>;
}
