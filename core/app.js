(() => {
  "use strict";
  const frame=document.getElementById("product-frame"), picker=document.getElementById("product-select");
  const DEFAULT_PRODUCT="product_pages/side_panel.html";
  picker.addEventListener("change",()=>{if(picker.value) frame.src=picker.value;});
  function setProducts(products){
    const current=picker.value||frame.getAttribute("src")||DEFAULT_PRODUCT;
    picker.replaceChildren(); products.forEach(p=>picker.add(new Option(p.label,p.path)));
    const selected=products.find(p=>p.path===current)||products.find(p=>p.path===DEFAULT_PRODUCT)||products[0];
    if(selected){picker.value=selected.path;if(frame.getAttribute("src")!==selected.path)frame.src=selected.path;}
  }
  async function initialize(){
    try { const products=await window.PHATARIAN_GITHUB.discoverProducts(); if(!products.length)throw new Error("No HTML product pages found in product_pages/."); setProducts(products); console.info(`[Phatarian] Discovered ${products.length} product page(s).`); }
    catch(error){ console.warn("[Phatarian] Product discovery failed; using fallback list.",error); setProducts([
      {label:"Side Panel",path:"product_pages/side_panel.html"},
      {label:"Side Panel Browser 2",path:"product_pages/side-panel-browser-2.html"},
      {label:"MaxBlend",path:"product_pages/maxblend.html"},
      {label:"CAD Rebuild",path:"product_pages/cad_rebuild.html"}
    ]); }
  }
  initialize();
})();