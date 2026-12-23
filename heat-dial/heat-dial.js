export class BentoHeatDial extends HTMLElement{
 #controller;#form;#range;#knob;#sound;#level=0;#names=['Off','Low','Warm','Medium','High'];#pointer=null;#audio;
 connectedCallback(){if(this.#controller)return;this.#form=this.querySelector('form');this.#range=this.querySelector('input[type=range]');this.#knob=this.querySelector('.knob');this.#sound=this.querySelector('.sound');if(!this.#form||!this.#range||!this.#knob||!this.#sound)return;
 this.#controller=new AbortController();const signal=this.#controller.signal;this.#level=Number(this.#range.value);this.#paint();
 this.#range.addEventListener('input',()=>this.setLevel(Number(this.#range.value),true),{signal});
 this.querySelectorAll('[data-step]').forEach(btn=>btn.addEventListener('click',()=>this.setLevel(this.#level+Number(btn.dataset.step),true),{signal}));
 this.#form.addEventListener('reset',e=>{e.preventDefault();this.#sound.checked=this.#sound.defaultChecked;this.setLevel(Number(this.#range.defaultValue));},{signal});
 this.#knob.addEventListener('pointerdown',e=>{if(e.button!==0||this.#pointer!==null)return;this.#pointer=e.pointerId;this.#knob.setPointerCapture(e.pointerId);this.#move(e);},{signal});
 this.#knob.addEventListener('pointermove',e=>{if(e.pointerId===this.#pointer)this.#move(e)},{signal});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])this.#knob.addEventListener(name,e=>{if(e.pointerId===this.#pointer)this.#pointer=null;},{signal});
 }
 disconnectedCallback(){this.#controller?.abort();this.#controller=undefined;this.#pointer=null;this.#audio?.close().catch(()=>{});this.#audio=undefined;}
 get level(){return this.#level;}
 setLevel(value,play=false){if(!this.#controller||typeof value!=='number'||!Number.isFinite(value))return false;const next=Math.max(0,Math.min(4,Math.round(value)));if(next===this.#level){this.#range.value=String(next);return false;}this.#level=next;this.#paint();if(play&&this.#sound.checked)this.#click();this.dispatchEvent(new CustomEvent('bento-change',{bubbles:true,detail:{level:next,label:this.#names[next]}}));return true;}
 #move(event){const rect=this.#knob.getBoundingClientRect(),x=event.clientX-(rect.left+rect.width/2),y=event.clientY-(rect.top+rect.height/2);if(Math.hypot(x,y)<rect.width*.12)return;const angle=Math.atan2(x,-y)*180/Math.PI;this.setLevel((Math.max(-135,Math.min(135,angle))+135)/67.5,true);}
 #paint(){this.dataset.level=String(this.#level);this.style.setProperty('--angle',(-135+67.5*this.#level)+'deg');this.style.setProperty('--flame-scale',this.#level/4);this.#range.value=String(this.#level);this.#range.setAttribute('aria-valuetext',this.#names[this.#level]);this.querySelector('.name').textContent=this.#names[this.#level];this.querySelector('.level-number').textContent=String(this.#level);this.querySelector('[data-step="-1"]').disabled=this.#level===0;this.querySelector('[data-step="1"]').disabled=this.#level===4;}
 #click(){try{const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;this.#audio??=new Ctx();const a=this.#audio;if(a.state==='suspended')a.resume().catch(()=>{});const oscillator=a.createOscillator(),gain=a.createGain();oscillator.type='triangle';oscillator.frequency.setValueAtTime(210,a.currentTime);gain.gain.setValueAtTime(.05,a.currentTime);gain.gain.exponentialRampToValueAtTime(.001,a.currentTime+.035);oscillator.connect(gain).connect(a.destination);oscillator.start();oscillator.stop(a.currentTime+.04);}catch{/* Unsupported or blocked sound must not change selection. */}}
}
if(!customElements.get('bento-heat-dial'))customElements.define('bento-heat-dial',BentoHeatDial);
