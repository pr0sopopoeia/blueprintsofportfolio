
(function(){
var S=window.SITE,$=function(i){return document.getElementById(i)},cur=null;

function today(){
  var n=new Date();
  return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');
}

function dateLabel(s){
  var d=new Date(s.date+'T00:00:00');
  return d.toLocaleDateString('en-US',{month:'short',day:'numeric',weekday:'short'})+(s.time?' · '+s.time:'');
}

function upcoming(){
  return (S.slots||[]).filter(function(s){return s.date>=today()}).sort(function(a,b){return a.date<b.date?-1:1});
}

function el(t,c,x){
  var e=document.createElement(t);
  if(c)e.className=c;
  if(x!=null)e.textContent=x;
  return e;
}

$('nm').textContent=S.name;
document.title=S.name;

if(S.instagram){
  $('li').href='https://www.instagram.com/'+encodeURIComponent(S.instagram)+'/';
}else $('li').hidden=true;

if(S.email){
  $('lm').href='mailto:'+S.email;
}else $('lm').hidden=true;

if(S.email){
  $('cmail-link').href='mailto:'+S.email;
  $('cmail-link').textContent=S.email;
}else $('cmail').hidden=true;

if(S.instagram){
  $('cig-link').href='https://ig.me/m/'+encodeURIComponent(S.instagram);
  $('cig-link').textContent='@'+S.instagram;
}else $('cig').hidden=true;

var slots=$('slots'),dates=upcoming();

if(!dates.length)slots.appendChild(el('span','muted','no dates available'));

dates.forEach(function(s){
  slots.appendChild(el('span','chip',dateLabel(s)));
});

function renderFlash(items){
  var grid=$('grid');
  grid.innerHTML='';

  if(!items.length){
    grid.appendChild(el('p','muted','no flash designs available'));
    return;
  }

  items.forEach(function(it){
    var card=el('article','card'+(it.sold?' sold':'')),img=el('img');

    img.src=it.image;
    img.alt=it.title;
    img.loading='lazy';

    img.onerror=function(){
      card.remove();
    };

    card.appendChild(img);
    card.appendChild(el('h3',null,it.title));

    if(it.note)card.appendChild(el('p',null,it.note));
    if(it.sold)card.appendChild(el('span','sold-tag','sold'));

    img.tabIndex=0;
    img.setAttribute('role','button');
    img.setAttribute('aria-label','enlarge '+it.title);

    img.addEventListener('click',function(){openLightbox(it)});

    img.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '){
        e.preventDefault();
        openLightbox(it);
      }
    });

    grid.appendChild(card);
  });
}

function loadFlash(){
  var url=new URL('images/flash-list.json',document.baseURI);

  fetch(url,{cache:'no-store'})
    .then(function(response){
      if(!response.ok)throw new Error('Flash list not found');
      return response.json();
    })
    .then(function(items){
      renderFlash(items);
    })
    .catch(function(error){
      console.error(error);
      renderFlash([]);
    });
}

function openLightbox(item){
  cur=item;
  $('lbi').src=item.image;
  $('lbi').alt=item.title;
  $('lbt').textContent=item.title;
  $('lbn').textContent=item.sold?'sold':(item.note||'');
  $('lbr').hidden=!!item.sold;
  $('lb').hidden=false;
  $('lbc').focus();
}

function closeLightbox(){
  $('lb').hidden=true;
}

$('lbc').onclick=closeLightbox;

$('lb').addEventListener('click',function(e){
  if(e.target===$('lb')||e.target===$('lbi'))closeLightbox();
});

$('lbr').onclick=function(){
  var it=cur;
  closeLightbox();
  openModal(it);
};

document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){
    closeLightbox();
    $('ov').hidden=true;
  }
});

function requestText(){
  return [
    'tattoo request','',
    'name: '+$('onm').value,
    'instagram id: '+$('oig-id').value,
    'email: '+$('oemail').value,
    'flash name: '+$('oflash').value,
    'size & placement: '+$('opl').value,
    'date: '+$('osel').value
  ].join('\n');
}

function openModal(item){
  cur=item;
  $('oi').src=item.image;
  $('ot').textContent=item.title;
  $('oflash').value=item.title;
  $('ost').textContent='';

  var select=$('osel');
  select.innerHTML='';

  dates.forEach(function(s){
    var o=el('option',null,dateLabel(s));
    o.value=dateLabel(s);
    select.appendChild(o);
  });

  if(!dates.length){
    var other=el('option',null,'date to be discussed');
    other.value=other.textContent;
    select.appendChild(other);
  }

  $('omail').disabled=!S.email;
  $('oig').disabled=!S.instagram;
  $('ov').hidden=false;
}

$('ocl').onclick=function(){
  $('ov').hidden=true;
};

$('ov').addEventListener('click',function(e){
  if(e.target===$('ov'))$('ov').hidden=true;
});

$('omail').onclick=function(){
  location.href='mailto:'+S.email+
    '?subject='+encodeURIComponent('Tattoo request: '+cur.title)+
    '&body='+encodeURIComponent(requestText());
};

$('oig').onclick=function(){
  var text=requestText(),done=function(message){
    $('ost').textContent=message;
  };

  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(
      function(){done('request copied')},
      function(){done('copy unavailable — please copy the details manually')}
    );
  }else{
    done('copy unavailable — please copy the details manually');
  }

  window.open('https://ig.me/m/'+encodeURIComponent(S.instagram),'_blank','noopener');
};

loadFlash();

// Loading screen
var loader=$('loader'),start=Date.now(),hidden=false;

function hideLoader(){
  if(hidden||!loader)return;
  hidden=true;
  loader.classList.add('done');
  setTimeout(function(){loader.remove();},700);
}

function onLoaded(){
  setTimeout(hideLoader,Math.max(0,4500-(Date.now()-start)));
}

if(document.readyState==='complete'){
  onLoaded();
}else{
  window.addEventListener('load',onLoaded);
}

setTimeout(hideLoader,8000);

})();
