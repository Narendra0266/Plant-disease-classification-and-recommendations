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
function layers(w){
 const bn=(v,i)=>{const [gamma,beta,mean,variance]=w['batch_normalization'+(i?'_'+i:'')];return v.sub(mean).mul(variance.add(0.001).rsqrt()).mul(gamma).add(beta)};
 const conv=(v,i)=>{const [k,b]=w['conv2d'+(i?'_'+i:'')];return tf.conv2d(v,k,1,'same').add(b).relu()};
 const features=(pixels)=>{
  let x=bn(conv(pixels,0),0);x=tf.maxPool(x,3,3,'valid');
  x=bn(conv(x,1),1);x=bn(conv(x,2),2);x=tf.maxPool(x,2,2,'valid');
  x=bn(conv(x,3),3);return conv(x,4);
 };
 const head=(features)=>{
  let x=bn(features,4);x=tf.maxPool(x,2,2,'valid');x=x.reshape([1,-1]);
  x=x.matMul(w.dense[0]).add(w.dense[1]).relu();x=bn(x,5);
  return x.matMul(w.dense_1[0]).add(w.dense_1[1]).softmax().reshape([35]);
 };
 return {features,head};
}
export async function predict(image){
 const w=await loadModel();
 const output=tf.tidy(()=>{
  const canvas=document.createElement('canvas');canvas.width=75;canvas.height=75;
  canvas.getContext('2d').drawImage(image,0,0,75,75);
  const pixels=tf.browser.fromPixels(canvas,3).reverse(2).toFloat().div(255).expandDims(0);
  const {features,head}=layers(w);
  return head(features(pixels));
 });
 try{return Array.from(await output.data())}finally{output.dispose()}
}
export async function focusMap(image,classIndex,canvas){
 const w=await loadModel();
 const heat=tf.tidy(()=>{
  const inputCanvas=document.createElement('canvas');inputCanvas.width=75;inputCanvas.height=75;
  inputCanvas.getContext('2d').drawImage(image,0,0,75,75);
  const pixels=tf.browser.fromPixels(inputCanvas,3).reverse(2).toFloat().div(255).expandDims(0);
  const {features,head}=layers(w), activation=features(pixels);
  const grad=tf.grad(a=>head(a).slice([classIndex],[1]).sum())(activation);
  const weights=grad.mean([1,2],true);
  const map=activation.mul(weights).sum(3).relu().squeeze([0]);
  return map.div(map.max().add(1e-8));
 });
 try{
  const values=await heat.data(),[height,width]=heat.shape;
  const small=document.createElement('canvas');small.width=width;small.height=height;
  const ctx=small.getContext('2d'),im=ctx.createImageData(width,height);
  for(let i=0;i<values.length;i++){const v=values[i];im.data.set([255,Math.round(255*(1-v)),0,Math.round(v*175)],i*4)}
  ctx.putImageData(im,0,0);canvas.width=600;canvas.height=Math.round(600*image.naturalHeight/image.naturalWidth);
  const out=canvas.getContext('2d');out.drawImage(image,0,0,canvas.width,canvas.height);out.drawImage(small,0,0,canvas.width,canvas.height);
 }finally{heat.dispose()}
}
export async function predictTensor(values){
 const w=await loadModel();const out=tf.tidy(()=>{const {features,head}=layers(w);return head(features(tf.tensor4d(values,[1,75,75,3])))});try{return Array.from(await out.data())}finally{out.dispose()}
}
