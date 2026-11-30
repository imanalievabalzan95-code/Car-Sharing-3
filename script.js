const CUR='₸';
const DEF=[
{id:1,n:'Kia Rio',c:'Эконом',p:25,f:82,d:120,x:22,y:34},
{id:2,n:'Hyundai Solaris',c:'Эконом',p:25,f:64,d:300,x:60,y:48},
{id:3,n:'Skoda Octavia',c:'Комфорт',p:35,f:91,d:240,x:40,y:72},
{id:4,n:'Toyota Camry',c:'Комфорт',p:45,f:55,d:420,x:78,y:30},
{id:5,n:'Tesla Model 3',c:'Электро',p:55,f:73,d:180,x:50,y:24,ev:1},
{id:6,n:'Nissan Leaf',c:'Электро',p:32,f:48,d:510,x:14,y:66,ev:1},
{id:7,n:'Hyundai Creta',c:'Кроссовер',p:40,f:77,d:350,x:84,y:66},
{id:8,n:'Kia Sportage',c:'Кроссовер',p:48,f:88,d:90,x:34,y:48},
{id:9,n:'Kia K5',c:'Комфорт',p:42,f:85,d:200,x:70,y:55}];
const SEED=[{c:1,n:'Алия',r:5,t:'Чистая машина, всё как в описании.'},{c:1,n:'Ержан',r:4,t:'Удобно, но парковка была далеко.'},{c:2,n:'Сергей',r:4,t:'Нормально для города.'},{c:3,n:'Дана',r:5,t:'Очень комфортный салон.'},{c:4,n:'Асель',r:5,t:'Лучший комфорт в классе.'},{c:5,n:'Тимур',r:5,t:'Тихий и быстрый, заряда хватило.'},{c:5,n:'Мадина',r:4,t:'Отличная машина, цена чуть выше.'},{c:7,n:'Арман',r:5,t:'Просторный, ездили всей семьёй.'}];
const PROMO={STUDENT:.25,REIS20:.2};
const COL=['#e8431f','#2f6fed','#eceef2','#2b2f3a','#c4c8d0','#16a47a','#d9a521','#8a5cf6'];
const SH={'Эконом':['M12 56L18 42Q22 36 32 34L62 32L80 16Q84 12 92 12L132 12Q140 12 146 18L160 32L180 36Q190 38 190 48L190 56Z','M84 18H94V32H70ZM100 18H132L148 32H100Z'],'Комфорт':['M8 56L14 42Q18 36 30 34L66 31L84 15Q88 11 96 11L136 11Q144 11 150 17L166 31L184 36Q194 38 194 48L194 56Z','M88 17H98V31H74ZM104 17H136L152 31H104Z'],'Электро':['M10 56L16 44Q22 38 36 36L70 30Q86 14 104 14L128 14Q142 16 152 28L176 34Q192 38 192 48L192 56Z','M84 30Q92 19 106 19L126 19Q136 20 144 30Z'],'Кроссовер':['M10 58L14 40Q18 34 28 33L50 31L62 12L150 12Q158 12 162 20L170 32L186 36Q192 38 192 48L192 58Z','M66 17H96V32H56ZM102 17H148L158 32H102Z']};
// Переводы: 'русский текст':['қазақша','English']
const D={
'каршеринг':['каршеринг','car sharing'],
'Автомобили':['Автокөліктер','Cars'],'Как это работает':['Бұл қалай жұмыс істейді','How it works'],'Тарифы':['Тарифтер','Pricing'],'Мои поездки':['Менің сапарларым','My trips'],'Вопросы':['Сұрақтар','FAQ'],'Войти':['Кіру','Log in'],
'Машина рядом. Ключ — в телефоне.':['Көлік жақын. Кілт — телефонда.','A car nearby. The key is in your phone.'],
'Найдите свободный автомобиль на карте, забронируйте за минуту и платите только за время в пути. Бензин, парковка и страховка уже включены.':['Картадан бос көлікті тауып, бір минутта брондаңыз да, тек жолдағы уақытқа төлеңіз. Жанармай, тұрақ және сақтандыру бағаға кіреді.','Find a free car on the map, book it in a minute and pay only for the time you drive. Fuel, parking and insurance are included.'],
'Выбрать автомобиль':['Көлік таңдау','Choose a car'],'машин рядом':['көлік жақын','cars nearby'],'без ключей':['кілтсіз','keyless'],'от 25 ₸':['25 ₸-ден','from 25 ₸'],'за минуту':['минутына','per minute'],
'Свободные автомобили':['Бос көліктер','Available cars'],
'Найдите машину':['Көлік табыңыз','Find a car'],'Выберите автомобиль на карте или в каталоге, смотрите заряд и цену.':['Картадан немесе каталогтан көлік таңдап, зарядын мен бағасын қараңыз.','Pick a car on the map or in the catalog and check its charge and price.'],
'Забронируйте':['Брондаңыз','Book it'],'Выберите тариф, время и опции. Бронь бесплатна 15 минут.':['Тариф, уақыт және опцияларды таңдаңыз. Бронь 15 минут тегін.','Choose a plan, time and options. Booking is free for 15 minutes.'],
'Откройте телефоном':['Телефонмен ашыңыз','Unlock with your phone'],'Подойдите к машине и откройте её в приложении. Документы не нужны.':['Көлікке жақындап, қосымша арқылы ашыңыз. Құжат қажет емес.','Walk up to the car and unlock it in the app. No documents needed.'],
'Завершите поездку':['Сапарды аяқтаңыз','End the trip'],'Оставьте машину на разрешённой парковке и закройте аренду.':['Көлікті рұқсат етілген тұраққа қалдырып, жалды аяқтаңыз.','Leave the car in an allowed parking spot and end the rental.'],
'Тариф':['Тариф','Plan'],'Для чего':['Не үшін','Best for'],'Расчёт':['Есептеу','Billing'],'Пробег':['Жүріс','Mileage'],
'Минуты':['Минут','Minutes'],'Часы':['Сағат','Hours'],'Сутки':['Тәулік','Days'],
'Короткие поездки по городу':['Қала ішіндегі қысқа сапарлар','Short city trips'],'цена за минуту':['минут бағасы','price per minute'],'без ограничений':['шектеусіз','unlimited'],
'Дела на несколько часов':['Бірнеше сағаттық істер','A few hours of errands'],'скидка 25% к минутам':['минуттан 25% жеңілдік','25% off the minute rate'],'150 км в час':['сағатына 150 км','150 km per hour'],
'Поездка за город':['Қаладан тыс сапар','Trip out of town'],'фиксированная цена':['тіркелген баға','fixed price'],'300 км в сутки':['тәулігіне 300 км','300 km per day'],
'Промокоды: STUDENT (−25% студентам), REIS20 (−20% на первую поездку).':['Промокодтар: STUDENT (студенттерге −25%), REIS20 (алғашқы сапарға −20%).','Promo codes: STUDENT (−25% for students), REIS20 (−20% on the first trip).'],
'Частые вопросы':['Жиі қойылатын сұрақтар','Frequently asked questions'],
'Что нужно для регистрации?':['Тіркелу үшін не қажет?','What do I need to sign up?'],'Паспорт, водительское удостоверение со стажем от 2 лет и банковская карта.':['Төлқұжат, 2 жылдан астам өтілі бар жүргізуші куәлігі және банк картасы.','A passport, a driver\'s license with 2+ years of experience and a bank card.'],
'Что входит в стоимость?':['Бағаға не кіреді?','What is included in the price?'],'Топливо или зарядка, обязательная страховка, парковка в пределах города и мойка.':['Жанармай немесе зарядтау, міндетті сақтандыру, қала ішіндегі тұрақ және жуу.','Fuel or charging, mandatory insurance, parking within the city and washing.'],
'Что делать при ДТП?':['ЖКО болса не істеу керек?','What to do after an accident?'],'Вызовите службу поддержки из приложения, не перемещайте машину и сфотографируйте место происшествия.':['Қосымшадан қолдау қызметін шақырыңыз, көлікті қозғамаңыз және оқиға орнын суретке түсіріңіз.','Call support from the app, do not move the car and photograph the scene.'],
'Можно ли отменить бронь?':['Броньды болдырмауға бола ма?','Can I cancel a booking?'],'Да. В течение 15 минут отмена бесплатна, потом удерживается стоимость одной минуты за каждую минуту ожидания.':['Иә. 15 минут ішінде бас тарту тегін, одан кейін күтудің әр минуты үшін бір минуттың құны ұсталады.','Yes. Cancelling is free within 15 minutes, after that one minute\'s price is charged for each minute of waiting.'],
'Можно ли ездить с детьми?':['Балалармен жүруге бола ма?','Can I travel with children?'],'Да, добавьте детское кресло при бронировании за 300 ₸.':['Иә, брондау кезінде 300 ₸-ге балалар орындығын қосыңыз.','Yes, add a child seat when booking for 300 ₸.'],
'Alga Drive — учебный проект. Все данные демонстрационные, оплата не выполняется.':['Alga Drive — оқу жобасы. Барлық деректер демонстрациялық, төлем жасалмайды.','Alga Drive is a student project. All data is demo, no payments are made.'],
'Вход в «Alga Drive»':['Alga Drive жүйесіне кіру','Log in to Alga Drive'],'Имя':['Аты','Name'],'Телефон':['Телефон','Phone'],'Отмена':['Болдырмау','Cancel'],
'Расширенная страховка без франшизы (+500 ₸)':['Франшизасыз кеңейтілген сақтандыру (+500 ₸)','Extended insurance, no deductible (+500 ₸)'],'Детское кресло (+300 ₸)':['Балалар орындығы (+300 ₸)','Child seat (+300 ₸)'],
'Промокод':['Промокод','Promo code'],'Итого':['Барлығы','Total'],'Закрыть':['Жабу','Close'],'Забронировать':['Брондау','Book'],
'Все':['Барлығы','All'],'Эконом':['Эконом','Economy'],'Комфорт':['Комфорт','Comfort'],'Электро':['Электр','Electric'],'Кроссовер':['Кроссовер','Crossover'],
'Сначала ближайшие':['Алдымен жақындары','Nearest first'],'Сначала дешёвые':['Алдымен арзандары','Cheapest first'],'Больше топлива':['Жанармай көп','Most fuel'],
'м от вас':['м қашықтықта','m away'],'м':['м','m'],'Заряд':['Заряд','Charge'],'Топливо':['Жанармай','Fuel'],'/ мин':['/ мин','/ min'],
'Время в пути: ':['Жолдағы уақыт: ','Trip time: '],'Часов: ':['Сағат: ','Hours: '],'Суток: ':['Тәулік: ','Days: '],' мин':[' мин',' min'],' ч':[' сағ',' h'],' сут':[' тәулік',' days'],
'Забронировано':['Брондалды','Booked'],'Отменено':['Болдырылмады','Cancelled'],'Отменить':['Болдырмау','Cancel'],
'Поездок пока нет. Выберите автомобиль и забронируйте первую.':['Сапарлар әлі жоқ. Көлікті таңдап, алғашқысын брондаңыз.','No trips yet. Pick a car and book your first one.'],
'Промокод применён':['Промокод қолданылды','Promo code applied'],'Такого промокода нет':['Мұндай промокод жоқ','No such promo code'],
'Введите имя и телефон не короче 10 цифр.':['Аты мен кемінде 10 саннан тұратын телефонды енгізіңіз.','Enter a name and a phone number of at least 10 digits.'],'Выйти из аккаунта?':['Аккаунттан шығасыз ба?','Log out?'],
'отз.':['пікір','reviews'],'Отзывов пока нет.':['Пікірлер әлі жоқ.','No reviews yet.'],'Оценка':['Баға','Rating'],'Ваш отзыв':['Сіздің пікіріңіз','Your review'],'Отправить':['Жіберу','Submit'],'Войдите, чтобы оставить отзыв.':['Пікір қалдыру үшін кіріңіз.','Log in to leave a review.'],
'Админ-панель':['Әкімші панелі','Admin panel'],'Добавить машину':['Көлік қосу','Add a car'],'Удалить':['Жою','Delete'],'Название, например Kia K5':['Атауы, мысалы Kia K5','Name, e.g. Kia K5'],'Цена за минуту':['Минут бағасы','Price per minute'],'Топливо, %':['Жанармай, %','Fuel, %'],
'Укажите название и цену.':['Атауы мен бағасын көрсетіңіз.','Enter a name and a price.'],'Машина добавлена.':['Көлік қосылды.','Car added.']};

