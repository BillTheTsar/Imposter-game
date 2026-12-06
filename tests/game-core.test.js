import test from 'node:test';
import assert from 'node:assert/strict';
import { isViva, newRound, roundQuestions, playerName, roomTitle, roomCapacity, validRoom, submissionOrder, answerFormat, validateAnswer } from '../game-core.js';
import { QUESTION_BANKS, QUESTION_BANK_VERSION, QUESTION_POOL } from '../questions.js';

test('viva uses a 15% threshold and respects the off switch',()=>{
  assert.equal(isViva(true,0),true);
  assert.equal(isViva(true,0.149999),true);
  assert.equal(isViva(true,0.15),false);
  assert.equal(isViva(true,0.99),false);
  assert.equal(isViva(false,0),false);
});
test('the host is included in the round and every player gets the same selection',()=>{
  const room={round:3,players:{host:'Host',guestB:'Ben',guestA:'Ada'},vivaEnabled:true};
  const round=newRound(room,()=>0.1,QUESTION_BANK_VERSION);
  assert.equal(round.round,4);
  assert.deepEqual(round.roundPlayers,['guestA','guestB','host']);
  assert.equal(round.viva,true);
  const first=roundQuestions('ABCDEF',round.seed,QUESTION_BANKS);
  assert.notEqual(first.common,first.different);
  assert.deepEqual(first,roundQuestions('ABCDEF',round.seed,QUESTION_BANKS));
  assert.equal(round.roundPlayers.filter((_,i)=>i===round.impIndex).length,1);
  assert.throws(()=>newRound({...room,players:{host:'Host',guest:'Guest'}}),/three/);
});

test('every new round pairs compatible answer types and activates the approved task questions',()=>{
  const bank=QUESTION_BANKS[QUESTION_BANK_VERSION],seen=new Set();
  const counts=Object.fromEntries(['name','scale_1_10','number','phrase'].map(type=>[type,bank.filter(q=>q.type===type).length]));
  assert.equal(QUESTION_POOL.length,333);
  assert.deepEqual(counts,{name:217,scale_1_10:34,number:28,phrase:54});
  for(let i=0;i<1500;i++){
    const seed='1'+QUESTION_BANK_VERSION+i.toString().padStart(8,'0');
    const pair=roundQuestions('ABCDEF',seed,QUESTION_BANKS);
    const common=bank.find(q=>q.id===pair.commonId),different=bank.find(q=>q.id===pair.differentId);
    assert.notEqual(common.id,different.id);
    assert.equal(common.type,different.type);
    assert.equal(common.pairing_group,different.pairing_group);
    seen.add(common.type);seen.add(common.pairing_group);seen.add(common.id);seen.add(different.id);
  }
  for(const type of ['name','scale_1_10','number','phrase'])assert.ok(seen.has(type));
  for(const group of ['number_minutes','number_pounds','phrase_food','phrase_household_items','phrase_everyday_tasks','phrase_clothing'])assert.ok(seen.has(group));
  assert.ok(seen.has('set1-B004-38'),'The formerly unmatched task prompt now has approved partners');
});

test('bank changes cannot change an already-started legacy or versioned round',()=>{
  const legacy=roundQuestions('ABCDEF','QWERTY2345',QUESTION_BANKS);
  assert.deepEqual(legacy,{common:"Who would miss their stop because they didn’t want to say 'excuse me'?",different:"Who would confidently mispronounce a word in front of experts?"});
  const round=newRound({round:0,players:{h:'Host',a:'Ada',b:'Ben'}},()=>0.2,QUESTION_BANK_VERSION);
  assert.equal(round.seed.length,10);
  assert.ok(round.seed.startsWith('1'+QUESTION_BANK_VERSION));
  const before=roundQuestions('ABCDEF',round.seed,QUESTION_BANKS);
  const extended={...QUESTION_BANKS,G:[{id:'new-a',prompt:'A?',type:'name',pairing_group:'name_people'},{id:'new-b',prompt:'B?',type:'name',pairing_group:'name_people'}]};
  assert.deepEqual(roundQuestions('ABCDEF',round.seed,extended),before);
  assert.deepEqual(roundQuestions('ABCDEF','QWERTY2345',extended),legacy);
  assert.throws(()=>roundQuestions('ABCDEF','1Z12345678',QUESTION_BANKS),/Refresh/);
});

