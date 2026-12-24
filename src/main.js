import './style.css';
import {installTranslations} from './i18n.js';
import {predict,focusMap} from './model.js';
const el=id=>document.getElementById(id);
const translateInterface=installTranslations();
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
const cropName=s=>s.split('_')[0].replace('EggPlant','Eggplant');
let photo,objectUrl,predictedIndex;
el('file').onchange=()=>{
 const f=el('file').files[0];englishCards=[];translationVersion++;el('language-status').textContent='';photo=null;predictedIndex=null;el('heatmap').hidden=true;el('focus').open=false;el('focus-status').textContent='';el('controls').hidden=true;el('result').hidden=true;el('preview').replaceChildren();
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
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const guideAliases={
 'Cercospora leaf spot (Gray leaf spot)':'Gray Leaf Spot(cercospora leaf spot)',
 'Downy Mildew':'Downy Mildow',
 'Yellow Leaf Curl Virus':'Tomato Yellow Leaf Curl Virus(TYLCV)',
 'mosaic virus':'Tomato Mosaic Virus',
 'Spider mites Two-spotted spider mite':'Spider-mites ,Two spotted Spider Mite'
};
function guideKey(s){return norm(s).replaceAll('healthy','healthy').replace(/^(eggplant|tomato|corn|rice|wheat|potato|cauliflower)/,'').replace(/disease$/,'')}
function findGuide(options,condition){
 const alias=guideAliases[condition]||condition;
 return options.find(g=>guideKey(g.Disease)===guideKey(alias))||null;
}
function card(parent,title,text){const d=document.createElement('div');d.className='card';const h=document.createElement('strong');h.textContent=title;d.append(h,document.createElement('br'),document.createTextNode(text||'No reference text available.'));parent.append(d)}
let englishCards=[],translationVersion=0;
function rememberEnglish(){
 englishCards=[...el('prediction').children,...el('advice').children,...el('alternatives').children].map(node=>({node,title:node.querySelector('strong').textContent,body:node.lastChild.textContent}));
}
async function applyLanguage(){
 const version=++translationVersion,language=el('language').value,status=el('language-status');
 currentLanguage=language;
 translateInterface(language);
 try{localStorage.setItem('plantcare-language',language);}catch{}
 if(!englishCards.length)return;
 if(language==='en'){
  for(const c of englishCards){c.node.querySelector('strong').textContent=c.title;c.node.lastChild.textContent=c.body;}
  status.textContent='';return;
 }
 status.textContent=message('translating');
 const cards=englishCards.slice(),texts=cards.flatMap(c=>[c.title,c.body]);
 try{
  const response=await fetch('/api/translate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({language,texts})});
  const data=await response.json();
  if(!response.ok||!Array.isArray(data.texts)||data.texts.length!==texts.length)throw Error();
  if(version!==translationVersion)return;
  cards.forEach((c,i)=>{c.node.querySelector('strong').textContent=data.texts[2*i];c.node.lastChild.textContent=data.texts[2*i+1];});
  status.textContent=({hi:'मशीन अनुवाद। उपचार की पुष्टि स्थानीय विशेषज्ञ से करें।',pa:'ਮਸ਼ੀਨੀ ਅਨੁਵਾਦ। ਇਲਾਜ ਦੀ ਪੁਸ਼ਟੀ ਸਥਾਨਕ ਮਾਹਰ ਤੋਂ ਕਰੋ।',es:'Traducción automática. Confirma el tratamiento con un experto local.'})[language];
 }catch{
  if(version!==translationVersion)return;
  for(const c of englishCards){c.node.querySelector('strong').textContent=c.title;c.node.lastChild.textContent=c.body;}
  status.textContent=message('failed');
 }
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
  const crop=cropName(ranked[0].label);
  const best=ranked[0];predictedIndex=labels.indexOf(best.label);el('heatmap').hidden=true;el('focus-status').textContent='';const condition=best.label.split('_').slice(1).join(' ').replaceAll('_',' ');
  el('prediction').replaceChildren();card(el('prediction'),'Likely plant: '+crop,'Possible condition: '+condition+'. Model score: '+(best.score*100).toFixed(1)+'%. This is an estimate.');
  el('advice').replaceChildren();el('alternatives').replaceChildren();
  ranked.slice(1,4).forEach(x=>card(el('alternatives'),x.label.replaceAll('_',' '),(x.score*100).toFixed(1)+'%'));
  let aiAvailable=false,aiMessage='AI guidance is currently unavailable.';
  try {
   const response=await fetch('/api/advice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({label:best.label,score:best.score,notes:el('notes').value.slice(0,500)})});
   const data=await response.json();
   if(response.ok&&data.advice){card(el('advice'),'AI guidance',data.advice);aiAvailable=true;} else if(data.error){aiMessage=data.error;}
  } catch {}
  if(!aiAvailable){
   card(el('advice'),'Reference guidance',aiMessage+' Showing the saved guide below.');
   const options=guides.filter(g=>norm(g.Plant)===norm(crop));
   const guide=findGuide(options,condition);
   if(guide){if(!condition.toLowerCase().includes('healthy'))card(el('advice'),'Symptoms',guide.Symptoms);card(el('advice'),'Prevention',guide['Recommendations(for prevention)']);card(el('advice'),'Care and treatment',guide['Recommendation(For cure and take care)']);}
   else card(el('advice'),'Reference guide','No matching guide found.');
   card(el('advice'),'Before treatment','Confirm the diagnosis and any treatment with a local agricultural expert and follow local product labels.');
  }
  rememberEnglish();el('result').hidden=false;el('status').textContent=message('complete');await applyLanguage();
 }catch(e){el('status').textContent=message('error')}
 finally{button.disabled=false}
};

el('generate-focus').onclick=async()=>{
 if(!photo||predictedIndex==null)return;
 const button=el('generate-focus');button.disabled=true;el('focus-status').textContent=message('generating');
 try{await focusMap(photo,predictedIndex,el('heatmap'));el('heatmap').hidden=false;el('focus-status').textContent=message('generated')}
 catch(e){el('focus-status').textContent='Could not generate focus map: '+e.message}
 finally{button.disabled=false}
};
