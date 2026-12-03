(function(){
  var D = window.DOCTOR, $ = function(i){return document.getElementById(i)};
  var IC={stethoscope:'<path d="M6 3v6a4 4 0 008 0V3M10 13v2a5 5 0 0010 0v-2"/><circle cx="20" cy="11" r="2"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',baby:'<circle cx="12" cy="9" r="5"/><path d="M9.5 9.5h.01M14.5 9.5h.01M10 12c1 1 3 1 4 0M5 21c1-4 4-5 7-5s6 1 7 5"/>',lungs:'<path d="M9 4v8c0 3-2 6-5 7 0-5 1-10 5-15zM15 4v8c0 3 2 6 5 7 0-5-1-10-5-15z"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',tooth:'<path d="M7 3c-3 0-4 3-3 6s1 6 2 10c1 2 2 0 2-3s1-3 2-3 2 0 2 3 1 5 2 3c1-4 1-7 2-10s0-6-3-6c-2 0-3 1-5 1S9 3 7 3z"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',bone:'<path d="M5 5a2 2 0 013 0l11 11a2 2 0 010 3 2 2 0 01-3 0L5 8a2 2 0 010-3z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',pin:'<path d="M12 21s-7-6-7-12a7 7 0 0114 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',cash:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>'};
function icon(k){ return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(IC[k]||IC.heart)+'</svg>'; }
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
  $('fee').innerHTML = D.fee ? '<i class="ic">'+icon('cash')+'</i><span></span>' : '';
  if (D.fee) $('fee').lastChild.textContent = D.fee;
  var st = [];
  if (D.years) st.push(['clock', D.years, 'سنة خبرة']);
  if (D.feeShort) st.push(['cash', D.feeShort, 'سعر الكشف']);
  if (D.city) st.push(['pin', D.city, 'موقع العيادة']);
  st.forEach(function(x){ var c = document.createElement('div'); c.className = 'st'; c.innerHTML = icon(x[0]) + '<b></b><span></span>'; c.querySelector('b').textContent = x[1]; c.querySelector('span').textContent = x[2]; $('stats').appendChild(c); });
  if (!st.length) $('stats').hidden = true;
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
    var ic = document.createElement('i'); ic.className = 'ic'; ic.innerHTML = icon(s.i); d.appendChild(ic);
    var tx = document.createElement('div');
    var b = document.createElement('b'); b.textContent = s.t;
    var p = document.createElement('span'); p.textContent = s.d || '';
    tx.appendChild(b); tx.appendChild(p); d.appendChild(tx); $('svc').appendChild(d);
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
