const languages=['en','hi','pa','es'];
const crops=['Cauliflower','Corn','EggPlant','Potato','Rice','Tomato','Wheat'];
const cropNames={
 en:crops,
 hi:['फूलगोभी','मक्का','बैंगन','आलू','धान','टमाटर','गेहूँ'],
 pa:['ਫੁੱਲਗੋਭੀ','ਮੱਕੀ','ਬੈਂਗਣ','ਆਲੂ','ਝੋਨਾ','ਟਮਾਟਰ','ਕਣਕ'],
 es:['Coliflor','Maíz','Berenjena','Papa','Arroz','Tomate','Trigo']
};
// Disease names follow the trained class order. Keep this list aligned with class_names.json.
const conditions={
 en:['Bacterial spot rot','Black rot','Downy mildew','Healthy','Cercospora leaf spot','Common rust','Northern leaf blight','Healthy','Healthy leaf','Insect pest disease','Leaf spot','Mosaic virus','Small leaf disease','White mold','Wilt','Early blight','Late blight','Healthy','Bacterial leaf blight','Brown spot','Healthy','Leaf smut','Bacterial spot','Early blight','Late blight','Leaf mold','Septoria leaf spot','Two-spotted spider mite','Yellow leaf curl virus','Target spot','Healthy','Mosaic virus','Brown rust','Healthy','Yellow rust'],
 hi:['जीवाणु धब्बा सड़न','काली सड़न','रोमिल फफूंदी','स्वस्थ','सर्कोस्पोरा पत्ती धब्बा','सामान्य रतुआ','उत्तरी पत्ती झुलसा','स्वस्थ','स्वस्थ पत्ती','कीट रोग','पत्ती धब्बा','मोज़ेक वायरस','छोटी पत्ती रोग','सफेद फफूंद','मुरझान','अगेती झुलसा','पछेती झुलसा','स्वस्थ','जीवाणु पत्ती झुलसा','भूरा धब्बा','स्वस्थ','पत्ती कंडुआ','जीवाणु धब्बा','अगेती झुलसा','पछेती झुलसा','पत्ती फफूंद','सेप्टोरिया पत्ती धब्बा','दो धब्बों वाला मकड़ी घुन','पीली पत्ती मुड़ने का वायरस','गोलाकार धब्बा','स्वस्थ','मोज़ेक वायरस','भूरा रतुआ','स्वस्थ','पीला रतुआ'],
 pa:['ਜੀਵਾਣੂ ਧੱਬਾ ਸੜਨ','ਕਾਲੀ ਸੜਨ','ਧੂੜੀ ਫਫੂੰਦੀ','ਤੰਦਰੁਸਤ','ਸਰਕੋਸਪੋਰਾ ਪੱਤਾ ਧੱਬਾ','ਆਮ ਰਤੂਆ','ਉੱਤਰੀ ਪੱਤਾ ਝੁਲਸ','ਤੰਦਰੁਸਤ','ਤੰਦਰੁਸਤ ਪੱਤਾ','ਕੀੜੇ ਦਾ ਰੋਗ','ਪੱਤਾ ਧੱਬਾ','ਮੋਜ਼ੇਕ ਵਾਇਰਸ','ਛੋਟਾ ਪੱਤਾ ਰੋਗ','ਚਿੱਟੀ ਫਫੂੰਦੀ','ਮੁਰਝਾਉਣਾ','ਅਗੇਤਾ ਝੁਲਸ','ਪਛੇਤਾ ਝੁਲਸ','ਤੰਦਰੁਸਤ','ਜੀਵਾਣੂ ਪੱਤਾ ਝੁਲਸ','ਭੂਰਾ ਧੱਬਾ','ਤੰਦਰੁਸਤ','ਪੱਤਾ ਕੰਗੀ','ਜੀਵਾਣੂ ਧੱਬਾ','ਅਗੇਤਾ ਝੁਲਸ','ਪਛੇਤਾ ਝੁਲਸ','ਪੱਤਾ ਫਫੂੰਦੀ','ਸੈਪਟੋਰੀਆ ਪੱਤਾ ਧੱਬਾ','ਦੋ ਧੱਬਿਆਂ ਵਾਲਾ ਮੱਕੜੀ ਘੁਣ','ਪੀਲਾ ਪੱਤਾ ਮੁੜਨ ਦਾ ਵਾਇਰਸ','ਗੋਲ ਧੱਬਾ','ਤੰਦਰੁਸਤ','ਮੋਜ਼ੇਕ ਵਾਇਰਸ','ਭੂਰਾ ਰਤੂਆ','ਤੰਦਰੁਸਤ','ਪੀਲਾ ਰਤੂਆ'],
 es:['Podredumbre bacteriana','Podredumbre negra','Mildiu velloso','Sana','Mancha de cercospora','Roya común','Tizón norteño','Sana','Hoja sana','Enfermedad por insectos','Mancha foliar','Virus del mosaico','Hoja pequeña','Moho blanco','Marchitez','Tizón temprano','Tizón tardío','Sana','Tizón bacteriano','Mancha marrón','Sana','Carbón de hoja','Mancha bacteriana','Tizón temprano','Tizón tardío','Moho foliar','Mancha de septoria','Araña roja de dos manchas','Virus del rizado amarillo','Mancha de diana','Sana','Virus del mosaico','Roya marrón','Sana','Roya amarilla']
};
const copy={
 en:['Likely plant','Possible condition','Model score','This is an estimate. Even a high score can be wrong.','What to look for','Check several leaves for spots, unusual color, holes or wilting. Compare affected and healthy plants.','What to do today','Keep a record of affected plants. Water the soil at the base and clean tools between plants.','Protect the crop','Avoid handling wet plants. Ask a local agricultural expert to confirm the cause before choosing treatment. Follow product labels.','No disease is suggested. Keep checking the crop regularly.','Other possible classes','Reference guidance','Read results aloud','Stop reading','Share prediction and notes with NVIDIA','Offline use','Save the model and guides on this device for use without internet. The model download is about 19 MB. AI guidance requires internet.','Save for offline use','Saving for offline use…','Saved for offline use.','Could not save. Check your connection and device storage.','Speech is unavailable on this device.'],
 hi:['संभावित पौधा','संभावित बीमारी','मॉडल का स्कोर','यह एक अनुमान है। ऊँचा स्कोर भी गलत हो सकता है।','क्या देखें','कई पत्तियों पर धब्बे, बदला रंग, छेद या मुरझाना देखें। स्वस्थ पौधों से तुलना करें।','आज क्या करें','प्रभावित पौधों का रिकॉर्ड रखें। जड़ों के पास पानी दें और औजार साफ करें।','फसल की रक्षा करें','गीले पौधों को छूने से बचें। उपचार से पहले स्थानीय कृषि विशेषज्ञ से कारण की पुष्टि करें। उत्पाद का लेबल पढ़ें।','बीमारी का संकेत नहीं मिला। नियमित जाँच करते रहें।','अन्य संभावित वर्ग','संदर्भ सलाह','परिणाम सुनें','सुनना बंद करें','अनुमान और जानकारी NVIDIA को भेजें','ऑफलाइन उपयोग','बिना इंटरनेट उपयोग के लिए मॉडल और जानकारी सहेजें। मॉडल लगभग 19 MB है। AI सलाह के लिए इंटरनेट चाहिए।','ऑफलाइन के लिए सहेजें','सहेज रहे हैं…','ऑफलाइन उपयोग के लिए सहेज लिया।','सहेज नहीं सके। इंटरनेट और जगह जाँचें।','इस उपकरण पर आवाज उपलब्ध नहीं है।'],
 pa:['ਸੰਭਾਵਿਤ ਪੌਦਾ','ਸੰਭਾਵਿਤ ਬਿਮਾਰੀ','ਮਾਡਲ ਸਕੋਰ','ਇਹ ਅੰਦਾਜ਼ਾ ਹੈ। ਉੱਚਾ ਸਕੋਰ ਵੀ ਗਲਤ ਹੋ ਸਕਦਾ ਹੈ।','ਕੀ ਵੇਖਣਾ ਹੈ','ਕਈ ਪੱਤਿਆਂ ਉੱਤੇ ਧੱਬੇ, ਬਦਲਿਆ ਰੰਗ, ਛੇਕ ਜਾਂ ਮੁਰਝਾਉਣਾ ਵੇਖੋ। ਤੰਦਰੁਸਤ ਪੌਦਿਆਂ ਨਾਲ ਤੁਲਨਾ ਕਰੋ।','ਅੱਜ ਕੀ ਕਰੀਏ','ਪ੍ਰਭਾਵਿਤ ਪੌਦਿਆਂ ਦਾ ਰਿਕਾਰਡ ਰੱਖੋ। ਜੜ੍ਹਾਂ ਕੋਲ ਪਾਣੀ ਦਿਓ ਅਤੇ ਔਜ਼ਾਰ ਸਾਫ਼ ਕਰੋ।','ਫਸਲ ਦੀ ਰੱਖਿਆ','ਗਿੱਲੇ ਪੌਦਿਆਂ ਨੂੰ ਛੂਹਣ ਤੋਂ ਬਚੋ। ਇਲਾਜ ਤੋਂ ਪਹਿਲਾਂ ਸਥਾਨਕ ਖੇਤੀ ਮਾਹਰ ਤੋਂ ਕਾਰਨ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ। ਲੇਬਲ ਪੜ੍ਹੋ।','ਬਿਮਾਰੀ ਦਾ ਸੰਕੇਤ ਨਹੀਂ ਮਿਲਿਆ। ਨਿਯਮਿਤ ਜਾਂਚ ਕਰੋ।','ਹੋਰ ਸੰਭਾਵਿਤ ਵਰਗ','ਸੰਭਾਲ ਦੀ ਸਲਾਹ','ਨਤੀਜੇ ਸੁਣੋ','ਸੁਣਨਾ ਬੰਦ ਕਰੋ','ਅੰਦਾਜ਼ਾ ਅਤੇ ਜਾਣਕਾਰੀ NVIDIA ਨੂੰ ਭੇਜੋ','ਆਫਲਾਈਨ ਵਰਤੋਂ','ਬਿਨਾਂ ਇੰਟਰਨੈੱਟ ਵਰਤੋਂ ਲਈ ਮਾਡਲ ਅਤੇ ਜਾਣਕਾਰੀ ਸੰਭਾਲੋ। ਮਾਡਲ ਲਗਭਗ 19 MB ਹੈ। AI ਸਲਾਹ ਲਈ ਇੰਟਰਨੈੱਟ ਚਾਹੀਦਾ ਹੈ।','ਆਫਲਾਈਨ ਲਈ ਸੰਭਾਲੋ','ਸੰਭਾਲ ਰਹੇ ਹਾਂ…','ਆਫਲਾਈਨ ਲਈ ਸੰਭਾਲਿਆ ਗਿਆ।','ਸੰਭਾਲ ਨਹੀਂ ਸਕੇ। ਇੰਟਰਨੈੱਟ ਅਤੇ ਥਾਂ ਜਾਂਚੋ।','ਇਸ ਜੰਤਰ ਉੱਤੇ ਆਵਾਜ਼ ਉਪਲਬਧ ਨਹੀਂ।'],
 es:['Planta probable','Posible enfermedad','Puntuación','Es una estimación. Una puntuación alta puede ser errónea.','Qué observar','Revisa varias hojas por manchas, cambios de color, agujeros o marchitez. Compara con plantas sanas.','Qué hacer hoy','Registra las plantas afectadas. Riega la tierra y limpia las herramientas.','Protege el cultivo','Evita tocar plantas mojadas. Confirma la causa con un experto local antes del tratamiento. Sigue la etiqueta.','No se sugiere enfermedad. Sigue revisando el cultivo.','Otras clases posibles','Guía de referencia','Leer resultados','Detener lectura','Compartir predicción y notas con NVIDIA','Uso sin conexión','Guarda el modelo y las guías en este dispositivo. El modelo ocupa unos 19 MB. La IA requiere internet.','Guardar sin conexión','Guardando…','Guardado para uso sin conexión.','No se pudo guardar. Revisa la conexión y el espacio.','La voz no está disponible en este dispositivo.']
};
export function words(lang){return copy[lang]||copy.en}
export function localResult(lang,index,label){
 const w=words(lang), c=crops.indexOf(label.split('_')[0]);
 return {title:w[0]+': '+((cropNames[lang]||cropNames.en)[c]||label.split('_')[0]),body:w[1]+': '+(conditions[lang]?.[index]||conditions.en[index])+'. '+w[3],guidance: index!=null&&/^healthy$/i.test(conditions.en[index])?[[w[12],w[10]]]:[[w[4],w[5]],[w[6],w[7]],[w[8],w[9]]]};
}
export function installTools(){
 const el=id=>document.getElementById(id);
 const setLabels=()=>{const w=words(el('language').value);for(const [id,i] of [['read-aloud',13],['stop-reading',14],['consent-label',15],['offline-title',16],['offline-help',17],['save-offline',18]])el(id).textContent=w[i];};
 setLabels();el('language').addEventListener('change',()=>{window.speechSynthesis?.cancel();el('stop-reading').hidden=true;setLabels();});
 el('read-aloud').onclick=()=>{
  const lang=el('language').value,w=words(lang);
  if(!('speechSynthesis' in window)){el('language-status').textContent=w[22];return;}
  const voices=speechSynthesis.getVoices(),voice=voices.find(v=>v.lang.toLowerCase().startsWith(lang));
  if(!voice){el('language-status').textContent=w[22];return;}
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(el('prediction').innerText+' '+el('advice').innerText);u.lang=voice.lang;u.voice=voice;el('stop-reading').hidden=false;u.onend=u.onerror=()=>el('stop-reading').hidden=true;speechSynthesis.speak(u);
 };
 el('stop-reading').onclick=()=>{window.speechSynthesis?.cancel();el('stop-reading').hidden=true;};
 if('speechSynthesis' in window)speechSynthesis.getVoices();
 if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
 el('save-offline').onclick=async()=>{
  const w=words(el('language').value),status=el('offline-status');status.textContent=w[19];el('save-offline').disabled=true;
  try{
   if(!('serviceWorker' in navigator))throw Error();
   const reg=await navigator.serviceWorker.ready;
   await new Promise((resolve,reject)=>{const channel=new MessageChannel(),timer=setTimeout(()=>reject(Error()),180000);channel.port1.onmessage=e=>{clearTimeout(timer);e.data.ok?resolve():reject(Error());};reg.active.postMessage({type:'SAVE_OFFLINE'},[channel.port2]);});
   status.textContent=w[20];
  }catch{status.textContent=w[21];}finally{el('save-offline').disabled=false;}
 };
}
