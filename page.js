const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const smooth=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
$$('.more').forEach(m=>{const s=$('.strip',m),b=$$('.arr button',m);const upd=()=>{b[0].parentElement.style.visibility=s.scrollWidth>s.clientWidth+8?'':'hidden';b[0].disabled=s.scrollLeft<8;b[1].disabled=s.scrollLeft>s.scrollWidth-s.clientWidth-8};
  b.forEach(x=>x.onclick=()=>s.scrollBy({left:x.dataset.go*s.clientWidth*.7,behavior:smooth()}));s.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()});
/* larger picture: step through one project's pictures */
const Z=$('#zoom'),zi=$('.zi img'),zt=$('p',Z);let list=[],at=0,from=null;
const look=i=>{at=(i+list.length)%list.length;const o=$('img',list[at]);zi.src=o.src;zi.alt=o.alt;zt.textContent=(at+1)+' of '+list.length};
document.addEventListener('click',e=>{const d=e.target.closest('button.dev');if(d){from=d;list=$$('button.dev',d.closest('.work')).filter(x=>x.getClientRects().length);look(list.indexOf(d));Z.showModal()}});
$$('[data-z]',Z).forEach(b=>b.onclick=()=>+b.dataset.z?look(at+ +b.dataset.z):Z.close());
Z.addEventListener('keydown',e=>{if(e.key==='ArrowRight')look(at+1);if(e.key==='ArrowLeft')look(at-1)});Z.addEventListener('click',e=>{if(e.target.classList.contains('zi'))Z.close()});Z.addEventListener('close',()=>from&&from.focus());
/* the demo of the dashboard */
const D=$('#demo'),opener=$('a[href="#demo"]');opener.onclick=e=>{e.preventDefault();const f=document.createElement('iframe');f.src='demo/index.html';f.title='Betty’s Admin, demo';$('.fr').replaceChildren(f);D.showModal()};
$('button',D).onclick=()=>D.close();D.addEventListener('close',()=>{$('.fr').replaceChildren();opener.focus()});addEventListener('message',e=>{if(e.data==='demo:close'||e.data?.type==='demo:close')D.close()});
/* drag the rows with the mouse; touch already scrolls by itself */
$$('.strip,.four,.three').forEach(s=>{let x0,l0,last,t,v=0,on=0,raf,moved=false;
  const can=()=>s.scrollWidth>s.clientWidth+4,fit=()=>s.classList.toggle('can',can());fit();addEventListener('resize',fit);addEventListener('load',fit);
  const end=()=>{s.classList.remove('drag');s.style.scrollSnapType=''};
  s.addEventListener('dragstart',e=>e.preventDefault());
  s.addEventListener('pointerdown',e=>{moved=false;if(e.pointerType!=='mouse'||e.button||!can())return;cancelAnimationFrame(raf);on=1;x0=last=e.clientX;l0=s.scrollLeft;t=e.timeStamp;v=0});
  s.addEventListener('pointermove',e=>{if(!on)return;const d=e.clientX-x0;
    if(on===1){if(Math.abs(d)<6)return;on=2;moved=true;s.setPointerCapture(e.pointerId);s.style.scrollSnapType='none';s.classList.add('drag')}
    s.scrollLeft=l0-d;const dt=Math.max(1,e.timeStamp-t);v=.7*v+.3*(e.clientX-last)/dt;last=e.clientX;t=e.timeStamp});
  const up=e=>{if(on===2){let w=e.timeStamp-t>80||smooth()==='auto'?0:v*16;
      const glide=()=>{if(Math.abs(w)<.4)return end();s.scrollLeft-=w;w*=.94;raf=requestAnimationFrame(glide)};
      s.classList.remove('drag');glide()}on=0};
  s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);addEventListener('pointerup',()=>{if(on===1)on=0});
  s.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopPropagation()}moved=false},true)});
/* the same in the larger picture, with mouse or finger */
{const z=$('.zi');let x=null,did=false;z.addEventListener('dragstart',e=>e.preventDefault());
z.addEventListener('pointerdown',e=>{did=false;if(e.isPrimary&&!e.button){x=e.clientX;z.setPointerCapture(e.pointerId)}});
z.addEventListener('pointermove',e=>{if(x!==null)zi.style.transform=`translateX(${e.clientX-x}px)`});
z.addEventListener('pointerup',e=>{if(x===null)return;const d=e.clientX-x;x=null;zi.style.transform='';did=Math.abs(d)>6;if(Math.abs(d)>50)look(at+(d<0?1:-1))});
z.addEventListener('pointercancel',()=>{x=null;zi.style.transform=''});
z.addEventListener('click',e=>{if(did||document.elementFromPoint(e.clientX,e.clientY)===zi)e.stopPropagation();did=false})}
