(function(){
  var D = window.DOCTOR, $ = function(i){return document.getElementById(i)};
  document.documentElement.style.setProperty('--c', D.color || '#0f766e');
  document.title = D.name + ' | ' + D.specialty;
  var meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.content = D.color;
  if (D.demo) $('demoBar').hidden = false;
  $('brand').textContent = D.name;
  $('name').textContent = D.name;
  $('spec').textContent = D.specialty;
  $('title').textContent = D.title;
  $('tagline').textContent = D.tagline;
  $('about-t').textContent = D.about;
  $('fee').textContent = D.fee || '';
  $('addr').textContent = D.clinic;
  $('foot').textContent = D.name + ' - ' + D.clinic;
  tel = 'tel:' + D.phone;
  var wa = 'https://wa.me/' + D.whatsapp;
  ['callBtn','dockCall','phoneLink'].forEach(function(i){ $(i).href = tel; });
  $('phoneLink').textContent = D.phone;
  ['waBtn','dockWa'].forEach(function(i){ $(i).href = wa; });
  if (D.map) $('mapBtn').href = D.map; else $('mapBtn').hidden = true;
  var av = $('avatar');
  if (D.photo) { var im = new Image(); im.src = D.photo; im.alt = D.name; av.appendChild(im); }
  else { av.textContent = D.name.replace(/^د\.?\s*/,'').charAt(0); }
  (D.services||[]).forEach(function(s){
    var d = document.createElement('div'); d.className = 'svc';
    var b = document.createElement('b'); b.textContent = s.t;
    var p = document.createElement('span'); p.textContent = s.d || '';
    d.appendChild(b); d.appendChild(p); $('svc').appendChild(d);
  });
  var pick = $('dayPick');
  (D.hours||[]).forEach(function(r){
    var tr = document.createElement('tr'); if (/مغلق/.test(r.h)) tr.className = 'off';
    var a = document.createElement('td'); a.textContent = r.d;
    var b = document.createElement('td'); b.textContent = r.h;
    tr.appendChild(a); tr.appendChild(b); $('hrs').appendChild(tr);
    if (!/مغلق/.test(r.h)) { var o = document.createElement('option'); o.value = r.d; o.textContent = r.d + ' (' + r.h + ')'; pick.appendChild(o); }
  });
  $('bookForm').addEventListener('submit', function(e){
    e.preventDefault();
    var f = e.target;
    var msg = 'طلب حجز\nالاسم: ' + f.n.value + '\nالموبايل: ' + f.p.value + '\nاليوم: ' + f.d.value + (f.r.value ? '\nالسبب: ' + f.r.value : '');
    window.open(wa + '?text=' + encodeURIComponent(msg), '_blank');
  });
  var burger = $('burger'), nav = $('nav');
  burger.addEventListener('click', function(){ var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  nav.addEventListener('click', function(){ nav.classList.remove('open'); });
  var ld = { "@context":"https://schema.org","@type":"Physician","name":D.name,"medicalSpecialty":D.specialty,"telephone":D.phone,"address":D.clinic };
  var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
})();