test('ratings are 1–10 integers, numbers allow decimals, and labels match the answer expected',()=>{
  const scale={type:'scale_1_10'},money={type:'number',pairingGroup:'number_pounds'};
  for(const value of ['1','7','10'])assert.equal(validateAnswer(value,scale),value);
  for(const value of ['0','11','3.5','seven'])assert.throws(()=>validateAnswer(value,scale),/whole number/);
  for(const value of ['0','7.50','.5'])assert.equal(validateAnswer(value,money),value);
  for(const value of ['-1','£7','Infinity','NaN','1e3','1,5'])assert.throws(()=>validateAnswer(value,money),/number of zero/);
  assert.equal(validateAnswer('  fish and chips  ',{type:'phrase'}),'fish and chips');
  assert.throws(()=>validateAnswer(' ',{type:'name'}),/Enter an answer/);
  assert.throws(()=>validateAnswer('x'.repeat(161),{type:'phrase'}),/160/);
  assert.equal(answerFormat({}).label,'Name');
  assert.equal(answerFormat(scale).label,'Number · 1–10');
  assert.equal(answerFormat(money).field,'Your answer in pounds');
  assert.equal(answerFormat({type:'number',pairingGroup:'number_minutes'}).field,'Your answer in minutes');
  assert.equal(answerFormat({type:'phrase'}).label,'Short phrase');
});
test('room and player inputs have clear limits',()=>{
  assert.equal(validRoom('ABC123'),true);
  assert.equal(validRoom('../foo'),false);
  assert.equal(playerName('  Alex   Smith  '),'Alex Smith');
  assert.throws(()=>playerName('   '));
  assert.throws(()=>playerName('a'.repeat(41)));
  assert.equal(roomTitle('  Coventry   reunion  '),'Coventry reunion');
  assert.throws(()=>roomTitle('   '));
  assert.throws(()=>roomTitle('a'.repeat(61)));
  assert.equal(roomCapacity('3'),3);
  assert.equal(roomCapacity('20'),20);
  for(const invalid of ['',2,21,3.5,'hello'])assert.throws(()=>roomCapacity(invalid));
});

test('the room limit includes the host',()=>{
  const room={round:0,players:{host:'Host',a:'Ada',b:'Ben',c:'Cam'},maxPlayers:3,vivaEnabled:false};
  assert.throws(()=>newRound(room),/limit/);
  assert.equal(newRound({...room,maxPlayers:4}).roundPlayers.length,4);
});

test('answer reveal defaults on and captures the host preference for each round',()=>{
  const room={round:0,players:{host:'Host',a:'Ada',b:'Ben'},maxPlayers:3,vivaEnabled:false};
  const active=newRound(room);
  assert.equal(active.showAnswers,true);
  assert.equal(active.revealStartedAt,null);
  assert.equal(newRound({...room,showAnswersEnabled:false}).showAnswers,false);
  room.showAnswersEnabled=false;
  assert.equal(active.showAnswers,true,'mid-round preference changes must not alter the active round');
});

test('response order uses confirmed server times, including sub-millisecond differences',()=>{
  const room={round:4,roundPlayers:['alice','ben','cam','dan','eve']};
  const ready={
    alice:{round:4,submittedAt:{seconds:100,nanoseconds:200}},
    ben:{round:4,submittedAt:{seconds:100,nanoseconds:100}},
    cam:{round:4,submittedAt:{seconds:99,nanoseconds:900000000}},
    dan:{round:3,submittedAt:{seconds:98,nanoseconds:0}},
    eve:{round:4,submittedAt:{seconds:100,nanoseconds:100}}
  };
  assert.deepEqual(submissionOrder(room,ready),['cam','ben','eve','alice','dan']);
  assert.deepEqual(room.roundPlayers,['alice','ben','cam','dan','eve'],'ordering must not mutate the imposter assignment');
});
