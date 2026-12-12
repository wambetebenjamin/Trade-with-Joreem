'use client';
import {useSyncExternalStore} from 'react';
const KEY='trade-joreem-cookie-consent';
const EVENT='trade-joreem-cookie-consent-change';
function subscribe(callback:()=>void){if(typeof window==='undefined')return()=>{};window.addEventListener(EVENT,callback);window.addEventListener('storage',callback);return()=>{window.removeEventListener(EVENT,callback);window.removeEventListener('storage',callback)}}
function getSnapshot(){try{return localStorage.getItem(KEY)==='dismissed'}catch{return false}}
function getServerSnapshot(){return false}
export function ConsentBanner(){
  const dismissed=useSyncExternalStore(subscribe,getSnapshot,getServerSnapshot);
  function save(){try{localStorage.setItem(KEY,'dismissed')}catch{}window.dispatchEvent(new Event(EVENT))}
  if(dismissed)return <button className="consent-reopen" onClick={()=>{try{localStorage.removeItem(KEY)}catch{}window.dispatchEvent(new Event(EVENT))}} aria-label="View cookie notice">Privacy</button>;
  return <aside className="consent" role="status" aria-label="Cookie notice"><p>This site stores a local preference for this notice. <a href="/privacy">Privacy policy</a></p><button className="button small secondary" onClick={save}>Dismiss</button></aside>;
}
