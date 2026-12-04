// Run with PGLITE_MODULE pointing to the installed @electric-sql/pglite ESM entry.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
import vm from 'node:vm';
import ts from 'typescript';
const {PGlite}=await import(process.env.PGLITE_MODULE||'@electric-sql/pglite');
const sql=new PGlite();
await sql.exec('create role anon;create role authenticated;create role service_role;');
await sql.exec(await readFile('supabase/migrations/20261204112000_create_website_agreements.sql','utf8'));
const uid='c4a3aa50-7731-4bd1-a4b0-383959cf8d65';
const messages=[],docs=[];let failKickoff=true;
const env={SUPABASE_URL:'https://example.invalid',SUPABASE_SERVICE_ROLE_KEY:'TEST_SERVICE',SUPABASE_ANON_KEY:'TEST_ANON',BOLDSYNC_AGREEMENT_ADMIN_EMAILS:'owner@example.test',BOLDSYNC_BANK_NAME:'Bank Test',BOLDSYNC_BANK_HOLDER:'Holder Test',BOLDSYNC_BANK_ACCOUNT:'TEST000',BOLDSYNC_AGREEMENT_PROVIDER:'Provider Test',RESEND_API_KEY:'MOCK',BOLDSYNC_FROM_EMAIL:'studio@example.test'};
const validIdent=x=>{assert.match(x,/^[a-z0-9_,]+$/);return x;};
class Chain {
 constructor(){this.cols='*';this.filters=[];this.params=[];this.extra='';}
 bind(v){return '$'+this.params.push(v);}
 select(v){this.cols=validIdent(v);return this;}
 eq(k,v){this.filters.push(validIdent(k)+'='+this.bind(v));return this;}
 neq(k,v){this.filters.push(validIdent(k)+'<>'+this.bind(v));return this;}
 is(k,v){assert.equal(v,null);this.filters.push(validIdent(k)+' is null');return this;}
 gt(k,v){this.filters.push(validIdent(k)+'>'+this.bind(v));return this;}
 order(k){this.extra=' order by '+validIdent(k)+' desc';return this;}
 limit(n){this.extra+=' limit '+Number(n);return this;}
 update(v){this.patch=Object.entries(v).map(([k,x])=>validIdent(k)+'='+this.bind(x)).join(',');return this;}
 async exec(){
  try{
   const where=this.filters.length?' where '+this.filters.join(' and '):'';
   const q=this.patch?'update public.website_agreements set '+this.patch+where+' returning '+this.cols:'select '+this.cols+' from public.website_agreements'+where+this.extra;
   return {data:(await sql.query(q,this.params)).rows.map(row=>Object.fromEntries(Object.entries(row).map(([key,value])=>[key,value instanceof Date?(key==='kickoff_date'?value.toISOString().slice(0,10):value.toISOString()):value]))),error:null};
  }catch(e){return {data:null,error:e};}
 }
 then(ok,bad){return this.exec().then(ok,bad);}
 async maybeSingle(){const r=await this.exec();return {...r,data:r.data?.[0]??null};}
 single(){return this.maybeSingle();}
}
const createClient=(_url,key)=>key===env.SUPABASE_ANON_KEY?{auth:{getUser:async(jwt)=>jwt==='TEST_ADMIN'?{data:{user:{id:uid,email:'owner@example.test',email_confirmed_at:'now'}}}:jwt==='TEST_OTHER'?{data:{user:{id:uid,email:'other@example.test',email_confirmed_at:'now'}}}:{data:{},error:'invalid'}}}:{
 from(){return new Chain();},
 async rpc(_name,p){try{
  const r=await sql.query('select public.issue_website_agreement($1,$2,$3,$4,$5,$6,$7) id',[p.p_previous,p.p_creator,p.p_reference,p.p_hash,p.p_expires,JSON.stringify(p.p_snapshot),p.p_email]);return {data:r.rows[0].id};
 }catch(e){return {error:e};}}
};
const source=await readFile('supabase/functions/website-agreements/index.ts','utf8');
const js=ts.transpileModule(source.replace(/^import .*;\n/gm,''),{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText;
let run;
const sandbox={Deno:{serve:f=>{run=f;},env:{get:k=>env[k]}},createClient,Request,Response,Intl,Date,TextEncoder,Uint8Array,crypto:webcrypto,AbortSignal,
 clauses:[['Scope','Changes require approval.']],extras:'Hosting is separate.',
 renderAgreement:async d=>{docs.push(d);return 'JVBERi0xLjQ=';},
 fetch:async(_url,o)=>{const key=o.headers['Idempotency-Key'];messages.push({...JSON.parse(o.body),key});if(failKickoff&&key.startsWith('kickoff-')){failKickoff=false;return Response.json({error:'test'}, {status:502});}return Response.json({id:'fake-message-id'});}
};
vm.runInNewContext(js,sandbox);
const call=async(action,fields={},jwt='TEST_ADMIN',origin='https://www.boldsyncrw.com')=>{
 const headers={'content-type':'application/json',origin};if(jwt)headers.authorization='Bearer '+jwt;
 const r=await run(new Request('https://example.invalid',{method:'POST',headers,body:JSON.stringify({action,...fields})}));return {status:r.status,...await r.json()};
};
const params={packageId:'business',company:'Demo Company',recipient:'client@example.test',amount:550000,tax:44001,expiresAt:new Date(Date.now()+86400000).toISOString(),scope:'Site and a quote form',items:['Six pages','Contact form'],checklist:['Send logo'],timing:'99 weeks'};
assert.equal((await call('admin-issue',params,'TEST_OTHER')).status,403);
assert.equal((await call('admin-issue',params,'')).status,401);
assert.equal((await call('admin-issue',params,'TEST_ADMIN','https://other.example.test')).status,403);
const one=await call('admin-issue',params);assert.equal(one.status,201,one.error);let token=one.path.split('#')[1];const id=one.record.id;
assert.equal(one.record.quote.timing,'3 weeks from cleared deposit and receipt of the agreed project materials');
assert.equal(one.record.quote.amount,550000);assert.equal(one.record.quote.tax,44001);assert.equal(one.record.quote.total,594001);assert.equal(one.record.quote.deposit,297001);assert.equal(one.record.quote.balance,297000);
assert.equal((await call('view',{token})).record.bank,undefined);
assert.equal((await call('view',{token:'0'.repeat(64)})).status,404);
const rotation=await call('admin-rotate-link',{id});
assert.equal(rotation.status,200,rotation.error);
assert.equal(rotation.record.reference,one.record.reference);
assert.equal((await call('view',{token})).status,404);
token=rotation.path.split('#')[1];
const approve={token,reference:one.record.reference,name:'Test Signer',email:params.recipient,consent:true};
assert.equal((await call('approve',{...approve,email:'wrong@example.test'})).status,422);
assert.equal((await call('pdf',{token})).status,409);
assert.equal((await call('admin-deposit',{id,matched:true,transferReference:'test'})).status,409);
let result=await call('request-change',{token,email:params.recipient,packageId:'starter'});
assert.equal(result.status,200,result.error);
assert.equal((await call('request-change',{token,email:params.recipient,packageId:'starter'})).status,200);
assert.equal(messages.filter(x=>x.key.startsWith('admin-change-')).length,1);
assert.equal(messages[0].to[0],'info@boldsyncrw.com');
assert.doesNotMatch(messages[0].text,new RegExp(token));
assert.equal((await call('approve',approve)).status,409);
const revised=await call('admin-issue',{...params,packageId:'starter',previousId:id});
assert.equal(revised.status,201,revised.error);
assert.equal((await call('view',{token})).status,410);
const newToken=revised.path.split('#')[1],newId=revised.record.id;
const accept={...approve,token:newToken,reference:revised.record.reference};
result=await call('approve',accept); assert.equal(result.status,200,result.error);
assert.equal(result.record.depositConfirmedAt,null);
assert.equal(result.record.bank.name,'Bank Test');
assert.equal(messages.length,3);const agreementMessage=messages.find(x=>x.key.startsWith('agreement-'));assert.equal(agreementMessage.to[0],params.recipient);assert.equal(agreementMessage.attachments[0].content,'JVBERi0xLjQ=');assert.equal(messages.find(x=>x.key.startsWith('admin-approved-')).to[0],'info@boldsyncrw.com');
assert.equal(docs[0].amount,550000);assert.equal(docs[0].tax,44001);
assert.equal((await call('pdf',{token:newToken})).pdf,'JVBERi0xLjQ=');
assert.equal((await call('approve',accept)).status,200);assert.equal(messages.length,3);
assert.equal((await call('admin-rotate-link',{id:newId})).status,409);
assert.equal((await call('admin-kickoff',{id:newId,date:'2040-01-02'})).status,409);
assert.equal((await call('admin-deposit',{id:newId,matched:false,transferReference:'test'})).status,422);
assert.equal((await call('admin-deposit',{id:newId,matched:true,transferReference:'test'})).status,200);
assert.equal((await call('admin-materials',{id:newId,received:true})).status,200);
const kickoff=await call('admin-kickoff',{id:newId,date:'2040-01-02'});assert.equal(kickoff.status,200);assert.equal(kickoff.record.kickoffDate,'2040-01-02');assert.equal(kickoff.record.kickoffEmailSentAt,null);
const retry=await call('admin-retry-kickoff-email',{id:newId});assert.equal(retry.status,200,retry.error);assert.equal(retry.record.kickoffDate,'2040-01-02');assert.ok(retry.record.kickoffEmailSentAt);
assert.equal((await call('admin-retry-kickoff-email',{id:newId})).status,200);
assert.equal(messages.length,5);assert.equal(messages[3].key,messages[4].key);
assert.equal((await sql.query("select has_table_privilege('anon','website_agreements','select') allowed")).rows[0].allowed,false);
await sql.close();
console.log('Passed: permissions, 3-week timeline, tax and deposit math, revision, expiry, saved approval/PDF, email idempotency, manual deposit, gated kickoff, link rotation, notices and kickoff email recovery.');
