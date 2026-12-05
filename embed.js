/* PandWise insluitcode: zet de woningcheck en de bronvermelding op de pagina.
   De woningcheck werkt alleen zolang de zichtbare link naar pandwise.nl er staat. */
(function(){ 'use strict';
  var s=document.currentScript; if(!s||!s.parentNode) return;
  var basis=new URL('.',s.src).href, q=s.getAttribute('data-params')||'embed=1', h=parseInt(s.getAttribute('data-hoogte'),10)||900;
  var doel=new URL(basis).origin; if(!doel||doel==='null') doel='*';
  var f=document.createElement('iframe'); f.src=basis+'?'+q; f.title=(s.getAttribute('data-titel')||'PandWise woningcheck').slice(0,120); f.style.cssText='width:100%;height:'+h+'px;border:0';
  var p=document.createElement('p'); p.style.cssText='margin:6px 0 0;font:13px/1.4 Arial,sans-serif;color:#5B6773'; p.appendChild(document.createTextNode('Woningcheck door '));
  var a=document.createElement('a'); a.href='https://pandwise.nl/'; a.target='_blank'; a.rel='noopener'; a.textContent='PandWise'; p.appendChild(a);
  s.parentNode.insertBefore(f,s); s.parentNode.insertBefore(p,s);
  function zichtbaar(){
    if(!document.documentElement.contains(a)) return false;
    if(!/^https:\/\/pandwise\.nl\/?$/.test(a.href)||/nofollow|ugc|sponsored/i.test(a.rel)||!/PandWise/.test(a.textContent)) return false;
    var r=a.getBoundingClientRect(); if(r.width<20||r.height<8) return false;
    for(var el=a; el&&el.nodeType===1; el=el.parentElement){ var c=getComputedStyle(el); if(c.display==='none'||c.visibility==='hidden'||parseFloat(c.opacity)<0.6) return false; }
    if(parseFloat(getComputedStyle(a).fontSize)<10) return false;
    return true;
  }
  function stuur(){ try{ f.contentWindow.postMessage({pandwise:'backlink',ok:zichtbaar()},doel); }catch(e){} }
  f.addEventListener('load',stuur); setInterval(stuur,2000);
  window.addEventListener('message',function(e){ if(e.source===f.contentWindow&&e.data&&e.data.pandwise==='vraag') stuur(); });
})();