let S={user:null,trips:[],theme:null,lang:'ru',cars:null,rev:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem('reis')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('reis',JSON.stringify(S))}catch(e){}};
let CARS=S.cars||DEF.map(c=>({...c}));
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const t=s=>{const i=S.lang==='kk'?0:S.lang==='en'?1:-1;return i<0||!D[s]?s:D[s][i]};
const LOC={ru:'ru-RU',kk:'kk-KZ',en:'en-GB'};
let filt='Все',sort='d',cur=null,pick=null,rc=null;
const orig=new WeakMap();
function tr(){document.documentElement.lang=S.lang;document.title='Alga Drive — '+t('каршеринг');
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){if(n.parentElement.closest('script,#grid,#chips,#tripList,#sel,#auth,#rl,#aList,.pin,#lang'))continue;
if(!orig.has(n))orig.set(n,n.nodeValue);const o=orig.get(n),k=o.trim();n.nodeValue=S.lang==='ru'||!D[k]?o:o.replace(k,t(k))}
document.querySelectorAll('[placeholder]').forEach(e=>{if(!e.dataset.ph)e.dataset.ph=e.placeholder;e.placeholder=t(e.dataset.ph)})}

function applyTheme(){if(S.theme)document.documentElement.dataset.theme=S.theme}
$('theme').onclick=()=>{const dark=matchMedia('(prefers-color-scheme:dark)').matches;const now=S.theme||(dark?'dark':'light');S.theme=now==='dark'?'light':'dark';applyTheme();save()};
$('lang').value=S.lang;$('lang').onchange=e=>{S.lang=e.target.value;save();render()};

