import {useEffect,useState,type FormEvent} from 'react';
import AdminLayout from './AdminLayout';
import {websitePackages} from '@/lib/websitePackages';
import {agreementCall,catDate,downloadPdf,rwf,type Quote} from '@/lib/agreements';
import '../website-agreements.css';
const defaultChecklist='Share the logo and brand files\nSend approved web copy and photos\nArrange secure account access if needed';
const entries=(v:FormDataEntryValue|null)=>String(v??'').split('\n').map(x=>x.trim()).filter(Boolean);
export default function AdminAgreements(){
 const [rows,setRows]=useState<Quote[]>([]),[loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[failure,setFailure]=useState(''),[success,setSuccess]=useState(''),[link,setLink]=useState(''),[replace,setReplace]=useState<Quote|null>(null);
 const refresh=async()=>{setFailure('');try{const r=await agreementCall<{rows:Quote[]}>('admin-list');setRows(r.rows);}catch(e){setFailure((e as Error).message);}finally{setLoading(false);}};
 useEffect(()=>{void refresh();},[]);
 function issue(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy)return;
  const fields=new FormData(e.currentTarget);
  setBusy(true);setFailure('');setSuccess('');setLink('');
  const expiry=String(fields.get('expiry'));
  agreementCall<{record:Quote;path:string}>('admin-issue',{packageId:fields.get('packageId'),company:fields.get('company'),recipient:fields.get('recipient'),scope:fields.get('scope'),items:entries(fields.get('items')),checklist:entries(fields.get('checklist')),amount:Number(fields.get('amount')),tax:Number(fields.get('tax')),expiresAt:expiry+'T23:59:59+02:00',previousId:replace?.id})
   .then(({record,path})=>{setRows(r=>[record,...r.filter(v=>v.id!==replace?.id)]);setLink(location.origin+path);setSuccess('Quote saved. Only share this link with the recipient on the quote.');setReplace(null);}).catch((e:Error)=>setFailure(e.message)).finally(()=>setBusy(false));
 }
 async function update(action:string,row:Quote,args:Record<string,unknown>={}){
  if(busy)return;setBusy(true);setFailure('');setSuccess('');
  try{
   if(action==='admin-pdf')downloadPdf(await agreementCall<{pdf:string;filename:string}>(action,{id:row.id}));
   else if(action==='admin-rotate-link'){
    const {path}=await agreementCall<{path:string}>(action,{id:row.id});
    setLink(location.origin+path);setSuccess('New private link created. The previous link no longer works.');
   }
   else{const {record}=await agreementCall<{record:Quote}>(action,{id:row.id,...args});setRows(r=>r.map(v=>v.id===row.id?record:v));setSuccess(action==='admin-kickoff'&&!record.kickoffEmailSentAt?'Kickoff date saved. Email delivery is not confirmed.':'Agreement record updated.');}
  }catch(e){setFailure((e as Error).message);}finally{setBusy(false);}
 }
 return <AdminLayout title="Website agreements"><div className="agreement-admin">
  {failure&&<p role="alert" className="agreement-alert">{failure}</p>}{success&&<p role="status">{success}</p>}
  {link&&<label className="agreement-card">Private client link<input readOnly value={link} onFocus={e=>e.currentTarget.select()}/><small>Contains access to this quote. Send only to the email you issued it to.</small></label>}
  <section className="agreement-card" id="issue-agreement"><h2>{replace?'Issue a revised quote':'Issue a client quote'}</h2>
  {replace&&<p>Replacing {replace.reference} with a new quote version. <button type="button" onClick={()=>setReplace(null)}>Cancel revision</button></p>}
  <form className="agreement-form agreement-form-columns" key={replace?.id??'new'} onSubmit={issue}>
   <label>Client or company<input name="company" required maxLength={95} defaultValue={replace?.quote.company}/></label>
   <label>Authorized signer’s email<input name="recipient" required type="email" maxLength={170} defaultValue={replace?.recipient}/></label>
   <label>Package<select name="packageId" defaultValue={replace?.requestedPackage??replace?.quote.packageId??'business'}>{websitePackages.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
   <label>Quote expiry, Kigali date<input name="expiry" type="date" required/></label>
   <label>Final fees in RWF, excluding tax<input name="amount" type="number" min={1} max={1e9} step={1} required/></label>
   <label>Applicable tax amount in RWF (0 if none)<input name="tax" type="number" min={0} max={1e9} step={1} required/></label>
   <p className="agreement-wide"><strong>Timeline:</strong> 3 weeks from cleared deposit and receipt of the agreed project materials.</p>
   <label className="agreement-wide">Agreed scope<textarea name="scope" rows={2} required maxLength={600} defaultValue={replace?.quote.scope}/></label>
   <label>Deliverables, one per line<textarea name="items" rows={4} required maxLength={1800} defaultValue={replace&&!replace.requestedPackage?replace.quote.items.join('\n'):undefined}/></label>
   <label>Still-needed kickoff materials, one per line<textarea name="checklist" rows={4} required maxLength={1100} defaultValue={replace?.quote.checklist.join('\n')??defaultChecklist}/></label>
   <button className="btn btn-solid" type="submit" disabled={busy||loading}>Save and get private link</button>
  </form></section>
  <section className="agreement-card"><h2>Issued agreements</h2><button type="button" className="agreement-text-button" onClick={refresh}>Refresh records</button>
  {loading?<p role="status">Loading records…</p>:rows.length===0?<p>No saved quotes yet.</p>:rows.map(row=><article className="agreement-admin-row" key={row.id}>
   <h3>{row.quote.company} · {row.quote.name}</h3><p>{row.reference} · {rwf(row.quote.amount)} excluding tax · {row.recipient}</p>
   <p>{row.kickoffDate?'Kickoff confirmed for '+catDate(row.kickoffDate):row.depositConfirmedAt?'Deposit confirmed':row.acceptedAt?'Awaiting deposit':'Awaiting approval'}{row.acceptedAt?' · PDF email: '+row.emailStatus.replace(/_/g,' '):''}</p>
   {row.requestedPackage&&!row.acceptedAt&&<p>Package change requested: {websitePackages.find(p=>p.id===row.requestedPackage)?.name}.</p>}
   {!row.acceptedAt&&Date.parse(row.expiresAt)>Date.now()&&<button type="button" className="agreement-text-button" disabled={busy} onClick={()=>{if(window.confirm('Replace this private link? The previous link will stop working.'))void update('admin-rotate-link',row);}}>Replace lost client link</button>}
   {!row.acceptedAt?<button type="button" className="agreement-text-button" onClick={()=>{setReplace(row);document.getElementById('issue-agreement')?.scrollIntoView();}}>Issue revised quote</button>:<>
    <button type="button" className="agreement-text-button" disabled={busy} onClick={()=>update('admin-pdf',row)}>Download approved PDF</button>
    {row.emailStatus!=='sent'&&<button type="button" className="agreement-text-button" disabled={busy} onClick={()=>update('admin-resend',row)}>Retry approved PDF email</button>}
    {!row.depositConfirmedAt&&<form className="agreement-form" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);void update('admin-deposit',row,{transferReference:f.get('transferReference'),matched:f.get('matched')==='on'});}}><label>Cleared bank transfer reference<input name="transferReference" required maxLength={100}/></label><label className="agreement-check"><input name="matched" type="checkbox" required/> I matched the cleared transfer to the {rwf(row.quote.deposit)} deposit.</label><button className="btn btn-ghost" disabled={busy}>Confirm deposit</button></form>}
    {!row.materialsConfirmedAt&&<button type="button" className="agreement-text-button" disabled={busy} onClick={()=>update('admin-materials',row,{received:true})}>Confirm checklist materials received</button>}
    {row.depositConfirmedAt&&row.materialsConfirmedAt&&!row.kickoffDate&&<form className="agreement-form" onSubmit={e=>{e.preventDefault();void update('admin-kickoff',row,{date:new FormData(e.currentTarget).get('date')});}}><label>Kickoff date<input type="date" name="date" required/></label><button className="btn btn-solid" disabled={busy}>Confirm kickoff and notify client</button></form>}
    {row.kickoffDate&&!row.kickoffEmailSentAt&&<><p>Kickoff email delivery is not confirmed.</p><button className="agreement-text-button" type="button" disabled={busy} onClick={()=>update('admin-retry-kickoff-email',row)}>Retry kickoff email</button></>}
   </>}
  </article>)}</section>
 </div></AdminLayout>;
}
