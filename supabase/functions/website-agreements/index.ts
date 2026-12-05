import {createClient} from 'npm:@supabase/supabase-js@2.57.4';
import {clauses,extras,type Bank,type AgreementDoc} from './agreement-document.ts';
import {renderAgreement} from './agreement-pdf.ts';

const threeWeeks='3 weeks from cleared deposit and receipt of the agreed project materials';
const packages={starter:'Starter Website',business:'Business Website','self-editing':'Business Website + Self-Editing'} as const;
const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const tokenRegex=/^[a-f0-9]{64}$/;
const uuidRegex=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const plain=(v:unknown,max:number)=>typeof v==='string'?v.trim().replace(/[\u0000-\u001f\u007f]+/g,' ').slice(0,max):'';
const mail=(v:unknown)=>plain(v,170).toLowerCase();
const toHex=(v:Uint8Array)=>Array.from(v,x=>x.toString(16).padStart(2,'0')).join('');
const digest=async(v:string)=>toHex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v))));
const iso=()=>new Date().toISOString();
const cash=(v:unknown):v is number=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=0&&v<=1e9;
const dateLabel=(v:string)=>new Intl.DateTimeFormat('en-GB',{dateStyle:'long',timeZone:'Africa/Kigali'}).format(new Date(v));
type Snapshot={version:string;company:string;name:string;packageId:keyof typeof packages;scope:string;items:string[];timing:string;amount:number;tax:number;total:number;deposit:number;balance:number;clauses:string[][];excluded:string;checklist:string[];bank:Bank;issuer:string};
type Row={id:string;reference:string;created_by:string;created_at:string;expires_at:string;snapshot:Snapshot;recipient_email:string;requested_package:string|null;accepted_at:string|null;accepted_name:string|null;pdf_base64:string|null;email_status:string;deposit_confirmed_at:string|null;deposit_transfer_reference:string|null;materials_confirmed_at:string|null;kickoff_date:string|null;kickoff_recorded_at:string|null;kickoff_email_sent_at:string|null};
const fields='id,reference,created_by,created_at,expires_at,snapshot,recipient_email,requested_package,accepted_at,accepted_name,email_status,deposit_confirmed_at,deposit_transfer_reference,materials_confirmed_at,kickoff_date,kickoff_recorded_at,kickoff_email_sent_at';
function view(r:Row,admin=false){
 const {bank,...safe}=r.snapshot;
 return {id:r.id,reference:r.reference,expiresAt:r.expires_at,quote:safe,recipient:admin?r.recipient_email:undefined,requestedPackage:r.requested_package,acceptedAt:r.accepted_at,emailStatus:r.email_status,depositConfirmedAt:r.deposit_confirmed_at,materialsConfirmedAt:r.materials_confirmed_at,kickoffDate:r.kickoff_date,kickoffEmailSentAt:r.kickoff_email_sent_at,
    bank:r.accepted_at&&!admin?bank:undefined};
}
Deno.serve(async(req)=>{
 const allowed=['https://www.boldsyncrw.com','https://boldsyncrw.com',...(Deno.env.get('BOLDSYNC_AGREEMENT_ORIGINS')??'').split(',').map(x=>x.trim()).filter(Boolean)];
 const origin=req.headers.get('origin');
 const hs={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, Authorization, apikey, X-Client-Info','Vary':'Origin',...(origin&&allowed.includes(origin)?{'Access-Control-Allow-Origin':origin}:{})};
 const json=(status:number,body:object)=>new Response(JSON.stringify(body),{status,headers:hs});
 if(origin&&!allowed.includes(origin))return json(403,{error:'This website is not allowed to use the agreement service.'});
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:hs});
 if(req.method!=='POST')return json(405,{error:'Method not allowed.'});
 try {
  const bodyText=await req.text();
  if(bodyText.length>10000)return json(413,{error:'Request too large.'});
  let d;try{d=JSON.parse(bodyText);}catch{return json(400,{error:'Invalid request.'});}
  if(!d||typeof d.action!=='string')return json(400,{error:'Missing action.'});
  const url=Deno.env.get('SUPABASE_URL'), key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),anon=Deno.env.get('SUPABASE_ANON_KEY');
  if(!url||!key||!anon)return json(503,{error:'Agreement storage is not configured.'});
  const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
  const table=()=>db.from('website_agreements');
  const mailer=async(r:Row,kind:'agreement'|'kickoff'|'admin-approved'|'admin-change')=>{
    const apiKey=Deno.env.get('RESEND_API_KEY'),from=Deno.env.get('BOLDSYNC_FROM_EMAIL');
    if(!apiKey||!from)return {status:'unconfigured'};
    // The recipient is the one on the issued quote, not a client-supplied destination.
    const internal=kind==='admin-approved'||kind==='admin-change';
    const data=internal?{
     subject:(kind==='admin-approved'?'Website quote approved | ':'Website package change requested | ')+r.reference,
     text:(kind==='admin-approved'?'A client approved the quote. Review the saved agreement and wait for the cleared deposit.':'A client requested a different package. Open Agreements to review and issue a revised quote.')+'\n\nReference: '+r.reference+'\nOpen BoldSync Admin: https://www.boldsyncrw.com/admin/agreements',
    }:kind==='agreement'?{
     subject:'Your BoldSync website agreement | '+r.reference,
     text:'Thank you for approving '+r.reference+'. Your approved agreement is attached. Your project is awaiting the 50% deposit. Use the bank details in the agreement and include '+r.reference+' as your transfer reference.\n\nTo prepare for kickoff:\n'+r.snapshot.checklist.map(x=>'- '+x).join('\n')+'\n\nWe will confirm the start date once the transfer and materials are received. Please do not email passwords.',
     attachments:[{filename:r.reference+'.pdf',content:r.pdf_base64}],
    }:{
     subject:'Your BoldSync website kickoff is confirmed | '+r.reference,
     text:'We’ve confirmed your deposit and project materials for '+r.reference+'. Your kickoff date is '+dateLabel(r.kickoff_date+'T12:00:00Z')+'.',
    };
    try{
     const sent=await fetch('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(9000),headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json','Idempotency-Key':kind+'-'+r.id},body:JSON.stringify({from,to:[internal?'info@boldsyncrw.com':r.recipient_email],reply_to:'info@boldsyncrw.com',...data})});
     if(!sent.ok)return {status:'needs_review'};
     const reply=await sent.json();
     return {status:'sent',id:typeof reply.id==='string'?reply.id:undefined};
    }catch{return {status:'needs_review'};}
  };
  let adminId:string|undefined;
  if(d.action.startsWith('admin-')){
    const allow=(Deno.env.get('BOLDSYNC_AGREEMENT_ADMIN_EMAILS')??'').split(',').map(v=>v.trim().toLowerCase()).filter(Boolean);
    if(!allow.length)return json(503,{error:'Set the authorized BoldSync agreement admin first.'});
    const jwt=req.headers.get('authorization')?.match(/^Bearer (.+)$/i)?.[1];
    if(!jwt)return json(401,{error:'Sign in as a BoldSync agreement admin.'});
    const auth=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
    const {data,error}=await auth.auth.getUser(jwt);
    if(error||!data.user?.email_confirmed_at||!allow.includes(mail(data.user.email)))return json(403,{error:'This account cannot manage agreements.'});
    adminId=data.user.id;
  }
  if(d.action==='admin-list'){
   const {data,error}=await table().select(fields).eq('created_by',adminId).order('created_at',{ascending:false}).limit(75);
   if(error)return json(503,{error:'Apply the website agreements database migration.'});
   return json(200,{rows:(data as unknown as Row[]).map(r=>view(r,true))});
  }
  if(d.action==='admin-issue'){
   const packageId=plain(d.packageId,35),company=plain(d.company,95),recipient=mail(d.recipient),scope=plain(d.scope,600),timing=threeWeeks;
   const items=Array.isArray(d.items)?d.items.slice(0,10).map((v:unknown)=>plain(v,190)).filter(Boolean):[];
   const checklist=Array.isArray(d.checklist)?d.checklist.slice(0,8).map((v:unknown)=>plain(v,150)).filter(Boolean):[];
   const expiresAt=new Date(typeof d.expiresAt==='string'?d.expiresAt:'');
   const amount=d.amount,tax=d.tax;
   if(!Object.hasOwn(packages,packageId)||!company||!emailRegex.test(recipient)||!scope||!items.length||!cash(amount)||!amount||!cash(tax)||!Number.isFinite(+expiresAt)||+expiresAt<Date.now()+60000||+expiresAt>Date.now()+90*864e5||!checklist.length)
    return json(422,{error:'Complete the client, fees, tax, expiry, scope, timeline, deliverables and checklist.'});
   const bank={name:plain(Deno.env.get('BOLDSYNC_BANK_NAME'),70),holder:plain(Deno.env.get('BOLDSYNC_BANK_HOLDER'),80),account:plain(Deno.env.get('BOLDSYNC_BANK_ACCOUNT'),70)};
   const issuer=plain(Deno.env.get('BOLDSYNC_AGREEMENT_PROVIDER'),100);
   if(!bank.name||!bank.holder||!bank.account||!issuer)return json(503,{error:'Verify and configure the service-provider name and transfer details before issuing a quote.'});
   const k=packageId as keyof typeof packages,total=amount+tax,deposit=Math.ceil(total/2);
   const token=toHex(crypto.getRandomValues(new Uint8Array(32)));
   const reference='BS-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'+toHex(crypto.getRandomValues(new Uint8Array(5))).toUpperCase();
   // Each reissue is a separate record. Changes never mutate the terms of an earlier approval.
   if(d.previousId&&(!uuidRegex.test(d.previousId)||typeof d.previousId!=='string'))return json(422,{error:'Invalid previous quote.'});
   const snapshot:Snapshot={version:'agreement-v1',company,name:packages[k],packageId:k,scope,items,timing,amount,tax,total,deposit,balance:total-deposit,clauses,excluded:extras,checklist,bank,issuer};
   const issued=await db.rpc('issue_website_agreement',{p_previous:d.previousId??null,p_creator:adminId,p_reference:reference,p_hash:await digest(token),p_expires:expiresAt.toISOString(),p_snapshot:snapshot,p_email:recipient});
   if(issued.error||!issued.data)return json(409,{error:'Quote was not issued. Check the migration and whether the previous quote was already approved.'});
   const {data,error}=await table().select(fields).eq('id',issued.data).single();
   if(error||!data)return json(503,{error:'Quote saved but could not be opened. Refresh your admin list before retrying.'});
   return json(201,{record:view(data as unknown as Row,true),path:'/website-quote#'+token});
  }
  if(d.action.startsWith('admin-')){
   if(typeof d.id!=='string'||!uuidRegex.test(d.id))return json(422,{error:'Invalid quote.'});
   const {data,error}=await table().select(fields+(d.action==='admin-pdf'||d.action==='admin-resend'?',pdf_base64':'')).eq('id',d.id).eq('created_by',adminId).maybeSingle();
   if(error||!data)return json(404,{error:'Quote not found.'});
   const r=data as unknown as Row;
   if(d.action==='admin-rotate-link'){
    if(r.accepted_at||Date.parse(r.expires_at)<=Date.now())return json(409,{error:'Only a current, unapproved quote link can be replaced.'});
    const token=toHex(crypto.getRandomValues(new Uint8Array(32)));
    const changed=await table().update({token_hash:await digest(token)}).eq('id',r.id).eq('created_by',adminId).is('accepted_at',null).gt('expires_at',iso()).select(fields).maybeSingle();
    if(changed.error||!changed.data)return json(409,{error:'The quote changed before its link could be replaced.'});
    return json(200,{record:view(changed.data as unknown as Row,true),path:'/website-quote#'+token});
   }
   if(!r.accepted_at)return json(409,{error:'Wait for the client’s approval.'});
   if(d.action==='admin-pdf')return json(200,{pdf:r.pdf_base64,filename:r.reference+'.pdf'});
   if(d.action==='admin-resend'){
    if(r.email_status==='sent')return json(200,{record:view(r,true)});
    if(Date.now()-Date.parse(r.accepted_at)>23*3600000&&r.email_status==='needs_review')return json(409,{error:'Check provider delivery manually before resending this older agreement.'});
    const sent=await mailer(r,'agreement');await table().update({email_status:sent.status,email_provider_id:sent.id??null}).eq('id',r.id).neq('email_status','sent');
    return json(200,{record:view({...r,email_status:sent.status},true)});
   }
   if(d.action==='admin-retry-kickoff-email'){
    if(!r.kickoff_date||!r.kickoff_recorded_at)return json(409,{error:'Confirm the kickoff date first.'});
    if(r.kickoff_email_sent_at)return json(200,{record:view(r,true)});
    if(Date.now()-Date.parse(r.kickoff_recorded_at)>23*3600000)return json(409,{error:'Check sender delivery history before resending this older kickoff message.'});
    const retry=await mailer(r,'kickoff');
    if(retry.status!=='sent')return json(502,{error:'Email delivery still is not confirmed. The stored kickoff date did not change.'});
    const sentAt=iso();
    const marked=await table().update({kickoff_email_sent_at:sentAt}).eq('id',r.id).select(fields).maybeSingle();
    if(marked.error||!marked.data)return json(503,{error:'Email was accepted, but the confirmation could not be saved. Refresh before retrying.'});
    return json(200,{record:view(marked.data as unknown as Row,true)});
   }
   const patch:Record<string,unknown>={};
   if(d.action==='admin-deposit'){
    const reference=plain(d.transferReference,100);if(!reference||d.matched!==true)return json(422,{error:'Confirm the cleared transfer and record its bank reference.'});
    if(r.deposit_confirmed_at)return json(200,{record:view(r,true)});
    patch.deposit_confirmed_at=iso();patch.deposit_transfer_reference=reference;
   }else if(d.action==='admin-materials'){
    if(d.received!==true)return json(422,{error:'Confirm all items on the kickoff checklist are in.'});
    if(r.materials_confirmed_at)return json(200,{record:view(r,true)});
    patch.materials_confirmed_at=iso();
   }else if(d.action==='admin-kickoff'){
    if(!r.deposit_confirmed_at||!r.materials_confirmed_at)return json(409,{error:'Confirm the deposit and materials first.'});
    if(r.kickoff_date)return json(409,{error:'A kickoff date is already recorded. Contact your client directly to reschedule.'});
    const k=typeof d.date==='string'?d.date:'';
    const time=new Date(k+'T12:00:00.000Z');
    if(!/^\d{4}-\d\d-\d\d$/.test(k)||!Number.isFinite(+time)||time.toISOString().slice(0,10)!==k||+time<Date.now()-24*3600000)
      return json(422,{error:'Choose a valid kickoff date.'});
    patch.kickoff_date=k;patch.kickoff_recorded_at=iso();
   }else return json(404,{error:'Unknown admin action.'});
   const guard=d.action==='admin-deposit'?'deposit_confirmed_at':d.action==='admin-materials'?'materials_confirmed_at':'kickoff_date';
   const saved=await table().update(patch).eq('id',r.id).eq('created_by',adminId).is(guard,null).select(fields).maybeSingle();
   if(saved.error||!saved.data)return json(409,{error:'The quote changed. Refresh and try again.'});
   const updated=saved.data as unknown as Row;
   if(d.action==='admin-kickoff'){
    const email=await mailer(updated,'kickoff');
    if(email.status==='sent'){
     updated.kickoff_email_sent_at=iso();
     await table().update({kickoff_email_sent_at:updated.kickoff_email_sent_at}).eq('id',updated.id);
    }
   }
   return json(200,{record:view(updated,true)});
  }
  if(typeof d.token!=='string'||!tokenRegex.test(d.token))return json(404,{error:'Invalid quote link.'});
  // Keep the large PDF out of ordinary views and away from anyone without this link.
  const tokenHash=await digest(d.token);
  const {data,error}=await table().select(fields+(d.action==='pdf'?',pdf_base64':'')).eq('token_hash',tokenHash).maybeSingle();
  if(error||!data)return json(404,{error:'Quote link is unavailable.'});
  const row=data as unknown as Row;
  if(!row.accepted_at&&Date.parse(row.expires_at)<=Date.now())return json(410,{error:'This quote expired. Ask BoldSync for a current copy.'});
  if(d.action==='view')return json(200,{record:view(row)});
  if(d.action==='pdf')return row.accepted_at?json(200,{pdf:row.pdf_base64,filename:row.reference+'.pdf'}):json(409,{error:'Approve the quote first.'});
  if(d.action==='request-change'){
   if(row.accepted_at)return json(409,{error:'Approved terms cannot be changed here. Ask BoldSync for a written amendment.'});
   if(mail(d.email)!==row.recipient_email||typeof d.packageId!=='string'||!Object.hasOwn(packages,d.packageId)||d.packageId===row.snapshot.packageId)return json(422,{error:'Use the email on the quote and choose a different package.'});
   if(row.requested_package===d.packageId)return json(200,{record:view(row)});
   if(row.requested_package)return json(409,{error:'A package change is already pending. Ask BoldSync if it needs to be updated.'});
   const result=await table().update({requested_package:d.packageId}).eq('id',row.id).eq('token_hash',tokenHash).is('accepted_at',null).is('requested_package',null).gt('expires_at',iso()).select(fields).maybeSingle();
   if(result.error||!result.data)return json(409,{error:'Quote changed. Refresh your link.'});
   const revised=result.data as unknown as Row;
   await mailer(revised,'admin-change');
   return json(200,{record:view(revised)});
  }
  if(d.action!=='approve')return json(404,{error:'Unknown quote action.'});
  if(row.accepted_at)return json(200,{record:view(row)});
  const name=plain(d.name,95),email=mail(d.email);
  if(email!==row.recipient_email||!name||d.consent!==true||d.reference!==row.reference)return json(422,{error:'Enter the email on the quote, your full name and confirm your authority to approve.'});
  if(row.requested_package)return json(409,{error:'A package change is pending. Wait for BoldSync to issue the revised quote.'});
  const at=iso(),s=row.snapshot;
  const doc:AgreementDoc={date:dateLabel(row.created_at),company:s.company,person:name,email,name:s.name,ref:row.reference,scope:s.scope,items:s.items,timing:s.timing,amount:s.amount,tax:s.tax,deposit:s.deposit,balance:s.balance,expires:dateLabel(row.expires_at),acceptedAt:at,bank:s.bank,issuer:s.issuer,clauses:s.clauses};
  const pdf=await renderAgreement(doc);
  const saved=await table().update({accepted_at:at,accepted_name:name,pdf_base64:pdf}).eq('id',row.id).eq('token_hash',tokenHash).is('accepted_at',null).is('requested_package',null).gt('expires_at',at).select(fields).maybeSingle();
  if(saved.error||!saved.data)return json(409,{error:'Approval was not recorded. Reopen the quote to verify its status.'});
  const approved=saved.data as unknown as Row;
  const [sent]=await Promise.all([mailer({...approved,pdf_base64:pdf},'agreement'),mailer(approved,'admin-approved')]);
  await table().update({email_status:sent.status,email_provider_id:sent.id??null}).eq('id',row.id).neq('email_status','sent');
  return json(200,{record:view({...approved,email_status:sent.status})});
 }catch{return json(503,{error:'Agreement service unavailable. Verify the quote status before retrying.'});}
});