function carSvg(c){const s=SH[c.c],k=c.k||COL[(c.id-1)%8];const w=cx=>`<circle cx="${cx}" cy="58" r="12" fill="#1c2233"/><circle cx="${cx}" cy="58" r="5" fill="#aab2c5"/>`;
return `<svg viewBox="0 0 200 76" aria-hidden="true"><ellipse cx="100" cy="71" rx="84" ry="4" fill="#000" opacity=".12"/><path d="${s[0]}" fill="${k}" stroke="rgba(0,0,0,.3)" stroke-width="1.5"/><path d="${s[1]}" fill="#cfe3f5" stroke="rgba(0,0,0,.2)"/>${w(52)}${w(152)}<rect x="184" y="42" width="8" height="5" rx="2" fill="#ffe9a8"/></svg>`}
function carImg(c){return `<img src="photos/car-${c.id}.jpg" alt="" onerror="this.remove()">`}
const revs=id=>SEED.filter(r=>r.c===id).concat(S.rev.filter(r=>r.c===id));
const avg=id=>{const a=revs(id);return a.length?(a.reduce((s,r)=>s+r.r,0)/a.length).toFixed(1):'–'};
const cats=()=>['Все',...new Set(CARS.map(c=>c.c))];
function list(){let a=CARS.filter(c=>filt==='Все'||c.c===filt);a.sort((x,y)=>sort==='p'?x.p-y.p:sort==='f'?y.f-x.f:x.d-y.d);return a}

