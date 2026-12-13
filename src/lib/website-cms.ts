import { createClient } from "@supabase/supabase-js";
export const kinds = [
 ["menu","メニュー / Menu"],["news","お知らせ / Announcements"],["offer","キャンペーン / Offers"],["event","催事 / Mall schedule"],["photo","写真 / Gallery"],["hours","営業時間 / Opening hours"],["grocery","ハラール食材 / Products"],["shop","店舗情報 / Shop information"],["catering","ケータリング / Catering"],["popular","おすすめ / Popular meals"],["review","口コミ / Reviews"]
] as const;
export type Kind = typeof kinds[number][0];
export type Entry = {id:string;kind:Kind;title:string;description:string;category:string;branch:string;price:number|null;image_url:string;link_url:string;starts_on:string|null;ends_on:string|null;status:"draft"|"published"|"deleted";updated_at?:string};
export const categories = ["Morning","Lunch","Dinner","Kids","Takeout","Soup & Salad","A la carte","Drinks"];
export const blank=(kind:Kind):Entry=>({id:crypto.randomUUID(),kind,title:"",description:"",category:kind==="menu"?"Lunch":kind==="photo"?"Gallery":"",branch:"Both",price:null,image_url:"",link_url:"",starts_on:null,ends_on:null,status:"draft"});
const url=import.meta.env.VITE_CMS_SUPABASE_URL;
const key=import.meta.env.VITE_CMS_SUPABASE_ANON_KEY;
export const cms = url&&key?createClient(url,key):null;
const localKey="spicia-cms-preview-v1";
export function localEntries():Entry[]{try{return JSON.parse(localStorage.getItem(localKey)||"[]")}catch{return []}}
export function setLocalEntries(rows:Entry[]){localStorage.setItem(localKey,JSON.stringify(rows));window.dispatchEvent(new Event("spicia-cms-change"))}
export function visible(e:Entry){const now=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());return e.status==="published"&&(!e.starts_on||e.starts_on<=now)&&(!e.ends_on||e.ends_on>=now)}
export function safeUrl(s:string){try{const u=new URL(s);return u.protocol==="https:"?u.href:""}catch{return ""}}
export async function publicEntries(){if(!cms)return localEntries().filter(visible);const {data,error}=await cms.from("website_content").select("*").eq("status","published").order("updated_at",{ascending:false});if(error)throw error;return (data as Entry[]).filter(visible)}
