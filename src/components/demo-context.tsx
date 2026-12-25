import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { sampleTerms, canApprove, type Term, type Decision } from '@/lib/demo-data';
interface Audit { id:number; action:string; term:string; time:string }
interface DemoState { terms:Term[]; decide:(ids:number[], status:Decision)=>void; edit:(id:number, negative:string, match:string, scope:string)=>void; history:Audit[]; client:string; setClient:(s:string)=>void; ready:boolean; notify:(s:string)=>void; notice:string }
const Context = createContext<DemoState | null>(null);
export function DemoProvider({ children }: { children:ReactNode }) {
 const [terms,setTerms]=useState(sampleTerms); const [history,setHistory]=useState<Audit[]>([]); const [client,setClient]=useState('TechFix Laptop Repair'); const [ready,setReady]=useState(false); const [notice,setNotice]=useState('');
 useEffect(()=>setReady(true),[]);
 const log=(action:string,term:string)=>setHistory(h=>[{id:h.length+1,action,term,time:'Just now · demo session'},...h]);
 const decide=(ids:number[], status:Decision)=>{ const targets=terms.filter(t=>ids.includes(t.id) && (status !== 'Approved' || canApprove(t))); setTerms(ts=>ts.map(t=>targets.some(x=>x.id===t.id)?{...t,status}:t)); targets.forEach(t=>log(status,t.term)); setNotice(`${targets.length} term${targets.length===1?'':'s'} ${status.toLowerCase()} in this demo. Nothing was sent to Google Ads.`); };
 const edit=(id:number,negative:string,match:string,scope:string)=>{if(!negative.trim())return;setTerms(ts=>ts.map(t=>t.id===id?{...t,negative:negative.trim(),match,scope}:t)); log('Edited proposal',negative);setNotice('Proposal updated in this demo session only.');};
 return <Context.Provider value={{terms,decide,edit,history,client,setClient,ready,notify:setNotice,notice}}>{children}</Context.Provider>;
}
export function useDemo(){ const value=useContext(Context); if(!value)throw new Error('Demo context missing'); return value; }