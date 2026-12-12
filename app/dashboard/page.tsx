import type {Metadata} from 'next';
import Link from 'next/link';
export const metadata:Metadata={title:'Member access setup',robots:{index:false,follow:false}};
export default function Dashboard(){return <section className="section shell"><span className="eyebrow">Member area</span><h1>Member access is being set up</h1><p className="notice">Private lessons, journals and downloads are not available here yet. Do not submit private trading notes or account information through this site.</p><p>Contact the team to ask about current learning options.</p><div className="actions"><Link className="button" href="/contact">Contact Joreem</Link><Link className="button secondary" href="/courses">View course topics</Link></div></section>}
