import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const url="https://cicantravel.com/destinations/bangkok/";
const viewports=[{name:"desktop",width:1440,height:900},{name:"tablet",width:768,height:1024},{name:"mobile",width:390,height:844}];
await mkdir("browser-evidence",{recursive:true});
const browser=await chromium.launch({headless:true}); let failed=false;
try{
 for(const v of viewports){
  const page=await browser.newPage({viewport:{width:v.width,height:v.height}});
  const response=await page.goto(url,{waitUntil:"networkidle",timeout:60000});
  if(!response?.ok()){console.log("FAIL "+v.name+" HTTP "+(response?.status()??"no response"));failed=true;await page.close();continue;}
  let deployed=false;
  for(let attempt=0;attempt<30;attempt++){
   deployed=await page.locator(".hero-image-credit").count()>0 && await page.locator(".bangkok-hero").evaluate(el=>getComputedStyle(el).backgroundImage.includes("Wat_Arun_2023"));
   if(deployed)break;
   await page.waitForTimeout(5000);await page.reload({waitUntil:"networkidle",timeout:60000});
  }
  const result=await page.evaluate(async()=>{
   const hero=document.querySelector(".bangkok-hero");
   const background=getComputedStyle(hero).backgroundImage;
   const match=background.match(/url\\(["']?(.*?)["']?\\)/);
   const sourceUrl=match?.[1]??"";
   const image=new Image();image.src=sourceUrl;try{await image.decode()}catch{}
   const credit=document.querySelector(".hero-image-credit");
   const links=credit?[...credit.querySelectorAll("a")].map(a=>({text:a.textContent.trim(),href:a.href,visible:a.getBoundingClientRect().width>0})):[];
   const rect=hero.getBoundingClientRect(),h=hero.querySelector("h1"),hr=h.getBoundingClientRect();
   return {loaded:image.complete&&image.naturalWidth>0,naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight,heroWidth:Math.round(rect.width),heroHeight:Math.round(rect.height),backgroundPosition:getComputedStyle(hero).backgroundPosition,headingWithinHero:hr.left>=rect.left-1&&hr.right<=rect.right+1&&hr.top>=rect.top-1&&hr.bottom<=rect.bottom+1,headingFontSize:getComputedStyle(h).fontSize,sourceUrl,creditVisible:!!credit&&credit.getBoundingClientRect().height>0,creditLinks:links};
  });
  const ok=deployed&&result.loaded&&result.headingWithinHero&&result.heroWidth>0&&result.heroHeight>0&&result.creditVisible&&result.creditLinks.length===2&&result.creditLinks.every(x=>x.visible);
  console.log((ok?"PASS ":"FAIL ")+v.name+" deployed="+deployed+" "+JSON.stringify(result));if(!ok)failed=true;
  await page.screenshot({path:"browser-evidence/bangkok-production-"+v.name+".png",fullPage:true});await page.close();
 }
}finally{await browser.close()} if(failed)process.exit(1);
