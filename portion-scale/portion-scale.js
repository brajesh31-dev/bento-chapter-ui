export class BentoPortionScale extends HTMLElement{
 #form;#input;#controller;#servings=2;#base={rice:80,mushroom:50,scallion:10};
 connectedCallback(){if(this.#controller)return;this.#form=this.querySelector('form');this.#input=this.querySelector('input[type=range]');if(!this.#form||!this.#input)return;
 this.#controller=new AbortController();const signal=this.#controller.signal;this.#servings=Number(this.#input.value);this.#paint();
 this.#input.addEventListener('input',()=>this.setServings(Number(this.#input.value)),{signal});
 this.querySelectorAll('[data-step]').forEach(btn=>btn.addEventListener('click',()=>this.setServings(this.#servings+Number(btn.dataset.step)),{signal}));
 this.#form.addEventListener('reset',event=>{event.preventDefault();this.setServings(Number(this.#input.defaultValue));},{signal});}
 disconnectedCallback(){this.#controller?.abort();this.#controller=undefined;}
 get servings(){return this.#servings;}
 get ingredients(){return Object.fromEntries(Object.entries(this.#base).map(([name,amount])=>[name,amount*this.#servings]));}
 setServings(value){if(!this.#controller||typeof value!=='number'||!Number.isFinite(value))return false;const next=Math.max(Number(this.#input.min),Math.min(Number(this.#input.max),Math.round(value)));if(next===this.#servings){this.#input.value=String(next);return false;}this.#servings=next;this.#paint();this.dispatchEvent(new CustomEvent('bento-change',{bubbles:true,detail:{servings:next,ingredients:this.ingredients}}));return true;}
 #paint(){this.#input.value=String(this.#servings);this.querySelector('.quantity').textContent=String(this.#servings);
 for(const [name,grams] of Object.entries(this.ingredients))this.querySelector('[data-ingredient="'+name+'"]').textContent=grams+' g';
 this.querySelector('[role=status]').textContent=this.#servings+' serving'+(this.#servings===1?'':'s')+' · '+Object.values(this.ingredients).reduce((a,b)=>a+b,0)+' g total';
 this.style.setProperty('--portion',this.#servings/Number(this.#input.max));this.querySelector('[data-step="-1"]').disabled=this.#servings===Number(this.#input.min);this.querySelector('[data-step="1"]').disabled=this.#servings===Number(this.#input.max);}
}
if(!customElements.get('bento-portion-scale'))customElements.define('bento-portion-scale',BentoPortionScale);
