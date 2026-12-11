function setupFullscreen() {
  const button=document.getElementById("fullscreenButton");
  button.addEventListener("click",async()=>{
    try{
      if(!document.fullscreenElement) await document.querySelector(".reader-shell").requestFullscreen();
      else await document.exitFullscreen();
    }catch(error){showToast("Tela cheia não disponível neste navegador.");}
  });
  document.addEventListener("fullscreenchange",()=>{
    button.setAttribute("aria-label",document.fullscreenElement?"Sair da tela cheia":"Tela cheia");
  });
  document.getElementById("zoomButton").addEventListener("click",()=>{
    document.querySelector(".book-wrap").classList.toggle("is-zoomed");
  });
}
function showToast(message){
  const toast=document.getElementById("toast");
  toast.textContent=message;toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer=window.setTimeout(()=>toast.classList.remove("is-visible"),2200);
}
