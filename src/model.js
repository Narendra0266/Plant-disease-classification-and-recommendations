import * as tf from '@tensorflow/tfjs';
let promise;
export function loadModel(){
 if(!promise) promise=(async()=>{
  await tf.setBackend('cpu'); await tf.ready();
  const [spec,buf]=await Promise.all([fetch('/model/spec.json').then(r=>r.json()),fetch('/model/weights.bin').then(r=>r.arrayBuffer())]);
  const layers={}; let offset=0;
  for(const entry of spec){const t=tf.tensor(new Float32Array(buf,offset,entry.bytes/4),entry.shape); (layers[entry.layer]??=[]).push(t); offset+=entry.bytes;}
  return layers;
 })().catch(e=>{promise=null;throw e});
 return promise;
}
export async function predict(image){
 const w=await loadModel();
 const output=tf.tidy(()=>{
  const canvas=document.createElement('canvas'); canvas.width=75;canvas.height=75;
  const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0,75,75);
  const pixels=tf.browser.fromPixels(canvas,3).reverse(2).toFloat().div(255).expandDims(0);
  let x=pixels;
  const bn=(v,name)=>{const [gamma,beta,mean,variance]=w[name];return v.sub(mean).mul(variance.add(0.001).rsqrt()).mul(gamma).add(beta)};
  const conv=(v,i)=>{const [k,b]=w['conv2d'+(i?'_'+i:'')];return tf.conv2d(v,k,1,'same').add(b).relu()};
  const norm=(v,i)=>bn(v,'batch_normalization'+(i?'_'+i:''));
  x=norm(conv(x,0),0);x=tf.maxPool(x,3,3,'valid');
  x=norm(conv(x,1),1);x=norm(conv(x,2),2);x=tf.maxPool(x,2,2,'valid');
  x=norm(conv(x,3),3);x=norm(conv(x,4),4);x=tf.maxPool(x,2,2,'valid');
  x=x.reshape([1,-1]);x=x.matMul(w.dense[0]).add(w.dense[1]).relu();x=norm(x,5);
  return x.matMul(w.dense_1[0]).add(w.dense_1[1]).softmax().reshape([35]);
 });
 const scores=Array.from(await output.data());output.dispose();return scores;
}
