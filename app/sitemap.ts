import type {MetadataRoute} from 'next';
import {SITE_URL} from '@/lib/site';
export default function sitemap():MetadataRoute.Sitemap{return['','/about','/courses','/mentorship','/resources','/risk-disclosure','/contact','/privacy','/terms'].map(path=>({url:`${SITE_URL}${path}`,lastModified:new Date('2026-10-21'),changeFrequency:path===''?'weekly':'monthly',priority:path===''?1:0.7}))}
