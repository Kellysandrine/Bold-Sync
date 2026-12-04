import { supabase } from '@/lib/supabase';

export const agreementsEnabled = import.meta.env.VITE_WEBSITE_AGREEMENTS_ENABLED === 'true';
export type Quote = {
  id:string; reference:string; expiresAt:string; recipient?:string; requestedPackage:string|null;
  acceptedAt:string|null; emailStatus:string; depositConfirmedAt:string|null; materialsConfirmedAt:string|null;
  kickoffDate:string|null; kickoffEmailSentAt:string|null;
  bank?:{name:string;account:string;holder:string};
  quote:{version:string;company:string;name:string;packageId:string;scope:string;items:string[];timing:string;amount:number;tax:number;total:number;deposit:number;balance:number;clauses:string[][];excluded:string;checklist:string[];issuer:string};
};
export const rwf=(n:number)=>'RWF '+new Intl.NumberFormat('en').format(n);
export const catDate=(s:string)=>new Intl.DateTimeFormat('en-GB',{dateStyle:'medium', timeZone:'Africa/Kigali'}).format(new Date(s.length===10?s+'T12:00:00Z':s));
export async function agreementCall<T>(action:string, fields:Record<string,unknown>={}):Promise<T>{
 const url=import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/,'');
 const anon=import.meta.env.VITE_SUPABASE_ANON_KEY;
 if(!url||!anon)throw Error('The website agreements service is not connected yet.');
 const headers:Record<string,string>={'Content-Type':'application/json',apikey:anon};
 if(action.startsWith('admin-')){
  const {data:{session}}=await supabase.auth.getSession();
  if(!session)throw Error('Sign in again before managing agreements.');
  headers.Authorization='Bearer '+session.access_token;
 }
 let r:Response;try{r=await fetch(url+'/functions/v1/website-agreements',{method:'POST',headers,body:JSON.stringify({action,...fields}),cache:'no-store'});}catch{throw Error('Agreement service did not respond. No update is confirmed.');}
 const j=await r.json().catch(()=>({}));
 if(!r.ok)throw Error(typeof j.error==='string'?j.error:'Agreement service is unavailable. Verify deployment before trying again.');
 return j as T;
}
export function downloadPdf(data:{pdf:string;filename:string}){
 const url=URL.createObjectURL(new Blob([Uint8Array.from(atob(data.pdf),c=>c.charCodeAt(0))],{type:'application/pdf'}));
 const a=document.createElement('a');a.href=url;a.download=data.filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
