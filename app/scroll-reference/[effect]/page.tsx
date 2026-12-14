import { notFound } from "next/navigation";
import ScrollDemos from "../../../components/scroll-demos";
import { scrollEffects, type ScrollEffect } from "../../../lib/scroll-effects";
import "../reference.css";
export default async function Page({params}:{params:Promise<{effect:string}>}){
  const {effect}=await params;
  if(!scrollEffects.some(item=>item.id===effect))notFound();
  return <ScrollDemos effect={effect as ScrollEffect}/>;
}
