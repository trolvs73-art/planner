// Сроки и пояснения из предоставленного календаря бухгалтера; только январь 2027 года.
const BUILTIN = [
  {
    "id": "cal27-0001",
    "date": "2027-01-11",
    "type": "other",
    "title": "Внести в личный кабинет данные о доходах, полученных без использования ККТ и не через банковский счет за декабрь 2026 г (плательщики АУСН)",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": [
        "АУСН"
      ],
      "employees": null,
      "other": null,
      "uncertain": false
    }
  },
  {
    "id": "cal27-0002",
    "date": "2027-01-15",
    "type": "payment",
    "title": "страховые взносы на травматизм в СФР за декабрь 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0003",
    "date": "2027-01-20",
    "type": "report",
    "title": "журнал учета счетов-фактур за 4 квартал 2026 г (посредники, которые освобождены от уплаты НДС и не являются налоговыми агентами)",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": "Посредники, которые освобождены от уплаты НДС и не являются налоговыми агентами.",
      "uncertain": true
    }
  },
  {
    "id": "cal27-0004",
    "date": "2027-01-20",
    "type": "report",
    "title": "декларацию по косвенным налогам за декабрь 2026 г (импортеры при ввозе товаров из стран ЕАЭС)",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": "Импортеры при ввозе товаров из стран ЕАЭС.",
      "uncertain": true
    }
  },
  {
    "id": "cal27-0005",
    "date": "2027-01-20",
    "type": "payment",
    "title": "НДС при импорте за декабрь 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": "При импорте.",
      "uncertain": true
    }
  },
  {
    "id": "cal27-0005-excise",
    "date": "2027-01-20",
    "type": "payment",
    "title": "Акцизы при импорте, кроме акцизов по маркируемым товарам за декабрь 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": "При импорте, кроме акцизов по маркируемым товарам.",
      "uncertain": true
    }
  },
  {
    "id": "cal27-0006",
    "date": "2027-01-25",
    "type": "report",
    "title": "уведомления о суммах НДФЛ за период с 01.01.2027 по 22.01.2027",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0007",
    "date": "2027-01-25",
    "type": "report",
    "title": "РСВ за 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0008",
    "date": "2027-01-25",
    "type": "report",
    "title": "декларацию по НДС за 4 квартал 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0009",
    "date": "2027-01-25",
    "type": "report",
    "title": "декларацию по водному налогу за 4 квартал 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0010",
    "date": "2027-01-25",
    "type": "report",
    "title": "декларацию по НДПИ за декабрь 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0011",
    "date": "2027-01-25",
    "type": "report",
    "title": "персонифицированные сведения за декабрь 2026 г (отдельную форму можно не сдавать, если сведения за этот месяц отражены в разделе 3 РСВ)",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": "Отдельную форму можно не сдавать, если сведения за этот месяц отражены в разделе 3 РСВ.",
      "uncertain": true
    }
  },
  {
    "id": "cal27-0012",
    "date": "2027-01-25",
    "type": "report",
    "title": "ЕФС-1 с разделом 2 о взносах на травматизм за 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0013",
    "date": "2027-01-25",
    "type": "report",
    "title": "подраздел 1.2 формы ЕФС-1 за 2026 г по работникам, по которым требуется представить сведения о страховом стаже",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": true,
      "other": "По работникам, по которым требуется представить сведения о страховом стаже.",
      "uncertain": true
    }
  },
  {
    "id": "cal27-0014",
    "date": "2027-01-25",
    "type": "report",
    "title": "отчет о прослеживаемых товарах за 4 квартал 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0015",
    "date": "2027-01-25",
    "type": "payment",
    "title": "налог АУСН за декабрь 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": [
        "АУСН"
      ],
      "employees": null,
      "other": null,
      "uncertain": false
    }
  },
  {
    "id": "cal27-0016",
    "date": "2027-01-28",
    "type": "payment",
    "title": "1/3 НДС за 4 квартал 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0017",
    "date": "2027-01-28",
    "type": "payment",
    "title": "налог на прибыль за 1 квартал 2027 г (ежемесячный авансовый платеж)",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0018",
    "date": "2027-01-28",
    "type": "payment",
    "title": "страховые взносы по единому тарифу за декабрь 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0019",
    "date": "2027-01-28",
    "type": "payment",
    "title": "водный налог за 4 квартал 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0020",
    "date": "2027-01-28",
    "type": "payment",
    "title": "НДФЛ за период с 01.01.2027 по 22.01.2027 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0021",
    "date": "2027-01-28",
    "type": "payment",
    "title": "торговый сбор за 4 квартал 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0022",
    "date": "2027-01-28",
    "type": "payment",
    "title": "налог на профессиональный доход за декабрь 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  },
  {
    "id": "cal27-0023",
    "date": "2027-01-28",
    "type": "payment",
    "title": "НДПИ за декабрь 2026 г",
    "description": "",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": null,
      "uncertain": true
    }
  }
];
const HINTS = [
  {
    "id": "hint-eud",
    "title": "Единая упрощённая декларация",
    "text": "При отсутствии движения денежных средств по банковским счетам и в кассе организации, а также объектов налогообложения можно представить ЕУД по соответствующим налогам. Сроки по п. 2 ст. 80 НК РФ: по налогу на прибыль организаций — не позднее 20-го числа первого месяца второго квартала после налогового периода, в котором в последний раз было движение денег или имелся объект налогообложения; по остальным налогам — не позднее 20-го числа первого месяца второго налогового периода после периода, в котором в последний раз было движение денег или имелся объект налогообложения; для вновь созданных организаций и вновь зарегистрированных ИП — не позднее 20-го числа месяца после квартала создания организации или регистрации ИП.",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": "Условия зависят от движения денежных средств, наличия объектов налогообложения и регистрации.",
      "uncertain": true
    }
  },
  {
    "id": "hint-efs",
    "title": "Кадровые сведения по форме ЕФС-1",
    "text": "Срок подачи подраздела 1.1 зависит от кадрового мероприятия. Например, при приёме и увольнении сведения подают не позднее следующего рабочего дня после издания приказа, при переводе — не позднее 25-го числа следующего месяца.",
    "conditions": {
      "entities": null,
      "regimes": null,
      "employees": null,
      "other": "Срок зависит от кадрового мероприятия.",
      "uncertain": true
    }
  },
  {
    "id": "hint-ausn",
    "title": "Подтверждение или корректировка сведений банка при АУСН",
    "text": "Налогоплательщик вправе подтвердить или скорректировать сведения о банковских операциях не позднее 7-го числа месяца, следующего за месяцем операций (ч. 3 ст. 15 Федерального закона от 25.02.2022 № 17-ФЗ).",
    "conditions": {
      "entities": null,
      "regimes": [
        "АУСН"
      ],
      "employees": null,
      "other": null,
      "uncertain": false
    }
  }
];
const KEY='tax-planner-v1';
const $=id=>document.getElementById(id);const clone=x=>JSON.parse(JSON.stringify(x));
let state={version:1,profiles:[],active:null};let storageOK=true;
function normalizeState(x){for(const p of x.profiles){if(!Array.isArray(p.regimes))p.regimes=p.regime?[p.regime]:[];delete p.regime;}if(!x.profiles.some(p=>p.id===x.active))x.active=x.profiles[0]?.id||null;return x}
function validState(x){return x&&x.version===1&&Array.isArray(x.profiles)&&x.profiles.every(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&Array.isArray(p.custom)&&p.edits&&typeof p.edits==='object');}
function storageWarning(){storageOK=false;$('storage-warning').hidden=false}
try{const raw=localStorage.getItem(KEY);if(raw){const parsed=JSON.parse(raw);if(!validState(parsed))throw Error('invalid');state=normalizeState(parsed)}}catch(e){storageWarning()}
function save(){if(!storageOK)return;try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){storageWarning()}}
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const money=n=>new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:2}).format(Number(n)||0);
const formatDate=s=>{let [y,m,d]=s.split('-');return `${d}.${m}.${y}`};
function rolling(){const d=new Date(),y=d.getFullYear(),m=d.getMonth(),q=Math.floor(m/3);const end=new Date(y,q*3+6,0);return {start:`${y}-${String(m+1).padStart(2,'0')}-01`,end:`${end.getFullYear()}-${String(end.getMonth()+1).padStart(2,'0')}-${String(end.getDate()).padStart(2,'0')}`}}
let view='list',calendarMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1),selectedDay=today(),editingProfile=null,editingEvent=null;
function profile(){return state.profiles.find(p=>p.id===state.active)}
function relevant(e,p){const c=e.conditions;return (!c.entities||c.entities.includes(p.entity))&&(!c.regimes||c.regimes.some(r=>p.regimes.includes(r)))&&(c.employees===null||c.employees===p.employees)}
function allEvents(){let p=profile();if(!p)return [];return BUILTIN.filter(e=>relevant(e,p)).map(e=>({...e,...(p.edits[e.id]||{}),builtin:true})).concat(p.custom.map(e=>({...e,builtin:false}))).sort((a,b)=>a.date.localeCompare(b.date)||a.title.localeCompare(b.title,'ru'))}
function bounds(){if($('period').value==='rolling')return rolling();if($('period').value==='2027')return {start:'2027-01-01',end:'2027-12-31'};return {start:'0000-01-01',end:'9999-12-31'}}
function filtered(){const b=bounds(),tf=$('type-filter').value,sf=$('status-filter').value,q=$('search').value.trim().toLowerCase();return allEvents().filter(e=>e.date>=b.start&&e.date<=b.end&&(tf==='all'||e.type===tf)&&(sf==='all'||(sf==='open'&&!e.done)||(sf==='done'&&e.done)||(sf==='overdue'&&!e.done&&e.date<today()))&&(!q||(e.title+' '+(e.description||'')).toLowerCase().includes(q)))}
function render(){const p=profile();$('profile').innerHTML=state.profiles.length?state.profiles.map(x=>`<option value="${escapeHTML(x.id)}" ${x.id===state.active?'selected':''}>${escapeHTML(x.name)} · ${escapeHTML(x.regimes.join(", "))}</option>`).join(''):'<option>Нет профилей</option>';$('empty').hidden=!!p;$('app').hidden=!p;$('edit-profile').disabled=!p;if(!p)return;let events=filtered(),period=allEvents().filter(e=>e.date>=bounds().start&&e.date<=bounds().end),open=period.filter(e=>!e.done),payments=open.filter(e=>e.type==='payment');$('pending').textContent=open.length;$('overdue').textContent=open.filter(e=>e.date<today()).length;$('total').textContent=money(payments.reduce((n,e)=>n+(Number(e.amount)||0),0));$('remaining').textContent=money(payments.reduce((n,e)=>n+Math.max(0,(Number(e.amount)||0)-(Number(e.saved)||0)),0));const b=bounds();$('period-label').textContent=$('period').value==='all'?'Все сохранённые события':`${formatDate(b.start)} — ${formatDate(b.end)}`;$('count').textContent=`Найдено: ${events.length}`;$('list-view').classList.toggle('active',view==='list');$('calendar-view').classList.toggle('active',view==='calendar');$('events').hidden=view!=='list';$('calendar').hidden=view!=='calendar';$('events').innerHTML=eventsHTML(events);$('hints').innerHTML=HINTS.filter(h=>relevant(h,p)).map(h=>`<article><h3>${escapeHTML(h.title)}</h3><p>${escapeHTML(h.text)}</p><p>При необходимости добавьте событие вручную.</p></article>`).join('');if(view==='calendar')renderCalendar(events)}
function eventsHTML(events){if(!events.length)return '<div class="no-events">Событий не найдено. Измените фильтры или добавьте своё событие.</div>';return events.map(e=>{const late=!e.done&&e.date<today(),status=e.done?'Выполнено':late?'Просрочено':'Ожидает';let detail=e.type==='payment'&&((Number(e.amount)||0)||(Number(e.saved)||0))?`<p>К оплате: ${money(e.amount)} · Отложено: ${money(e.saved)} · Осталось: ${money(Math.max(0,(Number(e.amount)||0)-(Number(e.saved)||0)))}</p>`:'';return `<article class="event"><div class="date">${escapeHTML(formatDate(e.date).slice(0,5))}<small>${escapeHTML(e.date.slice(0,4))}</small></div><div><h3>${escapeHTML(e.title)}</h3>${e.description?`<p>${escapeHTML(e.description)}</p>`:''}${e.builtin&&e.conditions.uncertain?`<p>Проверьте применимость${e.conditions.other?': '+escapeHTML(e.conditions.other):'.'}</p>`:''}${detail}<div class="chips"><span class="chip">${e.type==='payment'?'Платёж':e.type==='report'?'Отчётность':'Действие'}</span><span class="chip ${e.done?'done':late?'late':''}">${status}</span>${e.completed?`<span class="chip done">Выполнено ${escapeHTML(formatDate(e.completed))}</span>`:''}${e.builtin?'<span class="chip done">Календарь 2027</span>':''}</div></div><button data-event="${escapeHTML(e.id)}">Открыть</button></article>`}).join('')}
function renderCalendar(events){$('month-label').textContent=new Intl.DateTimeFormat('ru-RU',{month:'long',year:'numeric'}).format(calendarMonth);const y=calendarMonth.getFullYear(),m=calendarMonth.getMonth(),offset=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();let html=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>`<div class="weekday">${x}</div>`).join('');for(let i=0;i<offset;i++)html+='<button class="day" disabled></button>';for(let d=1;d<=n;d++){let date=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,count=events.filter(e=>e.date===date).length;html+=`<button class="day ${date===selectedDay?'selected':''}" data-day="${date}">${d}${count?`<small>${count} соб.</small>`:''}</button>`}$('grid').innerHTML=html;$('day-events').innerHTML=`<h3>${formatDate(selectedDay)}</h3>`+eventsHTML(events.filter(e=>e.date===selectedDay))}
function openProfile(p){editingProfile=p?.id||null;const f=$('profile-form');f.reset();f.elements.name.value=p?.name||'';f.elements.entity.value=p?.entity||'ip';for(const input of f.querySelectorAll('[name="regimes"]'))input.checked=!!p?.regimes.includes(input.value);f.elements.employees.checked=!!p?.employees;$('regimes-error').hidden=true;$('profile-title').textContent=p?'Настройка профиля':'Новый профиль';$('delete-profile').hidden=!p;$('profile-dialog').showModal()}
function openEvent(e){editingEvent=e?.id||null;const f=$('event-form');f.reset();f.elements.title.value=e?.title||'';f.elements.date.value=e?.date||today();f.elements.type.value=e?.type||'report';f.elements.description.value=e?.description||'';f.elements.amount.value=e?.amount??'';f.elements.saved.value=e?.saved??'';f.elements.done.checked=!!e?.done;f.elements.completed.value=e?.completed||'';$('event-title').textContent=e?'Настройка события':'Новое событие';$('delete-event').hidden=!e||!!e.builtin;showAmount();$('event-dialog').showModal()}
function showAmount(){$('amount-fields').hidden=$('event-form').elements.type.value!=='payment'}
$('add-profile').onclick=$('empty-add').onclick=()=>openProfile();$('edit-profile').onclick=()=>openProfile(profile());$('profile').onchange=e=>{state.active=e.target.value;save();render()};
$('profile-form').onsubmit=e=>{e.preventDefault();const f=e.currentTarget,name=f.elements.name.value.trim(),regimes=Array.from(f.querySelectorAll('[name="regimes"]:checked'),input=>input.value);if(!name){f.elements.name.setCustomValidity('Укажите название профиля.');f.elements.name.reportValidity();return}if(!regimes.length){$('regimes-error').hidden=false;return}$('regimes-error').hidden=true;let p=state.profiles.find(x=>x.id===editingProfile);if(!p){p={id:uid(),custom:[],edits:{}};state.profiles.push(p)}Object.assign(p,{name,entity:f.elements.entity.value,regimes,employees:f.elements.employees.checked});state.active=p.id;save();$('profile-dialog').close();render()};
$('profile-form').elements.name.addEventListener('input',e=>e.target.setCustomValidity(''));
$('profile-form').querySelectorAll('[name="regimes"]').forEach(input=>input.addEventListener('change',()=>{$('regimes-error').hidden=true}));
$('delete-profile').onclick=()=>{if(confirm('Удалить профиль и все его данные?')){const index=state.profiles.findIndex(p=>p.id===editingProfile);state.profiles.splice(index,1);state.active=state.profiles[index]?.id||state.profiles[index-1]?.id||null;save();$('profile-dialog').close();render()}};
$('add-event').onclick=()=>openEvent();$('event-form').elements.type.onchange=showAmount;$('event-form').onsubmit=e=>{e.preventDefault();const f=e.currentTarget,p=profile();const event={title:f.elements.title.value.trim(),date:f.elements.date.value,type:f.elements.type.value,description:f.elements.description.value.trim(),amount:f.elements.amount.value,saved:f.elements.saved.value,done:f.elements.done.checked,completed:f.elements.completed.value};if(!event.title)return;if(event.done&&!event.completed)event.completed=today();if(!event.done)event.completed='';const builtin=BUILTIN.find(x=>x.id===editingEvent);if(builtin)p.edits[editingEvent]=event;else{let old=p.custom.find(x=>x.id===editingEvent);if(old)Object.assign(old,event);else p.custom.push({id:uid(),...event})}save();$('event-dialog').close();render()};$('delete-event').onclick=()=>{if(confirm('Удалить это событие?')){profile().custom=profile().custom.filter(e=>e.id!==editingEvent);save();$('event-dialog').close();render()}};
document.addEventListener('click',e=>{const close=e.target.closest('[data-close]');if(close)$(close.dataset.close).close();const item=e.target.closest('[data-event]');if(item){let event=allEvents().find(x=>x.id===item.dataset.event);if(event)openEvent(event)}const day=e.target.closest('[data-day]');if(day){selectedDay=day.dataset.day;render()}});['period','type-filter','status-filter','search'].forEach(id=>$(id).addEventListener('input',render));$('list-view').onclick=()=>{view='list';render()};$('calendar-view').onclick=()=>{view='calendar';render()};$('prev-month').onclick=()=>{calendarMonth=new Date(calendarMonth.getFullYear(),calendarMonth.getMonth()-1,1);selectedDay=`${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth()+1).padStart(2,'0')}-01`;render()};$('next-month').onclick=()=>{calendarMonth=new Date(calendarMonth.getFullYear(),calendarMonth.getMonth()+1,1);selectedDay=`${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth()+1).padStart(2,'0')}-01`;render()};
$('export').onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='planner-backup-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};$('import').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!validState(data))throw Error('Неверный формат файла');if(!confirm('Заменить все текущие профили и данные содержимым резервной копии?'))return;state=normalizeState(clone(data));save();render()}catch(err){alert('Не удалось загрузить копию: '+err.message)}finally{e.target.value=''}};
render();
