export class BentoBoxReveal extends HTMLElement{
  #button; #panel; #label; #open=false; #controller;
  connectedCallback(){
    if(this.#controller) return;
    this.#button=this.querySelector('button[aria-controls]');if(!this.#button) return;
    this.#panel=[...this.querySelectorAll('[id]')].find(el=>el.id===this.#button.getAttribute('aria-controls'));
    this.#label=this.#button.querySelector('.state-label');if(!this.#panel||!this.#label) return;
    this.#controller=new AbortController();const signal=this.#controller.signal;
    this.#open=this.#button.getAttribute('aria-expanded')==='true';this.#paint();
    this.#button.addEventListener('click',()=>this.setOpen(!this.#open),{signal});
    this.addEventListener('keydown',event=>{if(event.key==='Escape'&&this.#open){event.preventDefault();this.setOpen(false);this.#button.focus();}},{signal});
  }
  disconnectedCallback(){this.#controller?.abort();this.#controller=undefined;}
  get open(){return this.#open;}
  setOpen(value){const next=Boolean(value);if(!this.#controller||next===this.#open)return false;
    if(!next&&this.#panel.contains(document.activeElement))this.#button.focus();
    this.#open=next;this.#paint();
    this.dispatchEvent(new CustomEvent('bento-change',{detail:{open:next},bubbles:true}));return true;
  }
  #paint(){this.dataset.state=this.#open?'open':'closed';this.#button.setAttribute('aria-expanded',String(this.#open));this.#button.setAttribute('aria-label',this.#open?'Hide lunch details':'Reveal lunch details');this.#panel.hidden=!this.#open;this.#label.textContent=this.#open?'Close the box':'Open the box';}
}
if(!customElements.get('bento-box-reveal'))customElements.define('bento-box-reveal',BentoBoxReveal);
