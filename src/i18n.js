const messages={
hi:[
'पत्ती की स्वास्थ्य जाँच','पौधों के स्वास्थ्य का सहायक','हर पत्ती को ध्यान से देखें।','पत्ती की फोटो डालें और पौधे के बारे में अनुमान और देखभाल की सलाह पाएं।',
'01 · पत्ती की फोटो डालें','प्राकृतिक रोशनी में एक पत्ती की साफ फोटो चुनें।','02 · पौधे के बारे में जानकारी (वैकल्पिक)','जाँच के बाद सलाह अपने आप बनती है। अनुमान, स्कोर और आपकी लिखी जानकारी NVIDIA को भेजी जाती है।','पौधे के बारे में जानकारी (वैकल्पिक)','हाल की बारिश, पौधे की उम्र या लक्षण','पत्ती की जाँच करें','03 · परिणाम','सिफारिशें','मॉडल का ध्यान कहाँ गया (Grad-CAM)','रंगीन हिस्सों ने अनुमान को प्रभावित किया। यह नक्शा समझने में मदद करता है।','ध्यान का नक्शा बनाएं','अन्य संभावित वर्ग','शोध डैशबोर्ड','परियोजना की विधि और सहेजे गए परिणाम देखें।','कार्यप्रणाली','पौधों की बीमारी की तस्वीरों को 35 वर्गों में जोड़ा गया।','तस्वीरों का आकार 75 × 75 किया गया और प्रशिक्षण में बदलाव किए गए।','कन्वोल्यूशन, पूलिंग, बैच नॉर्मलाइज़ेशन और ड्रॉपआउट से न्यूरल नेटवर्क प्रशिक्षित किया गया।','अलग रखे गए डेटा पर भ्रम मैट्रिक्स और ROC वक्र से जाँच की गई।','अनुमान के आधार पर सलाह दी जाती है।','नोटबुक में 85/15 का विभाजन है। क्रॉस-वैलिडेशन और स्वचालित हाइपरपैरामीटर ट्यूनिंग लागू नहीं हैं।','भ्रम मैट्रिक्स','सहेजे गए परिणाम। पंक्तियाँ वास्तविक और कॉलम अनुमानित वर्ग हैं।','बहुवर्गीय ROC वक्र','यह वक्र सही और गलत सकारात्मक दरों का संबंध दिखाता है।','ये सहेजे गए चार्ट नोटबुक की जाँच के हैं। आपकी फोटो से इन्हें दोबारा नहीं बनाया जाता।','PlantCareNet तस्वीर की पहचान में मदद करता है। स्कोर निश्चित संभावना नहीं हैं। बीमारी और उपचार की पुष्टि स्थानीय कृषि विशेषज्ञ से करें।','साइट की भाषा'
],
pa:[
'ਪੱਤੇ ਦੀ ਸਿਹਤ ਜਾਂਚ','ਪੌਦਿਆਂ ਦੀ ਸਿਹਤ ਸਹਾਇਤਾ','ਹਰ ਪੱਤੇ ਨੂੰ ਧਿਆਨ ਨਾਲ ਵੇਖੋ।','ਪੱਤੇ ਦੀ ਫੋਟੋ ਪਾਓ ਅਤੇ ਪੌਦੇ ਦਾ ਅੰਦਾਜ਼ਾ ਤੇ ਦੇਖਭਾਲ ਦੀ ਸਲਾਹ ਲਵੋ।',
'01 · ਪੱਤੇ ਦੀ ਫੋਟੋ ਪਾਓ','ਕੁਦਰਤੀ ਰੌਸ਼ਨੀ ਵਿੱਚ ਇੱਕ ਪੱਤੇ ਦੀ ਸਾਫ਼ ਫੋਟੋ ਚੁਣੋ।','02 · ਪੌਦੇ ਬਾਰੇ ਜਾਣਕਾਰੀ (ਵਿਕਲਪਿਕ)','ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਸਲਾਹ ਆਪਣੇ ਆਪ ਬਣਦੀ ਹੈ। ਅੰਦਾਜ਼ਾ, ਸਕੋਰ ਅਤੇ ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ NVIDIA ਨੂੰ ਭੇਜੀ ਜਾਂਦੀ ਹੈ।','ਪੌਦੇ ਬਾਰੇ ਜਾਣਕਾਰੀ (ਵਿਕਲਪਿਕ)','ਹਾਲ ਦੀ ਬਾਰਿਸ਼, ਪੌਦੇ ਦੀ ਉਮਰ ਜਾਂ ਲੱਛਣ','ਪੱਤੇ ਦੀ ਜਾਂਚ ਕਰੋ','03 · ਨਤੀਜੇ','ਸਿਫਾਰਸ਼ਾਂ','ਮਾਡਲ ਦਾ ਧਿਆਨ (Grad-CAM)','ਰੰਗੀਨ ਹਿੱਸਿਆਂ ਨੇ ਅੰਦਾਜ਼ੇ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕੀਤਾ।','ਧਿਆਨ ਦਾ ਨਕਸ਼ਾ ਬਣਾਓ','ਹੋਰ ਸੰਭਾਵਿਤ ਵਰਗ','ਖੋਜ ਡੈਸ਼ਬੋਰਡ','ਪ੍ਰੋਜੈਕਟ ਦੀ ਵਿਧੀ ਅਤੇ ਸੁਰੱਖਿਅਤ ਨਤੀਜੇ ਵੇਖੋ।','ਕਾਰਜ ਵਿਧੀ','ਪੌਦਿਆਂ ਦੀਆਂ ਬਿਮਾਰੀਆਂ ਦੀਆਂ ਤਸਵੀਰਾਂ 35 ਵਰਗਾਂ ਵਿੱਚ ਜੋੜੀਆਂ ਗਈਆਂ।','ਤਸਵੀਰਾਂ ਦਾ ਆਕਾਰ 75 × 75 ਕੀਤਾ ਗਿਆ ਅਤੇ ਸਿਖਲਾਈ ਵਿੱਚ ਬਦਲਾਅ ਵਰਤੇ ਗਏ।','ਨਿਊਰਲ ਨੈੱਟਵਰਕ ਨੂੰ ਕਨਵੋਲਿਊਸ਼ਨ ਅਤੇ ਹੋਰ ਪਰਤਾਂ ਨਾਲ ਸਿਖਾਇਆ ਗਿਆ।','ਵੱਖਰੇ ਡੇਟਾ ਉੱਤੇ ਕੰਫਿਊਜ਼ਨ ਮੈਟ੍ਰਿਕਸ ਅਤੇ ROC ਨਾਲ ਜਾਂਚ ਕੀਤੀ ਗਈ।','ਅੰਦਾਜ਼ੇ ਤੋਂ ਦੇਖਭਾਲ ਦੀ ਸਲਾਹ ਮਿਲਦੀ ਹੈ।','ਨੋਟਬੁੱਕ ਵਿੱਚ 85/15 ਵੰਡ ਹੈ। ਕ੍ਰਾਸ-ਵੈਲੀਡੇਸ਼ਨ ਅਤੇ ਆਟੋਮੈਟਿਕ ਟਿਊਨਿੰਗ ਲਾਗੂ ਨਹੀਂ ਹਨ।','ਕੰਫਿਊਜ਼ਨ ਮੈਟ੍ਰਿਕਸ','ਸੁਰੱਖਿਅਤ ਨਤੀਜੇ। ਕਤਾਰਾਂ ਅਸਲ ਅਤੇ ਕਾਲਮ ਅੰਦਾਜ਼ੇ ਵਾਲੇ ਵਰਗ ਹਨ।','ਬਹੁਵਰਗੀ ROC ਵਕਰ','ਇਹ ਵਕਰ ਸਹੀ ਅਤੇ ਗਲਤ ਸਕਾਰਾਤਮਕ ਦਰਾਂ ਦਾ ਸਬੰਧ ਦਿਖਾਉਂਦਾ ਹੈ।','ਇਹ ਚਾਰਟ ਨੋਟਬੁੱਕ ਦੀ ਜਾਂਚ ਦੇ ਹਨ। ਤੁਹਾਡੀ ਫੋਟੋ ਤੋਂ ਮੁੜ ਨਹੀਂ ਬਣਾਏ ਜਾਂਦੇ।','PlantCareNet ਤਸਵੀਰ ਪਛਾਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ। ਬਿਮਾਰੀ ਅਤੇ ਇਲਾਜ ਦੀ ਪੁਸ਼ਟੀ ਸਥਾਨਕ ਖੇਤੀ ਮਾਹਰ ਤੋਂ ਕਰੋ।','ਸਾਈਟ ਦੀ ਭਾਸ਼ਾ'
],
es:[
'Control de salud de hojas','Asistente de salud vegetal','Observa cada hoja de cerca.','Sube una foto para ver una predicción y consejos de cuidado.',
'01 · Subir una hoja','Elige una foto clara de una hoja con luz natural.','02 · Observaciones (opcional)','Los consejos se generan automáticamente. La clase, puntuación y notas se envían a NVIDIA.','Observaciones (opcional)','Lluvia reciente, edad o síntomas','Analizar hoja','03 · Resultados','Recomendaciones','Mapa de atención (Grad-CAM)','Las zonas resaltadas influyeron en la predicción.','Generar mapa','Otras clases posibles','Panel de investigación','Explora la metodología y los resultados guardados.','Metodología','Se combinaron imágenes de enfermedades en 35 clases.','Se redimensionaron a 75 × 75 y se aumentaron durante el entrenamiento.','Se entrenó una red neuronal convolucional con varias capas.','Se evaluó con una matriz de confusión y curvas ROC.','La predicción se usa para dar consejos.','La división es 85/15. No se implementó validación cruzada ni ajuste automático.','Matriz de confusión','Evaluación guardada. Las filas son clases reales y las columnas predichas.','Curva ROC multiclase','La curva muestra la relación entre tasas de positivos verdaderos y falsos.','Estos gráficos son del cuaderno y no se recalculan con tu foto.','PlantCareNet ayuda a clasificar imágenes. Confirma la enfermedad y el tratamiento con un experto local.','Idioma del sitio'
]};
export function installTranslations(){
 const selectors=['.tag','.hero small','.hero h1','.hero p','main > section.panel:nth-of-type(2) > h2','main > section.panel:nth-of-type(2) > p:first-of-type','#controls h2','#controls p','#context label','#notes','#analyze','#result h2','#result h3','#focus summary','#focus > p:first-of-type','#generate-focus','details:not(#focus) > summary','#research > h2','#research > p:first-of-type','#research details:first-of-type summary',...Array.from({length:5},(_,i)=>'#research ol li:nth-child('+(i+1)+')'),'#research details:first-of-type p','#research details:nth-of-type(2) summary','#research details:nth-of-type(2) p','#research details:nth-of-type(3) summary','#research details:nth-of-type(3) p','#research > p:last-child','footer','#language-label'];
 const entries=selectors.map(s=>document.querySelector(s));
 const originals=entries.map(n=>n?(n.tagName==='TEXTAREA'?n.placeholder:n.textContent):'');
 const extraSelectors=['#file-label','#language-status','details:not(#focus) > summary'];
 const extraMessages={
  hi:['फोटो चुनें','अनुवाद उपलब्ध नहीं है। फिर कोशिश करें।','अन्य संभावित वर्ग'],
  pa:['ਫੋਟੋ ਚੁਣੋ','ਅਨੁਵਾਦ ਉਪਲਬਧ ਨਹੀਂ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।','ਹੋਰ ਸੰਭਾਵਿਤ ਵਰਗ'],
  es:['Elegir foto','Traducción no disponible. Inténtalo de nuevo.','Otras clases posibles']
 };
 const extra=extraSelectors.map(s=>document.querySelector(s));
 const extraOriginal=extra.map(n=>n?.textContent||'');
 return lang=>{
  document.documentElement.lang=lang;
  [0].forEach(()=>{});
  [extra[0],extra[2]].forEach(n=>{if(n)n.textContent=messages[lang]&&extraMessages[lang]?(n===extra[0]?extraMessages[lang][0]:extraMessages[lang][2]):(n===extra[0]?extraOriginal[0]:extraOriginal[2]);});
  entries.forEach((n,i)=>{if(!n)return;const value=messages[lang]?.[i]||originals[i];if(n.tagName==='TEXTAREA')n.placeholder=value;else n.textContent=value;});
 };
}
