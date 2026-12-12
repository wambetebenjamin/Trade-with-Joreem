'use client';
import {useRef,useState} from 'react';
import Script from 'next/script';
declare global {interface Window {grecaptcha?:{ready:(callback:()=>void)=>void;execute:(key:string,options:{action:string})=>Promise<string>;render:(container:HTMLElement,options:{sitekey:string;callback:(token:string)=>void;expiredCallback?:()=>void})=>number}}}
const siteKey=process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY||'';
const fallbackKey=process.env.NEXT_PUBLIC_RECAPTCHA_V2_SITE_KEY||'';
type Result={ok?:boolean;needsFallback?:boolean;error?:string};
export function ContactForm(){
  const[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[error,setError]=useState(false),[fallback,setFallback]=useState(false),[fallbackToken,setFallbackToken]=useState('');
  const captchaHost=useRef<HTMLDivElement>(null),widget=useRef<number|null>(null);
  async function submitRequest(form:HTMLFormElement,token:string,version:'v2'|'v3'){
    const values=Object.fromEntries(new FormData(form));
    const response=await fetch('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:values.name,email:values.email,topic:values.topic,phone:values.phone,message:values.message,company:values.company,token,version})});
    return await response.json() as Result;
  }
  async function submit(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();const form=event.currentTarget;setBusy(true);setMessage('');setError(false);
    try{
      if(fallback&&fallbackToken){const result=await submitRequest(form,fallbackToken,'v2');if(!result.ok)throw new Error(result.error||'Please complete verification again.');form.reset();setFallbackToken('');setMessage('Thanks. Your message has been received.');return;}
      if(!siteKey||!window.grecaptcha)throw new Error('Form verification is being set up. Please contact us by email or WhatsApp.');
      const token=await new Promise<string>((resolve,reject)=>window.grecaptcha!.ready(()=>window.grecaptcha!.execute(siteKey,{action:'contact'}).then(resolve,reject)));
      const result=await submitRequest(form,token,'v3');
      if(result.ok){form.reset();setMessage('Thanks. Your message has been received.');return;}
      if(result.needsFallback&&fallbackKey){
        setFallback(true);setMessage('Please complete the additional verification to send your message.');
        window.grecaptcha.ready(()=>{if(captchaHost.current&&window.grecaptcha&&widget.current===null)widget.current=window.grecaptcha.render(captchaHost.current,{sitekey:fallbackKey,callback:setFallbackToken,expiredCallback:()=>setFallbackToken('')});});
        return;
      }
      throw new Error(result.error||'Could not verify this form. Please use email or WhatsApp.');
    }catch(cause){setError(true);setMessage(cause instanceof Error?cause.message:'Could not send your message.');}
    finally{setBusy(false);}
  }
  return <>
    {siteKey&&<Script src={`https://www.google.com/recaptcha/api.js?render=${siteKey}`} strategy="afterInteractive"/>}
    <form className="form" onSubmit={submit}>
      <label>Name<input required name="name" minLength={2} maxLength={100}/></label>
      <label>Email<input required type="email" name="email" maxLength={254}/></label>
      <label>Topic<select name="topic"><option>General question</option><option>Courses</option><option>Mentorship</option><option>Resources</option></select></label>
      <label>Phone or WhatsApp (optional)<input name="phone" type="tel" maxLength={40}/></label>
      <label>Message<textarea required name="message" minLength={10} maxLength={3000} rows={6}/></label>
      <div style={{position:'absolute',left:'-9999px'}} aria-hidden="true"><label>Company<input tabIndex={-1} autoComplete="off" name="company"/></label></div>
      {fallback&&<div ref={captchaHost} aria-label="Complete the form verification"/>}
      <button className="button" disabled={busy||fallback&&!fallbackToken} aria-busy={busy}>{busy?'Sending…':'Send message'}</button>
      {message&&<p role="status" className={error?'error':'muted'}>{message}</p>}
    </form>
  </>;
}
