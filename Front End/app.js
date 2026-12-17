'use strict';
const LINES = [
  'New El-Marg,El-Marg,Ezbet El-Nakhl,Ain Shams,El-Matareyya,Helmeyet El-Zaitoun,Hadayek El-Zaitoun,Saray El-Qobba,Hammamat El-Qobba,Kobri El-Qobba,Manshiet El-Sadr,El-Demerdash,Ghamra,Al-Shohadaa,Orabi,Nasser,Sadat,Saad Zaghloul,Sayyeda Zeinab,El-Malek El-Saleh,Mar Girgis,El-Zahraa,Dar El-Salam,Hadayek El-Maadi,Maadi,Sakanat El-Maadi,Tora El-Balad,Kozzika,Tora El-Esmant,Elmasraa,Hadayek Helwan,Wadi Hof,Ain Helwan,Helwan University,Helwan',
  'Shubra Al Khaimah,Koliet El-Zeraa,Mezallat,Khalafawy,St. Teresa,Rod El-Farag,Masarra,Al-Shohadaa,Attaba,Mohamed Naguib,Sadat,Opera,Dokki,El Bohoth,Cairo University,Faisal,Giza,Omm El-Masryeen,Sakiat Mekky,El Monib',
  'Adly Mansour,Haykestep,Omar Ibn El Khattab,Qubaa,Hesham Barakat,El Nozha,El Shams Club,Alf Masken,Heliopolis,Haroun,Al-Ahram,Koleyet El-Banat,Stadium,Fair Zone,Abbassiya,Abdou Pasha,El-Geish,Bab El Shaaria,Attaba,Nasser,Maspero,Safaa Hijazy,Kit-Kat',
  'Kit-Kat,Sudan,Imbaba,El-Bohy,El-Qawmia,Ring Road,Rod El-Farag Corridor',
  'Kit-Kat,Tawfikia,Wadi El Nile,Gamet El Dowal,Dokki,El Bohoth,Cairo University',
].map(line => line.split(','));

const AR = Object.fromEntries(`
New El-Marg|المرج الجديدة;El-Marg|المرج;Ezbet El-Nakhl|عزبة النخل;Ain Shams|عين شمس;El-Matareyya|المطرية;Helmeyet El-Zaitoun|حلمية الزيتون;Hadayek El-Zaitoun|حدائق الزيتون;Saray El-Qobba|سراي القبة;Hammamat El-Qobba|حمامات القبة;Kobri El-Qobba|كوبري القبة;Manshiet El-Sadr|منشية الصدر;El-Demerdash|الدمرداش;Ghamra|غمرة;Al-Shohadaa|الشهداء;Orabi|عرابي;Nasser|جمال عبد الناصر;Sadat|السادات;Saad Zaghloul|سعد زغلول;Sayyeda Zeinab|السيدة زينب;El-Malek El-Saleh|الملك الصالح;Mar Girgis|مار جرجس;El-Zahraa|الزهراء;Dar El-Salam|دار السلام;Hadayek El-Maadi|حدائق المعادي;Maadi|المعادي;Sakanat El-Maadi|سكنات المعادي;Tora El-Balad|طرة البلد;Kozzika|كوتسيكا;Tora El-Esmant|طرة الأسمنت;Elmasraa|المعصرة;Hadayek Helwan|حدائق حلوان;Wadi Hof|وادي حوف;Ain Helwan|عين حلوان;Helwan University|جامعة حلوان;Helwan|حلوان;Shubra Al Khaimah|شبرا الخيمة;Koliet El-Zeraa|كلية الزراعة;Mezallat|المظلات;Khalafawy|الخلفاوي;St. Teresa|سانت تريزا;Rod El-Farag|روض الفرج;Masarra|مسرة;Attaba|العتبة;Mohamed Naguib|محمد نجيب;Opera|الأوبرا;Dokki|الدقي;El Bohoth|البحوث;Cairo University|جامعة القاهرة;Faisal|فيصل;Giza|الجيزة;Omm El-Masryeen|أم المصريين;Sakiat Mekky|ساقية مكي;El Monib|المنيب;Adly Mansour|عدلي منصور;Haykestep|هايكستب;Omar Ibn El Khattab|عمر بن الخطاب;Qubaa|قباء;Hesham Barakat|هشام بركات;El Nozha|النزهة;El Shams Club|نادي الشمس;Alf Masken|ألف مسكن;Heliopolis|هليوبوليس;Haroun|هارون;Al-Ahram|الأهرام;Koleyet El-Banat|كلية البنات;Stadium|الاستاد;Fair Zone|أرض المعارض;Abbassiya|العباسية;Abdou Pasha|عبده باشا;El-Geish|الجيش;Bab El Shaaria|باب الشعرية;Maspero|ماسبيرو;Safaa Hijazy|صفاء حجازي;Kit-Kat|الكيت كات;Sudan|السودان;Imbaba|إمبابة;El-Bohy|البوهي;El-Qawmia|القومية;Ring Road|الطريق الدائري;Rod El-Farag Corridor|محور روض الفرج;Tawfikia|التوفيقية;Wadi El Nile|وادي النيل;Gamet El Dowal|جامعة الدول العربية
`.trim().split(';').map(pair => pair.split('|')));
const showName = station => AR[station] || station;

