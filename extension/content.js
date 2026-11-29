/* PandWise voor Funda: voegt op een woningpagina een knop toe die de gratis PandWise-woningcheck opent.
   Er wordt niets verstuurd door de extensie zelf: de gegevens staan in het deel na # van de link,
   dat de browser niet naar een server stuurt. PandWise leest het lokaal in uw browser. */
(function(){
  if(window.__pandwiseKnop) return; window.__pandwiseKnop=true;
  var BASIS='https://pandwise.nl/';
  function tekst(){ return (document.body&&document.body.innerText||'').replace(/ /g,' '); }
  function getal(s){ return parseInt(String(s).replace(/\./g,'').replace(/[^\d]/g,''),10); }
  function zoek(re,min,max){ var m=tekst().match(re); if(!m) return null; var n=getal(m[1]); return (n>=min&&n<=max)?n:null; }
  function gegevens(){
    // vraagprijs: "€ 525.000 k.k." of "v.o.n."; oppervlakte en perceel uit de kenmerken
    var prijs=zoek(/€\s*([\d.]{5,10})\s*(?:k\.k\.|v\.o\.n\.)/i,20000,20000000);
    var wonen=zoek(/Woonoppervlakte\s*[:\n ]\s*(\d{2,4})\s*m²/i,15,2000);
    var perceel=zoek(/Perceel(?:oppervlakte)?\s*[:\n ]\s*([\d.]{2,7})\s*m²/i,15,100000);
    return {prijs:prijs,wonen:wonen,perceel:perceel};
  }
  function link(){
    var g=gegevens(), p=new URLSearchParams();
    p.set('q',location.origin+location.pathname);          // PandWise haalt het adres uit de Funda-link
    if(g.prijs) p.set('vp',g.prijs);
    if(g.wonen) p.set('w',g.wonen);
    if(g.perceel) p.set('pc',g.perceel);
    return BASIS+'#'+p.toString();
  }
  var a=document.createElement('a');
  a.id='pandwise-knop'; a.textContent='Check met PandWise'; a.target='_blank'; a.rel='noopener';
  a.title='Gratis woningcheck: indicatieve waarde, fundering, klimaat en geluid (geen taxatie)';
  a.style.cssText='position:fixed;right:18px;bottom:18px;z-index:2147483647;background:#003057;color:#fff;font:600 14px/1 Arial,sans-serif;padding:12px 16px;border-radius:10px;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.3);border:2px solid #E5A138';
  a.addEventListener('mouseenter',function(){ a.style.background='#0A4A80'; });
  a.addEventListener('mouseleave',function(){ a.style.background='#003057'; });
  a.addEventListener('click',function(){ a.href=link(); });   // actuele gegevens bij het klikken
  a.href=BASIS;
  document.documentElement.appendChild(a);
})();
