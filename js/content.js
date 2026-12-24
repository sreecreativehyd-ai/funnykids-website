/* Funny Kids - all learning content lives here, so it is easy to add more */
const EN=[['A','Ant','🐜','An ant ate an apple and asked for another.'],['B','Ball','⚽','Big blue balls bounce by the bus.'],['C','Cat','🐱','A cool cat can carry a cake.'],['D','Dog','🐶','Dizzy dogs dance in the dust.'],['E','Elephant','🐘','Every elephant enjoys eating.'],['F','Fish','🐟','Five funny fish found a flute.'],['G','Goat','🐐','A giggling goat got a guitar.'],['H','Hat','🎩','Henry the hen has a huge hat.'],['I','Igloo','🧊','It is icy inside an igloo.'],['J','Juice','🧃','Jolly jaguars jump for juice.'],['K','Kite','🪁','The king keeps a kite in the kitchen.'],['L','Lion','🦁','The little lion loves lemons.'],['M','Mango','🥭','My monkey made a mango milkshake.'],['N','Nest','🪺','Nine noisy birds need a nest.'],['O','Octopus','🐙','An octopus often opens oranges.'],['P','Parrot','🦜','Pink parrots paint pots.'],['Q','Queen','👸🏽','The quiet queen asked a quick question.'],['R','Rocket','🚀','A red rocket races to the rainbow.'],['S','Sun','🌞','The sun sings so seven snakes can sleep.'],['T','Tiger','🐯','Ten tiny tigers take a train.'],['U','Umbrella','☂️','Uncle is under an ugly umbrella.'],['V','Van','🚐','A van full of violins is very loud.'],['W','Whale','🐳','We waved at a whale on Wednesday.'],['X','Box','📦','Fox put six socks in a box.'],['Y','Yak','🐂','A young yak yells for yoghurt.'],['Z','Zebra','🦓','Zebras zoom in a zigzag.']];
const TE=[['అ','అమ్మ','👩🏽','Mother'],['ఆ','ఆవు','🐄','Cow'],['ఇ','ఇల్లు','🏠','House'],['ఈ','ఈగ','🪰','Fly'],['ఉ','ఉడుత','🐿️','Squirrel'],['ఊ','ఊదా','🟣','Purple'],['ఋ','ఋషి','🧘🏽','Sage'],['ఎ','ఎలుక','🐭','Mouse'],['ఏ','ఏనుగు','🐘','Elephant'],['ఐ','ఐదు','5️⃣','Five'],['ఒ','ఒంటె','🐫','Camel'],['ఓ','ఓడ','🚢','Ship'],['ఔ','ఔషధం','💊','Medicine'],['అం','అంకెలు','🔢','Numbers'],
['క','కమలం','🪷','Lotus'],['ఖ','ఖర్జూరం','🌴','Date palm'],['గ','గంట','🔔','Bell'],['ఘ','ఘటం','🏺','Clay pot'],['చ','చందమామ','🌙','Moon'],['ఛ','ఛత్రం','☂️','Umbrella'],['జ','జింక','🦌','Deer'],['ఝ','ఝషం','🐟','Fish'],['ట','టమాటా','🍅','Tomato'],['ఠ','పీఠం','🪑','Seat'],['డ','డబ్బా','📦','Box'],['ఢ','ఢంకా','🥁','Drum'],['ణ','బాణం','🏹','Arrow'],['త','తబలా','🪘','Tabla'],['థ','థర్మామీటర్','🌡️','Thermometer'],['ద','దండ','📿','Garland'],['ధ','ధనియాలు','🌱','Coriander'],['న','నక్క','🦊','Fox'],['ప','పడవ','⛵','Boat'],['ఫ','ఫలం','🍎','Fruit'],['బ','బంతి','⚽','Ball'],['భ','భవనం','🏢','Building'],['మ','మబ్బు','☁️','Cloud'],['య','యంత్రం','⚙️','Machine'],['ర','రంగులు','🎨','Colours'],['ల','లత','🌿','Creeper'],['వ','వంకాయ','🍆','Brinjal'],['శ','శంఖం','🐚','Conch'],['ష','షర్టు','👕','Shirt'],['స','సబ్బు','🧼','Soap'],['హ','హంస','🦢','Swan'],['ళ','కళ్ళు','👀','Eyes'],['క్ష','క్షీరం','🥛','Milk'],['ఱ','గుఱ్ఱం','🐎','Horse']];
const HI=[['अ','अनानास','🍍','Pineapple'],['आ','आम','🥭','Mango'],['इ','इमारत','🏢','Building'],['ई','ईंट','🧱','Brick'],['उ','उल्लू','🦉','Owl'],['ऊ','ऊँट','🐫','Camel'],['ऋ','ऋषि','🧘🏽','Sage'],['ए','एक','1️⃣','One'],['ऐ','ऐनक','👓','Glasses'],['ओ','ओस','💧','Dew'],['औ','औरत','👩🏽','Woman'],['अं','अंगूर','🍇','Grapes'],
['क','कबूतर','🕊️','Pigeon'],['ख','खरगोश','🐰','Rabbit'],['ग','गाय','🐄','Cow'],['घ','घर','🏠','House'],['च','चम्मच','🥄','Spoon'],['छ','छाता','☂️','Umbrella'],['ज','जहाज़','🚢','Ship'],['झ','झंडा','🚩','Flag'],['ट','टमाटर','🍅','Tomato'],['ठ','ठंड','🥶','Cold'],['ड','डिब्बा','📦','Box'],['ढ','ढोल','🥁','Drum'],['ण','बाण','🏹','Arrow'],['त','तितली','🦋','Butterfly'],['थ','थैला','🎒','Bag'],['द','दरवाज़ा','🚪','Door'],['ध','धूप','☀️','Sunshine'],['न','नाव','⛵','Boat'],['प','पतंग','🪁','Kite'],['फ','फूल','🌸','Flower'],['ब','बतख','🦆','Duck'],['भ','भालू','🐻','Bear'],['म','मछली','🐟','Fish'],['य','योग','🧘🏽','Yoga'],['र','रेल','🚆','Train'],['ल','लोमड़ी','🦊','Fox'],['व','विमान','✈️','Aeroplane'],['श','शेर','🦁','Lion'],['ष','उषा','🌅','Dawn'],['स','सेब','🍎','Apple'],['ह','हाथी','🐘','Elephant'],['क्ष','पक्षी','🐦','Bird'],['त्र','त्रिशूल','🔱','Trident'],['ज्ञ','ज्ञान','💡','Knowledge']];

