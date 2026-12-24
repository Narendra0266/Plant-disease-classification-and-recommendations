export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Use POST.'});
 if(!process.env.NVIDIA_API_KEY)return res.status(503).json({error:'Translation unavailable.'});
 let body=req.body;if(typeof body==='string'){try{body=JSON.parse(body)}catch{return res.status(400).json({error:'Invalid request.'})}}
 const languages={hi:'Hindi',pa:'Punjabi in Gurmukhi script',es:'Spanish'};
 if(!body||!Object.hasOwn(languages,body.language)||!Array.isArray(body.texts)||body.texts.length>12||!body.texts.every(t=>typeof t==='string'&&t.length<=5000))return res.status(400).json({error:'Invalid request.'});
 try{
  const separator='\n---PLANTCARE-SECTION---\n';
  const r=await fetch('https://integrate.api.nvidia.com/v1/chat/completions',{
   method:'POST',headers:{Authorization:'Bearer '+process.env.NVIDIA_API_KEY,'Content-Type':'application/json'},signal:AbortSignal.timeout(75000),
   body:JSON.stringify({model:process.env.NVIDIA_MODEL||'nvidia/nemotron-3.5-lightning-30b-a3b',stream:false,max_tokens:4096,temperature:0.1,chat_template_kwargs:{enable_thinking:false},messages:[
    {role:'system',content:'You are a professional translator. Translate ALL English text into '+languages[body.language]+'. '+(body.language==='hi'?'Write exclusively in Devanagari script, including headings and crop names. Example: Likely plant: Cauliflower becomes संभावित पौधा: फूलगोभी. Never use Roman Hindi. ':body.language==='pa'?'Write in Gurmukhi script, including headings and crop names. ':'Write in Spanish. ')+'Preserve meaning, uncertainty, numbers and lists. Keep the exact separator ---PLANTCARE-SECTION--- between sections. Return translated sections only.'},
    {role:'user',content:body.texts.map(t=>t||' ').join(separator)}]})
  });
  if(!r.ok)throw Error();
  const data=await r.json(),raw=data.choices?.[0]?.message?.content;
  if(typeof raw!=='string')throw Error();
  const translated=raw.split('---PLANTCARE-SECTION---').map(t=>t.trim());
  if(translated.length!==body.texts.length||translated.some((t,i)=>!t&&body.texts[i].trim()))throw Error();
  if(body.language==='hi'&&translated.some(t=>/[a-zA-Z]{3,}/.test(t)||!/[\u0900-\u097F]/.test(t)))throw Error();
  if(body.language==='pa'&&translated.some(t=>/[a-zA-Z]{3,}/.test(t)||!/[\u0A00-\u0A7F]/.test(t)))throw Error();
  return res.status(200).json({texts:translated});
 }catch{return res.status(502).json({error:'Translation unavailable. Please try again.'})}
}
