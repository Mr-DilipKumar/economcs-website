'use client';
import {createElement,useMemo,useState,type ReactNode} from 'react';
import DOMPurify from 'dompurify';
import {Prose} from '../chapters/Blocks';

const definitions:Record<string,{labels:string[];defaults:number[];run:(v:number[])=>Record<string,number>}>= {
 propensity:{labels:['Disposable income','Autonomous consumption','MPC (0–1)'],defaults:[1000,100,.8],run:([y,a,b])=>{if(y<=0||a<0||b<0||b>1)throw Error('Income must be positive; autonomous consumption nonnegative; MPC between 0 and 1.');const c=a+b*y;return {Consumption:c,Saving:y-c,APC:c/y,APS:(y-c)/y,MPC:b,MPS:1-b}}},
 life:{labels:['Current wealth','Annual labour income','Remaining lifetime','Remaining working years'],defaults:[20,5,40,25],run:([w,y,t,r])=>{if(w<0||y<0||t<=0||r<0||r>t)throw Error('Lifetime must be positive and working years must be between zero and lifetime.');return {'Annual consumption':(w+r*y)/t,'MPC out of wealth':1/t,'MPC out of working income':r/t}}},
 tax:{labels:['MPC (0–1)','Tax rate (%)','Autonomous expenditure increase'],defaults:[.8,20,100],run:([b,t,g])=>{if(b<0||b>1||t<0||t>100)throw Error('MPC must be 0–1 and tax rate 0–100%.');const d=1-b*(1-t/100);if(d<=0)throw Error('These inputs produce an undefined multiplier.');return {'Expenditure multiplier':1/d,'Tax multiplier':-b/d,'Transfer multiplier':b/d,'Income change':g/d}}}
};
export function Calculator({kind}:{kind:string}){
 const spec=definitions[kind];const [values,setValues]=useState((spec?.defaults??[]).map(String));if(!spec)return <p>Calculator “{kind}” is not supported yet.</p>;
 let result:Record<string,number>={},error='';try{if(values.some(v=>!v.trim()||!Number.isFinite(Number(v))))throw Error('Enter finite numbers in all fields.');result=spec.run(values.map(Number));if(Object.values(result).some(v=>!Number.isFinite(v)))throw Error('Result is outside the supported range.')}catch(e){error=(e as Error).message}
 const [y,a,b]=values.map(Number),extent=Math.max(y*1.3,1),scale=Math.max(a+b*extent,extent,a,1),Y=(v:number)=>180-v/scale*130;
 return <section className="sn-calculator"><h3>{kind==='propensity'?'Consumption propensity':kind==='life'?'Life-cycle consumption':'Fiscal multipliers'}</h3><div className="sn-fields">{spec.labels.map((label,i)=><label key={label}>{label}<input type="number" step="any" value={values[i]} onChange={e=>setValues(values.map((v,n)=>i===n?e.target.value:v))}/></label>)}</div>{error?<p role="status">{error}</p>:<><dl className="sn-fields">{Object.entries(result).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v.toLocaleString(undefined,{maximumFractionDigits:4})}</dd></div>)}</dl>{kind==='propensity'&&<svg viewBox="0 0 400 250" role="img" aria-label="Consumption in green and saving in blue by disposable income"><path d="M45 20 V220 M45 180 H380" className="axis"/><line x1="45" y1={Y(a)} x2="370" y2={Y(a+b*extent)} className="green"/><line x1="45" y1={Y(-a)} x2="370" y2={Y((1-b)*extent-a)} className="blue"/><text x="50" y="20">Consumption · Saving</text><text x="180" y="242">Disposable income</text><text x="330" y="200">{extent.toFixed(0)}</text></svg>}</>}</section>;
}
export function Content({html}:{html:string}){
 const content=useMemo(()=>{
  const safe=DOMPurify.sanitize(html,{ALLOWED_TAGS:['p','div','span','section','aside','h1','h2','h3','h4','h5','h6','strong','b','em','i','sub','sup','ul','ol','li','table','thead','tbody','tfoot','tr','th','td','figure','figcaption','svg','g','path','line','polyline','polygon','rect','circle','ellipse','text','tspan','title','br','hr','blockquote','code','pre','dl','dt','dd'],ALLOWED_ATTR:['class','colspan','rowspan','scope','viewBox','d','x','y','x1','x2','y1','y2','cx','cy','r','rx','ry','width','height','points','transform','text-anchor','role','aria-label','data-calculator'],ALLOW_DATA_ATTR:false});
  const doc=new DOMParser().parseFromString(safe,'text/html');
  const walk=(node:Node,key:string):ReactNode=>{if(node.nodeType===3)return node.textContent;if(node.nodeType!==1)return null;const e=node as Element;const kind=e.getAttribute('data-calculator');if(kind)return <Calculator key={key} kind={kind}/>;const props:Record<string,string>={key};for(const a of Array.from(e.attributes))props[a.name==='class'?'className':a.name==='viewbox'?'viewBox':a.name==='text-anchor'?'textAnchor':a.name==='colspan'?'colSpan':a.name==='rowspan'?'rowSpan':a.name]=a.value;return createElement(e.localName,props,...Array.from(e.childNodes).map((n,i)=>walk(n,key+'-'+i)))};
  return Array.from(doc.body.childNodes).map((n,i)=>walk(n,String(i)));
 },[html]);return <div className="sn-prose">{content}</div>;
}
export {Prose};