const WORDS={1:[['SUN','🌞'],['CAT','🐱'],['DOG','🐶'],['BUS','🚌'],['HAT','🎩'],['BED','🛏️'],['EGG','🥚'],['BEE','🐝'],['COW','🐄'],['ANT','🐜'],['KEY','🔑'],['PIG','🐷']],
2:[['FISH','🐟'],['MOON','🌙'],['BALL','⚽'],['STAR','⭐'],['FROG','🐸'],['CAKE','🎂'],['KITE','🪁'],['TREE','🌳'],['BOOK','📖'],['LION','🦁'],['BOAT','⛵'],['DUCK','🦆'],['MILK','🥛'],['RAIN','🌧️']],
3:[['APPLE','🍎'],['TIGER','🐯'],['MANGO','🥭'],['TRAIN','🚆'],['HOUSE','🏠'],['CLOCK','🕐'],['ROBOT','🤖'],['WHALE','🐳'],['ROCKET','🚀'],['FLOWER','🌸'],['MONKEY','🐵'],['PENCIL','✏️'],['BANANA','🍌'],['RAINBOW','🌈'],['PENGUIN','🐧'],['ELEPHANT','🐘']]};

/* [level, question, [options], right index, why] */
const QUIZ=[
[1,'Which one can fly?',['🐟 Fish','🦜 Parrot','🐘 Elephant'],1,'Parrots have wings and light bones, so they can fly.'],
[1,'Which one is a fruit?',['🍌 Banana','🚗 Car','👟 Shoe'],0,'Bananas grow on plants and we can eat them.'],
[1,'Who says "moo"?',['🐶 Dog','🐄 Cow','🐱 Cat'],1,'Cows moo to call their friends and babies.'],
[1,'When do we see the sun?',['🌙 Night','☀️ Day'],1,'It is day when our side of the Earth faces the sun.'],
[1,'What do we use in the rain?',['☂️ Umbrella','🕶️ Sunglasses','🪁 Kite'],0,'An umbrella keeps the raindrops off you.'],
[1,'Which one is round?',['📦 Box','⚽ Ball','📖 Book'],1,'A ball is round, so it can roll.'],
[1,'Where do fish live?',['🌊 Water','🌳 Tree','☁️ Cloud'],0,'Fish breathe in water using their gills.'],
[1,'Which one is hot?',['🍦 Ice cream','🧊 Ice','🍲 Soup'],2,'Soup is cooked, so blow on it first.'],
[1,'Which face is happy?',['😢','😊','😡'],1,'A smile is a happy sign in every country.'],
[1,'What do we brush every day?',['🦷 Teeth','🪨 Stones','🍞 Bread'],0,'Brush in the morning and again before bed.'],
[1,'Which animal has a long trunk?',['🐘 Elephant','🦁 Lion','🐸 Frog'],0,'An elephant uses its trunk to smell, drink and pick things up.'],
[1,'What colour is grass?',['🟥 Red','🟩 Green','🟪 Purple'],1,'Grass has chlorophyll, which is green.'],
[2,'Red and yellow make...',['🟠 Orange','🟢 Green','🟣 Purple'],0,'Mix red and yellow paint and you get orange.'],
[2,'How many legs does a spider have?',['6','8','10'],1,'Spiders have 8 legs. Insects have 6.'],
[2,'Which day comes after Friday?',['Sunday','Thursday','Saturday'],2,'Friday, Saturday, Sunday. Weekend!'],
[2,'What does a caterpillar become?',['🦋 Butterfly','🐝 Bee','🐦 Bird'],0,'It rests in a chrysalis and comes out as a butterfly.'],
[2,'Which planet do we live on?',['Mars','Earth','Jupiter'],1,'Earth is our only home, so we look after it.'],
[2,'What do plants need to grow?',['🍫 Chocolate','☀️ Sunlight and water','📺 TV'],1,'Plants use sunlight, water and air to make food.'],
[2,'Which is the biggest?',['🐳 Blue whale','🐘 Elephant','🚌 Bus'],0,'The blue whale is the biggest animal that has ever lived, as far as we know.'],
[2,'Where does milk come from?',['🌳 Trees','🐄 Cows','🌧️ Rain'],1,'Cows, buffaloes and goats give us milk.'],
[2,'What helps us hear?',['👂🏽 Ears','👃🏽 Nose','✋🏽 Hands'],0,'Sounds make a tiny drum inside your ear shake.'],
[2,'A baby dog is called a...',['Kitten','Puppy','Calf'],1,'Puppy for dogs, kitten for cats, calf for cows.'],
[2,'What should you do before eating?',['🧼 Wash hands','🛌 Sleep','🏃🏽 Run'],0,'Soap takes germs off your hands.'],
[2,'How many minutes are in one hour?',['30','60','100'],1,'The long clock hand goes all the way round in 60 minutes.'],
[3,'Which is the national bird of India?',['🦜 Parrot','🦚 Peacock','🦢 Swan'],1,'The Indian peafowl became the national bird in 1963.'],
[3,'Why do we see lightning before thunder?',['Light is faster than sound','Thunder is shy','Clouds are slow'],0,'Light reaches your eyes almost at once. Sound takes longer.'],
[3,'Which gas do we need to breathe?',['Oxygen','Helium','Steam'],0,'Our lungs take oxygen from the air.'],
[3,'How many bones does a grown-up have?',['26','206','2006'],1,'Most grown-ups have 206 bones. Babies have more, and some join together.'],
[3,'Ice is really...',['Glass','Frozen water','Salt'],1,'Water turns to ice at 0 degrees Celsius.'],
[3,'Which planet is called the Red Planet?',['Venus','Mars','Saturn'],1,'Rusty dust makes Mars look red.'],
[3,'What is half of 50?',['20','25','30'],1,'25 and 25 make 50.'],
[3,'A shape with 6 sides is a...',['Pentagon','Hexagon','Octagon'],1,'Bees build their honeycomb with hexagons.'],
[3,'Which one is the Sun?',['A planet','A star','A moon'],1,'The Sun is the star closest to us.'],
[3,'Which word means the opposite of "brave"?',['Afraid','Strong','Happy'],0,'Being brave means doing it even when you feel afraid.'],
[3,'How many continents are there?',['5','7','9'],1,'Asia, Africa, North America, South America, Antarctica, Europe and Australia.'],
[3,'Where should an empty bottle go?',['🌊 River','♻️ Recycling bin','🛣️ Road'],1,'A recycled bottle can become something new.']];

