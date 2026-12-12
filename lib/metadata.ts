import type {Metadata} from 'next';
export function pageMetadata(title:string,description:string,path:string):Metadata{return{title,description,alternates:{canonical:path},openGraph:{title:`${title} | Trade with Joreem`,description,type:'website',url:path,siteName:'Trade with Joreem'},twitter:{card:'summary',title:`${title} | Trade with Joreem`,description}}}
