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
      "uncertain": true,
      "taxesAny": [
        "vat",
        "excise"
      ]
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
      "uncertain": true,
      "taxesAny": [
        "vat"
      ]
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
      "uncertain": true,
      "taxesAny": [
        "excise"
      ]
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
      "uncertain": true,
      "excludedRegimes": [
        "АУСН"
      ]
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
      "uncertain": true,
      "taxesAny": [
        "vat"
      ]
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
      "uncertain": true,
      "taxesAny": [
        "waterTax"
      ]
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
      "uncertain": true,
      "taxesAny": [
        "mineralTax"
      ]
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
      "uncertain": true,
      "excludedRegimes": [
        "АУСН"
      ]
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
      "uncertain": true,
      "excludedRegimes": [
        "АУСН"
      ]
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
      "uncertain": true,
      "excludedRegimes": [
        "АУСН"
      ]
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
      "uncertain": true,
      "taxesAny": [
        "vat"
      ]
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
      "uncertain": true,
      "excludedRegimes": [
        "АУСН"
      ]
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
      "uncertain": true,
      "excludedRegimes": [
        "АУСН"
      ]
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
      "uncertain": true,
      "taxesAny": [
        "waterTax"
      ]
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
      "uncertain": true,
      "taxesAny": [
        "tradeLevy"
      ]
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
      "uncertain": true,
      "excludedRegimes": [
        "АУСН"
      ]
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
      "uncertain": true,
      "taxesAny": [
        "mineralTax"
      ]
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
let state={version:1,profiles:[],active:null};let storageOK=true,lockedVault=null,vaultKey=null,vaultSalt=null,saveQueue=Promise.resolve(),pendingSaves=0;
function normalizeState(x){for(const p of x.profiles){if(!Array.isArray(p.regimes))p.regimes=p.regime?[p.regime]:[];delete p.regime;}if(!x.profiles.some(p=>p.id===x.active))x.active=x.profiles[0]?.id||null;return x}
function validState(x){return x&&x.version===1&&Array.isArray(x.profiles)&&x.profiles.every(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&Array.isArray(p.custom)&&p.edits&&typeof p.edits==='object');}
function storageWarning(kind){storageOK=false;const warning=$('storage-warning');warning.textContent=kind==='write'?'Не удалось сохранить изменения в браузере. Изменения не сохранены и доступны только в текущем сеансе. Скачайте резервную копию.':'Не удалось прочитать данные из хранилища браузера. Изменения не будут сохранены; скачайте резервную копию текущего сеанса.';warning.hidden=false}
try{const raw=localStorage.getItem(KEY);if(raw){const parsed=JSON.parse(raw);if(parsed?.format==='tax-planner-vault')lockedVault=parsed;else{if(!validState(parsed))throw Error('invalid');state=normalizeState(parsed)}}}catch(e){storageWarning('read')}
function save(){if(!storageOK)return;const snapshot=JSON.stringify(state);if(!vaultKey){try{localStorage.setItem(KEY,snapshot)}catch(e){storageWarning('write')}return}const key=vaultKey,salt=vaultSalt;pendingSaves++;saveQueue=saveQueue.then(async()=>{if(!storageOK)return;const data=await encryptEnvelope(snapshot,key,salt,'tax-planner-vault');localStorage.setItem(KEY,JSON.stringify(data))}).catch(()=>storageWarning('write')).finally(()=>{pendingSaves--})}
window.addEventListener('beforeunload',e=>{if(pendingSaves){e.preventDefault();e.returnValue=''}});
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return [String(d.getFullYear()).padStart(4,'0'),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const amountLimitCents=10n**30n-1n;
function amountToCents(value){if(value==null||value==='')return null;const raw=String(value),match=/^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/.exec(raw);if(!match)return null;const fraction=match[3]??match[4]??'',digits=((match[2]||'')+fraction).replace(/^0+/,'')||'0';if(/^0+$/.test(digits))return 0n;if(match[1]==='-')return null;const exp=Number(match[5]||0),shift=exp-fraction.length+2;if(!Number.isSafeInteger(exp)||shift>30||shift < -raw.length-2)return null;let cents;if(shift>=0){if(digits.length+shift>30)return null;cents=BigInt(digits)*10n**BigInt(shift)}else{const n=-shift;if(n>digits.length||!digits.endsWith('0'.repeat(n)))return null;cents=BigInt(digits.slice(0,-n)||'0')}return cents<=amountLimitCents?cents:null}
function moneyFromCents(cents){return new Intl.NumberFormat('ru-RU').format(cents/100n)+','+String(cents%100n).padStart(2,'0')+' ₽'}
const money=n=>{const cents=amountToCents(n);return cents===null?'Сумма вне допустимого диапазона':moneyFromCents(cents)};
const formatDate=s=>{let [y,m,d]=s.split('-');return `${d}.${m}.${y}`};
function compareDate(a,b){const [ay,am,ad]=a.split('-'),[by,bm,bd]=b.split('-'),y1=ay.replace(/^0+(?=\d)/,''),y2=by.replace(/^0+(?=\d)/,'');return y1.length-y2.length||y1.localeCompare(y2)||Number(am)-Number(bm)||Number(ad)-Number(bd)}
function inBounds(date,b){return (!b.start||compareDate(date,b.start)>=0)&&(!b.end||compareDate(date,b.end)<=0)}
function localCalendarDate(y,m,d){const date=new Date(0);date.setFullYear(y,m,d);date.setHours(12,0,0,0);return date}
function rolling(){const d=new Date(),y=d.getFullYear(),m=d.getMonth(),q=Math.floor(m/3);const end=new Date(y,q*3+6,0);return {start:`${y}-${String(m+1).padStart(2,'0')}-01`,end:`${end.getFullYear()}-${String(end.getMonth()+1).padStart(2,'0')}-${String(end.getDate()).padStart(2,'0')}`}}
let eventOriginal=null;
const statusOptions=type=>[[type==='payment'?'unpaid':'not-started',type==='payment'?'Не оплачен':'Не начато'],['in-progress','В работе'],['review','На проверке'],['sent','Отправлен'],['rework','На доработке'],[type==='payment'?'paid':'completed',type==='payment'?'Оплачен':'Выполнено'],['not-applicable','Не применяется']];
const finalStatus=status=>status==='completed'||status==='paid';
const initialStatus=type=>type==='payment'?'unpaid':'not-started';
const getStatus=e=>e.status||(e.done?(e.type==='payment'?'paid':'completed'):initialStatus(e.type));
const isOpen=e=>!finalStatus(e.status)&&e.status!=='not-applicable';
let view='list',calendarMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1),selectedDay=today(),editingProfile=null,editingEvent=null;
function profile(){return state.profiles.find(p=>p.id===state.active)}
function relevant(e,p){const c=e.conditions;return (!c.entities||c.entities.includes(p.entity))&&(!c.regimes||c.regimes.some(r=>p.regimes.includes(r)))&&(!c.excludedRegimes||!c.excludedRegimes.some(r=>p.regimes.includes(r)))&&(c.employees===null||c.employees===p.employees)&&(!c.taxesAny||c.taxesAny.some(t=>p[t]!==false))}
function allEvents(){let p=profile();if(!p)return [];return BUILTIN.filter(e=>relevant(e,p)).map(e=>{const edit=p.edits[e.id]||{};return {...e,status:getStatus({...edit,type:e.type}),completed:edit.completed||'',amount:edit.amount??'',previousStatus:edit.previousStatus,previousCompleted:edit.previousCompleted,builtin:true}}).concat(p.custom.map(e=>({...e,status:getStatus(e),builtin:false}))).sort((a,b)=>compareDate(a.date,b.date)||a.title.localeCompare(b.title,'ru'))}
function bounds(){if($('period').value==='rolling')return rolling();if($('period').value==='2027')return {start:'2027-01-01',end:'2027-12-31'};if($('period').value==='custom'){const start=$('period-start').value,end=$('period-end').value;return start&&end&&compareDate(start,end)<=0?{start,end}:null}return {start:null,end:null}}
function filtered(events,b){if(!b)return [];const tf=$('type-filter').value,sf=$('status-filter').value,q=$('search').value.trim().toLowerCase();return events.filter(e=>inBounds(e.date,b)&&(tf==='all'||e.type===tf)&&(sf==='all'||(sf==='applicable'&&e.status!=='not-applicable')||(sf==='open'&&isOpen(e))||(sf==='done'&&finalStatus(e.status))||(sf==='overdue'&&isOpen(e)&&compareDate(e.date,today())<0)||sf===e.status)&&(!q||e.title.toLowerCase().includes(q)))}
function localDate(d){return [String(d.getFullYear()).padStart(4,'0'),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function addDays(date,n){const [y,m,d]=date.split('-').map(Number);return localDate(localCalendarDate(y,m-1,d+n))}
function coverage(b){if(!b)return '';const gaps=[];if(!b.start||compareDate(b.start,'2027-01-01')<0){const end=b.end&&compareDate(b.end,'2027-01-01')<0?b.end:'2026-12-31';gaps.push(b.start?`${formatDate(b.start)} — ${formatDate(end)}`:`до ${formatDate(end)}`)}if(!b.end||compareDate(b.end,'2027-01-31')>0){const start=b.start&&compareDate(b.start,'2027-01-31')>0?b.start:'2027-02-01';gaps.push(b.end?`${formatDate(start)} — ${formatDate(b.end)}`:`с ${formatDate(start)}`)}return gaps.length?`Встроенные сроки отсутствуют за периоды: ${gaps.join('; ')}. Пользовательские события отображаются. Источник: предоставленный календарь бухгалтера; проверяйте применимость и актуальность сроков.`:''}
function render(){const p=profile();$('profile').innerHTML=state.profiles.length?state.profiles.map(x=>`<option value="${escapeHTML(x.id)}" ${x.id===state.active?'selected':''}>${escapeHTML(x.name)} · ${escapeHTML(x.regimes.join(", "))}</option>`).join(''):'<option>Нет профилей</option>';$('empty').hidden=!!p;$('app').hidden=false;$('edit-profile').disabled=!p;$('profile').disabled=!p;$('add-event').disabled=!p;$('empty-title').textContent=lockedVault?'Профили защищены':'Начните с профиля';$('empty-description').textContent=lockedVault?'Введите пароль, чтобы открыть сохранённые профили.':'Добавьте ИП или организацию, чтобы увидеть календарь и вести учёт.';$('empty-add').textContent=lockedVault?'Открыть профиль':'Добавить профиль';const b=bounds(),all=allEvents(),events=filtered(all,b),period=b?all.filter(e=>inBounds(e.date,b)&&e.status!=='not-applicable'):[],payments=period.filter(e=>e.type==='payment'),open=all.filter(isOpen),now=today(),soon=open.filter(e=>compareDate(e.date,now)>=0&&compareDate(e.date,addDays(now,7))<=0),overdue=open.filter(e=>compareDate(e.date,now)<0),invalidAmount=payments.some(e=>e.amount!==''&&e.amount!=null&&amountToCents(e.amount)===null),sumCents=payments.reduce((n,e)=>n+(amountToCents(e.amount)??0n),0n);$('custom-range').hidden=$('period').value!=='custom';$('period-error').hidden=!!b;$('coverage-warning').textContent=coverage(b);$('coverage-warning').hidden=!coverage(b);$('soon-count').textContent=soon.length;$('overdue').textContent=overdue.length;$('total').textContent=invalidAmount?'Проверьте суммы':moneyFromCents(sumCents);$('missing-amount').textContent=payments.filter(e=>e.amount===''||e.amount==null).length;$('soon-events').innerHTML=eventsHTML(soon);$('overdue-events').innerHTML=eventsHTML(overdue);$('period-label').textContent=b?($('period').value==='all'?'Все сохранённые события':`${formatDate(b.start)} — ${formatDate(b.end)}`):'Период не задан';$('count').textContent=`Найдено: ${events.length}`;$('list-view').classList.toggle('active',view==='list');$('calendar-view').classList.toggle('active',view==='calendar');$('events').hidden=view!=='list';$('calendar').hidden=view!=='calendar';$('events').innerHTML=eventsHTML(events);$('hints').innerHTML=(p?HINTS.filter(h=>relevant(h,p)):[]).map(h=>`<article><h3>${escapeHTML(h.title)}</h3><p>${escapeHTML(h.text)}</p><p>При необходимости добавьте событие вручную.</p></article>`).join('');if(view==='calendar')renderCalendar(events)}
function eventsHTML(events){if(!events.length)return '<div class="no-events">Событий не найдено. Измените фильтры или добавьте своё событие.</div>';return events.map(e=>{const late=isOpen(e)&&compareDate(e.date,today())<0,status=statusOptions(e.type).find(([value])=>value===e.status)?.[1]||e.status;let detail=e.type==='payment'&&e.amount!==''&&e.amount!=null?`<p>К оплате: ${money(e.amount)}</p>`:'';return `<article class="event"><div class="date">${escapeHTML(formatDate(e.date).slice(0,5))}<small>${escapeHTML(e.date.split('-')[0])}</small></div><div><h3>${escapeHTML(e.title)}</h3>${e.description?`<p>${escapeHTML(e.description)}</p>`:''}${e.builtin&&e.conditions.uncertain?`<p>Проверьте применимость${e.conditions.other?': '+escapeHTML(e.conditions.other):'.'}</p>`:''}${detail}<div class="chips"><span class="chip ${e.type==='payment'?'payment':''}">${e.type==='payment'?'Платёж':e.type==='report'?'Отчётность':'Действие'}</span><span class="chip ${e.status==='unpaid'?'unpaid':finalStatus(e.status)?'done':late?'late':''}">${escapeHTML(status)}</span>${late?'<span class="chip late">Просрочено</span>':''}${e.completed?`<span class="chip done">Дата: ${escapeHTML(formatDate(e.completed))}</span>`:''}${e.builtin?'<span class="chip done">Календарь 2027</span>':''}</div></div><div class="event-actions"><button data-event="${escapeHTML(e.id)}">Открыть</button><button data-applicability="${escapeHTML(e.id)}">${e.status==='not-applicable'?'Вернуть в список':'Скрыть как неприменимое'}</button></div></article>`}).join('')}
function renderCalendar(events){$('month-label').textContent=new Intl.DateTimeFormat('ru-RU',{month:'long',year:'numeric'}).format(calendarMonth);const y=calendarMonth.getFullYear(),m=calendarMonth.getMonth(),offset=(localCalendarDate(y,m,1).getDay()+6)%7,n=localCalendarDate(y,m+1,0).getDate();let html=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>`<div class="weekday">${x}</div>`).join('');for(let i=0;i<offset;i++)html+='<button class="day" disabled></button>';for(let d=1;d<=n;d++){let date=`${String(y).padStart(4,'0')}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,count=events.filter(e=>e.date===date).length;html+=`<button class="day ${date===selectedDay?'selected':''}" data-day="${date}">${d}${count?`<small>${count} соб.</small>`:''}</button>`}$('grid').innerHTML=html;$('day-events').innerHTML=`<h3>${formatDate(selectedDay)}</h3>`+eventsHTML(events.filter(e=>e.date===selectedDay))}
function openProfile(p){editingProfile=p?.id||null;const f=$('profile-form');f.reset();f.elements.name.value=p?.name||'';f.elements.entity.value=p?.entity||'ip';for(const input of f.querySelectorAll('[name="regimes"]'))input.checked=!!p?.regimes.includes(input.value);f.elements.employees.checked=!!p?.employees;for(const key of ['vat','excise','waterTax','landTax','transportTax','propertyTax','mineralTax','tradeLevy'])f.elements[key].value=p?.[key]===true?'yes':p?.[key]===false?'no':'';$('regimes-error').hidden=true;$('profile-title').textContent=p?'Настройка профиля':'Новый профиль';$('delete-profile').hidden=!p;$('profile-dialog').showModal()}
function setStatusOptions(type,status){const select=$('event-form').elements.status;select.innerHTML=statusOptions(type).map(([value,label])=>`<option value="${value}">${label}</option>`).join('');select.value=status||initialStatus(type)}
function openEvent(e){editingEvent=e?.id||null;eventOriginal=e?{...e}:null;const f=$('event-form');f.reset();f.elements.title.value=e?.title||'';f.elements.title.setCustomValidity('');f.elements.date.value=e?.date||today();f.elements.type.value=e?.type||'report';f.elements.description.value=e?.description||'';f.elements.amount.value=e?.amount??'';f.elements.amount.setCustomValidity('');f.elements.completed.value=e?.completed||'';for(const key of ['title','date','description'])f.elements[key].disabled=!!e?.builtin;f.elements.type.disabled=!!e;setStatusOptions(f.elements.type.value,e?.status);$('restore-status').hidden=e?.status!=='not-applicable';$('event-title').textContent=e?'Настройка события':'Новое событие';$('delete-event').hidden=!e||!!e.builtin;showAmount();$('event-dialog').showModal()}
function showAmount(){$('amount-fields').hidden=$('event-form').elements.type.value!=='payment'}
$('add-profile').onclick=()=>{if(lockedVault)openSecurity('unlock',()=>openProfile());else if(!vaultKey)openSecurity('setup',()=>openProfile());else openProfile()};$('empty-add').onclick=()=>{if(lockedVault)openSecurity('unlock');else $('add-profile').click()};$('edit-profile').onclick=()=>openProfile(profile());$('profile').onchange=e=>{state.active=e.target.value;save();render()};
$('profile-form').onsubmit=e=>{e.preventDefault();const f=e.currentTarget,name=f.elements.name.value.trim(),regimes=Array.from(f.querySelectorAll('[name="regimes"]:checked'),input=>input.value);if(!name){f.elements.name.setCustomValidity('Укажите название профиля.');f.elements.name.reportValidity();return}if(!regimes.length){$('regimes-error').hidden=false;return}$('regimes-error').hidden=true;let p=state.profiles.find(x=>x.id===editingProfile);if(!p){p={id:uid(),custom:[],edits:{}};state.profiles.push(p)}Object.assign(p,{name,entity:f.elements.entity.value,regimes,employees:f.elements.employees.checked,vat:f.elements.vat.value===''?null:f.elements.vat.value==='yes',excise:f.elements.excise.value===''?null:f.elements.excise.value==='yes',waterTax:f.elements.waterTax.value===''?null:f.elements.waterTax.value==='yes',landTax:f.elements.landTax.value===''?null:f.elements.landTax.value==='yes',transportTax:f.elements.transportTax.value===''?null:f.elements.transportTax.value==='yes',propertyTax:f.elements.propertyTax.value===''?null:f.elements.propertyTax.value==='yes',mineralTax:f.elements.mineralTax.value===''?null:f.elements.mineralTax.value==='yes',tradeLevy:f.elements.tradeLevy.value===''?null:f.elements.tradeLevy.value==='yes'});state.active=p.id;save();$('profile-dialog').close();render()};
$('profile-form').elements.name.addEventListener('input',e=>e.target.setCustomValidity(''));
$('profile-form').querySelectorAll('[name="regimes"]').forEach(input=>input.addEventListener('change',()=>{$('regimes-error').hidden=true}));
$('delete-profile').onclick=()=>{if(confirm('Удалить профиль и все его данные?')){const index=state.profiles.findIndex(p=>p.id===editingProfile);state.profiles.splice(index,1);state.active=state.profiles[index]?.id||state.profiles[index-1]?.id||null;save();$('profile-dialog').close();render()}};
$('add-event').onclick=()=>openEvent();
$('event-form').elements.type.onchange=e=>{showAmount();setStatusOptions(e.target.value)};
$('event-form').elements.title.addEventListener('input',e=>e.target.setCustomValidity(''));$('event-form').elements.amount.addEventListener('input',e=>e.target.setCustomValidity(''));
$('event-form').elements.status.onchange=e=>{const f=e.target.form;if(finalStatus(e.target.value)&&!finalStatus(eventOriginal?.status)&&!f.elements.completed.value)f.elements.completed.value=today()};
$('restore-status').onclick=()=>{const f=$('event-form');f.elements.status.value=eventOriginal.previousStatus||initialStatus(f.elements.type.value);f.elements.completed.value=eventOriginal.previousCompleted||''};
$('event-form').onsubmit=e=>{e.preventDefault();const f=e.currentTarget,p=profile(),builtin=BUILTIN.find(x=>x.id===editingEvent),old=eventOriginal;const title=f.elements.title.value.trim();if(!title){f.elements.title.setCustomValidity('Укажите название события.');f.elements.title.reportValidity();return}if(f.elements.type.value==='payment'&&!validAmount(f.elements.amount.value)){f.elements.amount.setCustomValidity('Укажите неотрицательную сумму с точностью до копеек в допустимом диапазоне.');f.elements.amount.reportValidity();return}const status=f.elements.status.value;let completed=f.elements.completed.value,previousStatus,previousCompleted;if(old&&finalStatus(old.status)&&status!=='not-applicable'&&!finalStatus(status)){if(!confirm('Изменить завершающий статус и очистить дату выполнения?'))return;completed=''}if(status==='not-applicable'){previousStatus=old?.status==='not-applicable'?old.previousStatus:(old?.status||initialStatus(f.elements.type.value));previousCompleted=old?.status==='not-applicable'?old.previousCompleted:completed;completed=''}const changes={status,completed,amount:f.elements.type.value==='payment'?f.elements.amount.value:'',previousStatus,previousCompleted};if(builtin)p.edits[editingEvent]=changes;else{const data={title,date:f.elements.date.value,type:f.elements.type.value,description:f.elements.description.value.trim(),...changes};const existing=p.custom.find(x=>x.id===editingEvent);if(existing){Object.assign(existing,data);delete existing.done;delete existing.saved}else p.custom.push({id:uid(),...data})}save();$('event-dialog').close();render()};
$('delete-event').onclick=()=>{if(confirm('Удалить это событие?')){profile().custom=profile().custom.filter(e=>e.id!==editingEvent);save();$('event-dialog').close();render()}};
function toggleApplicability(id){const p=profile(),event=allEvents().find(e=>e.id===id);if(!event)return;const change=event.status==='not-applicable'?{status:event.previousStatus||initialStatus(event.type),completed:event.previousCompleted||'',previousStatus:undefined,previousCompleted:undefined}:{status:'not-applicable',completed:'',previousStatus:event.status,previousCompleted:event.completed||''};if(event.builtin)p.edits[id]={...(p.edits[id]||{}),...change};else Object.assign(p.custom.find(e=>e.id===id),change);save();render()}
document.addEventListener('click',e=>{const applicability=e.target.closest('[data-applicability]');if(applicability)toggleApplicability(applicability.dataset.applicability);const close=e.target.closest('[data-close]');if(close)$(close.dataset.close).close();const item=e.target.closest('[data-event]');if(item){let event=allEvents().find(x=>x.id===item.dataset.event);if(event)openEvent(event)}const day=e.target.closest('[data-day]');if(day){selectedDay=day.dataset.day;render()}});['period','period-start','period-end','type-filter','status-filter','search'].forEach(id=>$(id).addEventListener('input',render));$('list-view').onclick=()=>{view='list';render()};$('calendar-view').onclick=()=>{view='calendar';render()};$('prev-month').onclick=()=>{calendarMonth=localCalendarDate(calendarMonth.getFullYear(),calendarMonth.getMonth()-1,1);selectedDay=`${String(calendarMonth.getFullYear()).padStart(4,'0')}-${String(calendarMonth.getMonth()+1).padStart(2,'0')}-01`;render()};$('next-month').onclick=()=>{calendarMonth=localCalendarDate(calendarMonth.getFullYear(),calendarMonth.getMonth()+1,1);selectedDay=`${String(calendarMonth.getFullYear()).padStart(4,'0')}-${String(calendarMonth.getMonth()+1).padStart(2,'0')}-01`;render()};
const initialBounds=rolling();$('period-start').value=initialBounds.start;$('period-end').value=initialBounds.end;
const BACKUP_FORMAT='tax-planner-backup',BACKUP_VERSION=1;
const objectValue=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function validDate(value,optional=false){if(optional&&(value==null||value===''))return true;if(typeof value!=='string'||!/^\d{4,}-\d{2}-\d{2}$/.test(value))return false;const [year,month,day]=value.split('-').map(Number);if(!Number.isSafeInteger(year)||year<1||month<1||month>12||day<1)return false;const leap=year%4===0&&(year%100!==0||year%400===0);return day<=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31][month-1]}
function validAmount(value){return value==null||value===''||((typeof value==='string'||typeof value==='number')&&amountToCents(value)!==null)}
function validStoredAmount(value){if(validAmount(value))return true;if(typeof value!=='string'&&typeof value!=='number')return false;const text=String(value);return text.length<=64&&/^[+-]?(?:(?:\d+)(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)&&Number.isFinite(Number(text))&&Number(text)>=0}
function validEventData(e,type){const allowed=statusOptions(type).map(([value])=>value);return objectValue(e)&&(e.status===undefined||allowed.includes(e.status))&&(e.previousStatus===undefined||(allowed.includes(e.previousStatus)&&e.previousStatus!=='not-applicable'))&&validDate(e.completed,true)&&validDate(e.previousCompleted,true)&&validStoredAmount(e.amount)&&(e.done===undefined||typeof e.done==='boolean')}
function validateBackupState(data){if(!validState(data)||!(data.active===null||typeof data.active==='string'))return false;if(data.profiles.length>1000)return false;let eventCount=0;const profiles=new Set(),taxKeys=['vat','excise','waterTax','landTax','transportTax','propertyTax','mineralTax','tradeLevy'];for(const p of data.profiles){eventCount+=p.custom.length+Object.keys(p.edits).length;if(eventCount>10000)return false;if(!p.id||profiles.has(p.id)||!p.name.trim()||!['ip','org'].includes(p.entity)||typeof p.employees!=='boolean'||!objectValue(p.edits))return false;profiles.add(p.id);const regimes=p.regimes??(p.regime?[p.regime]:null);if(!Array.isArray(regimes)||!regimes.length||new Set(regimes).size!==regimes.length||regimes.some(r=>!['УСН','ОСНО','ПСН','АУСН'].includes(r))||taxKeys.some(k=>p[k]!=null&&typeof p[k]!=='boolean'))return false;const ids=new Set();for(const e of p.custom){if(!objectValue(e)||typeof e.id!=='string'||!e.id||ids.has(e.id)||BUILTIN.some(b=>b.id===e.id)||typeof e.title!=='string'||!e.title.trim()||!['report','payment','other'].includes(e.type)||!validDate(e.date)||!validEventData(e,e.type)||(e.description!==undefined&&typeof e.description!=='string'))return false;ids.add(e.id)}for(const [id,edit] of Object.entries(p.edits)){if(!id||['__proto__','constructor','prototype'].includes(id))return false;const builtin=BUILTIN.find(e=>e.id===id);if(!validEventData(edit,builtin?.type||'report')&&!(!builtin&&validEventData(edit,'payment')))return false}}return data.active===null||profiles.has(data.active)}
function backupData(){const data=clone(state),fields=['status','done','completed','amount','previousStatus','previousCompleted'];for(const p of data.profiles)for(const [id,edit] of Object.entries(p.edits)){const clean={};for(const field of fields)if(Object.hasOwn(edit,field))clean[field]=edit[field];p.edits[id]=clean}return {format:BACKUP_FORMAT,version:BACKUP_VERSION,data}}
function parseBackup(input){if(!objectValue(input))throw Error('Файл не содержит объект резервной копии.');let data;if(input.format!==undefined){if(input.format!==BACKUP_FORMAT)throw Error('Неизвестный формат резервной копии.');if(input.version!==BACKUP_VERSION)throw Error('Версия резервной копии не поддерживается.');data=input.data}else{if(input.version!==1)throw Error('Версия резервной копии не поддерживается.');data=input}if(!validateBackupState(data))throw Error('Некорректная структура профилей или событий.');return normalizeState(clone(data))}
const VAULT_ITERATIONS=600000,VAULT_LIMIT=10*1024*1024;
function bytesToBase64(bytes){let out='';for(let i=0;i<bytes.length;i+=8192)out+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(out)}
function base64ToBytes(value,maxBytes){if(typeof value!=='string'||value.length>Math.ceil(maxBytes/3)*4||!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value))throw Error('Некорректный защищённый файл.');return Uint8Array.from(atob(value),c=>c.charCodeAt(0))}
function envelopeParts(envelope,format){if(!objectValue(envelope)||envelope.format!==format||envelope.version!==1||envelope.iterations!==VAULT_ITERATIONS)throw Error('Неподдерживаемый формат защищённых данных.');const salt=base64ToBytes(envelope.salt,16),iv=base64ToBytes(envelope.iv,12),data=base64ToBytes(envelope.data,VAULT_LIMIT);if(salt.length!==16||iv.length!==12||data.length<16)throw Error('Некорректный защищённый файл.');return {salt,iv,data}}
async function passwordKey(password,salt){if(!globalThis.crypto?.subtle)throw Error('В этом браузере защита паролем недоступна.');const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:VAULT_ITERATIONS,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function encryptEnvelope(text,key,salt,format){const iv=crypto.getRandomValues(new Uint8Array(12)),data=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(text)));return {format,version:1,iterations:VAULT_ITERATIONS,salt:bytesToBase64(salt),iv:bytesToBase64(iv),data:bytesToBase64(data)}}
async function decryptEnvelope(envelope,key,format){const parts=envelopeParts(envelope,format);return new TextDecoder('utf-8',{fatal:true}).decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:parts.iv},key,parts.data))}
let securityMode='setup',afterSecurity=null;
function updateSecurityUI(){const protectedNow=!!vaultKey,locked=!!lockedVault;$('security-notice').hidden=protectedNow;$('security-notice').textContent=locked?'Профили защищены. Для просмотра или добавления профиля введите пароль.':'При добавлении профиля потребуется установить пароль.';$('security-toggle').textContent=locked?'Открыть профиль':protectedNow?'Заблокировать':'Установить пароль'}
function openSecurity(mode,after=null){securityMode=mode;afterSecurity=after;const setup=mode==='setup';$('security-form').reset();$('security-title').textContent=setup?'Установить пароль':'Открыть профиль';$('security-description').textContent=setup?'Придумайте уникальный пароль не короче 12 символов. Он защищает данные в этом браузере и резервные копии. Запомните его: без него восстановить защищённые данные нельзя.':'Введите пароль для доступа к сохранённым профилям.';$('security-password').autocomplete=setup?'new-password':'current-password';$('security-confirm-label').hidden=!setup;$('security-confirm').required=setup;$('security-cancel').hidden=false;$('security-error').hidden=true;$('security-submit').disabled=false;if(!$('security-dialog').open)$('security-dialog').showModal();$('security-password').focus()}
$('security-dialog').addEventListener('cancel',()=>{afterSecurity=null;$('security-form').reset()});
$('security-cancel').onclick=()=>{afterSecurity=null;$('security-dialog').close();$('security-form').reset()};
$('security-form').onsubmit=async e=>{e.preventDefault();const password=$('security-password').value,setup=securityMode==='setup';$('security-error').hidden=true;if(setup&&(password.length<12||password!==$('security-confirm').value)){$('security-error').textContent=password.length<12?'Пароль должен содержать не менее 12 символов.':'Пароли не совпадают.';$('security-error').hidden=false;return}$('security-submit').disabled=true;try{if(setup){if(!globalThis.crypto?.subtle||!globalThis.crypto?.getRandomValues)throw Error('Этот браузер не поддерживает защиту паролем. Данные не изменены.');const salt=crypto.getRandomValues(new Uint8Array(16)),key=await passwordKey(password,salt),snapshot=JSON.stringify(state),envelope=await encryptEnvelope(snapshot,key,salt,'tax-planner-vault');if(await decryptEnvelope(envelope,key,'tax-planner-vault')!==snapshot)throw Error('Не удалось проверить защищённые данные.');if(storageOK){try{localStorage.setItem(KEY,JSON.stringify(envelope))}catch(err){storageWarning('write');$('storage-warning').textContent+=' Прежние данные в браузере могли остаться без защиты паролем.'}}vaultKey=key;vaultSalt=salt}else{const parts=envelopeParts(lockedVault,'tax-planner-vault'),key=await passwordKey(password,parts.salt),data=JSON.parse(await decryptEnvelope(lockedVault,key,'tax-planner-vault'));if(!validState(data))throw Error('Данные повреждены.');state=normalizeState(data);vaultKey=key;vaultSalt=parts.salt;lockedVault=null}$('security-dialog').close();$('security-form').reset();updateSecurityUI();render();const action=afterSecurity;afterSecurity=null;if(action)await action()}catch(err){$('security-error').textContent=setup?(err.message||'Не удалось включить защиту.'):'Неверный пароль или повреждены защищённые данные.';$('security-error').hidden=false}finally{$('security-submit').disabled=false}};
$('security-toggle').onclick=async()=>{if(lockedVault){openSecurity('unlock');return}if(!vaultKey){openSecurity('setup');return}await saveQueue;if(!storageOK){alert('Данные не сохранены. Сначала скачайте резервную копию текущего сеанса.');return}const raw=localStorage.getItem(KEY);lockedVault=JSON.parse(raw);vaultKey=null;vaultSalt=null;state={version:1,profiles:[],active:null};render();updateSecurityUI()};
async function downloadBackup(){const envelope=await encryptEnvelope(JSON.stringify(backupData()),vaultKey,vaultSalt,'tax-planner-encrypted-backup');const blob=new Blob([JSON.stringify(envelope,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='planner-backup-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function safeDownload(){try{await downloadBackup()}catch(e){alert('Не удалось создать защищённую копию: '+e.message)}}
$('export').onclick=()=>{if(lockedVault){openSecurity('unlock',safeDownload);return}if(!vaultKey){openSecurity('setup',safeDownload);return}return safeDownload()};
function askBackupPassword(envelope){return new Promise(resolve=>{const dialog=$('backup-password-dialog'),form=$('backup-password-form'),field=$('backup-password');form.reset();$('backup-password-error').hidden=true;dialog.showModal();field.focus();const close=result=>{form.onsubmit=null;dialog.oncancel=null;$('backup-password-cancel').onclick=null;dialog.close();form.reset();resolve(result)};$('backup-password-cancel').onclick=()=>close(null);dialog.oncancel=e=>{e.preventDefault();close(null)};form.onsubmit=async e=>{e.preventDefault();try{const parts=envelopeParts(envelope,'tax-planner-encrypted-backup'),key=await passwordKey(field.value,parts.salt),text=await decryptEnvelope(envelope,key,'tax-planner-encrypted-backup');close({key,salt:parts.salt,text})}catch(err){$('backup-password-error').textContent='Неверный пароль или повреждён файл.';$('backup-password-error').hidden=false}}})}
$('import-button').onclick=()=>{if(lockedVault){openSecurity('unlock');return}$('import').click()};
$('import').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>10*1024*1024)throw Error('Файл слишком большой: допустимо не более 10 МБ.');let input;try{input=JSON.parse(await file.text())}catch(err){throw Error('Не удалось прочитать JSON-файл.')}let importedKey=null;if(input?.format==='tax-planner-encrypted-backup'){let decoded=null;if(vaultKey&&input.salt===bytesToBase64(vaultSalt)){try{decoded={key:vaultKey,salt:vaultSalt,text:await decryptEnvelope(input,vaultKey,'tax-planner-encrypted-backup')}}catch(err){}}if(!decoded)decoded=await askBackupPassword(input);if(!decoded)return;importedKey=decoded;try{input=JSON.parse(decoded.text)}catch(err){throw Error('Некорректные данные резервной копии.')}}const data=parseBackup(input);if(!confirm('Заменить все текущие профили и данные содержимым резервной копии? Это действие удалит текущие данные.'))return;if(!vaultKey&&!importedKey){openSecurity('setup',()=>{state=data;save();updateSecurityUI();render()});return}if(!vaultKey&&importedKey){vaultKey=importedKey.key;vaultSalt=importedKey.salt}state=data;save();updateSecurityUI();render()}catch(err){alert('Не удалось загрузить копию: '+err.message)}finally{e.target.value=''}};

render();updateSecurityUI();
let displayedDay=today();function refreshOnDateChange(){const current=today();if(current!==displayedDay){displayedDay=current;render()}}
setInterval(refreshOnDateChange,60000);window.addEventListener('focus',refreshOnDateChange);document.addEventListener('visibilitychange',refreshOnDateChange);
