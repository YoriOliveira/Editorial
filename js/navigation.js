let pageFlip;
function updatePageUI(current=0) {
  const total = magazinePages.length;
  const currentEl = document.getElementById("currentPage");
  const progress = document.getElementById("progressBar");
  currentEl.textContent = String(Math.min(current+1,total)).padStart(2,"0");
  progress.style.width = `${((current+1)/total)*100}%`;
  document.getElementById("prevButton").disabled = current <= 0;
  document.getElementById("nextButton").disabled = current >= total-1;
}
function setupNavigation() {
  const prev = document.getElementById("prevButton");
  const next = document.getElementById("nextButton");
  prev.addEventListener("click",()=>pageFlip?.flipPrev());
  next.addEventListener("click",()=>pageFlip?.flipNext());
  document.addEventListener("keydown",event=>{
    if (event.target.matches("input,textarea,select")) return;
    if (["ArrowRight","ArrowLeft","Home","End"].includes(event.key)) event.preventDefault();
    if(event.key==="ArrowRight") pageFlip?.flipNext();
    if(event.key==="ArrowLeft") pageFlip?.flipPrev();
    if(event.key==="Home") pageFlip?.turnToPage(0);
    if(event.key==="End") pageFlip?.turnToPage(magazinePages.length-1);
  });
  pageFlip.on("flip",e=>updatePageUI(e.data));
  updatePageUI(0);
}
function setupContents() {
  const panel=document.getElementById("contentsPanel");
  const backdrop=document.getElementById("panelBackdrop");
  const list=document.getElementById("contentsList");
  const entries=magazinePages.map((page,index)=>({page,index})).filter(({page})=>page.type==="cover"||page.type==="collection"||page.type==="editorial"||page.type==="photo").map(({page,index},i)=>[String(i+1).padStart(2,"0"),page.title||page.kicker||"SHIFT",index]);
  list.innerHTML=entries.map(([n,title,index])=>`<a class="contents-link" href="#" data-page="${index}"><span>${n}</span><span>${title}</span></a>`).join("");
  const close=()=>{panel.classList.remove("is-open");backdrop.classList.remove("is-visible");panel.setAttribute("aria-hidden","true");};
  const open=()=>{panel.classList.add("is-open");backdrop.classList.add("is-visible");panel.setAttribute("aria-hidden","false");};
  document.getElementById("contentsToggle").addEventListener("click",open);
  document.getElementById("contentsClose").addEventListener("click",close);
  backdrop.addEventListener("click",close);
  list.addEventListener("click",event=>{
    const link=event.target.closest("[data-page]");
    if(!link)return;
    event.preventDefault();pageFlip.turnToPage(Number(link.dataset.page));close();
  });
}
