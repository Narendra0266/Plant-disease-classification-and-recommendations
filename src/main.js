import './style.css';
import {predict,focusMap} from './model.js';
const el=id=>document.getElementById(id);
const [labels,guides]=await Promise.all(['/class_names.json','/recommendations.json'].map(p=>fetch(p).then(r=>r.json())));
const cropName=s=>s.split('_')[0].replace('EggPlant','Eggplant');
const crops=[...new Set(labels.map(cropName))].sort();
for(const c of crops) el('crop').add(new Option(c,c));
let photo,objectUrl,predictedIndex;
el('file').onchange=()=>{
 const f=el('file').files[0];photo=null;predictedIndex=null;el('heatmap').hidden=true;el('focus').open=false;el('focus-status').textContent='';el('controls').hidden=true;el('result').hidden=true;el('preview').replaceChildren();
 if(objectUrl) URL.revokeObjectURL(objectUrl);
 if(!f)return;
 objectUrl=URL.createObjectURL(f);const im=new Image();im.alt='Uploaded leaf';im.onload=()=>{photo=im;el('controls').hidden=false;el('status').textContent=''};im.onerror=()=>el('status').textContent='Unable to open this image.';im.src=objectUrl;el('preview').append(im);
};
el('mode').onchange=()=>{el('context').hidden=el('mode').value!=='LLM Mode'};
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
function similarity(a,b){let row=Array(b.length+1).fill(0);for(const x of a){let next=[0];for(let j=0;j<b.length;j++)next.push(x===b[j]?row[j]+1:Math.max(row[j+1],next[j]));row=next}return row[b.length]/Math.max(a.length,b.length,1)}
function card(parent,title,text){const d=document.createElement('div');d.className='card';const h=document.createElement('strong');h.textContent=title;d.append(h,document.createElement('br'),document.createTextNode(text||'No reference text available.'));parent.append(d)}
el('analyze').onclick=async()=>{
 if(!photo)return;const button=el('analyze');button.disabled=true;el('status').textContent='Analyzing the leaf. The first download may take a moment…';el('result').hidden=true;
 try{
  const scores=await predict(photo),crop=el('crop').value;
  const ranked=labels.map((label,i)=>({label,score:scores[i]})).filter(x=>cropName(x.label)===crop).sort((a,b)=>b.score-a.score);
  const best=ranked[0];predictedIndex=labels.indexOf(best.label);el('heatmap').hidden=true;el('focus-status').textContent='';const condition=best.label.split('_').slice(1).join(' ').replaceAll('_',' ');
  el('prediction').replaceChildren();card(el('prediction'),crop+' · '+condition,'Model score '+(best.score*100).toFixed(1)+'%');
  el('advice').replaceChildren();el('alternatives').replaceChildren();
  ranked.slice(1,4).forEach(x=>card(el('alternatives'),x.label.replaceAll('_',' '),(x.score*100).toFixed(1)+'%'));
  if(el('mode').value==='Standard Advice'){
   const options=guides.filter(g=>norm(g.Plant)===norm(crop));
   const guide=options.sort((a,b)=>similarity(norm(condition),norm(b.Disease))-similarity(norm(condition),norm(a.Disease)))[0];
   if(guide){if(!condition.toLowerCase().includes('healthy'))card(el('advice'),'Symptoms',guide.Symptoms);card(el('advice'),'Prevention',guide['Recommendations(for prevention)']);card(el('advice'),'Care and treatment',guide['Recommendation(For cure and take care)']);}
   else card(el('advice'),'Reference guide','No matching guide found.');
   card(el('advice'),'Before treatment','Confirm the diagnosis and any treatment with a local agricultural expert and follow local product labels.');
  }else{
   el('advice').append(document.createTextNode('AI guidance sends the predicted class, score and optional notes to OpenAI.'));
   const response=await fetch('/api/advice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({label:best.label,score:best.score,notes:el('notes').value.slice(0,500)})});
   const data=await response.json();card(el('advice'),'AI guidance',response.ok?data.advice:data.error||'AI guidance is unavailable.');
  }
  el('result').hidden=false;el('status').textContent='Analysis complete.';
 }catch(e){el('status').textContent='Could not analyze the image. Please try again. '+e.message}
 finally{button.disabled=false}
};

el('generate-focus').onclick=async()=>{
 if(!photo||predictedIndex==null)return;
 const button=el('generate-focus');button.disabled=true;el('focus-status').textContent='Generating focus map…';
 try{await focusMap(photo,predictedIndex,el('heatmap'));el('heatmap').hidden=false;el('focus-status').textContent='Focus map generated.'}
 catch(e){el('focus-status').textContent='Could not generate focus map: '+e.message}
 finally{button.disabled=false}
};
