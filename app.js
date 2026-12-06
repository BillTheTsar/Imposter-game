import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';
import { getAuth, setPersistence, browserLocalPersistence, signInAnonymously } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js';
import { initializeFirestore, doc, collection, onSnapshot, getDocFromServer, getDocsFromServer, runTransaction, serverTimestamp, writeBatch, updateDoc } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';
import { QUESTION_BANKS, QUESTION_BANK_VERSION } from './questions.js';
import { ROOM_COLLECTION, MAX_PLAYERS, REVEAL_COOLDOWN_MS, REVEAL_STEP_MS, REVEAL_ENTRY_MS, randomId, playerName, roomTitle, roomCapacity, normalizeRoom, validRoom, newRound, roundQuestions, submissionOrder, answerFormat, validateAnswer } from './game-core.js';

const firebase = initializeApp(firebaseConfig);
const auth = getAuth(firebase);
// Avoid buffered streaming responses in WebKit and some shared Wi-Fi networks.
const db = initializeFirestore(firebase, { experimentalForceLongPolling: true });
const $ = selector => document.querySelector(selector);
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const getSaved = key => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
let uid, code = '', room, ownAnswer, ready = {}, answers = {}, subscriptions = [], answerLoadKey = '', subscribedPlayers = false;
let viewKey = '', toastTimer;
let readyConfirmed=false,roomConfirmed=false,autoRevealTimer,autoRevealKey='',autoRevealError=false;
let showcaseClock={key:'',start:0},showcaseTimer;
const revealed = new Set(['showcase','reveal','viva','result']);
const showAllAnswers = () => room?.phase==='result'||(room?.showAnswers!==false&&revealed.has(room?.phase));
const host = () => room?.hostUid === uid;
const member = () => Boolean(room?.players?.[uid]);
const roomRef = () => doc(db, ROOM_COLLECTION, code);
const answerRef = user => doc(db, ROOM_COLLECTION, code, 'answers', user);
const readyRef = user => doc(db, ROOM_COLLECTION, code, 'ready', user);
const locked = () => ownAnswer?.round === room?.round;
const activePlayers = () => room?.roundPlayers || [];
const readyCount = () => activePlayers().filter(id => ready[id]?.round === room.round).length;
const allReady = () => activePlayers().length > 0 && readyCount() === activePlayers().length;
const draftKey = () => `imposter:answer:${code}:${uid}:${room.round}`;
const invite = () => { const url = new URL(location.href);url.search='';url.searchParams.set('room',code);url.hash='';return url.href; };
const currentTheme = getSaved('imposter:theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
document.documentElement.dataset.theme = currentTheme;

function notify(message) {
  clearTimeout(toastTimer);$('#message').textContent=message;$('#message').hidden=false;
  toastTimer=setTimeout(()=>$('#message').hidden=true,6000);
}
function explain(error) {
  console.error(error);
  if(error.code==='permission-denied')return 'This action is not available to your player. Refresh and try again.';
  if(error.code==='auth/operation-not-allowed'||error.code==='auth/configuration-not-found')return 'Sign-in is not ready yet. Ask the host to finish the room setup.';
  if(error.code==='auth/network-request-failed'||error.code==='unavailable')return 'The connection was interrupted. Check your internet and try again.';
  return error.message || 'Something went wrong. Please try again.';
}
function bind(selector, action) {
  const button=$(selector);if(!button)return;
  button.onclick=async()=>{button.disabled=true;try{await action();}catch(error){notify(explain(error));}finally{if(button.isConnected)button.disabled=false;}};
}
function bindSubmit(selector, action) {
  const form=$(selector);if(!form)return;
  form.onsubmit=async event=>{
    event.preventDefault();const button=form.querySelector('[type=submit]');
    if(button.disabled)return;
    button.disabled=true;
    try{await action();}catch(error){notify(explain(error));}
    finally{if(button.isConnected)button.disabled=false;}
  };
}
function footer() { return `<footer class="footer"><p>Good company. Questionable answers.</p><button class="quiet appearance" id="themeSwitch">${document.documentElement.dataset.theme==='dark'?'Light mode':'Dark mode'}</button></footer>`; }
function header() { return `<header class="top"><a class="brand" href="./">imposter</a>${host()?'<button class="secondary host-button" id="hostButton">Host</button>':''}</header>${room?`<div class="roomline"><span class="room-title">${escape(room.roomName)}</span></div>`:''}`; }
function wireCommon() {
  bind('#hostButton',()=>showHost());
  bind('#themeSwitch',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;save('imposter:theme',theme);$('#themeSwitch').textContent=theme==='dark'?'Light mode':'Dark mode';});
}
function showHome() {
  $('#app').innerHTML=header()+`
    <section class="home-intro"><h1>A table full of alibis.</h1><p>One person gets a different question. Nobody knows who.</p></section>
    <div class="home-layout">
      <form id="createForm" class="setup-panel">
        <h2>Host a game</h2>
        <label class="field" for="playerName">Your name</label><input id="playerName" type="text" maxlength="40" autocomplete="nickname" required value="${escape(getSaved('imposter:name')||'')}">
        <label class="field" for="roomName">Room name</label><input id="roomName" type="text" maxlength="60" placeholder="e.g. The Sunday reunion" required>
        <label class="field" for="maxPlayers">Maximum players, including you</label><input id="maxPlayers" type="number" min="3" max="${MAX_PLAYERS}" step="1" inputmode="numeric" value="8" required>
        <button type="submit" class="primary" id="createRoom">Create a room</button>
      </form>
      <form id="joinForm" class="setup-panel join-panel">
        <h2>Join your friends</h2>
        <label class="field" for="joinName">Your name</label><input id="joinName" type="text" maxlength="40" autocomplete="nickname" required value="${escape(getSaved('imposter:name')||'')}">
        <label class="field" for="roomCode">Room code</label><input id="roomCode" type="text" maxlength="6" autocapitalize="characters" autocomplete="off" placeholder="ABCDEF" required>
        <button type="submit" class="secondary mt" id="joinRoom">Join room</button>
      </form>
    </div>`+footer();
  wireCommon();
  bindSubmit('#createForm',async()=>{
    const name=playerName($('#playerName').value);
    const title=roomTitle($('#roomName').value);
    const capacity=roomCapacity($('#maxPlayers').value);
    save('imposter:name',name);
    for(let attempt=0;attempt<5;attempt++){
      const nextCode=randomId();const ref=doc(db,ROOM_COLLECTION,nextCode);
      const created=await runTransaction(db,async tx=>{
        if((await tx.get(ref)).exists())return false;
        tx.set(ref,{hostUid:uid,roomName:title,maxPlayers:capacity,players:{[uid]:name},createdAt:serverTimestamp(),round:0,seed:randomId(10),impIndex:-1,roundPlayers:[],phase:'lobby',vivaEnabled:true,viva:false,showAnswersEnabled:true,showAnswers:true,revealStartedAt:null});return true;
      });
      if(created){openRoom(nextCode);return;}
    }
    throw new Error('Could not create a room code. Please try again.');
  });
  bindSubmit('#joinForm',async()=>{const nextCode=normalizeRoom($('#roomCode').value);if(!validRoom(nextCode))throw new Error('Enter the six-character room code.');await join(nextCode,playerName($('#joinName').value));openRoom(nextCode);});
}
async function join(nextCode,name,attempt=0) {
  const ref=doc(db,ROOM_COLLECTION,nextCode);
  const check=data=>{
    if(data.players[uid])return;
    if(data.phase!=='lobby')throw new Error('A round is in progress. The host can reopen the lobby to let you join.');
    if(Object.keys(data.players).length>=data.maxPlayers)throw new Error('This room is full.');
    if(Object.values(data.players).some(n=>n.toLowerCase()===name.toLowerCase()))throw new Error('That name is already in use. Add an initial or choose another.');
  };
  try { await runTransaction(db,async tx=>{
    const snap=await tx.get(ref);if(!snap.exists())throw new Error('Room not found. Check the code with your host.');
    const data=snap.data();check(data);if(data.players[uid])return;
    tx.update(ref,{[`players.${uid}`]:name});
  }); } catch(error) {
    // Rules can reject a racing join before the transaction retries. Explain the current room state.
    if(error.code==='permission-denied'){
      const snap=await getDocFromServer(ref);
      if(!snap.exists())throw new Error('Room not found. Check the code with your host.');
      check(snap.data());
      if(attempt<2)return join(nextCode,name,attempt+1);
    }
    throw error;
  }
  save('imposter:name',name);
  clearTimeout(toastTimer);$('#message').hidden=true;
}
function openRoom(nextCode) {
  subscriptions.forEach(stop=>stop());answerLoadKey='';
  clearTimeout(autoRevealTimer);clearTimeout(showcaseTimer);autoRevealKey='';autoRevealError=false;readyConfirmed=false;roomConfirmed=false;
  code=nextCode;room=null;ownAnswer=null;ready={};answers={};subscribedPlayers=false;viewKey='';
  const url=new URL(location.href);url.search='';url.searchParams.set('room',code);history.replaceState(null,'',url);
  subscriptions=[onSnapshot(roomRef(),{includeMetadataChanges:true},snap=>{
    if(!snap.exists()){subscriptions.forEach(stop=>stop());room=null;$('#app').innerHTML=`<h1>Room not found</h1><p class="notice">Check the link with your host.</p><a class="quiet mt" href="./">Back to the start</a>`;return;}
    const next=snap.data();
    // Older rooms may still be on the retired voting screen. Keep their answers available.
    if(next.phase==='vote')next.phase='reveal';
    const pageChanged=room&&(room.round!==next.round||room.phase!==next.phase);
    // Close an enlarged private answer when the shared screen changes, including the result.
    if(pageChanged)$('#answerDialog').close();
    if(room?.round!==next.round)autoRevealError=false;
    room=next;
    const confirmed=roomConfirmed=!snap.metadata.hasPendingWrites&&!snap.metadata.fromCache;
    if(member()&&confirmed&&!subscribedPlayers){
      subscribedPlayers=true;
      subscriptions.push(onSnapshot(collection(db,ROOM_COLLECTION,code,'ready'),{includeMetadataChanges:true},s=>{
        ready=Object.fromEntries(s.docs.map(d=>[d.id,d.data()]));readyConfirmed=!s.metadata.hasPendingWrites&&!s.metadata.fromCache;
        if(revealed.has(room?.phase))renderRoom(true);else updateReady();
      },e=>notify(explain(e))));
      subscriptions.push(onSnapshot(answerRef(uid),s=>{ownAnswer=s.exists()?s.data():null;renderRoom(true);},e=>notify(explain(e))));
    }
    if(member()&&confirmed&&showAllAnswers()&&answerLoadKey!==`${code}:${room.round}`){
      // Answers are locked before reveal, so one confirmed fetch is enough.
      // An ongoing query would lose read permission as the next round begins.
      const key=answerLoadKey=`${code}:${room.round}`;
      getDocsFromServer(collection(db,ROOM_COLLECTION,code,'answers')).then(s=>{
        if(answerLoadKey!==key||!showAllAnswers())return;
        answers=Object.fromEntries(s.docs.map(d=>[d.id,d.data()]));renderRoom(true);
      }).catch(e=>{if(answerLoadKey===key&&showAllAnswers()){answerLoadKey='';notify(explain(e));}});
    }else if(!showAllAnswers()){answerLoadKey='';answers={};}
    renderRoom();
    if(pageChanged)window.scrollTo(0,0);
    if($('#hostDialog').open){$('#vivaSetting').checked=room.vivaEnabled;$('#vivaRate').textContent=room.vivaEnabled?'On · 15% chance per round':'Off';$('#answerRevealSetting').checked=room.showAnswersEnabled!==false;}
  },e=>notify(explain(e)))];
}
function renderRoom(force=false) {
  if(!room)return;
  const nextKey=JSON.stringify([code,room.roomName,room.maxPlayers,room.phase,room.round,room.seed,room.players,room.showAnswers,autoRevealError,locked(),Object.keys(answers)]);
  if(!force&&viewKey===nextKey){updateReady();return;}viewKey=nextKey;
  const focused=document.activeElement?.id;
  const selection=focused==='answer'?[$('#answer').selectionStart,$('#answer').selectionEnd]:null;
  if(!member()){
    $('#app').innerHTML=header()+`<section class="home-intro"><h1>Join the table.</h1><p>${escape(room.players[room.hostUid])} is hosting.</p></section><form id="invitedForm" class="invite-form"><label class="field" for="guestName">Your name</label><input id="guestName" type="text" maxlength="40" autocomplete="nickname" required value="${escape(getSaved('imposter:name')||'')}"><button type="submit" class="primary" id="joinInvited">Join room</button></form>`+footer();
    wireCommon();bindSubmit('#invitedForm',()=>join(code,playerName($('#guestName').value)));return;
  }
  if(room.phase==='lobby'){
    $('#app').innerHTML=header()+`<section class="home-intro"><h1>The table is open.</h1><p>${host()?'Invite your friends, then start when everyone is here.':'Waiting for the host to start.'}</p></section><div class="lobby-layout"><section><ul class="players">${Object.entries(room.players).map(([id,name])=>`<li><span>${escape(name)}</span><span class="tag">${id===room.hostUid?'Host':id===uid?'You':''}</span></li>`).join('')}</ul>${host()?`<button class="primary" id="startRound" ${Object.keys(room.players).length<3?'disabled':''}>Start round</button>${Object.keys(room.players).length<3?'<p class="notice">At least three players are needed.</p>':''}`:''}</section>${host()?`<section class="invite"><span class="code">${escape(code)}</span><label class="field" for="inviteLink">Room invite link</label><input id="inviteLink" type="url" readonly value="${escape(invite())}"><div id="inviteQR" class="qr" aria-label="QR code to join this room"></div><button class="secondary" id="copyInvite">Copy invite link</button></section>`:''}</div>`+footer();
    wireCommon();bind('#copyInvite',copyInvite);bind('#startRound',startRound);drawQR();return;
  }
  let pair;
  try { pair=roundQuestions(code,room.seed,QUESTION_BANKS); }
  catch(error){$('#app').innerHTML=header()+`<h1 class="home-intro">Refresh to join this round.</h1><p class="notice">${escape(error.message)}</p><button class="primary" id="refreshQuestions">Refresh game</button>`+footer();wireCommon();bind('#refreshQuestions',()=>location.reload());return;}
  const myPrompt=activePlayers()[room.impIndex]===uid?pair.different:pair.common;
  let body=`<div class="roundline">ROUND ${String(room.round).padStart(2,'0')}</div>`;
  if(room.phase==='answering'){
    const text=locked()?ownAnswer.text:getSaved(draftKey())||'';
    const format=answerFormat(pair);
    body+=`<div class="play-layout"><section class="question"><div class="type"><span aria-hidden="true">${escape(format.icon)}</span><span>${escape(format.label)}</span></div><h1 id="prompt">${escape(myPrompt)}</h1></section><section class="response-panel"><label class="field" for="answer">${escape(format.field)}</label><input id="answer" type="text" inputmode="${format.inputmode}" maxlength="160" autocomplete="off" placeholder="${escape(format.placeholder)}" value="${escape(text)}" ${locked()?'readonly':''}><button class="primary" id="readyButton" ${!text.trim()?'disabled':''}>${locked()?'Show my answer':'I’m ready'}</button><p id="readyCount" class="ready-count" aria-live="polite"></p></section></div>`;
  }else{
    if(room.phase==='showcase')body+='<h1>On the table.</h1>';
    else if(room.phase==='viva')body+=`<h1>Pub viva</h1><p class="notice">One sentence each. Defend your answer.</p><div class="reveal-question"><span class="tag">Common question</span><p>${escape(pair.common)}</p></div>`;
    else if(room.phase==='reveal')body+='<h1>Compare your answers.</h1>';
    else if(room.phase==='result')body+=`<h1>The imposter was…</h1><div class="result"><strong>${escape(room.players[activePlayers()[room.impIndex]])}</strong></div><div class="reveal-question"><span class="tag">Common question</span><p>${escape(pair.common)}</p></div><div class="reveal-question"><span class="tag">Different question</span><p>${escape(pair.different)}</p></div>`;
    if(showAllAnswers()){
      if(room.phase==='showcase')body+=showcaseMarkup();
      else body+=`<ul class="answers">${submissionOrder(room,ready).map(id=>`<li><span class="name">${escape(room.players[id])}</span><span class="text">${escape(answers[id]?.round===room.round?answers[id].text:'…')}</span></li>`).join('')}</ul>`;
    }else if(locked())body+='<button class="secondary mt" id="tableAnswer">Show my answer</button>';
  }
  if(host())body+=hostActions();
  $('#app').innerHTML=header()+body+footer();wireCommon();updateReady();
  if($('#answer'))$('#answer').oninput=()=>{save(draftKey(),$('#answer').value);$('#readyButton').disabled=!$('#answer').value.trim();};
  bind('#readyButton',async()=>{
    if(locked()){showAnswer(ownAnswer.text);return;}
    const text=validateAnswer($('#answer').value,pair);
    const batch=writeBatch(db);batch.set(answerRef(uid),{round:room.round,text});batch.set(readyRef(uid),{round:room.round,submittedAt:serverTimestamp()});await batch.commit();
  });
  bind('#revealAnswers',()=>{autoRevealError=false;autoRevealKey='';renderRoom(true);syncAutoReveal();});
  bind('#manualNext',async()=>{if(!allReady()||!readyConfirmed)throw new Error('Wait until everyone is ready.');await changePhase(room.viva?'viva':'result');});
  bind('#finishReveal',()=>changePhase(room.viva?'viva':'result'));
  bind('#tableAnswer',()=>showAnswer(ownAnswer.text));
  bind('#revealImposter',()=>changePhase('result'));bind('#nextRound',startRound);
  if(room.phase==='showcase')finishShowcaseAnimation();
  if(selection&&$('#answer')){$('#answer').focus();$('#answer').setSelectionRange(...selection);}
}
function hostActions() {
  const controls={
    answering:room.showAnswers===false?`<button class="secondary" id="manualNext" disabled>${room.viva?'Begin pub viva':'Reveal imposter'}</button>`:autoRevealError?'<button class="secondary" id="revealAnswers">Retry answer reveal</button>':'',
    showcase:`<button class="secondary" id="finishReveal" disabled>${room.viva?'Begin pub viva':'Reveal imposter'}</button>`,
    viva:'<button class="secondary" id="revealImposter">Reveal imposter</button>',
    reveal:'<button class="secondary" id="revealImposter">Reveal imposter</button>',
    result:''
  };
  return `<div class="host-actions" aria-label="Host round controls">${controls[room.phase]||''}<button class="${room.phase==='result'?'primary':'secondary'}" id="nextRound" ${room.phase!=='result'?'disabled title="Reveal the imposter before starting the next round"':''}>Next round →</button></div>`;
}
function updateReady() {
  if($('#readyCount'))$('#readyCount').textContent=`${readyCount()} of ${activePlayers().length} ready`;
  if($('#manualNext'))$('#manualNext').disabled=!allReady()||!readyConfirmed;
  syncAutoReveal();
}
function syncAutoReveal() {
  const eligible=host()&&roomConfirmed&&readyConfirmed&&room.phase==='answering'&&room.showAnswers!==false&&allReady();
  if(!eligible){clearTimeout(autoRevealTimer);autoRevealKey='';return;}
  const key=`${code}:${room.round}`;
  if(autoRevealError||autoRevealKey===key)return;
  autoRevealKey=key;
  autoRevealTimer=setTimeout(async()=>{
    const ref=roomRef(),round=room.round;
    try {
      await runTransaction(db,async tx=>{
        const snap=await tx.get(ref),data=snap.data();
        if(!data||data.hostUid!==uid||data.round!==round||data.phase!=='answering'||data.showAnswers===false)return;
        const submissions=await Promise.all(data.roundPlayers.map(id=>tx.get(doc(ref,'ready',id))));
        if(!submissions.every(s=>s.exists()&&s.data().round===round))return;
        tx.update(ref,{phase:'showcase',revealStartedAt:serverTimestamp()});
      });
    } catch(error) {if(`${code}:${room?.round}`===key){autoRevealError=true;autoRevealKey='';notify(explain(error));renderRoom(true);}}
  },REVEAL_COOLDOWN_MS);
}
function showcaseKey() { return `imposter:reveal:${code}:${room.round}:${uid}`; }
function showcaseLoaded() { return readyConfirmed&&allReady()&&activePlayers().every(id=>answers[id]?.round===room.round); }
function showcaseElapsed() {
  const key=showcaseKey();
  if(getSaved(key)==='done')return Infinity;
  if(showcaseClock.key!==key)showcaseClock={key,start:performance.now()};
  return performance.now()-showcaseClock.start;
}
function showcaseMarkup() {
  if(!showcaseLoaded())return '<p class="notice" role="status">Loading the answers…</p>';
  const elapsed=showcaseElapsed();
  return `<ol class="response-reveal" aria-label="Responses in answering order">${submissionOrder(room,ready).map((id,index)=>`<li data-player="${escape(id)}" style="animation-delay:${Number.isFinite(elapsed)?index*REVEAL_STEP_MS-elapsed:-10000}ms"><span class="response-name">${escape(room.players[id])}</span><span class="response-text">${escape(answers[id].text)}</span></li>`).join('')}</ol><p class="reveal-status" id="revealStatus" role="status">Revealing answers…</p>`;
}
function finishShowcaseAnimation() {
  clearTimeout(showcaseTimer);if(!showcaseLoaded())return;
  const key=showcaseKey();
  const duration=(activePlayers().length-1)*REVEAL_STEP_MS+(matchMedia('(prefers-reduced-motion:reduce)').matches?0:REVEAL_ENTRY_MS);
  const finish=()=>{
    if(room?.phase!=='showcase'||showcaseKey()!==key)return;
    save(key,'done');if($('#finishReveal'))$('#finishReveal').disabled=false;
    if($('#revealStatus'))$('#revealStatus').textContent='All answers revealed.';
  };
  const remaining=duration-showcaseElapsed();if(remaining<=0)finish();else showcaseTimer=setTimeout(finish,remaining);
}
async function startRound() {
  $('#hostDialog').close();$('#answerDialog').close();
  await runTransaction(db,async tx=>{
    const snap=await tx.get(roomRef());const data=snap.data();if(data.hostUid!==uid)throw new Error('Only the host can start a round.');
    if(!['lobby','result'].includes(data.phase))throw new Error('Finish this round first.');
    tx.update(roomRef(),newRound(data,Math.random,QUESTION_BANK_VERSION));
  });
}
async function changePhase(phase) { if(!host())throw new Error('Only the host can change the round.');await updateDoc(roomRef(),{phase}); }
async function copyInvite() { try{await navigator.clipboard.writeText(invite());notify('Invite link copied.');}catch{notify('Copy the invite link shown in the room.');} }
function drawQR(target=$('#inviteQR')) {
  if(!target||!globalThis.qrcode)return;
  const qr=globalThis.qrcode(0,'M');qr.addData(invite());qr.make();target.innerHTML=qr.createSvgTag({scalable:true,margin:4});
  target.querySelector('svg').setAttribute('aria-label','Scan to join room '+code);
}
function showHost() {
  if(!host())return;
  $('#hostDialog').innerHTML=`<span class="tag">${escape(room.roomName)}</span><h2 id="hostTitle" class="mt">House rules</h2><div class="setting"><label for="vivaSetting">Pub viva<small id="vivaRate">${room.vivaEnabled?'On · 15% chance per round':'Off'}</small></label><input id="vivaSetting" type="checkbox" ${room.vivaEnabled?'checked':''}></div><div class="setting"><label for="answerRevealSetting">Answer reveal<small>Show everyone's answers automatically.</small></label><input id="answerRevealSetting" type="checkbox" ${room.showAnswersEnabled!==false?'checked':''}></div><p class="small">Changes apply from the next round.</p><div class="invite"><span class="code">${escape(code)}</span><a href="${escape(invite())}">${escape(invite())}</a><div class="qr" id="hostQR"></div><button class="secondary" id="hostCopyInvite">Copy invite link</button></div>${room.phase!=='lobby'?'<button class="secondary mt" id="backToLobby">Return to lobby</button>':''}<button class="primary" id="closeHost">Done</button>`;
  $('#hostDialog').showModal();drawQR($('#hostQR'));
  $('#vivaSetting').onchange=async event=>{const checked=event.target.checked;event.target.disabled=true;try{await updateDoc(roomRef(),{vivaEnabled:checked});}catch(error){event.target.checked=room.vivaEnabled;notify(explain(error));}finally{event.target.disabled=false;}};
  $('#answerRevealSetting').onchange=async event=>{const checked=event.target.checked;event.target.disabled=true;try{await updateDoc(roomRef(),{showAnswersEnabled:checked});}catch(error){event.target.checked=room.showAnswersEnabled!==false;notify(explain(error));}finally{event.target.disabled=false;}};
  bind('#hostCopyInvite',copyInvite);bind('#closeHost',()=>$('#hostDialog').close());
  bind('#backToLobby',async()=>{await changePhase('lobby');$('#hostDialog').close();});
}
function showAnswer(text) { $('#largeAnswer').textContent=text;$('#answerDialog').showModal(); }
$('#closeAnswer').onclick=()=>$('#answerDialog').close();
window.addEventListener('offline',()=>notify('You’re offline. Reconnect to continue the round.'));
try {
  await setPersistence(auth,browserLocalPersistence);await auth.authStateReady();
  uid=(auth.currentUser||(await signInAnonymously(auth)).user).uid;
  const linked=normalizeRoom(new URLSearchParams(location.search).get('room')||'');
  if(linked){if(!validRoom(linked))throw new Error('This link does not contain a valid six-character room code.');openRoom(linked);}else showHome();
} catch(error) { $('#app').innerHTML=`<header class="top"><a class="brand" href="./">imposter</a></header><h1 class="home-intro">Couldn’t open the table.</h1><p class="error mt">${escape(explain(error))}</p><button class="primary" id="retry">Try again</button>`;$('#retry').onclick=()=>location.reload(); }
