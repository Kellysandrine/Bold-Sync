 const provider = 'Sandrine Umutoniwase';
 export type Bank = {name:string;account:string;holder:string};
 const contact = 'info@boldsyncrw.com';
 const phone = '+250 786 761 225';
 export const extras = 'Domain, hosting, full copywriting, ongoing maintenance, e-commerce, payments and custom integrations.';
 const timingNote = 'The estimate starts when the deposit clears and BoldSync receives the agreed materials.';
 const phases = [
  'Approve the agreement and use the quote reference on your transfer.',
  'Send your logo, copy, photos, and agreed access through a secure method. Do not send passwords by email.',
  'BoldSync confirms the deposit and materials before scheduling the kick-off.',
  'Review the private preview and send up to two consolidated rounds of feedback.',
  'After testing and written approval, BoldSync completes the agreed handover. The remaining balance is due within seven days of completion and handover.'
 ];
 const money=(n:number)=>'RWF '+new Intl.NumberFormat('en').format(n);

 const late='If the remaining balance is not paid within 7 days of project completion and handover, interest of 5% per week applies to the outstanding balance until full payment is received.';
 export const clauses = [
  ['Scope of Work','Additional features or revisions beyond the agreed scope require a new quotation or written amendment. Up to two consolidated review rounds are included.'],
  ['Fees and Payment Terms','50% upfront before the project starts; 50% within 7 days of project completion and handover. '+late],
  ['Ownership and Rights','Upon full payment, the custom design files, source code and intellectual property agreed for this project transfer to the Client. Until then, the deliverables remain the Service Provider’s property. Third-party assets remain subject to their licences.'],
  ['Hosting and Maintenance','Hosting is provided only if listed and priced in the issued quote. Renewal terms are agreed separately. Post-handover maintenance, bug fixes and content updates outside the agreed scope require a separate agreement.'],
  ['Client Responsibilities','Provide the materials, content and approvals on time, review deliverables and provide feedback within a reasonable time, and ensure all supplied content is accurate and lawful.'],
  ['Confidentiality','Both parties keep project-related information confidential and do not disclose it to third parties without prior written consent unless required by law.'],
  ['Termination','Either party may terminate in writing. The Client pays for work completed up to termination. The deposit is non-refundable once work has commenced.'],
  ['Dispute Resolution','The parties first try to resolve disputes amicably through discussion. If unresolved, disputes go to arbitration in accordance with Rwandan law.'],
  ['Entire Agreement','This agreement supersedes prior verbal or written agreements relating to this project. Changes to this agreement must be agreed in writing.']
 ];
 export type AgreementDoc = {date:string;company:string;person:string;email:string;name:string;ref:string;scope:string;items:string[];timing:string;amount:number;tax:number;deposit:number;balance:number;expires:string;acceptedAt:string;bank:Bank;issuer:string;clauses:string[][]};
 export function pdfSections(s:AgreementDoc): [string,string?][][]{
  const terms=s.clauses;
  const bankLine=s.bank.name+' | Account No. '+s.bank.account+' | '+s.bank.holder;
  return [
   [
    ['title','Website Development Agreement'],
    ['body','This Agreement is made on '+s.date+', by and between:'],
    ['space'],['body','Client:'],['bold',s.company],['body','Represented by: '+s.person],['body','Email: '+s.email],
    ['space'],['body','Service Provider:'],['bold',s.issuer+' (BoldSync)'],['body','Email: '+contact],['body','Phone: '+phone],
    ['space'],['body','Collectively referred to as “the Parties.”'],
    ['head','1. Project Overview'],['body','The Service Provider will design, develop and deliver the '+s.name+' for the Client. '+s.scope],
    ['head','2. Scope of Work'],['body','The Project includes:'],...s.items.map((v):[string,string]=>['body','- '+v]),
    ['space'],['body',terms[0][1]],
    ['head','3. Deliverables & Timeline'],['body',s.timing+'.'],['body','The completed website is delivered after testing and written approval.']
   ],
   [
    ['head','4. Fees and Payment Terms'],
    ['body','Total Project Cost:'],['body','- Quoted fees (excluding tax): '+money(s.amount)],['body','- Applicable tax: '+money(s.tax)],
    ['bold','Total Amount Payable: '+money(s.amount+s.tax)],['space'],
    ['body','Payment Schedule:'],['body','- 50% upfront (before project start): '+money(s.deposit)],['body','- 50% remaining (within 7 days of completion and handover): '+money(s.balance)],['space'],
    ['body','Payments shall be made via:'],['bold',bankLine],['body','Payment reference: '+s.ref],['space'],
    ['bold','Late Payment Clause:'],['body',terms[1][1].split('handover. ').slice(1).join('handover. ')],
    ['head','5. Ownership and Rights'],['body',terms[2][1]],
    ['head','6. Hosting and Maintenance'],['body',terms[3][1]],
    ['head','7. Client Responsibilities'],['body','The Client agrees to:'],
    ['body','- Provide required materials, content and approvals in a timely manner.'],
    ['body','- Review deliverables and provide feedback within reasonable timeframes.'],
    ['body','- Ensure all supplied content is accurate and lawful.']
   ],
   [
    ['head','8. Confidentiality'],['body',terms[5][1]],
    ['head','9. Termination'],['body','Either party may terminate this Agreement by written notice.'],['body','In the event of termination:'],
    ['body','- The Client shall pay for all work completed up to the date of termination.'],['body','- The deposit is non-refundable once work has commenced.'],
    ['head','10. Dispute Resolution'],['body',terms[7][1]],
    ['head','11. Entire Agreement'],['body',terms[8][1]],
    ['head','Signatures'],['body','For the Client: '+s.company],['body','Name: '+s.person],['body','Approved online: '+s.acceptedAt],
    ['space'],['body','For the Service Provider:'],['body','Name: '+s.issuer],['body','Signature: ________________________'],['body','Date: ____________________________'],
    ['space'],['body','Quote reference: '+s.ref],['body','Quote expires: '+s.expires]
   ]
  ];
 }
