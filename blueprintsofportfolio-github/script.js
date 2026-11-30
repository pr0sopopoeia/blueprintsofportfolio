(function(){
var S=window.SITE,$=function(i){return document.getElementById(i)},cur=null;
function today(){var n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');}
function dateLabel(s){var d=new Date(s.date+'T00:00:00');return d.toLocaleDateString('en-US',{month:'short',day:'numeric',weekday:'short'})+(s.time?' · '+s.time:'');}
function upcoming(){return (S.slots||[]).filter(function(s){return s.date>=today()}).sort(function(a,b){return a.date<b.date?-1:1});}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
$('nm').textContent=S.name;document.title=S.name;
if(S.instagram){$('li').href='https://www.instagram.com/'+encodeURIComponent(S.instagram)+'/';}else $('li').hidden=true;
if(S.email){$('lm').href='mailto:'+S.email;}else $('lm').hidden=true;
var slots=$('slots'),dates=upcoming();
if(!dates.length)slots.appendChild(el('span','muted','no dates available'));
dates.forEach(function(s){slots.appendChild(el('span','chip',dateLabel(s)));});
var grid=$('grid');
(S.flash||[]).forEach(function(it){
  var card=el('article','card'+(it.sold?' sold':'')),img=el('img');
  img.src=it.image;img.alt=it.title;img.loading='lazy';
  card.appendChild(img);card.appendChild(el('h3',null,it.title));
  if(it.note)card.appendChild(el('p',null,it.note));
  if(it.sold)card.appendChild(el('span','sold-tag','sold'));
  else{img.addEventListener('click',function(){openModal(it)});img.tabIndex=0;img.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openModal(it)}});}
  grid.appendChild(card);
});
function requestText(){return [
  'tattoo request','',
  'name: '+$('onm').value,
  'instagram id: '+$('oig-id').value,
  'email: '+$('oemail').value,
  'flash name: '+$('oflash').value,
  'size & placement: '+$('opl').value,
  'date: '+$('osel').value
].join('\n');}
function openModal(item){
  cur=item;$('oi').src=item.image;$('ot').textContent=item.title;$('oflash').value=item.title;$('ost').textContent='';
  var select=$('osel');select.innerHTML='';
  dates.forEach(function(s){var o=el('option',null,dateLabel(s));o.value=dateLabel(s);select.appendChild(o);});
  if(!dates.length){var other=el('option',null,'date to be discussed');other.value=other.textContent;select.appendChild(other);}
  $('omail').disabled=!S.email;$('oig').disabled=!S.instagram;$('ov').hidden=false;
}
$('ocl').onclick=function(){$('ov').hidden=true;};
$('ov').addEventListener('click',function(e){if(e.target===$('ov'))$('ov').hidden=true;});
$('omail').onclick=function(){location.href='mailto:'+S.email+'?subject='+encodeURIComponent('Tattoo request: '+cur.title)+'&body='+encodeURIComponent(requestText());};
$('oig').onclick=function(){
  var text=requestText(),done=function(message){$('ost').textContent=message;};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){done('request copied')},function(){done('copy unavailable — please copy the details manually')});}
  else done('copy unavailable — please copy the details manually');
  window.open('https://ig.me/m/'+encodeURIComponent(S.instagram),'_blank','noopener');
};
})();