function renderChips(){if(!cats().includes(filt))filt='Все';
$('chips').innerHTML=cats().map(c=>`<button class="chip" aria-pressed="${c===filt}" data-c="${c}">${t(c)}</button>`).join('')+
`<select aria-label="Sort" id="so"><option value="d"${sort==='d'?' selected':''}>${t('Сначала ближайшие')}</option><option value="p"${sort==='p'?' selected':''}>${t('Сначала дешёвые')}</option><option value="f"${sort==='f'?' selected':''}>${t('Больше топлива')}</option></select>`;
$('chips').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{filt=b.dataset.c;render()});
$('so').onchange=e=>{sort=e.target.value;render()}}
function renderGrid(){$('grid').innerHTML=list().map(c=>`<div class="card"><div class="car" role="img" aria-label="${esc(c.n)}">${carSvg(c)}${carImg(c)}</div>
<h3>${esc(c.n)}</h3><div class="row"><span>${t(c.c)}</span><span>${c.d} ${t('м от вас')}</span></div>
<div class="row"><span>${t(c.ev?'Заряд':'Топливо')}</span><span>${c.f}%</span></div><div class="bar"><i style="width:${c.f}%"></i></div>
<button class="rt" data-r="${c.id}">★ ${avg(c.id)} <small>(${revs(c.id).length} ${t('отз.')})</small></button>
<div class="price">${c.p} ${CUR}<small> ${t('/ мин')}</small></div><button class="btn" data-b="${c.id}">${t('Забронировать')}</button></div>`).join('');
document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>book(+b.dataset.b));
document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{fillRev(+b.dataset.r);$('dRev').showModal()})}
function renderMap(){const m=$('map');m.querySelectorAll('.pin').forEach(p=>p.remove());
list().forEach(c=>{const b=document.createElement('button');b.className='pin'+(c.ev?' ev':'')+(pick===c.id?' on':'');
b.style.left=c.x+'%';b.style.top=c.y+'%';b.textContent=c.p+' '+CUR;b.setAttribute('aria-label',c.n);b.onclick=()=>{pick=c.id;renderMap()};m.insertBefore(b,$('sel'))});
$('st-n').textContent=list().length;showSel()}
function showSel(){const c=CARS.find(x=>x.id===pick),s=$('sel');if(!c||(filt!=='Все'&&c.c!==filt)){s.hidden=true;return}
s.hidden=false;s.innerHTML=`<span class="thumb">${carSvg(c)}${carImg(c)}</span><div><b>${esc(c.n)}</b><small>${c.d} ${t('м')} · ${c.f}% · ${c.p} ${CUR} ${t('/ мин')}</small></div><button class="btn" id="selB">${t('Забронировать')}</button>`;$('selB').onclick=()=>book(c.id)}
function renderTrips(){const T=S.trips;$('tripList').innerHTML=T.length?T.map((x,i)=>`<div class="trip"><div><b>${esc(x.car)}</b><br><small>${x.ts?new Date(x.ts).toLocaleString(LOC[S.lang],{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):x.date} · ${x.k?x.v+t(UN[x.k]):x.tf} · ${x.sum} ${CUR}</small></div><span style="color:var(--ok)">${t(x.st)}</span>${x.st==='Забронировано'?`<button class="btn g" data-x="${i}">${t('Отменить')}</button>`:''}</div>`).join(''):
`<div class="empty">${t('Поездок пока нет. Выберите автомобиль и забронируйте первую.')}</div>`;
document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{S.trips[+b.dataset.x].st='Отменено';save();renderTrips()})}

