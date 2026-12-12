import {pageMetadata} from '@/lib/metadata';
import Link from 'next/link';
export const metadata=pageMetadata('Trading education resources','Ask about learning resources from Trade with Joreem.','/resources');
export default function Resources(){return <><section className="hero"><div className="shell"><span className="eyebrow">Resources</span><h1>Learning materials</h1><p className="lead">Course materials and downloads are currently being set up. Register interest by email or WhatsApp.</p></div></section><section className="section shell"><h2>Need a resource?</h2><p>Contact us to ask what is currently available. Do not send passwords, payment details or sensitive account information.</p><Link className="button" href="/contact">Contact Joreem</Link></section></>}
