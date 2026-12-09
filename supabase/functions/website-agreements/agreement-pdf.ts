import {PDFDocument,rgb,PDFFont} from 'npm:pdf-lib@1.17.1';
import fontkit from 'npm:@pdf-lib/fontkit@1.1.1';
import {type AgreementDoc,pdfSections} from './agreement-document.ts';
import {pdfAssets} from './pdf-assets.ts';
const b64=(v:string)=>Uint8Array.from(atob(v),c=>c.charCodeAt(0));
function lines(value:string,font:PDFFont,size:number,width:number){
 const out:string[]=[];let curr='';
 for(const word of value.split(/\s+/)){
  if(curr && font.widthOfTextAtSize(curr+' '+word,size)>width){out.push(curr);curr='';}
  if(font.widthOfTextAtSize(word,size)>width){
   for(const c of word){if(curr&&font.widthOfTextAtSize(curr+c,size)>width){out.push(curr);curr='';}curr+=c;}
  } else curr=curr?curr+' '+word:word;
 }
 return curr?[...out,curr]:out;
}
export async function renderAgreement(input:AgreementDoc){
 const pdf=await PDFDocument.create();pdf.registerFontkit(fontkit);pdf.setTitle('BoldSync Website Development Agreement');
 const reg=await pdf.embedFont(b64(pdfAssets.regular),{subset:true}),bold=await pdf.embedFont(b64(pdfAssets.bold),{subset:true});
 const mark=await pdf.embedPng(b64(pdfAssets.logo));const bodyChars=new Set(reg.getCharacterSet()),boldChars=new Set(bold.getCharacterSet());
 const blue=rgb(79/255,129/255,189/255),dark=rgb(54/255,96/255,145/255),black=rgb(0,0,0);
 let p=pdf.addPage([612,792]);
 for(const [sectionIndex,section] of pdfSections(input).entries()){
  if(sectionIndex>0)p=pdf.addPage([612,792]);
  p.drawImage(mark,{x:442,y:728,width:146,height:38});
  let y=sectionIndex===0?681:706;
  for(const [i,[type,raw='']] of section.entries()){
   if(type==='space'){y-=10;continue;}
   const head=type==='title'||type==='head', big=type==='title'?13:type==='head'?12:10;
   if(head&&i>0)y-=12;
   const f=type==='body'?reg:bold, chars=type==='body'?bodyChars:boldChars;
   const text=Array.from(raw).map(c=>chars.has(c.codePointAt(0)!)?c:'?').join('');
   for(const line of lines(text,f,big,432)){
    if(y<55){p=pdf.addPage([612,792]);p.drawImage(mark,{x:442,y:728,width:146,height:38});y=706;}
    p.drawText(line,{x:90,y,size:big,font:f,color:type==='title'?dark:head?blue:black});y-=17.25;
   }
  }
 }
 return pdf.saveAsBase64();
}
