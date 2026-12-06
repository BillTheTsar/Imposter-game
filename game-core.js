export const VIVA_CHANCE = 0.15;
export const ROOM_COLLECTION = 'hostedRooms';
export const MAX_PLAYERS = 20;
export const REVEAL_COOLDOWN_MS = 1000;
export const REVEAL_STEP_MS = 200;
export const REVEAL_ENTRY_MS = 180;
export function randomId(length = 6) {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return Array.from(crypto.getRandomValues(new Uint8Array(length)), byte => alphabet[byte % alphabet.length]).join('');
}
export function normalizeRoom(value) { return String(value).trim().toUpperCase(); }
export function validRoom(value) { return /^[A-Z0-9]{6}$/.test(value); }
export function playerName(value) {
  const name = String(value).trim().replace(/\s+/g, ' ');
  if (!name || name.length > 40) throw new Error('Enter a name of 1–40 characters.');
  return name;
}
export function roomTitle(value) {
  const title = String(value).trim().replace(/\s+/g, ' ');
  if (!title || title.length > 60) throw new Error('Enter a room name of 1–60 characters.');
  return title;
}
export function roomCapacity(value) {
  const capacity = Number(value);
  if (!Number.isInteger(capacity) || capacity < 3 || capacity > MAX_PLAYERS) {
    throw new Error(`Choose a maximum of 3–${MAX_PLAYERS} players, including yourself.`);
  }
  return capacity;
}
export function isViva(enabled, sample = Math.random()) { return enabled && sample < VIVA_CHANCE; }
export function newRound(room, random = Math.random, bankVersion = 'A') {
  const roundPlayers = Object.keys(room.players).sort();
  if (roundPlayers.length < 3) throw new Error('At least three players are needed.');
  if (room.maxPlayers && roundPlayers.length > room.maxPlayers) throw new Error('The room has exceeded its player limit.');
  // Legacy seeds never contain 1. The prefix keeps an active round on its original bank.
  return { round: room.round + 1, roundPlayers, seed: '1'+bankVersion+randomId(8), impIndex: Math.floor(random() * roundPlayers.length), phase: 'answering', viva: isViva(room.vivaEnabled, random()), showAnswers: room.showAnswersEnabled !== false, revealStartedAt: null };
}
export function submissionOrder(room, ready) {
  const stamp = id => ready[id]?.round === room.round ? ready[id].submittedAt : null;
  return room.roundPlayers.slice().sort((a,b) => {
    const left=stamp(a),right=stamp(b);
    if(left && !right)return -1;
    if(right && !left)return 1;
    const difference=left&&right ? left.seconds-right.seconds || left.nanoseconds-right.nanoseconds : 0;
    return difference || (a<b?-1:a>b?1:0);
  });
}
function hash(value) { let h=0x811c9dc5>>>0;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0; }
function generator(seed) { let x=seed>>>0;return()=>{x^=x<<13;x>>>=0;x^=x>>>17;x>>>=0;x^=x<<5;x>>>=0;return x>>>0;}; }
export function roundQuestions(code, seed, banks) {
  const questions=Array.isArray(banks)?banks:banks[seed.startsWith('1')?seed[1]:'legacy'];
  if(!questions)throw new Error('Refresh the game to load this round’s questions.');
  const deck = questions.slice();
  const shuffle = generator(hash(code));
  for (let i=deck.length-1;i>0;i--) { const j=shuffle()%(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]; }
  const pick = generator(hash(code+'|'+seed));
  if(typeof deck[0]!=='string'){
    const compatible=(a,b)=>a.id!==b.id&&a.type===b.type&&a.pairing_group===b.pairing_group;
    // Keep approved singleton prompts in the bank without giving the imposter an incompatible answer format.
    const playable=deck.filter(q=>deck.some(other=>compatible(q,other)));
    if(!playable.length)throw new Error('This bank needs at least two compatible questions.');
    const common=playable[pick()%playable.length];
    const alternatives=playable.filter(q=>compatible(common,q));
    const different=alternatives[pick()%alternatives.length];
    return {common:common.prompt,different:different.prompt,type:common.type,pairingGroup:common.pairing_group,commonId:common.id,differentId:different.id};
  }
  if(deck.length<2)throw new Error('This bank needs at least two questions.');
  const common = pick()%deck.length;
  let different = common;
  while (different === common) different = pick()%deck.length;
  return { common:deck[common], different:deck[different] };
}

export function answerFormat(pair) {
  if(pair.type==='scale_1_10')return {label:'Number · 1–10',icon:'#',field:'Your rating, from 1 to 10',placeholder:'1–10',inputmode:'numeric'};
  if(pair.type==='number'){
    const unit=pair.pairingGroup==='number_pounds'?'pounds':pair.pairingGroup==='number_minutes'?'minutes':'';
    return {label:'Number',icon:'#',field:unit?`Your answer in ${unit}`:'Your number',placeholder:unit==='pounds'?'e.g. 7.50':unit==='minutes'?'e.g. 10':'Enter a number…',inputmode:'decimal'};
  }
  if(pair.type==='phrase')return {label:'Short phrase',icon:'…',field:'Your short phrase',placeholder:'A few words…',inputmode:'text'};
  return {label:'Name',icon:'Aa',field:'Your name choice',placeholder:'Any name…',inputmode:'text'};
}

export function validateAnswer(value,pair) {
  const text=String(value).trim();
  if(!text)throw new Error('Enter an answer first.');
  if(text.length>160)throw new Error('Keep your answer within 160 characters.');
  if(pair.type==='scale_1_10'&&!/^(?:[1-9]|10)$/.test(text))throw new Error('Choose a whole number from 1 to 10.');
  if(pair.type==='number'&&(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)||!Number.isFinite(Number(text))))throw new Error('Enter a number of zero or more. Decimals are welcome.');
  return text;
}