// Отзывы
function fillRev(id){rc=id;const c=CARS.find(x=>x.id===id);$('rt').textContent=c.n+' — ★ '+avg(id);
$('rl').innerHTML=revs(id).map(r=>`<div class="rv"><b>${esc(r.n)}</b> <span class="st">${'★'.repeat(r.r)}${'☆'.repeat(5-r.r)}</span><p>${esc(r.t)}</p></div>`).join('')||`<p class="msg" style="color:var(--mut)">${t('Отзывов пока нет.')}</p>`;$('rmsg').textContent=''}
$('rSend').onclick=()=>{if(!S.user){$('rmsg').textContent=t('Войдите, чтобы оставить отзыв.');return}
const tx=$('rtx').value.trim();if(!tx)return;S.rev.push({c:rc,n:S.user.name,r:+$('rst').value,t:tx});save();$('rtx').value='';fillRev(rc);renderGrid()};

// Админ-панель (вход: имя admin)
const isAdm=()=>S.user&&S.user.name.trim().toLowerCase()==='admin';
function renderAdm(){$('admin').hidden=!isAdm();
$('aList').innerHTML=CARS.map(c=>`<div class="trip"><div><b>${esc(c.n)}</b><br><small>${t(c.c)} · ${c.p} ${CUR}</small></div><button class="btn g" data-del="${c.id}">${t('Удалить')}</button></div>`).join('');
$('aList').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const id=+b.dataset.del;CARS=CARS.filter(c=>c.id!==id);if(pick===id)pick=null;S.cars=CARS;save();render()})}
$('aAdd').onclick=()=>{const n=$('an').value.trim(),p=+$('ap').value;if(!n||p<1){$('amsg').textContent=t('Укажите название и цену.');return}
const id=Math.max(0,...CARS.map(c=>c.id))+1,k=$('ac').value;
CARS.push({id,n,c:k,p,f:Math.min(100,+$('af').value||80),d:50+Math.floor(Math.random()*450),x:(10+Math.random()*80)|0,y:(20+Math.random()*60)|0,ev:k==='Электро'?1:0,k:$('ak').value});
S.cars=CARS;save();['an','ap','af'].forEach(i=>$(i).value='');render();$('amsg').textContent=t('Машина добавлена.')};

