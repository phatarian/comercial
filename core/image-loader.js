(() => {
  "use strict";
  const frame=document.getElementById("product-frame"),input=document.getElementById("image-input"),slotSelect=document.getElementById("image-slot-select");
  let activeObjectUrls=[];
  function refreshSlots(slots){const known=Array.isArray(slots)?slots:[],previous=slotSelect.value;slotSelect.replaceChildren();if(!known.length){slotSelect.add(new Option("No image slots found",""));return;}known.forEach(s=>slotSelect.add(new Option(s.label||s.id,s.id)));slotSelect.value=known.some(s=>s.id===previous)?previous:known[0].id;}
  function requestSlots(){frame.contentWindow?.postMessage({type:"PHATARIAN_REQUEST_SLOTS"},"*");}
  addEventListener("message",event=>{if(event.source!==frame.contentWindow)return;const m=event.data||{};if(m.type==="PHATARIAN_IMAGE_SLOTS")refreshSlots(m.slots);if(m.type==="PHATARIAN_READY")requestSlots();});
  input.addEventListener("change",()=>{const file=input.files&&input.files[0];if(!file)return;if(!file.type.startsWith("image/")){alert("Please select a valid image file.");input.value="";return;}const slotId=slotSelect.value;if(!slotId){alert("This product page does not have an available image slot.");input.value="";return;}const url=URL.createObjectURL(file);activeObjectUrls.push(url);frame.contentWindow.postMessage({type:"PHATARIAN_SET_IMAGE",slotId,imageUrl:url,fileName:file.name},"*");input.value="";});
  frame.addEventListener("load",()=>{refreshSlots([]);requestSlots();setTimeout(requestSlots,100);});
  addEventListener("pagehide",()=>{activeObjectUrls.forEach(URL.revokeObjectURL);activeObjectUrls=[];});
  window.PHATARIAN_IMAGE_LOADER={refreshSlots,requestSlots};
})();