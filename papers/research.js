'use strict';
const mode=document.querySelector('#theme');
const root=document.documentElement;
function labelTheme(){
 const next=root.dataset.theme==='dark'?'light':'dark';
 mode.setAttribute('aria-label',mode.dataset[next]);
 mode.title=mode.dataset[next];
}
mode.hidden=false;
labelTheme();
mode.addEventListener('click',()=>{
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
 try{localStorage.setItem('as-site-theme',root.dataset.theme)}catch{}
 labelTheme();
});
const filters=document.querySelector('.filters');
if(filters){
 const tabs=filters.querySelectorAll('button');
 const entries=document.querySelectorAll('[data-category]');
 filters.hidden=false;
 for(const tab of tabs)tab.addEventListener('click',()=>{
  for(const el of tabs)el.setAttribute('aria-pressed',String(el===tab));
  for(const el of entries)el.hidden=tab.dataset.topic!=='all'&&el.dataset.category!==tab.dataset.topic;
 });
}
const copy=document.querySelector('#copy');
if(copy){
 const original=copy.textContent;
 const target=document.querySelector('#bibtex code');
 let reset;
 copy.hidden=false;
 copy.addEventListener('click',async()=>{
  clearTimeout(reset);
  try{
   await navigator.clipboard.writeText(target.textContent);
   copy.textContent=copy.dataset.done;
  }catch{
   const range=document.createRange();
   range.selectNodeContents(target);
   const selection=window.getSelection();
   selection.removeAllRanges();
   selection.addRange(range);
   copy.textContent=copy.dataset.selected;
  }
  reset=setTimeout(()=>{copy.textContent=original},2500);
 });
}
