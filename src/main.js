import './style.css';
import {installTranslations} from './i18n.js';
import {predict,focusMap} from './model.js';
import {localResult,installTools} from './support.js';
const el=id=>document.getElementById(id);
const translateInterface=installTranslations();
installTools();
function savedLanguage(){
 try{const saved=localStorage.getItem('plantcare-language');if(['en','hi','pa','es'].includes(saved))return saved;}catch{}
 return 'en';
}
let currentLanguage=savedLanguage();
el('language').value=currentLanguage;
translateInterface(currentLanguage);
// Keep the language control usable even while reference data is loading.
let referenceData;
function loadReferenceData(){
 if(!referenceData) referenceData=Promise.all(['/class_names.json','/recommendations.json'].map(p=>fetch(p).then(r=>{if(!r.ok)throw Error('Reference data unavailable');return r.json()}))).catch(e=>{referenceData=null;throw e});
 return referenceData;
}
let photo,objectUrl,predictedIndex;
el('file').onchange=()=>{
 const f=el('file').files[0];lastResult=null;aiText='';window.speechSynthesis?.cancel();el('stop-reading').hidden=true;el('language-status').textContent='';photo=null;predictedIndex=null;el('heatmap').hidden=true;el('focus').open=false;el('focus-status').textContent='';el('controls').hidden=true;el('result').hidden=true;el('preview').replaceChildren();
 if(objectUrl) URL.revokeObjectURL(objectUrl);
 if(!f)return;
 objectUrl=URL.createObjectURL(f);const im=new Image();im.alt='Uploaded leaf';im.onload=()=>{photo=im;el('controls').hidden=false;el('status').textContent=''};im.onerror=()=>el('status').textContent=message('invalid');im.src=objectUrl;el('preview').append(im);
};
const ui={
 en:{analyzing:'Analyzing the leaf. The first download may take a moment…',complete:'Analysis complete.',focus:'Generate focus map',generating:'Generating focus map…',generated:'Focus map generated.',error:'Could not analyze the image. Please try again.',invalid:'Could not open the image.',translating:'Translating…',failed:'Result translation unavailable. Showing results in English. Try selecting the language again.'},
 hi:{analyzing:'पत्ती की जाँच हो रही है। पहली बार थोड़ा समय लग सकता है…',complete:'जाँच पूरी हुई।',focus:'ध्यान का नक्शा बनाएं',generating:'नक्शा बन रहा है…',generated:'नक्शा तैयार है।',error:'तस्वीर की जाँच नहीं हो सकी। फिर कोशिश करें।',invalid:'तस्वीर नहीं खुल सकी।',translating:'अनुवाद हो रहा है…',failed:'अनुवाद उपलब्ध नहीं है। परिणाम अंग्रेज़ी में हैं। फिर कोशिश करें।'},
 pa:{analyzing:'ਪੱਤੇ ਦੀ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ…',complete:'ਜਾਂਚ ਪੂਰੀ ਹੋਈ।',focus:'ਧਿਆਨ ਦਾ ਨਕਸ਼ਾ ਬਣਾਓ',generating:'ਨਕਸ਼ਾ ਬਣ ਰਿਹਾ ਹੈ…',generated:'ਨਕਸ਼ਾ ਤਿਆਰ ਹੈ।',error:'ਤਸਵੀਰ ਦੀ ਜਾਂਚ ਨਹੀਂ ਹੋ ਸਕੀ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',invalid:'ਤਸਵੀਰ ਨਹੀਂ ਖੁੱਲ੍ਹੀ।',translating:'ਅਨੁਵਾਦ ਹੋ ਰਿਹਾ ਹੈ…',failed:'ਅਨੁਵਾਦ ਉਪਲਬਧ ਨਹੀਂ। ਨਤੀਜੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹਨ।'},
 es:{analyzing:'Analizando la hoja…',complete:'Análisis completo.',focus:'Generar mapa',generating:'Generando mapa…',generated:'Mapa generado.',error:'No se pudo analizar la imagen. Inténtalo de nuevo.',invalid:'No se pudo abrir la imagen.',translating:'Traduciendo…',failed:'Traducción no disponible. Los resultados están en inglés.'}
};
const message=key=>ui[el('language').value]?.[key]||ui.en[key];
function card(parent,title,text){const d=document.createElement('div');d.className='card';const h=document.createElement('strong');h.textContent=title;d.append(h,document.createElement('br'),document.createTextNode(text||'No reference text available.'));parent.append(d)}
let lastResult=null, aiText='';
function renderResult(){
 if(!lastResult)return;
 const lang=currentLanguage, r=localResult(lang,lastResult.index,lastResult.label);
 el('prediction').replaceChildren();
 card(el('prediction'),r.title,r.body+' ('+(lastResult.score*100).toFixed(1)+'%)');
 el('advice').replaceChildren();
 for(const [title,body] of r.guidance)card(el('advice'),title,body);
 if(aiText){card(el('advice'),'AI guidance',aiText);el('language-status').textContent='AI guidance is in English.';}
 else el('language-status').textContent='';
 el('alternatives').replaceChildren();
 for(const x of lastResult.alternatives){const t=localResult(lang,x.index,x.label);card(el('alternatives'),t.title,t.body.split('. ')[0]+' ('+(x.score*100).toFixed(1)+'%)');}
}
async function applyLanguage(){
 currentLanguage=el('language').value;
 translateInterface(currentLanguage);
 try{localStorage.setItem('plantcare-language',currentLanguage);}catch{}
 renderResult();
}
el('language').onchange=applyLanguage;
// Browsers may restore form controls after the initial script runs.
function syncLanguageControl(){el('language').value=currentLanguage;}
window.addEventListener('pageshow',()=>{syncLanguageControl();setTimeout(syncLanguageControl,0);});
if(document.readyState==='complete')setTimeout(syncLanguageControl,0);
el('analyze').onclick=async()=>{
 if(!photo)return;const button=el('analyze');button.disabled=true;el('status').textContent=message('analyzing');el('result').hidden=true;
 try{
  const [labels,guides]=await loadReferenceData();
  const scores=await predict(photo);
  const ranked=labels.map((label,i)=>({label,score:scores[i]})).sort((a,b)=>b.score-a.score);
  const best=ranked[0];predictedIndex=labels.indexOf(best.label);el('heatmap').hidden=true;el('focus-status').textContent='';const condition=best.label.split('_').slice(1).join(' ').replaceAll('_',' ');
  lastResult={index:predictedIndex,label:best.label,score:best.score,alternatives:ranked.slice(1,4).map(x=>({...x,index:labels.indexOf(x.label)}))};
  aiText='';renderResult();el('result').hidden=false;el('status').textContent=message('complete');
  if(el('ai-consent').checked){
   const active=lastResult;
   try{
    const response=await fetch('/api/advice',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(50000),body:JSON.stringify({label:best.label,score:best.score,notes:el('notes').value.slice(0,500)})});
    const data=await response.json();
    if(active===lastResult&&response.ok&&typeof data.advice==='string'){aiText=data.advice;renderResult();}
   if(active===lastResult&&!aiText)el('language-status').textContent='AI guidance unavailable. Local guidance is shown.';
   }catch{if(active===lastResult)el('language-status').textContent='AI guidance unavailable. Local guidance is shown.';}
  }
 }catch(e){console.error(e);el('status').textContent=message('error')}
 finally{button.disabled=false}
};

el('generate-focus').onclick=async()=>{
 if(!photo||predictedIndex==null)return;
 const button=el('generate-focus');button.disabled=true;el('focus-status').textContent=message('generating');
 try{await focusMap(photo,predictedIndex,el('heatmap'));el('heatmap').hidden=false;el('focus-status').textContent=message('generated')}
 catch(e){el('focus-status').textContent='Could not generate focus map: '+e.message}
 finally{button.disabled=false}
};