const quizLine=x=>{const o=x[2].map(a=>a.replace(/[^\p{L}\p{M}\p{N}\s.,!?'"-]/gu,'').trim()).filter(Boolean);return x[1]+(o.length?' '+o.slice(0,-1).join(', ')+', or '+o[o.length-1]+'?':'')};
const WOW=[
['🌈','How is a rainbow made?','Sunlight looks white, but it is really many colours. Raindrops split it and show them all.','Stand with the sun behind you after rain and look up.'],
['🐙','How many hearts does an octopus have?','Three! Its blood is blue, too.','Put a hand on your chest. Can you count your heartbeats?'],
['🦋','How does a butterfly taste food?','With its feet! It lands on a leaf and knows what it tastes like.','What would you NOT want to taste with your feet?'],
['🌞','How big is the Sun?','More than one million Earths could fit inside it.','Never look straight at the Sun. Draw it instead!'],
['🐘','Can an elephant jump?','No. A grown elephant is too heavy to get all four feet off the ground.','You can! Jump five times for the elephant.'],
['🍌','Is a banana a berry?','Yes! Plant scientists call a banana a berry. A strawberry is not one.','Tell somebody at home and watch their face.'],
['🐝','How do bees talk?','They dance! A waggle dance tells other bees where the flowers are.','Make a dance that says "The food is in the kitchen".'],
['🌙','Does the Moon make its own light?','No. The Moon is like a mirror. It shows us light from the Sun.','Look for the Moon tonight. What shape is it?'],
['🐯','Are all tigers the same?','No two tigers have the same stripes, just like your fingerprints.','Look at your fingertip very closely.'],
['0️⃣','Who used zero?','Long ago in India, Brahmagupta wrote down rules for using zero as a number.','Write 1, then add three zeros. What number is it?'],
['🥱','Why do we yawn?','Even scientists are not completely sure. Maybe YOU will find out one day!','Yawn. Did somebody near you yawn too?'],
['🐌','Does a snail have teeth?','Yes, thousands of tiny ones on its tongue.','How many teeth do you have? Count them.'],
['👶🏽','Who has more bones, you or a baby?','A baby! Some bones join together as you grow.','Find your elbow, your knee and your ankle.'],
['🐧','Can a penguin fly?','Not in the air. But it uses its wings to zoom under the water.','Walk like a penguin to the door and back.'],
['🌍','Is there more land or water on Earth?','Water. It covers more than two thirds of our planet.','Turn off a dripping tap. You saved some!'],
['🔵','Why is the sky blue?','Air bounces blue light around more than the other colours, so we see blue everywhere.','What colour is the sky right now?'],
['🦚','Do all peacocks have big tails?','Only the males. The females are called peahens.','Open your fingers like a peacock tail.'],
['😴','Why do we sleep?','Your body grows and mends, and your brain puts away what you learned today.','What did you learn today that your brain should keep?'],
['🍂','Why do some leaves change colour?','When the green goes away, the yellow and orange hiding inside can be seen.','Find two leaves that are not the same.'],
['🐱','How do cats land on their feet?','They twist in the air very quickly. Their bendy backs help them.','Stretch your back like a cat.']];

const JOKES=[['Why did the banana go to the doctor?','It was not peeling well!'],['What do you call a sleeping bull?','A bulldozer!'],['Why did the teacher wear sunglasses?','Because her students were so bright!'],['What do you get when you cross a snowman and a dog?','Frostbite!'],['Why is six afraid of seven?','Because seven ate nine!'],['What has hands but cannot clap?','A clock!'],['What is a cat\'s favourite colour?','Purr-ple!'],['Where do cows go on Sunday?','To the moo-vies!'],['Why did the pencil go to bed?','It was not feeling sharp!'],['What goes up but never comes down?','Your age!'],['What did zero say to eight?','Nice belt!'],['How does the moon cut its hair?','Eclipse it!']];

/* Original stories written for Funny Kids. Each page: scene emojis, colour, English, Telugu, choices */
const STORIES=[
{id:'cloud',t:'The Cloud Who Forgot to Rain',tt:'వాన మర్చిపోయిన మబ్బు',i:'☁️',c:'#BDE7FF',learn:'It is fine to ask for help',p:{
 a:{s:'☁️',en:'Bubu was a small white cloud. One day, Bubu forgot how to rain.',te:'బుబు ఒక చిన్న తెల్ల మబ్బు. ఒక రోజు బుబు వాన ఎలా కురవాలో మర్చిపోయింది.',n:'b'},
 b:{s:'🌻🐸',en:'Down below, the flowers were thirsty. The frog looked up and waited.',te:'కింద పువ్వులకు దాహం వేసింది. కప్ప పైకి చూస్తూ ఎదురు చూసింది.',ch:[['Ask the Wind for help','c','💨','గాలిని సహాయం అడుగు'],['Ask the Sea for help','d','🌊','సముద్రాన్ని సహాయం అడుగు']]},
 c:{s:'💨☁️',en:'"Try to tickle yourself!" said the Wind, and it blew. Whoosh! Bubu giggled and giggled.',te:'"నిన్ను నువ్వే చక్కిలిగిలి పెట్టుకో!" అని గాలి ఊదింది. బుబు కిలకిలా నవ్వింది.',n:'e'},
 d:{s:'🌊☁️',en:'"Drink a little of me," said the Sea. Bubu drank and grew big, round and grey.',te:'"నా నీళ్ళు కొంచెం తాగు" అంది సముద్రం. బుబు తాగి పెద్దగా, గుండ్రంగా అయింది.',n:'e'},
 e:{s:'🌧️🌻',en:'Plip. Plop. Plippety plop! Bubu was raining!',te:'టప్. టప్. టపటపా! బుబు వాన కురిపించింది!',n:'f'},
 f:{s:'🌈🐸',en:'The flowers danced and the frog sang. Bubu had learned something: when you forget, you can always ask a friend.',te:'పువ్వులు ఆడాయి, కప్ప పాడింది. బుబు ఒకటి నేర్చుకుంది: మర్చిపోతే స్నేహితులను అడగవచ్చు.'}}},
{id:'mango',t:'The Last Mango',tt:'చివరి మామిడిపండు',i:'🥭',c:'#FFC414',learn:'Telling the truth feels good',p:{
 a:{s:'👵🏽🥭',en:'Grandma had one last mango. "It is for all of us, after lunch," she said.',te:'అమ్మమ్మ దగ్గర ఒకే ఒక్క మామిడిపండు ఉంది. "భోజనం తర్వాత అందరం తిందాం" అంది.',n:'b'},
 b:{s:'🐵🥭',en:'Chintu the monkey smelled it. Mmm! Before he knew it, the mango was gone. Only the seed was left.',te:'చింటూ కోతికి వాసన వచ్చింది. అబ్బ! చూస్తుండగానే పండు అయిపోయింది. టెంక మాత్రమే మిగిలింది.',ch:[['Hide the seed','c','🙈','టెంకను దాచు'],['Tell Grandma','d','🗣️','అమ్మమ్మకు చెప్పు']]},
 c:{s:'🙈🌱',en:'Chintu hid the seed under the soil. But his tummy felt funny. A secret is heavy to carry.',te:'చింటూ టెంకను మట్టిలో దాచాడు. కానీ మనసు బరువుగా అనిపించింది. దాచడం కష్టం.',n:'d'},
 d:{s:'👵🏽🐵',en:'"Grandma, I ate it. I am sorry," said Chintu. Grandma hugged him. "Thank you for telling me the truth."',te:'"అమ్మమ్మా, నేనే తిన్నాను. క్షమించు" అన్నాడు చింటూ. అమ్మమ్మ హత్తుకుంది. "నిజం చెప్పినందుకు సంతోషం."',n:'e'},
 e:{s:'🌱💧',en:'Together they planted the seed. Chintu watered it every single day.',te:'ఇద్దరూ కలిసి టెంకను నాటారు. చింటూ రోజూ నీళ్ళు పోశాడు.',n:'f'},
 f:{s:'🌳🥭🥭',en:'Years later there was a big tree, with mangoes for everybody. And Chintu always gave Grandma the first one.',te:'కొన్నేళ్ళకు పెద్ద చెట్టు అయింది. అందరికీ మామిడిపండ్లు! మొదటి పండు ఎప్పుడూ అమ్మమ్మకే.'}}},
{id:'auto',t:'Tuk-Tuk Loses Her Beep',tt:'హారన్ పోయిన టుక్ టుక్',i:'🛺',c:'#FF9FC4',learn:'Being different can be a gift',p:{
 a:{s:'🛺',en:'Tuk-Tuk was a little yellow auto in Hyderabad. One morning she tried to beep. No sound came out!',te:'టుక్ టుక్ హైదరాబాద్‌లో ఒక చిన్న పసుపు ఆటో. ఒక ఉదయం హారన్ కొట్టింది. శబ్దం రాలేదు!',n:'b'},
 b:{s:'🚌🚗🛺',en:'BEEP! HONK! PAAA! All the other cars were so loud. How would anybody know she was there?',te:'బీప్! హాంక్! పాం! మిగతా బండ్లన్నీ గోల చేస్తున్నాయి. తను ఉన్నట్టు ఎవరికి తెలుస్తుంది?',ch:[['Sing a song','c','🎵','ఒక పాట పాడు'],['Blink her lights','d','💡','లైట్లు మిణుకుమనిపించు']]},
 c:{s:'🛺🎵',en:'Tuk-Tuk hummed a soft little tune. People smiled and made way for her.',te:'టుక్ టుక్ మెల్లగా ఒక పాట పాడింది. అందరూ నవ్వుతూ దారి ఇచ్చారు.',n:'e'},
 d:{s:'🛺💡',en:'Blink, blink! Tuk-Tuk winked her lights. People laughed and made way for her.',te:'మిణుకు మిణుకు! టుక్ టుక్ లైట్లతో కన్ను కొట్టింది. అందరూ నవ్వి దారి ఇచ్చారు.',n:'e'},
 e:{s:'👶🏽💤',en:'A baby in the back seat was fast asleep. "At last, a quiet ride," said the mother. "Thank you!"',te:'వెనుక సీట్లో పాప హాయిగా నిద్రపోయింది. "ఎంత ప్రశాంతంగా ఉందో! థాంక్యూ" అంది అమ్మ.',n:'f'},
 f:{s:'🛺⭐',en:'When the mechanic came to fix her beep, Tuk-Tuk said, "No, thank you. I like my own sound."',te:'మెకానిక్ హారన్ బాగుచేయడానికి వస్తే, టుక్ టుక్ "వద్దు, నా పద్ధతే నాకు ఇష్టం" అంది.'}}},
{id:'star',t:'The Star Who Was Afraid of the Dark',tt:'చీకటికి భయపడే నక్షత్రం',i:'⭐',c:'#3F1A4F',learn:'Brave does not mean never afraid',p:{
 a:{s:'⭐',en:'Mini was a brand new star. Tonight was her very first night in the sky.',te:'మినీ ఒక కొత్త నక్షత్రం. ఈ రాత్రి ఆకాశంలో తనకు మొదటి రాత్రి.',n:'b'},
 b:{s:'🌑⭐',en:'"It is so dark!" whispered Mini. She closed her eyes very tight.',te:'"ఎంత చీకటిగా ఉందో!" అని మినీ మెల్లగా అంది. కళ్ళు గట్టిగా మూసుకుంది.',ch:[['Talk to the Moon','c','🌙','చందమామతో మాట్లాడు'],['Take three slow breaths','d','🌬️','మూడు సార్లు నెమ్మదిగా ఊపిరి తీసుకో']]},
 c:{s:'🌙⭐',en:'"I am afraid sometimes too," said the Moon. "Then I remember I am not alone."',te:'"నాకూ అప్పుడప్పుడు భయమేస్తుంది" అన్నాడు చందమామ. "కానీ నేను ఒంటరిని కాదని గుర్తు చేసుకుంటాను."',n:'e'},
 d:{s:'🌬️⭐',en:'In... and out. In... and out. In... and out. Do it with Mini! Now she felt a little better.',te:'గాలి పీల్చు... వదులు. ఇంకోసారి... ఇంకోసారి. మినీతో నువ్వూ చెయ్! తనకు కొంచెం ధైర్యం వచ్చింది.',n:'e'},
 e:{s:'✨⭐✨',en:'Mini opened one eye. Then the other. There were stars everywhere, all shining at her!',te:'మినీ ఒక కన్ను తెరిచింది. తర్వాత ఇంకొకటి. చుట్టూ ఎన్నో నక్షత్రాలు మెరుస్తున్నాయి!',n:'f'},
 f:{s:'🧒🏽⭐',en:'Far below, a child looked up and said, "That little one is my favourite." And Mini shone all night. Good night!',te:'కింద ఒక చిన్నారి పైకి చూసి "ఆ చిన్న నక్షత్రమే నాకు ఇష్టం" అంది. మినీ రాత్రంతా మెరిసింది. శుభరాత్రి!'}}}];

/* Original rhymes */
const RHYMES=[
{t:'Wash, Wash, Wash',i:'🧼',l:'en',v:['Rub your hands and make a foam,','Tell the germs to go back home.','Front and back and in between,','Count to twenty, now they are clean!']},
{t:'Ten Little Toes',i:'🦶🏽',l:'en',v:['Ten little toes went out to play,','Five got muddy on the way.','Five little toes said, "Look at you!"','Splash! Now they are muddy too.']},
{t:'Good Night, Bus',i:'🚌',l:'en',v:['Good night, bus, and good night, train,','Good night, puddles full of rain.','Good night, kite and good night, tree,','Good night, you and good night, me.']},
{t:'చిన్ని చీమ',i:'🐜',l:'te',v:['చిన్ని చిన్ని చీమ,','చక్కెర మోసే చీమ.','బరువు ఎంత ఉన్నా,','కలిసి మోసే చీమ!']},
{t:'వాన వాన రా',i:'🌧️',l:'te',v:['టప టప వాన, చిటపట వాన,','మొక్కకు నీళ్ళు ఇచ్చే వాన.','కప్ప పాట పాడే వాన,','నాతో ఆటలు ఆడే వాన!']}];

/* Traditional tunes as keyboard steps: 0 = Sa/C ... 7 = high C */
const TUNES=[['Twinkle','⭐',[0,0,4,4,5,5,4,3,3,2,2,1,1,0]],['Mary\'s Lamb','🐑',[2,1,0,1,2,2,2,1,1,1,2,4,4]],['Ode to Joy','🎻',[2,2,3,4,4,3,2,1,0,0,1,2,2,1,1]],['Jingle Bells','🔔',[2,2,2,2,2,2,2,4,0,1,2]],['Hot Cross Buns','🥯',[2,1,0,2,1,0,0,0,0,0,1,1,1,1,2,1,0]]];

const MOVES=[['🐸','Jump like a frog',10],['🦩','Stand on one leg',15],['🐻','Walk like a bear',15],['🌳','Reach up like a tall tree',10],['🌀','Turn around slowly',8],['🐍','Wiggle like a snake',10],['👏🏽','Clap up high, clap down low',12],['🐘','Swing your trunk',10],['🏃🏽','Run on the spot',15],['🧘🏽','Sit and take slow breaths',20]];

const STICKERS=['🦁','🐘','🦄','🐙','🦖','🚀','🌈','🐢','🦋','🍉','🐳','🦉','🎈','🏰','🐼','🦊','⛵','🌻','🐝','🎠','🛺','🍦','🦚','🐧','🌵','🎁','🚁','🐬','🍄','🪁','🐨','🎪','🌋','🐞','🚂','🦜','🏝️','👑','🤖','🐉'];