const graph = new Map();
for (const line of LINES) for (let i = 1; i < line.length; i++) {
  const a = line[i - 1], b = line[i], minutes = 2 + (i - 1) % 3;
  if (!graph.has(a)) graph.set(a, new Map());
  if (!graph.has(b)) graph.set(b, new Map());
  graph.get(a).set(b, minutes);
  graph.get(b).set(a, minutes);
}
const stations = [...graph.keys()];

const startSelect = document.querySelector('#startStation');
const goalSelect = document.querySelector('#goalStation');
const resultPanel = document.querySelector('#resultPanel');
const emptyState = document.querySelector('#emptyState');
const routeResult = document.querySelector('#routeResult');
const toast = document.querySelector('#toast');
const findButton = document.querySelector('#findRoute');

function fillSelect(select, selected) {
  select.replaceChildren(...stations.map(station => new Option(showName(station), station)));
  select.value = selected;
}
fillSelect(startSelect, 'Helwan');
fillSelect(goalSelect, 'El-Marg');

function makePath(parent, goal) {
  const path = [];
  for (let station = goal; station; station = parent.get(station)) path.push(station);
  return path.reverse();
}

function bfs(start, goal) {
  const queue = [start], parent = new Map([[start, null]]), visited = [];
  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    visited.push(current);
    if (current === goal) break;
    for (const next of graph.get(current).keys()) if (!parent.has(next)) {
      parent.set(next, current);
      queue.push(next);
    }
  }
  if (!parent.has(goal)) return null;
  const path = makePath(parent, goal);
  const totalCost = path.slice(1).reduce((sum, station, i) => sum + graph.get(path[i]).get(station), 0);
  return { path, visited, totalCost };
}
function ucs(start, goal) {
  const open = [{ station: start, cost: 0 }];
  const parent = new Map([[start, null]]), best = new Map([[start, 0]]), visited = [];
  while (open.length) {
    open.sort((a, b) => a.cost - b.cost);
    const { station, cost: total } = open.shift();
    if (total !== best.get(station)) continue;
    visited.push(station);
    if (station === goal) return { path: makePath(parent, goal), visited, totalCost: total };
    for (const [next, weight] of graph.get(station)) if (total + weight < (best.get(next) ?? Infinity)) {
      best.set(next, total + weight);
      parent.set(next, station);
      open.push({ station: next, cost: total + weight });
    }
  }
  return null;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function showResult(result, method, start, goal) {
  toast.classList.remove('show');
  if (!result) { toast.textContent = 'ملقيناش طريق بين المحطتين دول.'; toast.classList.add('show'); return; }
  const top = el('div', 'result-top'), title = document.createElement('div');
  title.append(el('span', 'result-kicker', 'خطة رحلتك جاهزة'));
  title.append(el('h3', 'result-title', `${showName(start)} إلى ${showName(goal)}`));
  top.append(title, el('span', `method-badge${method === 'ucs' ? ' ucs' : ''}`, method.toUpperCase()));
  const summary = el('div', 'result-summary');
  for (const [label, value, unit] of [['عدد التوقفات', result.path.length - 1, 'محطة'], ['الوقت التقديري', result.totalCost, 'دقيقة']]) {
    const item = el('div', 'summary-item'), number = el('b', '', `${value} ${unit}`);
    item.append(el('small', '', label), number);
    summary.append(item);
  }
  const list = el('ol', 'route-list');
  result.path.forEach((station, i) => {
    const item = el('li', 'route-item');
    item.append(el('span', 'route-node', i ? String(i) : '●'), el('span', 'route-name', showName(station)));
    list.append(item);
  });
  const scroll = el('div', 'route-scroll'); scroll.append(list);
  const caption = el('div', 'route-caption');
  caption.append(el('span', 'expanded-label', 'المحطات اللي اتفحصت'), el('span', '', `${result.visited.length} محطة`));
  routeResult.replaceChildren(top, summary, scroll, caption, el('div', 'expanded-list', result.visited.map(showName).join(' · ')));
  emptyState.classList.add('hidden');
  routeResult.classList.remove('hidden');
}

document.querySelectorAll('input[name="method"]').forEach(input => input.addEventListener('change', () => {
  document.querySelector('#bfsCard').classList.toggle('selected', input.value === 'bfs' && input.checked);
  document.querySelector('#ucsCard').classList.toggle('selected', input.value === 'ucs' && input.checked);
}));
document.querySelector('#swapStations').addEventListener('click', () => {
  const start = startSelect.value; startSelect.value = goalSelect.value; goalSelect.value = start;
});
findButton.addEventListener('click', () => {
  const start = startSelect.value, goal = goalSelect.value;
  if (start === goal) { toast.textContent = 'اختار محطتين مختلفتين عشان نبحث عن طريق.'; toast.classList.add('show'); return; }
  const method = document.querySelector('input[name="method"]:checked').value;
  showResult(method === 'bfs' ? bfs(start, goal) : ucs(start, goal), method, start, goal);
  if (window.innerWidth < 760) resultPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
});