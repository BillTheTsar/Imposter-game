// Original 100, frozen so rounds already in progress retain their questions.
export const LEGACY_QUESTION_POOL = [
  "A lecturer posts slides with blatant mistakes. Who do you think of?",
  "You desperately need to borrow a hundred pounds. Who do you ask?",
  "Who would push for a field trip to the British Museum?",
  "Who has an iconic catchphrase?",
  "You find an exam paper in a public printer. Who do you contact first?",
  "Who can you imagine being a millionaire lawyer in 10 years?",
  "Who is most likely to be turned on by continuous coughing and sneezing in a big lecture?",
  "Who claims to hate group projects but still does all the work anyway even when no one asked them to?",
  "You walk out from an exam you just bombed. Who do you talk to first?",
  "Who would write a strongly-worded SU motion about exam hall temperatures?",
  "Who would pretend to be fully interested and paying attention in a dead conversation?",
  "Who would fake a timetable clash to avoid group work?",
  "Who is most likely to romanticise 'suffering for the beauty of mathematics'?",
  "Who would say 'it’s actually trivial' and then cannot prove it?",
  "Who races to say 'thank you' first to a lecturer at the end of a Zoom call?",
  "Who makes you feel much smarter than you actually are?",
  "Who would ask 'Questions?' out of politeness even though they know nobody understood anything?",
  "Who would offer life advice they absolutely do not follow themselves?",
  "Who would go to therapy one time and declare spiritual enlightenment?",
  "Who would you trust to see your photos album?",
  "Who would shoplift because they forgot they were holding something?",
  "Who would send a paragraph-long happy birthday message in a group chat?",
  "Who would thrive in a monastery and return cleansed?",
  "Who would rebrand their entire personality after one lecture they attended?",
  "Who would reply 'haha yeah' to a heartfelt message?",
  "Who would romanticize walking in the rain and be sick for two weeks?",
  "Who would do a dramatic exit and return because they forgot something?",
  "Who would lie down in the middle of campus if life became even slightly inconvenient?",
  "Who would fall in love with someone who gave them a pen once?",
  "Who would say 'I'll be mysterious' and then overshare immediately?",
  "Who acts like they're in a movie when they listen to music?",
  "Who has the emotional range of a Victorian poet in winter?",
  "Who would retell a story in a way that makes them sound like a legend?",
  "Who would fall in love with the barista because of 'vibe resonance'?",
  "Who would pick up a random hobby and talk about it like they've done it for 10 years?",
  "Who would spend three hours explaining something they don't actually understand?",
  "Who would own a suspicious amount of candles?",
  "Who would get a tattoo in week 3 of term because 'this is who I am now'?",
  "Who is one compliment away from being unstoppable?",
  "Who would start using a word wrong and commit fully out of pride?",
  "Who would switch political ideology twice in a week?",
  "Who would gatekeep a hobby they started yesterday?",
  "Who would claim to be 'naturally gifted' at something they've never tried?",
  "Who would absolutely join a pyramid scheme thinking it's entrepreneurship?",
  "Who would get into crystals aggressively?",
  "Who has a playlist named 'character development' they take very seriously?",
  "Who would ask a question in lecture just to hear their own voice?",
  "Who believes they have haters but does not?",
  "Who would absolutely take a gap year and return with jangly bracelets and a philosophy?",
  "Who has the aura of someone who has a sword at home?",
  "Who would absolutely get scammed by a very friendly stranger?",
  "Who would confidently mispronounce a word in front of experts?",
  "Who would overshare to a barista specifically?",
  "Who would start saying 'we' after one group project meeting?",
  "Who would dramatically sigh while doing absolutely nothing?",
  "Who would call a meeting that could have been an email?",
  "Who would say 'I thrive under pressure' while clearly not thriving?",
  "Who would write “per my last message” with violent intent?",
  "Who would fake familiarity with Excel and then panic silently?",
  "Who would offer help and feel personally betrayed when someone accepts it?",
  "Who would say 'take your time' and then watch the clock?",
  "Who would say 'I don't need to win, I just need to be understood'?",
  "Who has the energy of someone who says 'come here' instead of explaining?",
  "Who has 'I walk behind you so you feel observed' energy?",
  "Who would make eye contact and you'd immediately forget what you were saying?",
  "Who could ask 'are you sure?' and unravel someone’s entire worldview?",
  "Who has 'say please' energy?",
  "Who would say 'say it properly' if someone mumbled?",
  "Who claims their music interests are niche even though their favorite artist has 40 million monthly streams?",
  "Who pretends to understand jazz but is actually just nodding rhythmically?",
  "Who would say 'I like everything except country' as if that’s a personality?",
  "Who would stare out the window with headphones in and pretend it’s raining?",
  "Who thinks staring out of a train window counts as artistic development?",
  "Who pauses music to explain the metaphor in the lyrics?",
  "Who looks at a sculpture and sighs like there’s history there?",
  "Who would absolutely buy a candle called 'Melancholy in Spring'?",
  "Who is one cigarette away from saying 'Paris would fix me'?",
  "Who has a playlist titled something like 'i was softer once'?",
  "Who closes their eyes when listening to music, even in public?",
  "Who would open a museum of their own possessions?",
  "Who would accidentally walk into a strip club and stay anyway?",
  "Who would make an entrance that causes the soundtrack to change?",
  "Who reads fan-fiction because they have exhausted other literary genres?",
  "Who would give a '15-minute speech' lasting an hour because 'there is simply too much to be said'?",
  "Who would die penniless because they are 'too ahead of their time'?",
  "Who would you trust to execute a massive project so the budget doesn't blow up?",
  "Who would succumb to blackmail that isn't even true?",
  "Who would miss their stop because they didn’t want to say 'excuse me'?",
  "Who would swing slightly in a lift to 'prove' they are not awkward?",
  "Who would say 'you should give your seat' to someone in a priority seat while sitting on one themselves?",
  "Who would chase a bus and then pretend they weren’t running?",
  "Whose shopping cart would raise no eyebrows?",
  "Who would film a TikTok in a busy walkway and block the entire path?",
  "Who would say 'sorry' to an inanimate object after bumping into it?",
  "Who would stand at the till acting like this is their first time buying anything?",
  "Who would walk behind someone for too long and now can't overtake without it feeling creepy?",
  "Who would press the crossing button repeatedly to feel useful?",
  "Who would say 'you too' when the waiter says 'enjoy your meal'?",
  "Who would mishear someone, say 'sorry?' twice, and then pretend they understood the third time?",
  "Who would hold a door open for someone, realise the distance was miscalculated, and close it?"
];

