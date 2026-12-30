const $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* Menu na telefonie */
const menu=document.querySelector('.menu'),nav=document.getElementById('nav');
const ustawMenu=o=>{menu.setAttribute('aria-expanded',o);nav.classList.toggle('otwarte',o)};
menu.addEventListener('click',()=>ustawMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.addEventListener('click',e=>e.target.closest('a')&&ustawMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('otwarte')){ustawMenu(false);menu.focus()}});

/* Zakładki z przesuwaną pigułą (tematy workbooków i formaty thrillera) */
$$('[role=tablist]').forEach(lista=>{
  const tabs=$$('[role=tab]',lista),pig=lista.querySelector('.pigula');
  const przesun=(t,anim)=>{
    if(!anim)pig.style.transition='none';
    pig.style.transform=`translate(${t.offsetLeft}px,${t.offsetTop}px)`;
    pig.style.width=t.offsetWidth+'px';pig.style.height=t.offsetHeight+'px';
    if(!anim){void pig.offsetWidth;pig.style.transition=''}
  };
  const wybrana=()=>tabs.find(t=>t.getAttribute('aria-selected')==='true');
  const wybierz=t=>{
    tabs.forEach(x=>{
      const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;
      document.getElementById(x.getAttribute('aria-controls')).hidden=!on;
    });
    przesun(t,true);
    if(lista.classList.contains('formaty'))$$('.pbl__foto img').forEach(i=>i.classList.toggle('jest','t-'+i.dataset.f===t.id));
  };
  tabs.forEach((t,i)=>{
    t.addEventListener('click',()=>wybierz(t));
    t.addEventListener('keydown',e=>{
      const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];
      if(!d)return;e.preventDefault();
      const n=tabs[(i+d+tabs.length)%tabs.length];wybierz(n);n.focus();
    });
  });
  new ResizeObserver(()=>przesun(wybrana(),false)).observe(lista);
  document.fonts.ready.then(()=>przesun(wybrana(),false));
});

/* Pytania: bez JS wszystkie są rozwinięte */
$$('.t-acc').forEach((a,i)=>{
  const b=a.querySelector('button'),p=a.querySelector('.t-acc-panel');
  const ust=o=>{a.dataset.open=o;b.setAttribute('aria-expanded',o);p.inert=!o};
  ust(i===0);b.addEventListener('click',()=>ust(a.dataset.open!=='true'));
});

/* Taśma plakatów */
const tasma=document.querySelector('.pl__tasma'),strz=$$('.pl__strz button');
const stan=()=>{strz[0].disabled=tasma.scrollLeft<8;strz[1].disabled=tasma.scrollLeft>tasma.scrollWidth-tasma.clientWidth-8};
strz.forEach(b=>b.addEventListener('click',()=>tasma.scrollBy({left:b.dataset.d*tasma.clientWidth*.7,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})));
tasma.addEventListener('scroll',stan,{passive:true});addEventListener('resize',stan);stan();
