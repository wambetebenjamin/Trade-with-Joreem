import type {Metadata} from 'next';
import Link from 'next/link';
export const metadata:Metadata={title:'Member access',robots:{index:false,follow:false}};
export default function Login(){return <section className="section shell"><span className="eyebrow">Member access</span><h1>Member access is being set up</h1><p className="notice">Private member sign-in and course delivery are not available yet. Register interest by email or WhatsApp.</p><div className="actions"><a className="button" href="mailto:hello@tradewithjoreem.com">Email Joreem</a><a className="button secondary" href="https://wa.me/256756434145" rel="noopener noreferrer">WhatsApp</a></div><p><Link href="/">Back to home</Link></p></section>}