// Bank versions are immutable. Add a new version when changing the playable bank.
export const QUESTION_BANK_VERSION = 'F';
export const APPROVED_ADDITIONS = [
  {
    "id": "set1-B001-09",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would dry their hands on their trousers rather than disturb a beautifully folded guest towel?"
  },
  {
    "id": "set1-B001-17",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would give three supermarket trolleys a test drive before committing to one?"
  },
  {
    "id": "set1-B001-20",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would whisper 'we're in' after being seated at a restaurant they booked?"
  },
  {
    "id": "set1-B001-25",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would bring a second pair of shoes in case they have misread 'smart casual'?"
  },
  {
    "id": "set1-B002-14",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would decline the last roast potato, then follow its journey to someone else's plate?"
  },
  {
    "id": "set1-B002-16",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would turn their whole body to stop a stranger reading their shopping list?"
  },
  {
    "id": "set1-B002-21",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would arrive at a housewarming and immediately start checking the water pressure?"
  },
  {
    "id": "set1-B003-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would give someone a second hug to correct an awkward first one?"
  },
  {
    "id": "set1-B003-07",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would practise pouring from the teapot over the sink before guests arrive?"
  },
  {
    "id": "set1-B003-15",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would rescue a neighbour's washing from the rain, then hand it back without eye contact?"
  },
  {
    "id": "set1-B003-16",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would put an extra 10p in an honesty box because they couldn't decide how big their cake slice was?"
  },
  {
    "id": "set1-B004-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would eat a second disappointing biscuit just to check they were being fair?"
  },
  {
    "id": "set1-B004-04",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would point out their old school from a train even though it's behind three other buildings?"
  },
  {
    "id": "set1-B004-08",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would applaud an opponent's good shot, then immediately ask whether it counted?"
  },
  {
    "id": "set1-B004-10",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would try to buy the book being used as a prop in a furniture shop?"
  },
  {
    "id": "set1-B004-16",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would get caught silently mouthing everyone's names during introductions?"
  },
  {
    "id": "set1-B004-28",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would ask you to hold something heavy, then use both free hands to explain why it's heavy?"
  },
  {
    "id": "set1-B005-13",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would notice a stranger reading the same book on a train and hold their own copy higher?"
  },
  {
    "id": "set1-B005-15",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would lift a glass off a coaster to admire the coaster, then put the glass down on the bare table?"
  },
  {
    "id": "set1-B005-20",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would switch the kettle off halfway through a compliment so they can hear the rest?"
  },
  {
    "id": "set1-B005-33",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would send a voice note arranging the evening, then a second saying 'obviously you don't have to'?"
  },
  {
    "id": "set1-B006-03",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would study a hotel's fire-escape plan to find out what shape the other bedrooms are?"
  },
  {
    "id": "set1-B006-48",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would add 'in spirit' to a friend's birthday card after realising it says 'to my brother'?"
  },
  {
    "id": "set1-B001-31",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much flirting is 'I saved you a seat'?"
  },
  {
    "id": "set1-B001-35",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how committed are you once you say 'we should have you round'?"
  },
  {
    "id": "set1-B002-27",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how exposed do you feel when a waiter remembers your usual order?"
  },
  {
    "id": "set1-B003-31",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how reassuring is a restaurant menu with photographs of every dish?"
  },
  {
    "id": "set1-B004-32",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much more believable is advice when the person giving it takes their glasses off?"
  },
  {
    "id": "set1-B001-39",
    "type": "number",
    "pairing_group": "number_pounds",
    "prompt": "How many pounds does a sandwich have to cost before you start eating it more respectfully?"
  },
  {
    "id": "set1-B002-33",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes can a host's 'quick tour' last before you start hoping the house has fewer rooms?"
  },
  {
    "id": "set1-B002-35",
    "type": "number",
    "pairing_group": "number_pounds",
    "prompt": "How many pounds of change would turn 'keep the change' into waiting patiently?"
  },
  {
    "id": "set1-B003-35",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes can you spend choosing a film before watching its trailer feels like enough?"
  },
  {
    "id": "set1-B002-36",
    "type": "phrase",
    "pairing_group": "phrase_food",
    "prompt": "What food is hardest to eat while maintaining romantic eye contact?"
  },
  {
    "id": "set1-B002-45",
    "type": "phrase",
    "pairing_group": "phrase_food",
    "prompt": "What food makes eating in bed feel like a decision you'll have to explain?"
  },
  {
    "id": "set1-B003-42",
    "type": "phrase",
    "pairing_group": "phrase_household_items",
    "prompt": "What household item would you most resent receiving a detailed tutorial for?"
  },
  {
    "id": "set1-B003-45",
    "type": "phrase",
    "pairing_group": "phrase_household_items",
    "prompt": "What household item would make you suspect a weekend guest has started moving in?"
  },
  {
    "id": "set1-B004-38",
    "type": "phrase",
    "pairing_group": "phrase_everyday_tasks",
    "prompt": "What ordinary task becomes harder when someone says 'I've never seen it done like that before'?"
  },
  {
    "id": "set1-B004-47",
    "type": "phrase",
    "pairing_group": "phrase_household_items",
    "prompt": "What household item would make you feel judged if a visitor quietly replaced it with a better one?"
  }
];

