const events = [
  [2,'Müzik','Gece Frekansı','Kadıköy','Ses Terası','21:00','Elektronik müzik ve canlı davul, terasta aynı sahneyi paylaşıyor.','FREKANS','#3346e9','#e4ff74'],
  [4,'Sergi','Form ve Boşluk','Karaköy','Galeri On','11:00','Altı heykeltıraşın ışık ve gölgeyle değişen yerleştirmelerini keşfet.','FORM','#ff6136','#211918'],
  [6,'Sinema','Ay Işığında Sinema','Beşiktaş','Bahçe Perde','20:30','Üç kısa filmin açık hava gösteriminin ardından yönetmenlerle söyleşi.','AY IŞIĞI','#191932','#ffb7db'],
  [8,'Atölye','Linol Baskı','Balat','Stüdyo İz','14:00','Kendi desenini oy ve ilk kartpostalını bas. Malzemeler atölyede.','BASKI','#f6c7ed','#562487'],
  [10,'Müzik','Boğazda Caz','Üsküdar','Kıyı Sahne','19:30','Piyano, kontrbas ve trompet üçlüsünden gün batımında doğaçlamalar.','CAZ','#ffd44e','#192321'],
  [12,'Sergi','Kent Katmanları','Beyoğlu','Oda 12','12:00','İstanbul’un dönüşümünü arşiv fotoğrafları ve güncel çizimlerle izle.','KENT','#104b42','#97ebcd']
].map(([day,type,name,district,venue,time,description,word,bg,ink],id) =>
  ({id,day,type,name,district,venue,time,description,word,bg,ink}))

const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
let category = 'Tümü'
let onlySaved = false
let favorites = new Set()
try {
  favorites = new Set(JSON.parse(localStorage.getItem('rota-v1')) || [])
} catch { /* Storage may be disabled. */ }

function poster({id,word,bg,ink}) {
  const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('')
  const shapes = [
    repeat(26,i=>`<ellipse cx="${70+i*11}" cy="100" rx="51" ry="90" transform="rotate(${i*6} ${70+i*11} 100)" fill="none" stroke="${ink}" stroke-width="3"/>`),
    repeat(12,i=>`<rect x="165" y="-20" width="70" height="240" rx="35" transform="rotate(${i*15} 200 100)"/>`)+'<circle cx="200" cy="100" r="46" fill="#ff6136"/>',
    '<circle cx="200" cy="103" r="88"/><circle cx="244" cy="73" r="74" fill="#191932"/>'+repeat(7,i=>`<path transform="translate(${45+i*51} ${35+(i*73)%130})" d="M0 -25Q2 0 19 0Q0 2 0 25Q-2 0 -19 0Q0 -2 0 -25"/>`),
    repeat(14,i=>`<rect x="120" y="20" width="160" height="160" fill="none" stroke="${ink}" stroke-width="4" transform="rotate(${i*10} 200 100) scale(${1-i*.05}) translate(${i*8} 0)"/>`),
    repeat(9,i=>`<ellipse cx="${40+i*40}" cy="${104+36*Math.sin(i)}" rx="18" ry="65" transform="rotate(20 ${40+i*40} 104)"/>`),
    repeat(12,i=>`<path d="M${i*35} 198v-${50+(i*73)%140}l30 -22V198Z"/>`)
  ]
  return `<svg aria-hidden="true" class="poster" viewBox="0 0 400 285" fill="${ink}">
    <rect width="400" height="285" fill="${bg}"/>${shapes[id]}
    <text x="200" y="265" font-size="72" font-weight="1000" letter-spacing="-4" text-anchor="middle" textLength="350" lengthAdjust="spacingAndGlyphs">${word}</text></svg>`
}

function details(e) {
  return `<div class="meta">${e.day} MAYIS · ${e.time}<span>${e.type}</span></div>
    <h2 id="event-${e.id}">${e.name}</h2><div class="place">${e.venue} · ${e.district}</div>`
}

function toggle(id) {
  if (favorites.has(id)) favorites.delete(id)
  else favorites.add(id)
  try { localStorage.setItem('rota-v1',JSON.stringify([...favorites])) } catch {}
  render()
}

function show(e) {
  $('article').innerHTML = details(e).replace(`event-${e.id}`,'title') +
    `<p>${e.description}</p><button>${favorites.has(e.id)?'Favorilerden çıkar':'Favorilere ekle'}</button>`
  $('article button').onclick = () => { dialog.close(); toggle(e.id) }
  dialog.showModal()
}

const normalize = value => value.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/\p{M}/gu,'')
function render() {
  $('#count').textContent = favorites.size
  $('#discover').setAttribute('aria-pressed',!onlySaved)
  $('#saved').setAttribute('aria-pressed',onlySaved)
  for (const button of $('#categories').children)
    button.setAttribute('aria-pressed',button.textContent === category)
  const query = normalize($('#search').value.trim())
  const list = events.filter(e =>
    (!onlySaved || favorites.has(e.id)) &&
    (category === 'Tümü' || e.type === category) &&
    normalize([e.name,e.district,e.venue].join(' ')).includes(query))
  list.sort((a,b)=>$('#order').selectedIndex ? b.day-a.day : a.day-b.day)
  $('#status').textContent = list.length ? `${list.length} etkinlik` :
    onlySaved && !favorites.size ? 'Favorilerin boş. Kalbe dokunarak etkinlik kaydet.' : 'Eşleşen etkinlik bulunamadı.'
  const grid = $('#grid')
  grid.replaceChildren()
  if (!list.length) {
    grid.innerHTML = '<button>Tüm etkinlikleri göster</button>'
    grid.firstChild.onclick = () => reset(false)
  }
  for (const e of list) {
    const card = document.createElement('div')
    card.className = 'card'
    card.innerHTML = `<button class="open">${poster(e)}${details(e)}</button>
      <button class="heart" aria-label="Favori · ${e.name}" aria-pressed="${favorites.has(e.id)}">
      <svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="${favorites.has(e.id)?'currentColor':'none'}"><path d="M12 21 3 12C-2 5 7 0 12 6C17 0 26 5 21 12Z"/></svg></button>`
    card.firstChild.onclick = () => show(e)
    card.lastChild.onclick = () => { toggle(e.id); $('#event-'+e.id)?.closest('.card').querySelector('.heart').focus() }
    grid.append(card)
  }
}

function reset(saved) {
  onlySaved = saved
  category = 'Tümü'
  $('#search').value = ''
  render()
}
for (const type of new Set(['Tümü',...events.map(e=>e.type)])) {
  const button = document.createElement('button')
  button.textContent = type
  button.onclick = () => { category = type; render() }
  $('#categories').append(button)
}
$('#discover').onclick = () => reset(false)
$('#saved').onclick = () => reset(true)
$('#search').oninput = render
$('#order').onchange = render
render()

