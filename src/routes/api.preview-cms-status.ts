import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
export const Route = createFileRoute("/api/preview-cms-status")({
 server:{handlers:{GET:async()=>{
  const {default:process}=await import("node:process");
  if(process.env.VERCEL_ENV!=="preview")return new Response(null,{status:404});
  const url=import.meta.env.VITE_CMS_SUPABASE_URL;
  const key=import.meta.env.VITE_CMS_SUPABASE_ANON_KEY;
  const headers={"Cache-Control":"no-store"};
  if(!url||!key)return Response.json({configured:false,publicRead:false},{status:503,headers});
  try{
   const {createClient}=await import("@supabase/supabase-js");
   const client=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
   const {error,count}=await client.from("website_content").select("id",{count:"exact",head:true}).eq("status","published");
   return Response.json({configured:true,publicRead:!error,publishedCount:error?null:count},{status:error?503:200,headers});
  }catch{return Response.json({configured:true,publicRead:false},{status:503,headers})}
 }}}
});
