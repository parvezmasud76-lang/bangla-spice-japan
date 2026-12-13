import asset0 from "@/assets/gallery-food-1.jpg";
import asset1 from "@/assets/gallery-food-2.jpg";
import asset2 from "@/assets/gallery-food-3.jpg";
import asset3 from "@/assets/gallery-food-4.jpg";
import asset4 from "@/assets/gallery-food-5.jpg";
import asset5 from "@/assets/restaurant.jpg";
import asset6 from "@/assets/biryani.jpg";
import asset7 from "@/assets/tandoori.jpg";
import asset8 from "@/assets/event.jpg";
import asset9 from "@/assets/grocery.jpg";
import asset10 from "@/assets/catering.jpg";
import asset11 from "@/assets/samosa.jpg";
import asset12 from "@/assets/jalebi.jpg";
import asset13 from "@/assets/hero.jpg";
import asset14 from "@/assets/curry.jpg";
import asset15 from "@/assets/naan.jpg";
import asset16 from "@/assets/drinks.jpg";
import type { Entry } from "./website-cms";
export const originalPhotos = [
 {id:"b9a10000-0000-4000-8000-000000000001",title:"Naan and curry 1",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/gallery-food-1.jpg",src:asset0,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000002",title:"Naan and curry 2",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/gallery-food-2.jpg",src:asset1,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000003",title:"Naan and curry 3",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/gallery-food-3.jpg",src:asset2,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000004",title:"Spicy fried chicken",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/gallery-food-4.jpg",src:asset3,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000005",title:"Spiced rice and meatballs",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/gallery-food-5.jpg",src:asset4,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000006",title:"Restaurant interior",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/restaurant.jpg",src:asset5,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000007",title:"Chicken biryani",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/biryani.jpg",src:asset6,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000008",title:"Tandoori chicken",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/tandoori.jpg",src:asset7,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000009",title:"Event sales stall",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/event.jpg",src:asset8,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000010",title:"Halal grocery store",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/grocery.jpg",src:asset9,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000011",title:"Catering buffet",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/catering.jpg",src:asset10,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000012",title:"Samosa",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/samosa.jpg",src:asset11,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000013",title:"Jalebi dessert",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/jalebi.jpg",src:asset12,category:"Gallery"},
 {id:"b9a10000-0000-4000-8000-000000000014",title:"Homepage hero",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/hero.jpg",src:asset13,category:"Website asset"},
 {id:"b9a10000-0000-4000-8000-000000000015",title:"Curry",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/curry.jpg",src:asset14,category:"Website asset"},
 {id:"b9a10000-0000-4000-8000-000000000016",title:"Naan",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/naan.jpg",src:asset15,category:"Website asset"},
 {id:"b9a10000-0000-4000-8000-000000000017",title:"Drinks",url:"https://raw.githubusercontent.com/parvezmasud76-lang/bangla-spice-japan/cfba21031a1028ac1237b1e249f87eade1ba8ff8/src/assets/drinks.jpg",src:asset16,category:"Website asset"}
];
export function imageSource(url:string){return originalPhotos.find(p=>p.url===url)?.src||url}
export function originalPhoto(src:string,rows:Entry[]){const original=originalPhotos.find(p=>p.src===src);const row=original&&rows.find(r=>r.id===original.id&&r.kind==="photo"&&r.image_url);return row?imageSource(row.image_url):src}
export function galleryPhotos(rows:Entry[]){return rows.filter(r=>r.kind==="photo"&&r.category!=="Website asset"&&r.image_url).sort((a,b)=>{const x=originalPhotos.findIndex(p=>p.id===a.id),y=originalPhotos.findIndex(p=>p.id===b.id);return (x<0?100:x)-(y<0?100:y)}).map(r=>({src:imageSource(r.image_url),alt:r.title}))}
