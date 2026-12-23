const search=document.querySelector('#search'),reset=document.querySelector('#reset'),count=document.querySelector('#count'),cards=[...document.querySelectorAll('[data-search]')],empty=document.querySelector('#empty');
function filter(){const words=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let visible=0;for(const card of cards){card.hidden=!words.every(word=>card.dataset.search.includes(word));if(!card.hidden)visible++;}count.textContent=visible+' component'+(visible===1?'':'s');empty.hidden=visible>0;}
search.addEventListener('input',filter);reset.addEventListener('click',()=>{search.value='';filter();search.focus()});filter();

// Same-origin previews grow with their actual controls; no cross-origin messages are accepted.
for(const frame of document.querySelectorAll('article iframe')){
  let observer;
  const fit=()=>{try{const body=frame.contentDocument?.body;if(!body||!frame.contentDocument?.querySelector('main'))return;
    // Ignore hidden cards; they will be measured on the next visible resize.
    if(frame.getBoundingClientRect().width===0)return;
    frame.style.height=Math.max(320,Math.ceil(body.getBoundingClientRect().height)+2)+'px';
  }catch{/* Keep the CSS fallback for isolated or unavailable frames. */}};
  frame.addEventListener('load',()=>{observer?.disconnect();try{const body=frame.contentDocument?.body;if(body){observer=new ResizeObserver(fit);observer.observe(body);}}catch{}fit();});
  new ResizeObserver(fit).observe(frame);
}
