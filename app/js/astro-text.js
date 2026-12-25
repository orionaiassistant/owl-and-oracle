/* ORACLE · astrology interpretation library. Traditional Western meanings, original wording.
   Kept apart from ephem.js so calculation and interpretation never mix. */
(() => {
const S = Eph.SIGNS;
const PLANET = {
 Sun:{g:'☉',is:'identity and vitality',plain:'your core self, what makes you feel alive',verb:'shine',area:'purpose'},
 Moon:{g:'☽',is:'feelings and needs',plain:'your emotional rhythm, what makes you feel safe',verb:'feel',area:'emotions'},
 Mercury:{g:'☿',is:'thinking and speech',plain:'how you learn, decide and talk',verb:'think',area:'communication'},
 Venus:{g:'♀',is:'love and values',plain:'how you give affection and what you find worth having',verb:'connect',area:'relationships'},
 Mars:{g:'♂',is:'drive and anger',plain:'how you go after things and handle conflict',verb:'act',area:'action'},
 Jupiter:{g:'♃',is:'growth and faith',plain:'where you expand and find meaning',verb:'grow',area:'growth'},
 Saturn:{g:'♄',is:'structure and limits',plain:'where effort and patience build something lasting',verb:'commit',area:'responsibility'},
 Uranus:{g:'♅',is:'change and freedom',plain:'where you break from the expected',verb:'reinvent',area:'change'},
 Neptune:{g:'♆',is:'dreams and compassion',plain:'where edges blur, for better and worse',verb:'imagine',area:'imagination'},
 Pluto:{g:'♇',is:'power and renewal',plain:'where you shed an old skin',verb:'transform',area:'depth'},
 Ascendant:{g:'AC',is:'first impressions',plain:'how you meet the world and how it first meets you',verb:'arrive',area:'self-presentation'},
 Midheaven:{g:'MC',is:'public direction',plain:'what you become known for',verb:'aim',area:'career'}};
const SIGN = {
 Aries:{g:'♈',el:'Fire',mode:'Cardinal',ruler:'Mars',how:'directly and fast',gift:'courage to begin',care:'impatience',sym:'the Ram',about:'Aries opens the zodiac year at the March equinox. It is the spark: honest, quick, and happiest with something to start.'},
 Taurus:{g:'♉',el:'Earth',mode:'Fixed',ruler:'Venus',how:'steadily, through the senses',gift:'patience and loyalty',care:'digging in',sym:'the Bull',about:'Taurus settles what Aries started. It trusts what it can touch, taste and rely on, and it keeps its promises.'},
 Gemini:{g:'♊',el:'Air',mode:'Mutable',ruler:'Mercury',how:'with curiosity and wit',gift:'making connections',care:'scattering',sym:'the Twins',about:'Gemini collects ideas and passes them on. It holds two views at once and is rarely bored for long.'},
 Cancer:{g:'♋',el:'Water',mode:'Cardinal',ruler:'the Moon',how:'protectively, by feel',gift:'care and memory',care:'retreating into the shell',sym:'the Crab',about:'Cancer builds the home, literal or emotional. It leads through care and remembers everything that mattered.'},
 Leo:{g:'♌',el:'Fire',mode:'Fixed',ruler:'the Sun',how:'warmly and wholeheartedly',gift:'generosity and play',care:'needing applause',sym:'the Lion',about:'Leo puts heart on display. It creates, encourages and wants the people it loves to feel special.'},
 Virgo:{g:'♍',el:'Earth',mode:'Mutable',ruler:'Mercury',how:'carefully, improving as it goes',gift:'usefulness and discernment',care:'self-criticism',sym:'the Maiden',about:'Virgo notices what could be better and quietly does it. Its love often looks like practical help.'},
 Libra:{g:'♎',el:'Air',mode:'Cardinal',ruler:'Venus',how:'with fairness and tact',gift:'harmony and perspective',care:'postponing decisions',sym:'the Scales',about:'Libra thinks in pairs. It weighs, mediates and makes shared life more beautiful.'},
 Scorpio:{g:'♏',el:'Water',mode:'Fixed',ruler:'Mars and Pluto',how:'intensely and privately',gift:'depth and loyalty',care:'holding on too tightly',sym:'the Scorpion',about:'Scorpio goes beneath the surface. It would rather have one true thing than ten polite ones.'},
 Sagittarius:{g:'♐',el:'Fire',mode:'Mutable',ruler:'Jupiter',how:'openly, with a long view',gift:'optimism and candor',care:'overpromising',sym:'the Archer',about:'Sagittarius looks for the bigger picture through travel, study or belief, and tells you what it found.'},
 Capricorn:{g:'♑',el:'Earth',mode:'Cardinal',ruler:'Saturn',how:'strategically, with patience',gift:'endurance and integrity',care:'carrying it all alone',sym:'the Sea-goat',about:'Capricorn plays the long game. It respects time, effort and people who do what they said.'},
 Aquarius:{g:'♒',el:'Air',mode:'Fixed',ruler:'Saturn and Uranus',how:'independently, from an odd angle',gift:'original thinking',care:'emotional distance',sym:'the Water-bearer',about:'Aquarius thinks about the group while standing slightly outside it. It cares about ideas that outlast one person.'},
 Pisces:{g:'♓',el:'Water',mode:'Mutable',ruler:'Jupiter and Neptune',how:'intuitively and gently',gift:'empathy and imagination',care:'losing your edges',sym:'the Fishes',about:'Pisces closes the circle. It absorbs, imagines and forgives, and needs quiet to hear itself.'}};
const HOUSE = [,
 ['Self','your body, style and first approach to things'],['Resources','money, possessions and what you value'],['Mind and neighbors','learning, siblings, messages and daily travel'],['Home and roots','family, ancestry and private life'],
 ['Joy and creation','romance, play, children and creative work'],['Work and wellbeing','routines, skills, service and habits'],['Partnership','close one-to-one bonds, romantic or business'],['Shared depths','intimacy, shared money, loss and renewal'],
 ['Horizons','travel, study, belief and publishing'],['Calling','career, reputation and public role'],['Community','friends, groups and hopes for the future'],['Inner world','rest, solitude, dreams and what is hidden']];
/* one bespoke line per sign, in zodiac order */
const PLACE = {
 Sun:['You come alive when you go first. Waiting for permission drains you.','You grow by building slowly. Your steadiness is a form of strength, not stubbornness.','You are many people in one. Conversation is how you find out what you think.','You lead by looking after people. Belonging is fuel for you.','You are at your best when you give your whole heart to something, in full view.','You find meaning in getting things right for others. Let good enough count too.','You understand yourself through other people. Fairness matters to you almost physically.','You want the real story. You are at your strongest after something has changed you.','You need a horizon. Meaning, travel or a good argument keeps you lit.','You measure life in what lasts. Success feels best when you earned it.','You are here to do it differently, and to bring others along.','You sense what is unsaid. Art, faith or service gives your sensitivity a shape.'],
 Moon:['Feelings arrive fast and leave fast. You settle by moving, not by waiting.','Comfort is real medicine for you: food, touch, music, the same chair.','You process by talking. Naming a feeling often halves it.','Your moods run like tides, and home is where they calm. The Moon rules this sign, so its themes speak loudly.','You need to feel seen. Warmth given freely comes back to you as safety.','You soothe yourself by sorting and fixing. Try being cared for as well as useful.','Discord unsettles you. You feel best when things are fair and beautiful.','You feel things all the way down and rarely say so. Trust is the doorway.','You steady yourself with humor, distance and a bigger view.','You keep feelings contained and responsible. Someone is allowed to look after you too.','You step back to understand a feeling before you enter it. Space helps you stay close.','You absorb the room. Time alone tells you which feelings are yours.'],
 Ascendant:['You walk in ready. People meet your directness first.','You come across as calm and grounded, and people relax near you.','You seem quick, bright and easy to talk to.','You approach gently and read the mood before entering.','You bring warmth and presence, noticed even when you are not trying.','You seem thoughtful and precise, and you spot what others miss.','You meet people with charm and tact.','You have a watchful quality. People sense there is more beneath.','You arrive with enthusiasm and a story.','You seem composed and capable, often older than your years when young.','You come across as friendly and a little unusual, at ease being yourself.','You have a soft, dreamy presence that others project onto.'],
 Mercury:['You think in headlines and decide quickly.','You think slowly and keep what you learn.','Your mind runs on questions, links and jokes.','You remember through feeling. Tone matters more to you than wording.','You speak to be felt, and you tell a story well.','You notice the detail that changes everything.','You see both sides, and think best aloud with someone.','You ask the question underneath the question.','You grasp the big idea first and find the details later.','You plan, edit and say only what you can stand behind.','You think in systems, and your ideas often arrive early.','You think in images and hunches. Write them down.'],
 Venus:['You love boldly and like a bit of a chase.','You love through presence, touch and reliability.','You fall for minds. Banter is affection.','You love by nourishing, and need tenderness in return.','You love generously and visibly, with real loyalty.','You show love by helping, and notice small kindnesses.','You love the art of partnership and hate cruelty in any form.','You love deeply or not at all.','You want a companion in adventure who leaves you room.','You take love seriously and show it by staying.','Friendship comes first for you, and freedom keeps love fresh.','You love with compassion. Clear limits protect that gift.'],
 Mars:['You act on instinct. Short bursts suit you, and so does honest anger.','You are slow to start and very hard to stop.','You act through words and juggle several fronts at once.','You defend what you love, and sometimes sidestep the real quarrel.','You act with pride and stamina when your heart is in it.','You get results through method and repetition.','You act best in partnership and will fight for fairness.','You have quiet, focused willpower and long endurance.','You charge at a vision. Finishing is the discipline.','You are ambitious and patient, with superb follow-through.','You act on principle and resist being pushed.','You move with the current. Inspiration works on you better than pressure.']};
const ASPECT = {conjunction:['join forces','This is a merging: two drives act as one, so it is hard to have one without the other.'],sextile:['open a door for each other','This is a cooperative angle. It helps when you use it.'],square:['push against each other','This is friction. It is uncomfortable and often what gets you moving.'],trine:['flow together','This is an easy angle. Gifts here can be so natural you overlook them.'],opposition:['pull in opposite directions','This is a balancing act, often noticed through other people.']};
/* What a transiting planet tends to bring; used with the natal point it touches */
const T = {
 Sun:{ease:'puts a friendly light on',stretch:'asks you to be honest about',blend:'spotlights',days:'about two days'},
 Moon:{ease:'softens',stretch:'stirs up',blend:'fills with feeling',days:'a few hours'},
 Mercury:{ease:'helps you find words for',stretch:'crosses the wires around',blend:'starts a conversation about',days:'a day or two'},
 Venus:{ease:'brings warmth to',stretch:'asks what you really want from',blend:'sweetens',days:'about three days'},
 Mars:{ease:'gives momentum to',stretch:'turns up the heat on',blend:'energizes',days:'about a week'},
 Jupiter:{ease:'opens room for',stretch:'tempts you to overdo',blend:'enlarges',days:'a few weeks'},
 Saturn:{ease:'gives solid ground to',stretch:'tests the structure of',blend:'gets serious about',days:'several weeks'},
 Uranus:{ease:'freshens',stretch:'shakes loose',blend:'wakes up',days:'a couple of months'},
 Neptune:{ease:'inspires',stretch:'fogs the edges of',blend:'dissolves old lines around',days:'a couple of months'},
 Pluto:{ease:'quietly strengthens',stretch:'digs beneath',blend:'deepens',days:'a couple of months'}};
const N = {
 Sun:{ph:'your sense of self',focus:'What matters most to you',act:'Do one thing today that feels unmistakably like you.',q:'Where am I waiting for permission I already have?'},
 Moon:{ph:'your emotional world',focus:'Care and rest',act:'Ask yourself what you need before you answer anyone else.',q:'What feeling have I been working around?'},
 Mercury:{ph:'your thinking and conversations',focus:'Clear words',act:'Send the message you keep drafting in your head, in two sentences.',q:'What would I say if I knew it would be heard kindly?'},
 Venus:{ph:'your relationships and values',focus:'Connection',act:'Tell one person something specific you appreciate about them.',q:'What do I value that my calendar does not show?'},
 Mars:{ph:'your drive and boundaries',focus:'One bold step',act:'Pick the task you are avoiding and give it 20 minutes.',q:'What is my frustration trying to protect?'},
 Jupiter:{ph:'your optimism and growth',focus:'Learning',act:'Learn one new thing with no purpose except curiosity.',q:'Where could I think bigger, and where is enough already enough?'},
 Saturn:{ph:'your commitments',focus:'Structure',act:'Finish or formally drop one open commitment.',q:'Which responsibility is truly mine?'},
 Uranus:{ph:'your need for freedom',focus:'Trying another way',act:'Change one small routine and notice what shifts.',q:'What rule am I following that nobody made?'},
 Neptune:{ph:'your imagination',focus:'Quiet and creativity',act:'Spend 10 minutes with music, water or a sketchbook, phone away.',q:'What am I idealizing?'},
 Pluto:{ph:'your deeper motives',focus:'Letting go',act:'Clear one drawer, folder or grudge.',q:'What am I ready to stop carrying?'},
 Ascendant:{ph:'how you present yourself',focus:'How you show up',act:'Enter one room today exactly as you are.',q:'What first impression am I tired of managing?'},
 Midheaven:{ph:'your direction and reputation',focus:'The long view',act:'Write one sentence about the work you want to be known for.',q:'What would I keep doing if nobody clapped?'}};
const THEME = {
 Sun:{ease:'Clear and warm',stretch:'True to yourself',blend:'In the light'},Moon:{ease:'Soft landing',stretch:'Tender edges',blend:'Heart first'},
 Mercury:{ease:'Easy words',stretch:'Say it twice',blend:'Open conversation'},Venus:{ease:'Warm company',stretch:'What you really want',blend:'Sweetness'},
 Mars:{ease:'Good momentum',stretch:'Slow the spark',blend:'Fired up'},Jupiter:{ease:'Room to grow',stretch:'Enough is plenty',blend:'Wide open'},
 Saturn:{ease:'Steady ground',stretch:'Patient work',blend:'Built to last'},Uranus:{ease:'Fresh air',stretch:'Plans in motion',blend:'Wide awake'},
 Neptune:{ease:'Dreamlight',stretch:'Check the fog',blend:'Soft focus'},Pluto:{ease:'Quiet power',stretch:'Beneath the surface',blend:'Deep water'}};
const WATCH = {Sun:'Pride getting ahead of listening',Moon:'Deciding while tired or hungry',Mercury:'Assuming you were understood',Venus:'Agreeing just to keep the peace',Mars:'Snapping, or rushing a reply',Jupiter:'Saying yes to too much',Saturn:'Being harder on yourself than you would be on a friend',Uranus:'Upending something that only needed adjusting',Neptune:'Filling gaps with guesses',Pluto:'Needing to control the outcome'};
const RETRO = {Mercury:'About three times a year, for roughly three weeks. Traditionally a time to review, reread and reconnect. Contracts and travel still work; people simply suggest double-checking.',Venus:'Every 18 months or so, for about six weeks. Traditionally a time to revisit values and old relationships.',Mars:'Roughly every 26 months, for 8 to 11 weeks. Traditionally a time to rethink how you use energy, and to pace yourself.',Jupiter:'About four months a year. Growth turns inward: beliefs are reviewed.',Saturn:'About four and a half months a year. A look back over commitments and structure.',Uranus:'About five months a year. Change is digested privately.',Neptune:'About five months a year. Illusions are easier to spot.',Pluto:'About five months a year. Deeper motives are reviewed.'};
const PHASE = {'New Moon':['Begin','The Moon is between Earth and Sun, so its lit side faces away. Traditionally a time to set an intention.'],'Waxing Crescent':['Take a first step','A sliver of light grows each evening. Traditionally a time to act on an intention.'],'First Quarter':['Decide','Half the face is lit. Traditionally a time for choices and effort.'],'Waxing Gibbous':['Refine','Nearly full. Traditionally a time to adjust and prepare.'],'Full Moon':['See clearly','Earth sits between Sun and Moon. Traditionally a time of culmination, feeling and gratitude.'],'Waning Gibbous':['Share','The light starts to recede. Traditionally a time to pass on what you learned.'],'Last Quarter':['Release','Half lit, shrinking. Traditionally a time to forgive and finish.'],'Waning Crescent':['Rest','A last thin light before dawn. Traditionally a time for rest and reflection.']};
const TOPICS = {love:{t:'Love and relationships',pl:['Venus','Moon','Mars'],h:7},career:{t:'Career and purpose',pl:['Midheaven','Saturn','Sun'],h:10},money:{t:'Money themes',pl:['Venus','Jupiter','Saturn'],h:2},growth:{t:'Personal growth',pl:['Jupiter','Saturn','Pluto'],h:9},emotion:{t:'Emotional patterns',pl:['Moon','Neptune','Mercury'],h:4}};
const placeText = (b, sign) => PLACE[b] ? PLACE[b][S.indexOf(sign)] : `${PLANET[b].is[0].toUpperCase() + PLANET[b].is.slice(1)} ${b === 'Midheaven' ? 'works' : 'work'} here ${SIGN[sign].how}. The gift is ${SIGN[sign].gift}; the thing to watch is ${SIGN[sign].care}.` + (['Uranus','Neptune','Pluto'].includes(b) ? ' You share this sign with most people born within a few years of you, so the house it sits in is the more personal part.' : '');
const houseText = (b, h) => `In the ${ord(h)} house, ${PLANET[b].is} ${b === 'Midheaven' ? 'shows' : 'show'} up most in ${HOUSE[h][1]}.`;
const ord = n => n + (n > 10 && n < 14 ? 'th' : ['th','st','nd','rd'][n % 10] || 'th');
const poss = b => N[b].ph;
const transitText = x => `${/^(Sun|Moon)$/.test(x.t) ? 'The ' : ''}${x.t} ${T[x.t][x.tone]} ${poss(x.n)}.`;
const transitWhy = x => `Transiting ${x.t} in ${x.tSign} is ${x.orb.toFixed(1)}° from an exact ${x.aspect} to your natal ${x.n} in ${x.nSign}${x.house ? `, moving through your ${ord(x.house)} house (${HOUSE[x.house][0].toLowerCase()})` : ''}. It is ${x.applying ? 'still building' : 'fading'}, and usually lasts ${T[x.t].days}.`;
const aspectText = a => link2(a).x;
/* Compatibility: which contacts matter for which kind of bond */
const LENS = {
 friendship:{t:'Friendship',pl:['Sun','Moon','Mercury','Jupiter','Ascendant','Venus'],intro:'Ease, humor and being understood'},
 love:{t:'Love',pl:['Venus','Mars','Moon','Sun','Ascendant','Saturn'],intro:'Attraction, tenderness and staying power'},
 business:{t:'Business',pl:['Mercury','Saturn','Mars','Jupiter','Sun'],intro:'Decisions, reliability and shared drive'}};
const PAIR = {'Sun-Sun':'your basic selves','Moon-Moon':'your emotional rhythms','Sun-Moon':'one person’s identity and the other’s feelings','Mercury-Mercury':'how you each think and talk','Venus-Mars':'affection and desire','Venus-Venus':'what you each enjoy and value','Mars-Mars':'how you each push and argue','Moon-Venus':'comfort and affection','Moon-Mars':'feelings and impulses','Sun-Venus':'admiration and warmth','Sun-Mars':'will and energy','Moon-Mercury':'feelings and words','Sun-Mercury':'identity and ideas','Venus-Saturn':'affection and commitment','Moon-Saturn':'feelings and duty','Sun-Saturn':'confidence and responsibility','Mercury-Saturn':'ideas and follow-through','Mars-Saturn':'speed and caution','Jupiter-Saturn':'vision and realism','Mercury-Jupiter':'details and the big picture','Mars-Jupiter':'effort and ambition','Sun-Jupiter':'self and encouragement','Moon-Jupiter':'feelings and generosity','Mercury-Mars':'talk and action','Mercury-Venus':'words and warmth'};
const pairName = (a, b) => PAIR[`${a}-${b}`] || PAIR[`${b}-${a}`] || (a === b ? `your shared ${AREA[a]}` : `${AREA[a]} and ${AREA[b]}`);
const synText = (x, lens) => { const p = pairName(x.a, x.b), c = p[0].toUpperCase() + p.slice(1);
  const tips = {friendship:{ease:'It tends to feel natural, so enjoy it.',stretch:'Expect some teasing or misreading. Naming it early keeps it light.',blend:'You recognize each other here, strongly.'},love:{ease:'This is a place of comfort and mutual warmth.',stretch:'This can be magnetic and touchy at once. Ask instead of assuming.',blend:'This is a vivid contact, and it benefits from room to breathe.'},business:{ease:'Lean on this when you split up work.',stretch:'Agree on roles and deadlines in writing here.',blend:'You reinforce each other, so check for shared blind spots.'}};
  return `${c} ${ASPECT[x.name][0]}. ${tips[lens][x.tone]}`; };
/* plain-language titles; the technical name goes underneath */
const SHORT = { Sun:'your sense of self', Moon:'your feelings', Mercury:'your thinking', Venus:'your relationships', Mars:'your drive', Jupiter:'your growth', Saturn:'your commitments', Uranus:'your freedom', Neptune:'your imagination', Pluto:'your deeper side', Ascendant:'how you show up', Midheaven:'your direction' };
const transitTitle = x => `${{ ease: 'Support for', stretch: 'Pressure on', blend: 'Focus on' }[x.tone]} ${SHORT[x.n]}`;
const AREA = { Sun:'identity', Moon:'feelings', Mercury:'thinking', Venus:'love', Mars:'drive', Jupiter:'growth', Saturn:'discipline', Uranus:'freedom', Neptune:'imagination', Pluto:'depth', Ascendant:'first impressions', Midheaven:'direction' };
const aspectTitle = a => { const t = `${AREA[a.a]} and ${AREA[a.b]}`; return t[0].toUpperCase() + t.slice(1); };
/* How two parts of a person work together, in everyday words. [when it comes easily | when it pulls] */
const YOU = { Sun:'sense of self', Moon:'feelings', Mercury:'thinking', Venus:'heart', Mars:'drive', Jupiter:'optimism', Saturn:'discipline', Uranus:'need for freedom', Neptune:'imagination', Pluto:'intensity', Ascendant:'first impression', Midheaven:'calling' };
const ORDER = Object.keys(YOU), DUO = {
'Sun-Moon':'What you want and what you need usually agree, so you feel at home in yourself.|What you want and what you need can disagree. You may chase a goal and still feel something is missing.',
'Sun-Mercury':'You say what you mean, and your ideas sound like you.|You may talk yourself out of what you already know.',
'Sun-Venus':'Being liked comes naturally when you are simply yourself.|You may shrink a little to keep people happy.',
'Sun-Mars':'When you decide, you move. Your energy backs you up.|You can come on strong, or feel you have to fight to be seen.',
'Sun-Jupiter':'You believe things can work out, and that lifts other people too.|You may promise more than you have time for.',
'Sun-Saturn':'You are steady. People trust you to finish what you start.|You can be hard on yourself, as if you must earn the right to shine.',
'Sun-Uranus':'You are comfortable being different, and it makes you memorable.|You crave stability, then want to shake it up. Routine can feel like a cage.',
'Sun-Neptune':'You are intuitive and creative, and you sense what others miss.|You may lose track of where you end and other people begin.',
'Sun-Pluto':'You have quiet power, and you come back stronger after change.|You may hold on tightly, or run into power struggles.',
'Sun-Ascendant':'What people see is what they get.|People may first meet a version of you that is not the whole story.',
'Sun-Midheaven':'Your work and your identity support each other.|What you do for a living may not always match who you are.',
'Moon-Mercury':'You can put feelings into words, which helps people understand you.|Your head and your heart argue, and you may explain a feeling away.',
'Moon-Venus':'You are warm and easy to be close to. Comfort matters, and you give it well.|You may want closeness and space at the same time, or say yes to keep the peace.',
'Moon-Mars':'You act on your instincts, and you protect the people you love.|Feelings can turn into quick reactions. A pause helps.',
'Moon-Jupiter':'You are generous with your care, and hope returns to you quickly.|Feelings can swell, and it is easy to overdo comfort or giving.',
'Moon-Saturn':'You handle emotions calmly, and people lean on you in hard times.|You may keep feelings to yourself, or feel you have to cope alone.',
'Moon-Uranus':'You trust sudden hunches, and you give people room to be themselves.|Your moods can change fast, and too much closeness may make you restless.',
'Moon-Neptune':'You are deeply empathic, and music, art or quiet restores you.|You soak up other people’s moods and may not notice they are not yours.',
'Moon-Pluto':'You feel deeply, and you are not afraid of honest conversations.|Your feelings run deep and can be all or nothing. Letting go takes time.',
'Moon-Ascendant':'People can tell how you feel, and they find you caring.|You may show a face that hides what you are feeling.',
'Moon-Midheaven':'Work that cares for people suits you.|Home and career can compete for your attention.',
'Mercury-Venus':'You have a charming way with words and a good eye.|You may soften the truth so much that it gets lost.',
'Mercury-Mars':'You think fast and say it straight.|Your words can come out sharper than you meant.',
'Mercury-Jupiter':'You see the big picture and explain it well.|You may skip details, or say yes before you have done the math.',
'Mercury-Saturn':'You think carefully, and people take your word seriously.|You may doubt your ideas or wait too long to share them.',
'Mercury-Uranus':'You make original connections other people do not see.|Your mind jumps ahead, and it can be hard to slow down or switch off.',
'Mercury-Neptune':'You think in pictures and stories, which is a gift for creative work.|Facts and feelings can blur, so write important things down.',
'Mercury-Pluto':'You get to the bottom of things and notice what goes unsaid.|You may overthink, or keep digging after the answer has come.',
'Mercury-Ascendant':'You come across as curious and easy to talk to.|You may be misread at first, so say it plainly.',
'Mercury-Midheaven':'Talking, writing or teaching can move your work forward.|What you think and what your role expects may not match.',
'Venus-Mars':'You know what you want in love and go after it warmly.|Affection and desire can run at different speeds, which makes sparks and mixed signals.',
'Venus-Jupiter':'You love generously and enjoy the good things in life.|You can overspend or over give when you want to feel good.',
'Venus-Saturn':'You love loyally, and your relationships tend to deepen over time.|You may guard your heart, or worry that love has to be earned.',
'Venus-Uranus':'You like people who are a little different, and you give love room.|You want closeness and freedom at once, so relationships can start or stop suddenly.',
'Venus-Neptune':'You are romantic and artistic, and you see the best in people.|You may fall for someone’s potential instead of who they are today.',
'Venus-Pluto':'You love with your whole heart and value real trust.|Love can feel all or nothing, and jealousy or fear of loss may visit.',
'Venus-Ascendant':'People are drawn to you, and you put them at ease.|You may adjust yourself too much to be liked.',
'Venus-Midheaven':'Charm, beauty or fairness helps you in your work.|Love and ambition may compete for your time.',
'Mars-Jupiter':'You have courage and energy, and you are willing to try.|You can take on too much at once, or leap before you look.',
'Mars-Saturn':'You work steadily toward hard goals.|It can feel like driving with the brake on. Patience and planning release it.',
'Mars-Uranus':'You act boldly and find new ways to do things.|You can be impulsive when you feel controlled.',
'Mars-Neptune':'You work best when you are inspired or helping someone.|Your energy comes in waves, and it can be hard to know what you are fighting for.',
'Mars-Pluto':'You have deep determination and do not give up easily.|Anger or control can build under the surface. Move your body and speak early.',
'Mars-Ascendant':'You come across as direct and full of energy.|People may read you as impatient before they know you.',
'Mars-Midheaven':'You are driven at work and like to lead.|You may clash with authority on the way to your goals.',
'Jupiter-Saturn':'You balance big dreams with realistic plans.|One part of you wants to expand, and another wants to play it safe.',
'Jupiter-Uranus':'Lucky breaks often come when you try something new.|You may outgrow things quickly and want the next leap.',
'Jupiter-Neptune':'You have faith, vision and a generous spirit.|Big dreams may need a reality check.',
'Jupiter-Pluto':'You can turn ambition into real change.|Going all in can become too much. Leave room to rest.',
'Jupiter-Ascendant':'You come across as open and encouraging.|You may seem more confident than you feel.',
'Jupiter-Midheaven':'Chances tend to find you when you share what you know.|You may aim so wide that your direction gets blurry.',
'Saturn-Uranus':'You can improve old systems without breaking them.|You feel pulled between keeping the rules and breaking them.',
'Saturn-Neptune':'You can turn a dream into something real.|Your practical side and your dreamy side may doubt each other.',
'Saturn-Pluto':'You are resilient, and hard times teach you strength.|You can carry heavy responsibility and forget to put it down.',
'Saturn-Ascendant':'You come across as mature and dependable.|You may seem reserved until people earn your trust.',
'Saturn-Midheaven':'You build a reputation slowly, and it lasts.|Success can feel heavy or late, though the effort adds up.',
'Uranus-Neptune':'Fresh ideas and dreams feed each other.|New ideas and old ideals can clash.',
'Uranus-Pluto':'Change can feel exciting and deep.|Change can feel sudden and intense.',
'Neptune-Pluto':'You sense meaning beneath the surface.|Old beliefs may need to be questioned.',
'Uranus-Ascendant':'People notice right away that you are one of a kind.|You may keep people guessing, sometimes on purpose.',
'Uranus-Midheaven':'An unusual path or new technology may suit you.|Your work life may change direction more than once.',
'Neptune-Ascendant':'You come across as gentle and a little mysterious.|People may project their ideas onto you, so be clear about who you are.',
'Neptune-Midheaven':'You are drawn to work that is creative, healing or meaningful.|Your direction may feel foggy at times. Follow what moves you, one step at a time.',
'Pluto-Ascendant':'You have presence, and people sense your depth.|You may seem intense or guarded before you say a word.',
'Pluto-Midheaven':'You are drawn to work that changes things.|Power and control may be a theme at work.',
'Ascendant-Midheaven':'How you come across suits what you want to be known for.|How you come across and what you aim for may need some adjusting.' };
const ANGLE = { conjunction:'side by side in the sky', sextile:'60° apart, a friendly angle', square:'90° apart, a tense angle', trine:'120° apart, the easiest angle', opposition:'180° apart, facing each other' };
const link2 = a => { const [p, q] = [a.a, a.b].sort((x, y) => ORDER.indexOf(x) - ORDER.indexOf(y)), d = (DUO[p + '-' + q] || 'These parts of you work together.|These parts of you want different things.').split('|'), k = a.tone, n = a.exactness, the = b => /^(Sun|Moon|Ascendant|Midheaven)$/.test(b) ? 'the ' + b : b, up = s => s[0].toUpperCase() + s.slice(1), slow = ['Uranus','Neptune','Pluto'];
  return { p, q, h: `Your ${YOU[p]} and your ${YOU[q]} ${k === 'ease' ? 'help each other' : k === 'stretch' ? 'disagree' : 'act as one'}`, x: k === 'stretch' ? d[1] : d[0], tip: k === 'ease' ? 'It can feel so normal that you forget it is a strength.' : k === 'stretch' ? 'Neither side is wrong. Give each one a turn, and this becomes a source of growth.' : `When one shows up, so does the other. On a harder day: ${d[1][0].toLowerCase() + d[1].slice(1)}`.replace('day: i ', 'day: I '), s: n < 1 ? 'Very strong in you' : n < 3 ? 'Strong in you' : 'A softer influence', tech: `${up(the(p))} and ${the(q)} are ${ANGLE[a.name]} (${a.name}), ${n < .05 ? 'exact' : n.toFixed(1) + '° from exact'}.${slow.includes(p) && slow.includes(q) ? ' These planets move slowly, so most people your age share this.' : ''}` }; };
window.AT = { link2, transitTitle, aspectTitle, PLANET, SIGN, HOUSE, PLACE, ASPECT, T, N, THEME, WATCH, RETRO, PHASE, TOPICS, LENS, placeText, houseText, ord, transitText, transitWhy, aspectText, synText, pairName };
})();
