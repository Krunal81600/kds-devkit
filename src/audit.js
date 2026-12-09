export function inspect(html, headers, base) {
 const links = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi)].map(m=>{try{return new URL(m[1],base)}catch{return null}}).filter(u=>u && ['http:','https:'].includes(u.protocol));
 return {title: html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1].trim() || null, descriptionPresent: /<meta\b[^>]*\bname\s*=\s*["']description["']/i.test(html), securityHeaders: Object.fromEntries(['content-security-policy','strict-transport-security','x-content-type-options','referrer-policy'].map(k=>[k,headers.get(k)])), links:[...new Set(links.map(u=>{u.hash='';return u.href}))]};
}
export async function audit(url,{timeout=10000,checkLinks=false,limit=20}={}) {
 const target=new URL(url); if(!['http:','https:'].includes(target.protocol)||target.username||target.password) throw Error('Use an HTTP(S) URL without credentials');
 const start=performance.now(); const response=await fetch(target,{signal:AbortSignal.timeout(timeout)}); const elapsedMs=Math.round(performance.now()-start);
 const reader=response.body?.getReader(); let bytes=0; const chunks=[]; if(reader){try{while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.length;if(bytes>2_000_000)throw Error('Response exceeds 2 MB');chunks.push(value)}}finally{await reader.cancel()}}
 const html=Buffer.concat(chunks).toString('utf8'); const result={url:response.url,status:response.status,elapsedMs,...inspect(html,response.headers,response.url)};
 if(checkLinks){result.linkChecks=[]; for(const link of result.links.filter(l=>new URL(l).origin===new URL(response.url).origin).slice(0,limit)){try{const r=await fetch(link,{method:'HEAD',redirect:'manual',signal:AbortSignal.timeout(timeout)});result.linkChecks.push({url:link,status:r.status})}catch(e){result.linkChecks.push({url:link,error:e.message})}}}
 return result;
}
