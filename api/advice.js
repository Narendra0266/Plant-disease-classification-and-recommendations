import { readFileSync } from 'node:fs';
const labels=JSON.parse(readFileSync(new URL('../public/class_names.json',import.meta.url),'utf8'));
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Use POST.'});
 if(!process.env.NVIDIA_API_KEY)return res.status(503).json({error:'AI guidance is not configured.'});
 let body=req.body;if(typeof body==='string'){try{body=JSON.parse(body)}catch{return res.status(400).json({error:'Invalid request.'})}}
 if(!body||!labels.includes(body.label)||typeof body.score!=='number'||!Number.isFinite(body.score)||body.score<0||body.score>1)return res.status(400).json({error:'Invalid prediction.'});
 try{
  const response=await fetch('https://integrate.api.nvidia.com/v1/chat/completions',{
   method:'POST',headers:{Authorization:'Bearer '+process.env.NVIDIA_API_KEY,'Content-Type':'application/json'},
   signal:AbortSignal.timeout(45000),
   body:JSON.stringify({model:process.env.NVIDIA_MODEL||'nvidia/nemotron-3.5-lightning-30b-a3b',stream:false,max_tokens:2048,temperature:0.3,
    chat_template_kwargs:{enable_thinking:false},
    messages:[{role:'system',content:'Give cautious plant care guidance in very simple everyday English for farmers. Use short sentences and numbered steps. Headings on separate lines: What we found, What to look for, What to do today, How to protect the crop, When to get help. This is an unconfirmed image classification and may be wrong. For healthy plants focus on routine care. Avoid chemical doses, invented thresholds and promises of cure. Recommend local expert confirmation.'},
    {role:'user',content:JSON.stringify({label:body.label,score:body.score,notes:typeof body.notes==='string'?body.notes.slice(0,500):''})}]})
  });
  if(!response.ok)return res.status(502).json({error:response.status===401||response.status===403?'AI access could not be verified. The site owner should check NVIDIA API access.':response.status===429?'AI usage limit reached or service busy. Try again later.':'AI guidance is temporarily unavailable.'});
  const data=await response.json();const advice=data.choices?.[0]?.message?.content;
  if(typeof advice!=='string'||!advice.trim())return res.status(502).json({error:'AI guidance was empty. Try again later.'});
  return res.status(200).json({advice:advice.trim()});
 }catch{return res.status(502).json({error:'AI guidance is temporarily unavailable.'})}
}
