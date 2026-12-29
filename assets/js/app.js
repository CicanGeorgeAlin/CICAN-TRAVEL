const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".primary-nav");
if(menuButton&&navigation){
  const closeMenu=({returnFocus=false}={})=>{
    menuButton.setAttribute("aria-expanded","false");
    navigation.classList.remove("open");
    if(returnFocus) menuButton.focus();
  };
  menuButton.addEventListener("click",()=>{
    const open=menuButton.getAttribute("aria-expanded")==="true";
    menuButton.setAttribute("aria-expanded",String(!open));
    navigation.classList.toggle("open",!open);
    if(!open) navigation.querySelector("a")?.focus();
  });
  navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>closeMenu()));
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&menuButton.getAttribute("aria-expanded")==="true"){
      event.preventDefault();
      closeMenu({returnFocus:true});
    }
  });
}
const form=document.querySelector("#destination-search"),input=document.querySelector("#destination"),feedback=document.querySelector("#search-feedback");
if(form&&input&&feedback){
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const query=input.value.trim().toLowerCase();
    if(!query){feedback.textContent="Enter a destination to begin exploring.";input.focus();return;}
    const matches=(window.CICAN_DESTINATIONS||[]).filter(d=>[d.name,d.country,d.region].some(v=>v.toLowerCase()===query)||d.name.toLowerCase().includes(query)||d.country.toLowerCase().includes(query));
    if(matches.length===1){location.href="destinations/"+matches[0].slug+"/";return;}
    if(matches.length>1){location.href="destinations/?q="+encodeURIComponent(input.value.trim());return;}
    feedback.textContent="No matching destination yet. Try a city, country or region, or browse all destinations.";
  });
}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
