export class BentoPantryChips extends HTMLElement{
 #controller;#form;#inputs=[];#recipes=[];#signature='';
 connectedCallback(){if(this.#controller)return;this.#form=this.querySelector('form');if(!this.#form)return;
 this.#inputs=[...this.#form.querySelectorAll('input[name=ingredient]')];this.#recipes=[...this.querySelectorAll('[data-ingredients]')];this.#controller=new AbortController();const signal=this.#controller.signal;
 this.#signature=this.selected.join('|');this.#paint();this.#form.addEventListener('change',e=>{if(this.#inputs.includes(e.target))this.#commit()},{signal});
 this.#form.addEventListener('reset',e=>{e.preventDefault();this.setSelected(this.#inputs.filter(i=>i.defaultChecked).map(i=>i.value));},{signal});}
 disconnectedCallback(){this.#controller?.abort();this.#controller=undefined;}
 get selected(){return this.#inputs.filter(i=>i.checked).map(i=>i.value)}
 get matches(){const selection=this.selected;return this.#recipes.filter(li=>selection.every(s=>li.dataset.ingredients.split(' ').includes(s))).map(li=>li.querySelector('strong').textContent)}
 setSelected(values){if(!this.#controller||!Array.isArray(values)||values.some(v=>typeof v!=='string'||!this.#inputs.some(i=>i.value===v)))return false;const chosen=new Set(values);this.#inputs.forEach(i=>{i.checked=chosen.has(i.value)});return this.#commit()}
 #commit(){const signature=this.selected.join('|');if(signature===this.#signature)return false;this.#signature=signature;this.#paint();this.dispatchEvent(new CustomEvent('bento-change',{bubbles:true,detail:{selected:this.selected,matches:this.matches}}));return true}
 #paint(){const selected=this.selected;for(const li of this.#recipes)li.hidden=!selected.every(s=>li.dataset.ingredients.split(' ').includes(s));const total=this.matches.length;this.querySelector('[role=status]').textContent=total+' recipe'+(total===1?'':'s')+' · '+(selected.length?selected.length+' selected':'no filters');this.querySelector('.empty').hidden=total>0;}
}
if(!customElements.get('bento-pantry-chips'))customElements.define('bento-pantry-chips',BentoPantryChips);
