document.addEventListener("DOMContentLoaded",()=>{
  buildMagazine();
  const bookElement=document.getElementById("book");
  if(!window.St || !window.St.PageFlip){
    showToast("Não foi possível carregar o motor de paginação. Verifique sua conexão.");
    return;
  }
  pageFlip=new St.PageFlip(bookElement,{
    width:460,height:620,size:"stretch",minWidth:280,maxWidth:920,minHeight:380,maxHeight:1240,
    maxShadowOpacity:.28,showCover:true, mobileScrollSupport:false,
    flippingTime:850,usePortrait:true,startPage:0,drawShadow:true,
    autoSize:true,clickEventForward:true,disableFlipByClick:false,
    swipeDistance:30,showPageCorners:true
  });
  pageFlip.loadFromHTML(document.querySelectorAll(".page"));
  setupNavigation();
  setupContents();
  setupFullscreen();
  window.addEventListener("resize",()=>pageFlip?.update());
});