function render(){renderChips();renderGrid();renderMap();renderTrips();renderAdm();$('auth').textContent=S.user?S.user.name:t('Войти');tr()}

// Бронирование
const RNG={m:[10,10,180,'Время в пути: '],h:[1,1,24,'Часов: '],d:[1,1,7,'Суток: ']},UN={m:' мин',h:' ч',d:' сут'};
function calc(){const c=cur,tf=$('tf').value,r=RNG[tf],v=+$('du').value;
$('du').min=r[0];$('du').max=r[2];$('du').step=tf==='m'?5:1;
$('dul').textContent=t(r[3])+v+t(UN[tf]);
let s=tf==='m'?c.p*v:tf==='h'?Math.round(c.p*45*v):c.p*600*v;
if($('ins').checked)s+=500;if($('kid').checked)s+=300;
const code=$('pr').value.trim().toUpperCase(),d=PROMO[code];
$('pmsg').textContent=d?`${t('Промокод применён')}: −${d*100}%`:code?t('Такого промокода нет'):'';
if(d)s=Math.round(s*(1-d));$('sum').textContent=s+' '+CUR;return s}
function book(id){if(!S.user){$('dLogin').showModal();return}
cur=CARS.find(c=>c.id===id);$('bt').textContent=cur.n;$('tf').value='m';$('du').value=30;$('ins').checked=$('kid').checked=false;$('pr').value='';calc();$('dBook').showModal()}
$('tf').onchange=()=>{$('du').value=RNG[$('tf').value][0]*($('tf').value==='m'?3:1);calc()};
['du','ins','kid','pr'].forEach(i=>$(i).addEventListener('input',calc));
$('doBook').onclick=()=>{const s=calc(),tf=$('tf').value;
S.trips.unshift({car:cur.n,ts:Date.now(),v:+$('du').value,k:tf,sum:s,st:'Забронировано'});
save();$('dBook').close();renderTrips();tr();location.hash='trips'};
$('auth').onclick=()=>{if(S.user){if(confirm(t('Выйти из аккаунта?'))){S.user=null;save();render()}}else $('dLogin').showModal()};
$('doLogin').onclick=()=>{const n=$('nm').value.trim(),p=$('ph').value.replace(/\D/g,'');
if(!n||p.length<10){$('lerr').textContent=t('Введите имя и телефон не короче 10 цифр.');return}
S.user={name:n,phone:p};save();$('lerr').textContent='';$('dLogin').close();render();if(isAdm())location.hash='admin'};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
applyTheme();render();
