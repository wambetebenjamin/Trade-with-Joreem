import {pageMetadata} from '@/lib/metadata';
import Image from 'next/image';
import Link from 'next/link';
export const metadata=pageMetadata('Trading education resources','Ask about learning resources from Trade with Joreem.','/resources');
const covers=[
  {title:'Forex foundations',src:'/images/forex-mastery-cover.webp',alt:'Illustrative Forex Mastery cover artwork'},
  {title:'Trading psychology',src:'/images/trading-psychology-cover.webp',alt:'Illustrative Trading Psychology cover artwork'},
  {title:'Stocks and markets',src:'/images/stocks-learning-cover.webp',alt:'Illustrative Stocks from Zero cover artwork'},
];
export default function Resources(){return <><section className="hero"><div className="shell"><span className="eyebrow">Resources</span><h1>Learning materials</h1><p className="lead">Course materials and downloads are currently being set up. Register interest by email or WhatsApp.</p></div></section><section className="section shell"><div className="section-head"><h2>Topics we are preparing</h2><p>The artwork below is illustrative cover mockup material already in the project. It is not a claim that books or downloads are available.</p></div><div className="resource-covers">{covers.map(book=><article className="resource-cover" key={book.src}><Image src={book.src} alt={book.alt} width={480} height={700} sizes="(max-width: 780px) 70vw, 220px"/><h3>{book.title}</h3><p>Illustrative topic concept. No purchase or download is currently available.</p></article>)}</div><p className="notice" style={{marginTop:28}}>Resources, courses and member access are still being set up. Contact us to ask what is currently available. Do not send passwords, payment details or sensitive account information.</p><Link className="button" href="/contact">Contact Joreem</Link></section></>}
