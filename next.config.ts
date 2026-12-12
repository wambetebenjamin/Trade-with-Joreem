import type { NextConfig } from 'next';
const securityHeaders=[
  {key:'X-Content-Type-Options',value:'nosniff'},
  {key:'X-Frame-Options',value:'DENY'},
  {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
  {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},
  {key:'Content-Security-Policy',value:"frame-ancestors 'none'"},
  {key:'Strict-Transport-Security',value:'max-age=31536000; includeSubDomains'},
];
const config:NextConfig={
  images:{remotePatterns:[{protocol:'https',hostname:'images.pexels.com'}]},
  async headers(){return [{source:'/:path*',headers:securityHeaders}]},
  outputFileTracingIncludes:{'/*':['./dist/index.html']},
  async redirects(){return [
    ...['mentorship','bookstore','about','contact','terms','risk','privacy','login','member'].map((p)=>({source:`/${p}.html`,destination:p==='member'?'/dashboard':`/${p}`,permanent:true})),
    {source:'/member',destination:'/dashboard',permanent:true},
    {source:'/index.html',destination:'/',permanent:true},{source:'/thank-you.html',destination:'/contact',permanent:true},{source:'/404.html',destination:'/',permanent:false}
  ]}
};
export default config;
