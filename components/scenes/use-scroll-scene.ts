import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { useReduced } from "../labs/use-reduced";

export function useScrollScene(kind:"product"|"landscape"){
 const root=useRef<HTMLDivElement>(null);const scroller=useRef<HTMLDivElement>(null);const timeline=useRef<gsap.core.Timeline|null>(null);
 const [progress,setProgress]=useState(0);const selectedProgress=useRef(0);const reduced=useReduced();
 useEffect(()=>{
  if(!root.current||!scroller.current)return;
  gsap.registerPlugin(ScrollTrigger);
  const context=gsap.context(()=>{
   const tl=gsap.timeline({paused:true,defaults:{duration:1,ease:"none"}});timeline.current=tl;
   if(kind==="product"){
    tl.to('.product-top',{y:-125,x:35},0).to('.product-board',{y:-40,x:12},0).to('.product-sensor',{y:45,x:-12},0).to('.product-base',{y:125,x:-35},0).to('.product-leader',{opacity:1},.2);
   }else{
    tl.to('.land-sky',{fill:'#15213e'},0).to('.land-sun',{y:210,x:50,opacity:0},0).to('.land-moon',{y:-95,opacity:1},.25).to('.land-stars',{opacity:1},.2).to('.land-far',{y:-12,fill:'#424b78'},0).to('.land-mid',{x:-30,y:12,fill:'#303655'},0).to('.land-near',{x:25,y:25,fill:'#171f38'},0).to('.land-water',{fill:'#242e4c'},0).to('.land-reflection',{opacity:.15},0);
   }
   if(!reduced){
    scroller.current!.scrollTop=(scroller.current!.scrollHeight-scroller.current!.clientHeight)*selectedProgress.current/100;
    const sync=(self:ScrollTrigger)=>{const value=Math.round(self.progress*100);selectedProgress.current=value;setProgress(value);};
    const trigger=ScrollTrigger.create({animation:tl,trigger:'.scene-scroll-track',scroller:scroller.current,start:'top top',end:'bottom bottom',scrub:true,onUpdate:sync,onRefresh:sync});
    trigger.refresh();
   }else{tl.progress(selectedProgress.current/100);}
  },root);
  return ()=>{context.revert();timeline.current=null;};
 },[kind,reduced]);
 function seek(value:number){
  const bounded=Math.max(0,Math.min(100,value));selectedProgress.current=bounded;setProgress(bounded);
  if(reduced)timeline.current?.progress(bounded/100);
  else if(scroller.current){scroller.current.scrollTop=(scroller.current.scrollHeight-scroller.current.clientHeight)*bounded/100;ScrollTrigger.update();}
 }
 return {root,scroller,progress,reduced,seek};
}
