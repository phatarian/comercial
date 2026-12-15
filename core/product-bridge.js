(() => {
  "use strict";
  const selector="[data-image-slot]", slots=new Map();
  function collect(){document.querySelectorAll(selector).forEach(el=>{const id=(el.dataset.imageSlot||"").trim();if(!id)return;if(slots.has(id)&&slots.get(id)!==el){console.warn(`[Phatarian] Duplicate image slot ID: ${id}`);return;}slots.set(id,el);});}
  function report(){collect();parent.postMessage({type:"PHATARIAN_IMAGE_SLOTS",slots:[...slots].map(([id,el])=>({id,label:el.dataset.imageLabel||id}))},"*");}
  function setImage(id,url,name){collect();const el=slots.get(id);if(!el||!url)return;const img=new Image();img.src=url;img.alt=el.dataset.imageLabel||name||id;img.onload=()=>{el.replaceChildren(img);el.classList.add("has-uploaded-image");};img.onerror=()=>console.error(`[Phatarian] Failed to load image for ${id}`);}
  addEventListener("message",event=>{if(event.source!==parent)return;const d=event.data||{};if(d.type==="PHATARIAN_REQUEST_SLOTS")report();if(d.type==="PHATARIAN_SET_IMAGE")setImage(d.slotId,d.imageUrl,d.fileName);});
  const observer=new MutationObserver(()=>{const count=slots.size;collect();if(slots.size!==count)report();});
  observer.observe(document.documentElement,{childList:true,subtree:true});
  collect();parent.postMessage({type:"PHATARIAN_READY"},"*");report();
})();