import { initial, select, ready, handIn, openClue, answer, labels } from './engine.mjs';
const en = {
 kicker:'CASE FILE 01 / PLAYABLE EXCERPT',lede:'A winter mystery inside a phone.',
 deck:'A midnight message leads back to a snowbound hotel. Try a short route from the chat, through a merge order, to your first piece of evidence.',
 step1:'Read the message',step2:'Complete the field order',step3:'Make the first deduction',
 design:'Why does the story pause for a merge?',designBody:'Completing an order earns access to a specific clue. The player knows what they are working toward, then gets to make sense of the evidence themselves.',
 signal:'● FIELD MODE',footer:'PORTFOLIO EXCERPT · NO SPOILERS',reset:'Restart',
 chat:'HOPEFUL / GROUP CHAT',stella:'Stella',you:'You',unknown:'Unknown',line1:'If the signal drops, meet me at the lodge. Bring something to see across the slope.',line2:'On my way.',line3:'You might want to check when you sent that.',
 begin:'Check the field bag',bag:'FIELD BAG / ONE ORDER',order:'Field binoculars',pending:'Not ready',give:'Hand in',
 recover:'Open the recovered clue',evidence:'EVIDENCE 01 / MESSAGE LOG',context:'What do you check first?',time:'Compare the timestamps',sender:'Check the sender',
 tip:'Tap two matching pieces. Start with the two maps.',pick:'Now select a matching piece or an empty tile.',blocked:'Snowbank. That tile is still closed.',merge:'Maps became a compass. Combine the two compasses.',
 moved:'Piece moved.',ready:'Binoculars ready. Hand them in to get the clue.',recovered:'Evidence recovered. The message log is ready.',
 start:'Read the exchange, then check your field bag.',before:'Open the message log to compare the two entries.',
 c1:'Where are you? I’m waiting by the slope.',c2:'I’m awake. On my way.',
 tResult:'The reply was sent three minutes later. The player was awake; the chat’s version of events now needs a second look.',
 sResult:'The sender alone proves little. The two timestamps tell you what changed: someone replied while the group thought the player was asleep.',
 names:labels
};
const uk = {
 kicker:'СПРАВА 01 / ІГРОВИЙ УРИВОК',lede:'Зимовий детектив усередині телефона.',
 deck:'Нічне повідомлення веде до засніженого готелю. Пройди короткий шлях від чату через замовлення до першої зачіпки.',
 step1:'Прочитай повідомлення',step2:'Виконай замовлення',step3:'Зроби перший висновок',
 design:'Навіщо тут об’єднувати предмети?',designBody:'За виконане замовлення гравець отримує доступ до конкретної зачіпки. Він бачить, заради чого грає, а потім сам тлумачить доказ.',
 signal:'● РЕЖИМ ПОШУКУ',footer:'ДЕМО ДЛЯ ПОРТФОЛІО · БЕЗ СПОЙЛЕРІВ',reset:'Спочатку',
 chat:'HOPEFUL / ГРУПОВИЙ ЧАТ',stella:'Стелла',you:'Ти',unknown:'Невідомий',line1:'Якщо зникне зв’язок, зустрінемося біля готелю. Візьми щось, щоб роздивитися схил.',line2:'Уже йду.',line3:'Може, перевіриш, коли ти це написав?',
 begin:'Відкрити польову сумку',bag:'ПОЛЬОВА СУМКА / ЗАМОВЛЕННЯ',order:'Бінокль',pending:'Ще не готово',give:'Здати',
 recover:'Відкрити знайдену зачіпку',evidence:'ДОКАЗ 01 / ЖУРНАЛ ПОВІДОМЛЕНЬ',context:'Що перевірити спочатку?',time:'Зіставити час',sender:'Перевірити відправника',
 tip:'Торкнися двох однакових предметів. Почни з двох мап.',pick:'Обери такий самий предмет або порожню клітинку.',blocked:'Замет. Ця клітинка ще закрита.',merge:'З мап вийшов компас. Тепер об’єднай два компаси.',
 moved:'Предмет переміщено.',ready:'Бінокль готовий. Здай його, щоб отримати зачіпку.',recovered:'Зачіпку знайдено. Відкрий журнал повідомлень.',
 start:'Прочитай переписку, тоді відкрий сумку.',before:'Відкрий журнал і зістав два записи.',
 c1:'Ти де? Я чекаю біля схилу.',c2:'Я не сплю. Уже йду.',
 tResult:'Відповідь надійшла за три хвилини. Гравець не спав, тож версію подій із чату варто перевірити.',
 sResult:'Сам відправник мало що доводить. Вирішальним є час: відповідь надійшла, коли друзі вважали, що гравець спить.',
 names:{map:'Мапа',compass:'Компас',lens:'Бінокль',snow:'Замет'}
};
const artwork = {
 map:'<path d="m8 14 12-5 10 4 10-5 1 23-11 5-10-4-12 5z" fill="#f3ce91" stroke="#1b2836" stroke-width="2"/><path d="m20 9 0 23m10-19 0 23" stroke="#987554" stroke-width="1.4"/><path d="m12 28 5-10 6 6 8-7 6 4" fill="none" stroke="#467e68" stroke-width="2.5" stroke-linecap="round"/><circle cx="35" cy="15" r="4" fill="#cf6b56"/>',
 compass:'<circle cx="24" cy="24" r="17" fill="#d7a460" stroke="#202a36" stroke-width="2.5"/><circle cx="24" cy="24" r="13" fill="#214556" stroke="#ffe2a8" stroke-width="1.5"/><path d="m16 32 5-12 11-4-4 11z" fill="#ffe4ac"/><path d="m21 20 11-4-4 11z" fill="#f48368"/><circle cx="24" cy="24" r="2" fill="#b97355"/>',
 lens:'<path d="m7 32 5-17h8l4 8 4-8h8l5 17-8 6-9-6-9 6z" fill="#d6a35f" stroke="#111f2e" stroke-width="2"/><circle cx="14" cy="32" r="8" fill="#19384c" stroke="#f4c77b" stroke-width="2"/><circle cx="34" cy="32" r="8" fill="#19384c" stroke="#f4c77b" stroke-width="2"/><path d="M11 32a3 3 0 0 1 3-3m17 3a3 3 0 0 1 3-3" fill="none" stroke="#b9f1e6" stroke-width="1.8" stroke-linecap="round"/>',
 snow:'<path d="M4 36c2-8 8-7 11-13 4-7 11-13 16-7 5 5 3 8 9 10 3 2 4 5 4 10z" fill="#a3bed0"/><path d="M9 29c4-2 8-9 12-11 6-4 9-4 13 2-5-2-7 1-11 4-7 4-10 3-14 5z" fill="#ebf7ff"/><path d="M4 37h39c0-3-2-5-5-6l-11 1-12 3z" fill="#627f9b"/>'
};
const mountains = '<svg class="hero-line" viewBox="0 0 350 66" preserveAspectRatio="none" aria-hidden="true"><path d="M0 64 60 42 96 10 128 36 153 18 197 44 224 22 276 45 350 20V66H0Z" fill="#28495c"/><path d="M0 63 72 47 94 16 117 40 125 40 153 25 190 45 210 32 226 27 259 48 296 44 350 33" fill="none" stroke="#a8d0db" stroke-width="2"/><path d="M276 56h35v10h-35z" fill="#613f37"/><path d="m272 57 21-11 21 11z" fill="#e0d3b4"/><path d="M282 59h5v4h-5zm10 0h5v4h-5zm9 0h5v4h-5z" fill="#ffd388"/></svg>';
const art = kind => kind ? '<svg class="art" viewBox="0 0 48 48" aria-hidden="true">'+artwork[kind]+'</svg>' : '';
const $=id=>document.getElementById(id);
const action=(name,label,cls='primary')=>'<button class="'+cls+'" type="button" data-action="'+name+'">'+label+'</button>';
let state=initial(), stage='chat', status='start', lang='en';
try{lang=localStorage.getItem('hopeful-showcase-lang')==='uk'?'uk':'en';}catch{}
const message=(name,body,kind='')=>'<div class="msg '+kind+'"><span>'+name+'</span>'+body+'</div>';
function render(focus){
  const d=lang==='uk'?uk:en;
  document.documentElement.lang=lang;
  for(const k of ['kicker','lede','deck','step1','step2','step3','design','designBody','signal','footer','reset'])$(k).textContent=d[k];
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
  $('status').textContent=d[status]||'';
  let h='';
  if(stage==='chat')h='<section class="pane"><p class="eyebrow">'+d.chat+'</p>'+mountains+'<div class="chat">'+message(d.stella,d.line1)+message(d.you,d.line2,'me')+message(d.unknown,d.line3,'dark')+'</div>'+action('begin',d.begin)+'</section>';
  if(stage==='board'){
    const k=ready(state);
    h='<section class="pane"><p class="eyebrow">'+d.bag+'</p><div class="order" data-ready="'+k+'">'+art('lens')+'<b>'+d.order+'</b><button type="button" data-action="give" '+(k?'':'disabled')+'><span class="state">'+(k?d.give:d.pending)+'</span></button></div><div class="grid">'+state.cells.map((v,i)=>{
      const cell=(i+1)+' · '+(d.names[v]||(lang==='uk'?'Порожня клітинка':'Empty tile'));
      const match=state.selected!==null&&state.selected!==i&&state.cells[state.selected]===v&&v!=='lens';
      return '<button type="button" class="cell" data-cell="'+i+'" data-kind="'+(v||'')+'" data-match="'+match+'" aria-pressed="'+(state.selected===i)+'" aria-label="'+cell+'">'+art(v)+(v==='snow'?'<small aria-hidden="true">⌑</small>':'')+'</button>';
    }).join('')+'</div></section>';
  }
  if(stage==='archive')h='<section class="pane archive"><p class="eyebrow">'+d.evidence+'</p>'+
    (state.open?'<div class="artifact"><div class="chat">'+message(d.stella+' · 00:04',d.c1)+message(d.you+' · 00:07',d.c2,'me')+'</div></div>':'<div class="artifact">'+d.before+'</div>'+action('open',d.recover))+
    (state.open?(state.answer?'<p class="result" tabindex="-1" id="result">'+d[state.answer==='time'?'tResult':'sResult']+'</p>':'<div><b>'+d.context+'</b>'+action('time',d.time,'choice')+action('sender',d.sender,'choice')+'</div>'):'')+'</section>';
  $('stage').innerHTML=h;
  if(focus)document.querySelector(focus)?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button');if(!button||button.disabled)return;
 if(button.dataset.lang){lang=button.dataset.lang;try{localStorage.setItem('hopeful-showcase-lang',lang)}catch{};render();return;}
 if(button.id==='reset'){state=initial();stage='chat';status='start';render('[data-action=begin]');return;}
 if(button.dataset.cell!==undefined){const i=Number(button.dataset.cell);let event;[state,event]=select(state,i);status=({pick:'pick',ready:'ready',merge:'merge',move:'moved',blocked:'blocked'})[event]||'tip';render(event==='ready'?'[data-action=give]':'[data-cell="'+i+'"]');return;}
 const a=button.dataset.action;
 if(a==='begin'){stage='board';status='tip';render('[data-cell="6"]');}
 else if(a==='give'&&ready(state)){state=handIn(state);stage='archive';status='recovered';render('[data-action=open]');}
 else if(a==='open'){state=openClue(state);status='';render('[data-action=time]');}
 else if(a==='sender'||a==='time'){state=answer(state,a);render('#result');}
});
render();
