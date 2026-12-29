const grid=document.querySelector("#destination-grid");
const search=document.querySelector("#directory-search");
const count=document.querySelector("#result-count");
const buttons=[...document.querySelectorAll("[data-region]")];
let region="All";
const initialQuery=new URLSearchParams(location.search).get("q");
if(initialQuery&&search)search.value=initialQuery;
const destinations=window.CICAN_DESTINATIONS||[];
function render(){
 const term=(search?.value||"").trim().toLowerCase();
 const matches=destinations.filter(d=>(region==="All"||d.region===region)&&[d.name,d.country,d.region,d.tag].join(" ").toLowerCase().includes(term));
 grid.innerHTML=matches.map(d=>`<a class="destination-tile" href="./${d.slug}/"><span class="tile-region">${d.region.toUpperCase()}</span><strong>${d.name}</strong><span class="tile-country">${d.country}</span><span class="tile-tag">${d.tag}</span><span class="tile-arrow" aria-hidden="true">↗</span></a>`).join("");
 count.textContent=`${matches.length} ${matches.length===1?"destination":"destinations"}`;
 if(!matches.length)grid.innerHTML='<p class="empty-state">No destinations match that search. Try another place or region.</p>';
}
buttons.forEach(button=>{\n button.setAttribute("aria-pressed",String(button.dataset.region==="All"));\n button.addEventListener("click",()=>{region=button.dataset.region;buttons.forEach(b=>{const active=b===button;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});render();});\n});
search?.addEventListener("input",render);
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
render();