export const QUESTION_BANKS = {
  legacy: LEGACY_QUESTION_POOL,
  A: [
    ...LEGACY_QUESTION_POOL.map((prompt,i)=>({id:'original-'+String(i+1).padStart(3,'0'),type:'name',pairing_group:'name_people',prompt})),
    ...APPROVED_ADDITIONS
  ]
};
// 44 additions approved from the second review set. Version A remains unchanged.
export const SET_2_ADDITIONS = [
  {
    "id": "set2-S2-B001-05",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would hear their own laugh in a video and ask for it to be muted?"
  },
  {
    "id": "set2-S2-B001-08",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would read the reviews of a place after enjoying it, just to check?"
  },
  {
    "id": "set2-S2-B001-12",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would change a thumbs-up reaction to a heart after everyone else uses hearts?"
  },
  {
    "id": "set2-S2-B001-15",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would explain a joke on a date before the other person has had time to laugh?"
  },
  {
    "id": "set2-S2-B001-26",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would start packing up in a meeting, hear another question, and slowly put their pen back down?"
  },
  {
    "id": "set2-S2-B002-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would change their order after the waiter says 'good choice' to someone else?"
  },
  {
    "id": "set2-S2-B002-09",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would whisper in a hotel corridor while dragging a very noisy suitcase?"
  },
  {
    "id": "set2-S2-B002-12",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would promise not to spoil a film, then keep nodding at the important bits?"
  },
  {
    "id": "set2-S2-B002-25",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would leave a shop, notice the assistant watching, and hold their receipt a little higher?"
  },
  {
    "id": "set2-S2-B003-03",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would join a video call early, find one other person there, and switch their camera back off?"
  },
  {
    "id": "set2-S2-B003-09",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would be told 'you were right' and ask if that could go in the group chat?"
  },
  {
    "id": "set2-S2-B003-12",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would apologise for the food at a restaurant they only recommended?"
  },
  {
    "id": "set2-S2-B004-06",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would suggest an activity and then reveal they've already bought the tickets?"
  },
  {
    "id": "set2-S2-B004-07",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would point out a scoring mistake that costs their own team the win?"
  },
  {
    "id": "set2-S2-B004-09",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would proudly show off a new coat and then say the price under their breath?"
  },
  {
    "id": "set2-S2-B004-36",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would describe a walk as 'mostly downhill' without mentioning the way back?"
  },
  {
    "id": "set2-S2-B005-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would ask someone to turn their music down and add 'good song, though'?"
  },
  {
    "id": "set2-S2-B005-04",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would be first on the dance floor while still carrying everyone's coats?"
  },
  {
    "id": "set2-S2-B005-09",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would ask 'are we tipping?' while the waiter is still at the table?"
  },
  {
    "id": "set2-S2-B005-10",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would call an old teacher by their first name and immediately apologise?"
  },
  {
    "id": "set2-S2-B005-11",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would be happy to lose a game to a child until the child starts giving them advice?"
  },
  {
    "id": "set2-S2-B005-33",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would ask to borrow another book while returning the last one unread?"
  },
  {
    "id": "set2-S2-B005-39",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would keep drying the same plate while waiting for a gap in the conversation?"
  },
  {
    "id": "set2-S2-B006-08",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would speed up on a jog just as a familiar car drives past?"
  },
  {
    "id": "set2-S2-B001-31",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how rude is taking a different route after someone has just given you directions?"
  },
  {
    "id": "set2-S2-B001-33",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how flattering is being asked to choose someone's dating-profile photos?"
  },
  {
    "id": "set2-S2-B002-26",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how close must a friend be before you tell them they've already told you this story?"
  },
  {
    "id": "set2-S2-B002-28",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how worried would you be if a friend said 'I've got you something funny'?"
  },
  {
    "id": "set2-S2-B003-33",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how guilty do you feel when the friend cancelling plans sounds much more upset than you?"
  },
  {
    "id": "set2-S2-B001-38",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes would you stay at a party after discovering the host has gone to bed?"
  },
  {
    "id": "set2-S2-B002-32",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes would you spend fixing a friend's laptop before expecting tea?"
  },
  {
    "id": "set2-S2-B003-35",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes would you help a friend word a two-line text before telling them to send it?"
  },
  {
    "id": "set2-S2-B003-36",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes would you spend putting up a tent before accepting help from the neighbouring campers?"
  },
  {
    "id": "set2-S2-B003-37",
    "type": "number",
    "pairing_group": "number_pounds",
    "prompt": "How many pounds would you spend in a café just because you used its toilet?"
  },
  {
    "id": "set2-S2-B001-43",
    "type": "phrase",
    "pairing_group": "phrase_everyday_tasks",
    "prompt": "What ordinary task is most embarrassing to have to look up online?"
  },
  {
    "id": "set2-S2-B002-36",
    "type": "phrase",
    "pairing_group": "phrase_everyday_tasks",
    "prompt": "What everyday task is hardest to do together without one person taking over?"
  },
  {
    "id": "set2-S2-B002-40",
    "type": "phrase",
    "pairing_group": "phrase_clothing",
    "prompt": "What item of clothing makes 'just popping out' look like a lie?"
  },
  {
    "id": "set2-S2-B002-43",
    "type": "phrase",
    "pairing_group": "phrase_clothing",
    "prompt": "What item of clothing would you be most annoyed to hear called a 'brave choice'?"
  },
  {
    "id": "set2-S2-B003-39",
    "type": "phrase",
    "pairing_group": "phrase_everyday_tasks",
    "prompt": "What everyday task could someone do well enough to make you fancy them a bit?"
  },
  {
    "id": "set2-S2-B003-46",
    "type": "phrase",
    "pairing_group": "phrase_clothing",
    "prompt": "What item of clothing do you own mainly because you imagine a life where you'd wear it?"
  },
  {
    "id": "set2-S2-B004-45",
    "type": "phrase",
    "pairing_group": "phrase_clothing",
    "prompt": "What item of clothing would make matching outfits on a first date awkward?"
  },
  {
    "id": "set2-S2-B004-50",
    "type": "phrase",
    "pairing_group": "phrase_food",
    "prompt": "What food would you feel most embarrassed eating with a knife and fork?"
  },
  {
    "id": "set2-S2-B005-41",
    "type": "phrase",
    "pairing_group": "phrase_clothing",
    "prompt": "What item of clothing would you quietly take off after being mistaken for a member of staff?"
  },
  {
    "id": "set2-S2-B005-45",
    "type": "phrase",
    "pairing_group": "phrase_household_items",
    "prompt": "What household item would you go back for after telling an ex they could keep everything?"
  }
];
QUESTION_BANKS.B = [...QUESTION_BANKS.A,...SET_2_ADDITIONS];
// 39 approved from the third review set, including the requested wording clarification.
export const SET_3_ADDITIONS = [
  {
    "id": "set3-S3-B001-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who have you missed?"
  },
  {
    "id": "set3-S3-B001-04",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who last taught you something useful?"
  },
  {
    "id": "set3-S3-B003-03",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would you like to ask about their life at your age?"
  },
  {
    "id": "set3-S3-B003-08",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who did you underestimate when you first met them?"
  },
  {
    "id": "set3-S3-B004-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would you like to show how far you've come?"
  },
  {
    "id": "set3-S3-B004-05",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has been a steady presence through different phases of your life?"
  },
  {
    "id": "set3-S3-B004-07",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who do you admire more as you get older?"
  },
  {
    "id": "set3-S3-B005-11",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has a skill you'd like to borrow for a day?"
  },
  {
    "id": "set3-S3-B005-12",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who do you enjoy listening to even when you know little about their subject?"
  },
  {
    "id": "set3-S3-B003-13",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much do you feel like the person you expected to be five years ago?"
  },
  {
    "id": "set3-S3-B004-14",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how comfortable are you spending an evening alone?"
  },
  {
    "id": "set3-S3-B002-16",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes do you like to yourself after getting home?"
  },
  {
    "id": "set3-S3-B001-17",
    "type": "phrase",
    "pairing_group": "phrase_small_decisions",
    "prompt": "What small decision have you been going round in circles over?"
  },
  {
    "id": "set3-S3-B002-18",
    "type": "phrase",
    "pairing_group": "phrase_recurring_questions",
    "prompt": "What question keeps returning when you have a quiet moment?"
  },
  {
    "id": "set3-S3-B002-19",
    "type": "phrase",
    "pairing_group": "phrase_recurring_questions",
    "prompt": "What question would you like to stop asking yourself?"
  },
  {
    "id": "set3-S3-B003-19",
    "type": "phrase",
    "pairing_group": "phrase_small_pleasures",
    "prompt": "What small moment has cheered you up lately?"
  },
  {
    "id": "set3-S3-B003-20",
    "type": "phrase",
    "pairing_group": "phrase_small_pleasures",
    "prompt": "What small moment would you like more of in an ordinary week?"
  },
  {
    "id": "set3-S3-B001-33",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would say 'I won't stay long' before being invited in?"
  },
  {
    "id": "set3-S3-B001-35",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would keep one earphone in to avoid a conversation, then keep taking it out to join in?"
  },
  {
    "id": "set3-S3-B002-27",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would deny being competitive until someone calls them the least competitive person here?"
  },
  {
    "id": "set3-S3-B002-35",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would lose the thread of a story while explaining which details don't matter?"
  },
  {
    "id": "set3-S3-B003-22",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would agree to share a dessert and then negotiate where the dividing line goes?"
  },
  {
    "id": "set3-S3-B003-36",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would insist on a candid photo and then ask everyone to look candid again?"
  },
  {
    "id": "set3-S3-B003-37",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would point out a typo in a compliment?"
  },
  {
    "id": "set3-S3-B004-21",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would say 'let's get some fresh air' and lead everyone straight into another pub?"
  },
  {
    "id": "set3-S3-B004-34",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would download a meditation app and get irritated by its reminders?"
  },
  {
    "id": "set3-S3-B004-37",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would announce they're leaving a group chat and stay to read the replies?"
  },
  {
    "id": "set3-S3-B005-16",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would say 'there's no rush' while putting everyone else's shoes by the door?"
  },
  {
    "id": "set3-S3-B005-17",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would ask whether an email sounds annoyed and then object to every friendlier version?"
  },
  {
    "id": "set3-S3-B005-25",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would ask if anyone wants the last chair while already lowering themselves into it?"
  },
  {
    "id": "set3-S3-B001-41",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how personally do you take it when a friend refuses your favourite biscuit?"
  },
  {
    "id": "set3-S3-B002-38",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how awkward is someone remembering your birthday when you don't know theirs?"
  },
  {
    "id": "set3-S3-B005-36",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how serious does a relationship feel when you start keeping a toothbrush at your partner's home?"
  },
  {
    "id": "set3-S3-B002-40",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes would you wait for someone to notice your haircut before mentioning it yourself?"
  },
  {
    "id": "set3-S3-B005-41",
    "type": "number",
    "pairing_group": "number_pounds",
    "prompt": "How many pounds is too much to spend on a mug that proves where you've been?"
  },
  {
    "id": "set3-S3-B001-45",
    "type": "phrase",
    "pairing_group": "phrase_small_decisions",
    "prompt": "What small decision would you leave to a coin, then argue with the result?"
  },
  {
    "id": "set3-S3-B004-45",
    "type": "phrase",
    "pairing_group": "phrase_small_decisions",
    "prompt": "What small decision do you make instantly for others and agonise over for yourself?"
  },
  {
    "id": "set3-S3-B004-50",
    "type": "phrase",
    "pairing_group": "phrase_small_pleasures",
    "prompt": "What small pleasure do you use as a reward for doing something you were going to do anyway?"
  },
  {
    "id": "set3-S3-B005-47",
    "type": "phrase",
    "pairing_group": "phrase_food",
    "prompt": "What food would make you ask for a bigger plate so your portion looks more reasonable?"
  }
];
QUESTION_BANKS.C = [...QUESTION_BANKS.B,...SET_3_ADDITIONS];
// 40 approved from the fourth review set, including two requested wording clarifications.
export const SET_4_ADDITIONS = [
  {
    "id": "set4-S4-B001-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who first got you interested in the subject you study?"
  },
  {
    "id": "set4-S4-B001-02",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would you like to watch at work for a day?"
  },
  {
    "id": "set4-S4-B001-03",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Whose book would you read if they wrote one?"
  },
  {
    "id": "set4-S4-B001-13",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would you like to see perform live?"
  },
  {
    "id": "set4-S4-B001-23",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would you like to show around your home town?"
  },
  {
    "id": "set4-S4-B002-06",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who did you pick up a habit from without noticing?"
  },
  {
    "id": "set4-S4-B002-12",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who have you bumped into far from where you expected?"
  },
  {
    "id": "set4-S4-B002-24",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who said something you only understood years later?"
  },
  {
    "id": "set4-S4-B003-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who have you seen handle a difficult situation calmly?"
  },
  {
    "id": "set4-S4-B003-03",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has shown you a different side of their life outside work or study?"
  },
  {
    "id": "set4-S4-B003-04",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who have you spent a whole afternoon making or fixing something with?"
  },
  {
    "id": "set4-S4-B003-05",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who have you helped learn something for the first time?"
  },
  {
    "id": "set4-S4-B003-14",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who made a suggestion you nearly ignored and were glad you tried?"
  },
  {
    "id": "set4-S4-B003-20",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who have you disagreed with and enjoyed the conversation?"
  },
  {
    "id": "set4-S4-B003-27",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has an unexpected connection to someone else you know?"
  },
  {
    "id": "set4-S4-B004-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who did you share a particularly memorable meal with?"
  },
  {
    "id": "set4-S4-B004-04",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Whose sense of style has made you reconsider what you'd wear?"
  },
  {
    "id": "set4-S4-B004-07",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has a home (or you think has a home) that reflects their personality?"
  },
  {
    "id": "set4-S4-B004-14",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has kept a small tradition going?"
  },
  {
    "id": "set4-S4-B004-15",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who enjoys a completely different pace of life from you?"
  },
  {
    "id": "set4-S4-B005-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has changed your idea of what success can look like?"
  },
  {
    "id": "set4-S4-B005-05",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has admitted a mistake in a way you respected?"
  },
  {
    "id": "set4-S4-B005-07",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who have you found yourself rooting for without knowing them personally?"
  },
  {
    "id": "set4-S4-B005-16",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has helped you put a small worry in perspective?"
  },
  {
    "id": "set4-S4-B005-20",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has found a new use for something you would have thrown away?"
  },
  {
    "id": "set4-S4-B001-33",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much have your musical tastes changed in the last five years?"
  },
  {
    "id": "set4-S4-B002-33",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much do you enjoy learning things you'll probably never use?"
  },
  {
    "id": "set4-S4-B003-33",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how comfortable are you calling something finished when it could still be better?"
  },
  {
    "id": "set4-S4-B004-34",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much does knowing how something was made add to your enjoyment of it?"
  },
  {
    "id": "set4-S4-B005-31",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how comfortable are you admitting that you enjoy something unfashionable?"
  },
  {
    "id": "set4-S4-B001-39",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes would you add to a journey for a more interesting route?"
  },
  {
    "id": "set4-S4-B002-39",
    "type": "number",
    "pairing_group": "number_days",
    "prompt": "How many days would you like to spend in a new place before moving on?"
  },
  {
    "id": "set4-S4-B002-40",
    "type": "number",
    "pairing_group": "number_days",
    "prompt": "How many days could you comfortably go without checking the news?"
  },
  {
    "id": "set4-S4-B004-39",
    "type": "number",
    "pairing_group": "number_days",
    "prompt": "How many days in a row would you happily eat the same dinner?"
  },
  {
    "id": "set4-S4-B005-36",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes would you spend at a single museum exhibit that really interested you?"
  },
  {
    "id": "set4-S4-B001-41",
    "type": "phrase",
    "pairing_group": "phrase_towns_cities",
    "prompt": "What town or city would you like to spend a month in?"
  },
  {
    "id": "set4-S4-B001-42",
    "type": "phrase",
    "pairing_group": "phrase_towns_cities",
    "prompt": "What town or city has a reputation that doesn't match your experience?"
  },
  {
    "id": "set4-S4-B002-44",
    "type": "phrase",
    "pairing_group": "phrase_activities",
    "prompt": "What activity would you like to do outdoors more often?"
  },
  {
    "id": "set4-S4-B003-42",
    "type": "phrase",
    "pairing_group": "phrase_activities",
    "prompt": "What activity would you keep doing even if you never became especially good at it?"
  },
  {
    "id": "set4-S4-B004-45",
    "type": "phrase",
    "pairing_group": "phrase_everyday_tasks",
    "prompt": "What everyday task helps you feel settled in a new place?"
  }
];
QUESTION_BANKS.D = [...QUESTION_BANKS.C,...SET_4_ADDITIONS];
// 41 approved from the fifth review set, including the requested question about asking AI.
export const SET_5_ADDITIONS = [
  {
    "id": "set5-S5-B001-01",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who made university feel less intimidating when you first arrived?"
  },
  {
    "id": "set5-S5-B001-08",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who do you wish you'd asked more questions while you had the chance?"
  },
  {
    "id": "set5-S5-B001-12",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would enjoy being a student indefinitely?"
  },
  {
    "id": "set5-S5-B001-14",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would turn down a prestigious job if the daily work sounded dull?"
  },
  {
    "id": "set5-S5-B002-03",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has taken a path after university that you wouldn't have predicted?"
  },
  {
    "id": "set5-S5-B002-09",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who did you start talking to because you happened to sit next to them?"
  },
  {
    "id": "set5-S5-B002-13",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would want a plan for the whole weekend before getting on the train?"
  },
  {
    "id": "set5-S5-B003-02",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who gave you an idea of adulthood that you no longer believe in?"
  },
  {
    "id": "set5-S5-B003-07",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who did you become friends with despite having little in common at first?"
  },
  {
    "id": "set5-S5-B003-15",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would want to stop working as soon as they could afford to?"
  },
  {
    "id": "set5-S5-B003-19",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would be happy getting married with only a few guests?"
  },
  {
    "id": "set5-S5-B004-17",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would keep visiting an old city without needing to do anything new there?"
  },
  {
    "id": "set5-S5-B005-02",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who has pleasantly surprised you by keeping in touch?"
  },
  {
    "id": "set5-S5-B005-11",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would be happiest never being in charge?"
  },
  {
    "id": "set5-S5-B005-18",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would keep an idea private until they'd actually started it?"
  },
  {
    "id": "set5-S5-B001-22",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how important is it that a future partner understands your academic interests?"
  },
  {
    "id": "set5-S5-B002-22",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much do you feel like the same person with old friends and new ones?"
  },
  {
    "id": "set5-S5-B003-21",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much of your ambition comes from comparison with other people?"
  },
  {
    "id": "set5-S5-B003-27",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how willing would you be to try a long-distance romantic relationship?"
  },
  {
    "id": "set5-S5-B004-22",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much do you feel obliged to use the degree you've worked for?"
  },
  {
    "id": "set5-S5-B005-21",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how willing would you be to stay friends after a serious disagreement about values?"
  },
  {
    "id": "set5-S5-B001-29",
    "type": "number",
    "pairing_group": "number_people",
    "prompt": "How many people, including you, would be in your ideal shared student house?"
  },
  {
    "id": "set5-S5-B001-31",
    "type": "number",
    "pairing_group": "number_people",
    "prompt": "How many people, including you, would you want in a study group before an exam?"
  },
  {
    "id": "set5-S5-B002-32",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes would you keep working on a problem alone before asking AI?"
  },
  {
    "id": "set5-S5-B003-32",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes would you want a phone call with home to last on a busy weekday?"
  },
  {
    "id": "set5-S5-B004-34",
    "type": "number",
    "pairing_group": "number_people",
    "prompt": "How many people, including you, would make an ideal group for a serious late-night conversation?"
  },
  {
    "id": "set5-S5-B005-34",
    "type": "number",
    "pairing_group": "number_days",
    "prompt": "How many days could a friend stay with you before you'd want the flat to yourself again?"
  },
  {
    "id": "set5-S5-B001-36",
    "type": "phrase",
    "pairing_group": "phrase_personal_qualities",
    "prompt": "What quality do you value more in friends now than you did in first year?"
  },
  {
    "id": "set5-S5-B002-39",
    "type": "phrase",
    "pairing_group": "phrase_friendship_actions",
    "prompt": "What small action makes you feel included in a group?"
  },
  {
    "id": "set5-S5-B003-48",
    "type": "phrase",
    "pairing_group": "phrase_conversation_topics",
    "prompt": "What topic would you happily argue about all evening without getting upset?"
  },
  {
    "id": "set5-S5-B004-36",
    "type": "phrase",
    "pairing_group": "phrase_future_goals",
    "prompt": "What goal would make you feel that moving abroad had been worth it?"
  },
  {
    "id": "set5-S5-B005-36",
    "type": "phrase",
    "pairing_group": "phrase_university_experiences",
    "prompt": "What experience from Warwick would you happily repeat?"
  },
  {
    "id": "set5-S5-B001-37",
    "type": "phrase",
    "pairing_group": "phrase_personal_qualities",
    "prompt": "What quality do you wish you showed more often under pressure?"
  },
  {
    "id": "set5-S5-B002-40",
    "type": "phrase",
    "pairing_group": "phrase_friendship_actions",
    "prompt": "What small action tells you a friendship is being maintained from a distance?"
  },
  {
    "id": "set5-S5-B004-37",
    "type": "phrase",
    "pairing_group": "phrase_future_goals",
    "prompt": "What goal would you pursue even if it had nothing to do with your degree?"
  },
  {
    "id": "set5-S5-B005-37",
    "type": "phrase",
    "pairing_group": "phrase_university_experiences",
    "prompt": "What university experience would you want more support with if you started again?"
  },
  {
    "id": "set5-S5-B001-38",
    "type": "phrase",
    "pairing_group": "phrase_personal_qualities",
    "prompt": "What quality would you want to keep even if it held back your career?"
  },
  {
    "id": "set5-S5-B002-41",
    "type": "phrase",
    "pairing_group": "phrase_friendship_actions",
    "prompt": "What small action would you like to do more often for your friends?"
  },
  {
    "id": "set5-S5-B003-50",
    "type": "phrase",
    "pairing_group": "phrase_conversation_topics",
    "prompt": "What topic would you ban for the first hour of our next reunion?"
  },
  {
    "id": "set5-S5-B004-38",
    "type": "phrase",
    "pairing_group": "phrase_future_goals",
    "prompt": "What goal would you like to share with other people rather than pursue alone?"
  },
  {
    "id": "set5-S5-B005-38",
    "type": "phrase",
    "pairing_group": "phrase_university_experiences",
    "prompt": "What university experience would be harder to handle now than it was in first year?"
  }
];
QUESTION_BANKS.E = [...QUESTION_BANKS.D,...SET_5_ADDITIONS];
// 29 approved from the sixth review set plus two user-requested advice prompts.
export const SET_6_ADDITIONS = [
  {
    "id": "set6-S6-001",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would you like to have met earlier at Warwick?"
  },
  {
    "id": "set6-S6-002",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Whose messages could you recognise without seeing their name?"
  },
  {
    "id": "set6-S6-003",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Whose opinion can you usually predict before they speak?"
  },
  {
    "id": "set6-S6-005",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who were you most nervous about meeting for the first time?"
  },
  {
    "id": "set6-S6-007",
    "type": "phrase",
    "pairing_group": "phrase_personal_qualities",
    "prompt": "Describe what you sound like when you are giving advice."
  },
  {
    "id": "set6-S6-009",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who would you like to work on a project with?"
  },
  {
    "id": "set6-S6-013",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would find it hardest to take a week off?"
  },
  {
    "id": "set6-S6-016",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would be most comfortable asking AI for advice about a personal problem?"
  },
  {
    "id": "set6-S6-017",
    "type": "name",
    "pairing_group": "name_people",
    "prompt": "Who here would most enjoy a holiday with no internet?"
  },
  {
    "id": "set6-S6-021",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how comfortable would you be with a friend using AI to write your birthday message?"
  },
  {
    "id": "set6-S6-022",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how well did your first year at Warwick match your expectations?"
  },
  {
    "id": "set6-S6-023",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much does someone being good at maths make them more attractive to you?"
  },
  {
    "id": "set6-S6-024",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much does it matter who messages first in a friendship?"
  },
  {
    "id": "set6-S6-025",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how important is it for you to live in the same country as your family?"
  },
  {
    "id": "set6-S6-026",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how appealing is the idea of being a parent?"
  },
  {
    "id": "set6-S6-027",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how comfortable would you be telling a lecturer you think their explanation is wrong?"
  },
  {
    "id": "set6-S6-028",
    "type": "scale_1_10",
    "pairing_group": "scale_social",
    "prompt": "On a scale of 1–10, how much should effort count towards a university mark?"
  },
  {
    "id": "set6-S6-031",
    "type": "number",
    "pairing_group": "number_people",
    "prompt": "How many people, including you, would you want on a holiday with friends?"
  },
  {
    "id": "set6-S6-032",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes late can a friend be before you expect an apology?"
  },
  {
    "id": "set6-S6-033",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes would you spend checking an AI's solution to a maths problem before trusting it?"
  },
  {
    "id": "set6-S6-034",
    "type": "number",
    "pairing_group": "number_people",
    "prompt": "How many people, including you, would be in your ideal team for starting a business?"
  },
  {
    "id": "set6-S6-035",
    "type": "number",
    "pairing_group": "number_minutes",
    "prompt": "How many minutes into a confusing lecture would you stop trying to follow it?"
  },
  {
    "id": "set6-S6-039",
    "type": "phrase",
    "pairing_group": "phrase_ai_tasks",
    "prompt": "What task would you happily hand over to AI?"
  },
  {
    "id": "set6-S6-042",
    "type": "phrase",
    "pairing_group": "phrase_worries",
    "prompt": "What worry most often stops you trying something new?"
  },
  {
    "id": "set6-S6-044",
    "type": "phrase",
    "pairing_group": "phrase_advice",
    "prompt": "What advice did you ignore and later wish you'd followed?"
  },
  {
    "id": "set6-S6-045",
    "type": "phrase",
    "pairing_group": "phrase_ai_tasks",
    "prompt": "What task would you still want to do yourself even if AI did it better?"
  },
  {
    "id": "set6-S6-046",
    "type": "phrase",
    "pairing_group": "phrase_activities",
    "prompt": "What activity did you give up when university got busy?"
  },
  {
    "id": "set6-S6-047",
    "type": "phrase",
    "pairing_group": "phrase_worries",
    "prompt": "What would worry you most about starting a new job or research position?"
  },
  {
    "id": "set6-S6-049",
    "type": "phrase",
    "pairing_group": "phrase_advice",
    "prompt": "What advice would you give yourself before your next big interview?"
  },
  {
    "id": "set6-USER-UNDERGRAD-ADVICE",
    "type": "phrase",
    "pairing_group": "phrase_advice",
    "prompt": "What piece of university advice would you give to someone starting undergrad?"
  },
  {
    "id": "set6-USER-MISSED-ADVICE",
    "type": "phrase",
    "pairing_group": "phrase_advice",
    "prompt": "What piece of advice do you wish you had received at university?"
  }
];
QUESTION_BANKS.F = [...QUESTION_BANKS.E,...SET_6_ADDITIONS];
export const QUESTION_POOL = QUESTION_BANKS[QUESTION_BANK_VERSION].map(question=>question.prompt);
