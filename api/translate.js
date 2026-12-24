export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Use POST.'});
 if(!process.env.NVIDIA_API_KEY)return res.status(503).json({error:'Translation unavailable.'});
 let body=req.body;if(typeof body==='string'){try{body=JSON.parse(body)}catch{return res.status(400).json({error:'Invalid request.'})}}
 const languages={hi:'Hindi',pa:'Punjabi in Gurmukhi script',es:'Spanish'};
 if(!body||!Object.hasOwn(languages,body.language)||!Array.isArray(body.texts)||body.texts.length>12||!body.texts.every(t=>typeof t==='string'&&t.length<=5000))return res.status(400).json({error:'Invalid request.'});
 try{
  async function translate(text){
   if(!text.trim())return text;
   const r=await fetch('https://integrate.api.nvidia.com/v1/chat/completions',{
    method:'POST',headers:{Authorization:'Bearer '+process.env.NVIDIA_API_KEY,'Content-Type':'application/json'},signal:AbortSignal.timeout(50000),
    body:JSON.stringify({model:process.env.NVIDIA_MODEL||'nvidia/nemotron-3.5-lightning-30b-a3b',stream:false,max_tokens:4096,temperature:0.1,chat_template_kwargs:{enable_thinking:false},messages:[
     {role:'system',content:'Translate the supplied text into simple everyday '+languages[body.language]+' for farmers. Preserve meaning, uncertainty, numbers, headings and list structure. Do not add advice. Return only the translated text.'},
     {role:'user',content:text}]})
   });
   if(!r.ok)throw Error();
   const data=await r.json(),result=data.choices?.[0]?.message?.content;
   if(typeof result!=='string'||!result.trim())throw Error();
   return result.trim();
  }
  const translated=[];
  for(let i=0;i<body.texts.length;i+=3)translated.push(...await Promise.all(body.texts.slice(i,i+3).map(translate)));
  return res.status(200).json({texts:translated});
 }catch{return res.status(502).json({error:'Translation unavailable. Please try again.'})}
}
