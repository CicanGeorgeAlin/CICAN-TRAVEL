import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const url="https://cicantravel.com/destinations/bangkok/";
const candidate="https://commons.wikimedia.org/wiki/Special:FilePath/Wat_Arun_2023.jpg";
const viewports=[{name:"desktop",width:1440,height:900},{name:"tablet",width:768,height:1024},{name:"mobile",width:390,height:844}];
await mkdir("browser-evidence",{recursive:true});
const browser=await chromium.launch({headless:true}); let failed=false;
try{
 for(const v of viewports){
  const page=await browser.newPage({viewport:{width:v.width,height:v.height}});
  const response=await page.goto(url,{waitUntil:"networkidle",timeout:60000});
  if(!response?.ok()){console.log("FAIL "+v.name+" HTTP "+(response?.status()??"no response"));failed=true;await page.close();continue;}
  const result=await page.evaluate(async(src)=>{
   const hero=document.querySelector(".bangkok-hero"); const image=new Image();image.src=src;try{await image.decode()}catch{}
   hero.style.backgroundImage='linear-gradient(90deg,rgba(8,15,10,.88),rgba(8,15,10,.32)),url("'+src+'")';
   hero.style.backgroundPosition="center 48%";hero.style.backgroundSize="cover";
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
   const rect=hero.getBoundingClientRect(),h=hero.querySelector("h1"),hr=h.getBoundingClientRect();
   return {loaded:image.complete&&image.naturalWidth>0,naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight,heroWidth:Math.round(rect.width),heroHeight:Math.round(rect.height),backgroundPosition:getComputedStyle(hero).backgroundPosition,headingWithinHero:hr.left>=rect.left-1&&hr.right<=rect.right+1&&hr.top>=rect.top-1&&hr.bottom<=rect.bottom+1,headingFontSize:getComputedStyle(h).fontSize};
  },candidate);
  const ok=result.loaded&&result.headingWithinHero&&result.heroWidth>0&&result.heroHeight>0;
  console.log((ok?"PASS ":"FAIL ")+v.name+" "+JSON.stringify(result));if(!ok)failed=true;
  await page.screenshot({path:"browser-evidence/bangkok-candidate-"+v.name+".png",fullPage:true});await page.close();
 }
}finally{await browser.close()} if(failed)process.exit(1);
