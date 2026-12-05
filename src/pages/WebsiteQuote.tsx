import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { websitePackages } from '@/lib/websitePackages';
import { agreementCall, catDate, downloadPdf, rwf, type Quote } from '@/lib/agreements';
import './website-agreements.css';

export default function WebsiteQuote(){
 const [query,setQuery]=useSearchParams();
 const [token]=useState(()=>window.location.hash.slice(1));
 const [record,setRecord]=useState<Quote|null>(null);
 const [err,setErr]=useState('');
 const [busy,setBusy]=useState(Boolean(token));
 const [mode,setMode]=useState<'approve'|'change'>('approve');
 const plan=websitePackages.find(p=>p.id===query.get('package'));
 useEffect(()=>{
  // The private capability travels in the URL fragment, never in HTTP URLs/referrers.
  if(!token)return;
  let alive=true;
  agreementCall<{record:Quote}>('view',{token}).then(({record})=>{if(alive)setRecord(record);}).catch((e:Error)=>{if(alive)setErr(e.message);}).finally(()=>{if(alive)setBusy(false);});
  return()=>{alive=false;};
 },[token]);
 function change(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(!record||busy)return;
  const fd=new FormData(event.currentTarget);
  setErr('');setBusy(true);
  agreementCall<{record:Quote}>(mode==='approve'?'approve':'request-change',{token,email:fd.get('email'),name:fd.get('name'),consent:fd.get('consent')==='on',reference:record.reference,packageId:fd.get('packageId')})
   .then(({record})=>setRecord(record)).catch((e:Error)=>setErr(e.message)).finally(()=>setBusy(false));
 }
 async function getPdf(){
  try{downloadPdf(await agreementCall<{pdf:string;filename:string}>('pdf',{token}));}catch(e){setErr((e as Error).message);}
 }
 const q=record?.quote;
 return <div className="agreement-page">
  <header className="agreement-hero"><p>{token?'Private project quote':'Website packages'}</p><h1>{token?'Review your website agreement.':'Review your website package.'}</h1><p>{token?'Check the scope, fees and terms before you approve.':'Choose the package that fits. We’ll confirm the final scope and total before you commit.'}</p></header>
  {err&&<p className="agreement-alert" role="alert">{err}</p>}
  {!token?<div className="agreement-card"><label>Website package<select value={plan?.id??''} onChange={e=>setQuery({package:e.target.value})}><option value="">Choose a package</option>{websitePackages.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
    {plan&&<><h2>{plan.name}</h2><p><strong>From {rwf(plan.price)} excluding tax</strong></p><ul>{plan.includes.map(x=><li key={x}>{x}</li>)}<li>Private preview and up to two rounds of revisions</li></ul><p>The final quote will show applicable tax separately, plus your deposit. The build timeline is three weeks from cleared deposit and receipt of the agreed project materials.</p><Link className="btn btn-solid" to={'/contact?package='+plan.id}>Request my final quote</Link></>}
   </div>:!record||!q?busy&&<p role="status">Loading your quote…</p>:<div className="agreement-grid">
   <div className="agreement-stack"><section className="agreement-card"><p>{record.reference} · {record.acceptedAt?'Approved':'Valid through '+catDate(record.expiresAt)}</p><h2>{q.name}</h2><p>Prepared for {q.company} by {q.issuer} (BoldSync).</p><h3>Scope and deliverables</h3><p>{q.scope}</p><ul>{q.items.map((x,i)=><li key={i}>{x}</li>)}</ul><h3>Timeline</h3><p>{q.timing}</p><h3>Quoted separately unless included above</h3><p>{q.excluded}</p></section>
    <section className="agreement-card"><h2>Agreement clauses</h2>{q.clauses.map(([label,body])=><details key={label}><summary>{label}</summary><p>{body}</p></details>)}</section>
   </div>
   <aside className="agreement-card"><h2>Fees and payment terms</h2><dl className="agreement-fees">
    <div><dt>Project fees, excluding tax</dt><dd>{rwf(q.amount)}</dd></div><div><dt>Applicable tax</dt><dd>{rwf(q.tax)}</dd></div><div><dt><strong>Total payable</strong></dt><dd><strong>{rwf(q.total)}</strong></dd></div><div><dt>50% upfront deposit</dt><dd>{rwf(q.deposit)}</dd></div><div><dt>Balance within 7 days of handover</dt><dd>{rwf(q.balance)}</dd></div>
   </dl>
   {record.acceptedAt?<><h3>{record.kickoffDate?'Kickoff confirmed':record.depositConfirmedAt?'Deposit confirmed':'Awaiting deposit'}</h3>
    <p>{record.kickoffDate?'Kickoff begins '+catDate(record.kickoffDate)+'.':record.depositConfirmedAt?'Once all agreed materials are received, BoldSync will confirm the start date.':'Use the unique transfer reference below. BoldSync will confirm once the transfer clears.'}</p>
    {record.bank&&!record.depositConfirmedAt&&<p>{record.bank.name} · {record.bank.holder}<br/>Account: {record.bank.account}<br/>Transfer reference: <strong>{record.reference}</strong></p>}
    <button className="btn btn-solid" type="button" onClick={getPdf}>Download approved agreement</button>
    <p role="status">{record.emailStatus==='sent'?'Your agreement was sent to the email on your quote.':'Your approval is saved. Download your PDF here; email delivery is not confirmed.'}</p>
    <h3>Your kickoff checklist</h3><ul>{q.checklist.map((x,i)=><li key={i}>{x}</li>)}</ul><p>Ask BoldSync for a secure way to grant access. Don’t email passwords.</p>
   </>:record.requestedPackage?<p role="status">Your package change was saved. BoldSync needs to issue a revised quote before you can approve.</p>:<>
    <form className="agreement-form" onSubmit={change} key={mode}>
    <label>Email on the quote<input name="email" type="email" required maxLength={170}/></label>
    {mode==='approve'?<><label>Authorized representative<input name="name" required maxLength={95} autoComplete="name"/></label><label className="agreement-check"><input type="checkbox" name="consent" required/> I’m authorized to approve for {q.company} and agree to quote {record.reference} and its terms.</label></>:<label>Choose a different package<select name="packageId" required defaultValue=""><option value="" disabled>Select package</option>{websitePackages.filter(p=>p.id!==q.packageId).map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>}
    <button className="btn btn-solid" type="submit" disabled={busy}>{mode==='approve'?'Approve kick-off':'Request revised quote'}</button>
    </form>
    <button className="agreement-text-button" type="button" disabled={busy} onClick={()=>{setMode(mode==='approve'?'change':'approve');setErr('');}}>{mode==='approve'?'Request a different package':'Back to quote approval'}</button>
    <p>Approval does not take payment. Work starts after BoldSync confirms the deposit and the materials needed for kickoff.</p>
   </>}
   </aside>
  </div>}
 </div>;
}
