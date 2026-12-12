import {NextRequest,NextResponse} from 'next/server';
import {isSameOrigin} from '@/lib/request-security';
export const runtime='nodejs';
type Body={name?:string;email?:string;topic?:string;phone?:string;message?:string;company?:string;token?:string;version?:'v2'|'v3'};
export async function POST(request:NextRequest){
  if(!isSameOrigin(request))return NextResponse.json({error:'Request rejected.'},{status:403});
  const raw=await request.text();if(raw.length>8192)return NextResponse.json({error:'Request too large.'},{status:413});
  let body:Body;try{body=JSON.parse(raw) as Body}catch{return NextResponse.json({error:'Invalid form submission.'},{status:400})}
  if(body.company)return NextResponse.json({ok:true});
  const name=String(body.name||'').trim(),email=String(body.email||'').trim(),topic=String(body.topic||'General question').slice(0,100),phone=String(body.phone||'').trim(),message=String(body.message||'').trim();
  if(name.length<2||name.length>100||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||phone.length>40||message.length<10||message.length>3000)return NextResponse.json({error:'Check the form fields and try again.'},{status:400});
  if(!body.token||!['v2','v3'].includes(body.version||''))return NextResponse.json({error:'Complete the form verification.'},{status:400});
  const secret=body.version==='v2'?(process.env.RECAPTCHA_V2_SECRET_KEY||process.env.RECAPTCHA_SECRET_KEY):process.env.RECAPTCHA_SECRET_KEY;
  if(!secret)return NextResponse.json({error:'Form verification is being set up. Please contact us by email or WhatsApp.'},{status:503});
  try{
    const siteverify=await fetch('https://www.google.com/recaptcha/api/siteverify',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({secret,response:body.token}).toString(),cache:'no-store'});
    const captcha=await siteverify.json() as {success?:boolean;score?:number;action?:string};
    if(body.version==='v3'&&(!captcha.success||typeof captcha.score!=='number'||captcha.score<0.5||captcha.action!=='contact'))return NextResponse.json({needsFallback:true});
    if(body.version==='v2'&&!captcha.success)return NextResponse.json({error:'Verification expired. Please complete it again.'},{status:400});
    const endpoint=process.env.GOOGLE_SCRIPT_WEBAPP_URL;
    if(!endpoint)return NextResponse.json({error:'The contact form is being set up. Please email or WhatsApp us.'},{status:503});
    const sheetUrl=new URL(endpoint);sheetUrl.searchParams.set('sheet','ContactRequests');
    const submission=[{submitted_at:new Date().toISOString(),name,email,topic,phone,message}];
    const response=await fetch(sheetUrl,{method:'POST',headers:{'content-type':'text/plain;charset=utf-8',accept:'application/json'},body:JSON.stringify(submission),cache:'no-store'});
    const result=await response.json().catch(()=>null) as {ok?:boolean;error?:string}|null;
    if(!response.ok||!result?.ok)return NextResponse.json({error:result?.error||'Could not send your message. Please use email or WhatsApp.'},{status:502});
    return NextResponse.json({ok:true},{headers:{'Cache-Control':'no-store'}});
  }catch{return NextResponse.json({error:'Could not send your message. Please use email or WhatsApp.'},{status:502})}
}
