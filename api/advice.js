import { readFileSync } from 'node:fs';
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Use POST.'});
 if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:'LLM Mode needs an OpenAI API key configured in Vercel Environment Variables. Standard Advice is available now.'});
 let body=req.body;if(typeof body==='string'){try{body=JSON.parse(body)}catch{return res.status(400).json({error:'Invalid request.'})}}
 const labels=JSON.parse(readFileSync(new URL('../public/class_names.json',import.meta.url),'utf8'));
 if(!body||!labels.includes(body.label)||typeof body.score!=='number'||body.score<0||body.score>1||!Number.isFinite(body.score))return res.status(400).json({error:'Invalid prediction.'});
 try{
  const r=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',instructions:'Write in very simple everyday English for a farmer with limited reading experience. Use short sentences, common words and numbered steps. Explain any necessary technical words. Use these headings on separate lines: What we found, What to look for, What to do today, How to protect the crop, When to get help. Include practical safe steps and explain that the image result may be wrong. For healthy classes focus on routine care. Avoid chemical doses, invented thresholds and promises of cure. Recommend local expert confirmation.',input:JSON.stringify({label:body.label,score:body.score,notes:typeof body.notes==='string'?body.notes.slice(0,500):''}),max_output_tokens:500})});
  if(!r.ok){
   const failure=await r.json().catch(()=>({}));
   const code=failure.error?.code;
   const message=r.status===401?'AI access could not be verified. The site owner should check the API key.':
    code==='insufficient_quota'?'AI usage limit reached. The site owner should check API billing.':
    r.status===429?'AI is busy or its usage limit was reached. Try again later.':
    'AI guidance is temporarily unavailable. Try again later.';
   return res.status(502).json({error:message});
  }
  const data=await r.json();const advice=(data.output||[]).filter(x=>x.type==='message').flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n');
  if(!advice)throw Error('empty');return res.status(200).json({advice});
 }catch{return res.status(502).json({error:'AI guidance is temporarily unavailable.'})}
}
