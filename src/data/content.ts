export type Example = { word: string; meaning: string };

export type AlphabetLetter = {
  id: string;
  char: string;
  roman: string;
  sound: string;
  category: string;
  tip: string;
  examples: Example[];
};

export type VocabularyItem = {
  id: string;
  word: string;
  roman: string;
  meaning: string;
  category: string;
  example?: string;
};

export type PhraseItem = {
  id: string;
  marathi: string;
  roman: string;
  meaning: string;
  category: string;
  use: string;
};

export type SentenceItem = {
  id: string;
  marathi: string;
  roman: string;
  meaning: string;
  pattern: string;
  parts: { text: string; role: string }[];
};

export type HistoryItem = {
  id: string;
  year: string;
  title: string;
  body: string;
  source: string;
  url: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: string;
  hint: string;
};

export const consonantGroups: Record<string, string[]> = {
  velar: ["क", "ख", "ग", "घ", "ङ"],
  palatal: ["च", "छ", "ज", "झ", "ञ"],
  retroflex: ["ट", "ठ", "ड", "ढ", "ण"],
  dental: ["त", "थ", "द", "ध", "न"],
  labial: ["प", "फ", "ब", "भ", "म"],
  semivowel: ["य", "र", "ल", "व"],
  sibilant: ["श", "ष", "स", "ह"],
};

export const groupLabels: Record<string, { english: string; marathi: string; hint: string; color: string }> = {
  swar: { english: "Vowels", marathi: "स्वर", hint: "The open sounds of the language", color: "#E8722A" },
  velar: { english: "Throat sounds", marathi: "कंठ्य", hint: "Made at the back of the mouth", color: "#C2410C" },
  palatal: { english: "Palate sounds", marathi: "तालव्य", hint: "Made against the hard palate", color: "#B45309" },
  retroflex: { english: "Retroflex sounds", marathi: "मूर्धन्य", hint: "Tongue curled towards the roof", color: "#7C3AED" },
  dental: { english: "Dental sounds", marathi: "दंत्य", hint: "Tongue touches the upper teeth", color: "#2563EB" },
  labial: { english: "Lip sounds", marathi: "ओष्ठ्य", hint: "Made with the lips", color: "#0F766E" },
  semivowel: { english: "Glide sounds", marathi: "अन्तःस्थ", hint: "Smooth bridges between vowels", color: "#BE185D" },
  sibilant: { english: "Breath sounds", marathi: "ऊष्म", hint: "Air flows through a narrow gap", color: "#1E40AF" },
};

export const vowels: AlphabetLetter[] = [
  { id: "a", char: "अ", roman: "a", sound: "short ‘a’ as in about", category: "swar", tip: "Keep it short and relaxed, like the soft first sound in ‘about’.", examples: [{ word: "अंक", meaning: "number" }, { word: "अक्कल", meaning: "sense, wisdom" }] },
  { id: "aa", char: "आ", roman: "aa", sound: "‘a’ as in father", category: "swar", tip: "Open your mouth wide and hold the sound a little longer.", examples: [{ word: "आम", meaning: "mango" }, { word: "आकाश", meaning: "sky" }] },
  { id: "i", char: "इ", roman: "i", sound: "‘i’ as in sit", category: "swar", tip: "A short, quick sound with the tongue towards the front.", examples: [{ word: "इमारत", meaning: "building" }, { word: "इशारा", meaning: "gesture, signal" }] },
  { id: "ee", char: "ई", roman: "ee", sound: "‘ee’ as in see", category: "swar", tip: "Stretch the corners of your mouth; hold the sound longer than इ.", examples: [{ word: "ईंट", meaning: "brick" }, { word: "ईश्वर", meaning: "God" }] },
  { id: "u", char: "उ", roman: "u", sound: "‘u’ as in put", category: "swar", tip: "Round your lips gently and keep the sound short.", examples: [{ word: "उद्यान", meaning: "garden" }, { word: "उंची", meaning: "height" }] },
  { id: "oo", char: "ऊ", roman: "oo", sound: "‘oo’ as in tool", category: "swar", tip: "Round the lips more and hold the sound longer than उ.", examples: [{ word: "ऊर्जा", meaning: "energy" }, { word: "ऊंट", meaning: "camel" }] },
  { id: "e", char: "ए", roman: "e", sound: "‘ay’ as in day", category: "swar", tip: "A single smooth glide, not two separate sounds.", examples: [{ word: "एक", meaning: "one" }, { word: "एकत्र", meaning: "together" }] },
  { id: "ai", char: "ऐ", roman: "ai", sound: "‘ai’ as in aisle", category: "swar", tip: "Start open and glide towards ‘ee’, all in one breath.", examples: [{ word: "ऐकणे", meaning: "to listen" }, { word: "ऐश्वर्य", meaning: "prosperity" }] },
  { id: "o", char: "ओ", roman: "o", sound: "‘o’ as in go", category: "swar", tip: "Round the lips and keep the tone long and steady.", examples: [{ word: "ओवी", meaning: "traditional Marathi verse" }, { word: "ओळख", meaning: "acquaintance, recognition" }] },
  { id: "au", char: "औ", roman: "au", sound: "‘ow’ as in cow", category: "swar", tip: "Begin with an open ‘a’ and glide into a rounded ‘u’.", examples: [{ word: "औषध", meaning: "medicine" }, { word: "औद्योगिक", meaning: "industrial" }] },
  { id: "am", char: "अं", roman: "am", sound: "a nasal hum, like ‘un’ in sun", category: "swar", tip: "Let the sound resonate through your nose at the end.", examples: [{ word: "अंधार", meaning: "darkness" }, { word: "अंबा", meaning: "mango" }] },
];

export const consonants: AlphabetLetter[] = [
  { id: "ka", char: "क", roman: "ka", sound: "‘k’ as in kite", category: "velar", tip: "The back of the tongue lifts to the soft palate, then releases.", examples: [{ word: "कथा", meaning: "story" }, { word: "कमळ", meaning: "lotus" }] },
  { id: "kha", char: "ख", roman: "kha", sound: "‘k’ with a puff of air", category: "velar", tip: "Same place as क, but release a stronger breath.", examples: [{ word: "खेळ", meaning: "game, sport" }, { word: "खिडकी", meaning: "window" }] },
  { id: "ga", char: "ग", roman: "ga", sound: "‘g’ as in go", category: "velar", tip: "A voiced sound: your voice box hums as the back of the tongue releases.", examples: [{ word: "गाडी", meaning: "vehicle" }, { word: "गाणे", meaning: "song" }] },
  { id: "gha", char: "घ", roman: "gha", sound: "voiced ‘g’ with a breathy release", category: "velar", tip: "Let the voice hum first, then release with a soft puff.", examples: [{ word: "घर", meaning: "house" }, { word: "घड्याळ", meaning: "clock" }] },
  { id: "nga", char: "ङ", roman: "nga", sound: "‘ng’ as in sing", category: "velar", tip: "This sound usually lives inside words rather than at the start.", examples: [{ word: "अंग", meaning: "body" }, { word: "रंग", meaning: "colour" }] },
  { id: "cha", char: "च", roman: "cha", sound: "‘ch’ as in chat", category: "palatal", tip: "The tongue's flat surface meets the hard palate before a quick release.", examples: [{ word: "चहा", meaning: "tea" }, { word: "चार", meaning: "four" }] },
  { id: "chha", char: "छ", roman: "chha", sound: "‘ch’ with a strong puff of air", category: "palatal", tip: "Hold the same tongue position as च but release more air.", examples: [{ word: "छाता", meaning: "umbrella" }, { word: "छोटा", meaning: "small" }] },
  { id: "ja", char: "ज", roman: "ja", sound: "‘j’ as in jar", category: "palatal", tip: "A voiced partner of च; let your voice hum through the release.", examples: [{ word: "जल", meaning: "water" }, { word: "जागा", meaning: "place" }] },
  { id: "jha", char: "झ", roman: "jha", sound: "voiced ‘j’ with a breathy release", category: "palatal", tip: "Voice first, then a gentle breathy release at the palate.", examples: [{ word: "झाड", meaning: "tree" }, { word: "झोप", meaning: "sleep" }] },
  { id: "nya", char: "ञ", roman: "nya", sound: "‘ny’ as in canyon", category: "palatal", tip: "Most often seen inside combined letters such as ज्ञ and यज्ञ.", examples: [{ word: "ज्ञान", meaning: "knowledge" }, { word: "यज्ञ", meaning: "ritual, sacrifice" }] },
  { id: "tta", char: "ट", roman: "ṭa", sound: "hard ‘t’ with the tongue curled back", category: "retroflex", tip: "Curl the tongue tip back to tap the roof of the mouth.", examples: [{ word: "टेबल", meaning: "table" }, { word: "टोपी", meaning: "hat" }] },
  { id: "ttha", char: "ठ", roman: "ṭha", sound: "curled-back ‘t’ with a puff of air", category: "retroflex", tip: "Keep the tongue curled and release a sharper breath.", examples: [{ word: "ठीक", meaning: "fine, okay" }, { word: "ठेवणी", meaning: "savings, deposit" }] },
  { id: "dda", char: "ड", roman: "ḍa", sound: "hard ‘d’ with the tongue curled back", category: "retroflex", tip: "The voiced partner of ट, made at the same curled position.", examples: [{ word: "डोळा", meaning: "eye" }, { word: "डाक", meaning: "post, mail" }] },
  { id: "ddha", char: "ढ", roman: "ḍha", sound: "curled-back ‘d’ with a breathy release", category: "retroflex", tip: "Voice first, then release with a soft puff from the curled tongue.", examples: [{ word: "ढोल", meaning: "drum" }, { word: "ढकलणे", meaning: "to push" }] },
  { id: "nna", char: "ण", roman: "ṇa", sound: "curled-back ‘n’", category: "retroflex", tip: "Feel the tongue curl back; hear it in गाणे and कण.", examples: [{ word: "गाणे", meaning: "song" }, { word: "कण", meaning: "grain, particle" }] },
  { id: "ta", char: "त", roman: "ta", sound: "‘t’ as in table, tongue near the teeth", category: "dental", tip: "The tongue tip touches the upper teeth, not the roof of the mouth.", examples: [{ word: "तारा", meaning: "star" }, { word: "तास", meaning: "hour" }] },
  { id: "tha", char: "थ", roman: "tha", sound: "‘th’ as in thin, not this", category: "dental", tip: "Same place as त, with a clear puff of air.", examples: [{ word: "थोडा", meaning: "a little" }, { word: "थेट", meaning: "direct, straight" }] },
  { id: "da", char: "द", roman: "da", sound: "‘d’ as in dog, tongue near the teeth", category: "dental", tip: "A voiced dental sound; keep the tongue tip light against the teeth.", examples: [{ word: "दार", meaning: "door" }, { word: "दिन", meaning: "day" }] },
  { id: "dha", char: "ध", roman: "dha", sound: "voiced ‘d’ with a breathy release", category: "dental", tip: "Voice first, then release the breath at the teeth.", examples: [{ word: "धन", meaning: "wealth" }, { word: "धोबी", meaning: "washerman" }] },
  { id: "na", char: "न", roman: "na", sound: "‘n’ as in name", category: "dental", tip: "Tongue tip rests behind the upper front teeth.", examples: [{ word: "नाव", meaning: "name" }, { word: "नदी", meaning: "river" }] },
  { id: "pa", char: "प", roman: "pa", sound: "‘p’ as in pat", category: "labial", tip: "Close both lips fully, then open them with a small burst.", examples: [{ word: "पाणी", meaning: "water" }, { word: "पुस्तक", meaning: "book" }] },
  { id: "pha", char: "फ", roman: "pha", sound: "‘ph’ as in phone", category: "labial", tip: "Same lips as प, with a stronger puff of air.", examples: [{ word: "फूल", meaning: "flower" }, { word: "फोन", meaning: "phone" }] },
  { id: "ba", char: "ब", roman: "ba", sound: "‘b’ as in boy", category: "labial", tip: "The voiced partner of प; let the voice hum as lips open.", examples: [{ word: "बाळ", meaning: "child, baby" }, { word: "बाग", meaning: "garden" }] },
  { id: "bha", char: "भ", roman: "bha", sound: "voiced ‘b’ with a breathy release", category: "labial", tip: "Voice first, then open the lips on a soft breath.", examples: [{ word: "भात", meaning: "cooked rice" }, { word: "भाऊ", meaning: "brother" }] },
  { id: "ma", char: "म", roman: "ma", sound: "‘m’ as in mother", category: "labial", tip: "Keep the lips closed and let the sound hum through the nose.", examples: [{ word: "मन", meaning: "mind, heart" }, { word: "मित्र", meaning: "friend" }] },
  { id: "ya", char: "य", roman: "ya", sound: "‘y’ as in yes", category: "semivowel", tip: "Start like ‘ee’ and glide quickly into the next vowel.", examples: [{ word: "यात्रा", meaning: "journey" }, { word: "येणे", meaning: "to come" }] },
  { id: "ra", char: "र", roman: "ra", sound: "‘r’ as in rat, lightly tapped", category: "semivowel", tip: "Tap the tongue tip once against the roof; do not roll it long.", examples: [{ word: "रंग", meaning: "colour" }, { word: "रस्ता", meaning: "road" }] },
  { id: "la", char: "ल", roman: "la", sound: "‘l’ as in leg", category: "semivowel", tip: "Tongue tip touches the roof while air flows around the sides.", examples: [{ word: "लोक", meaning: "people" }, { word: "लेख", meaning: "article, writing" }] },
  { id: "va", char: "व", roman: "va", sound: "between ‘v’ and ‘w’, as in van", category: "semivowel", tip: "Let the lips round slightly while the teeth touch them lightly.", examples: [{ word: "वन", meaning: "forest" }, { word: "वेळ", meaning: "time" }] },
  { id: "sha", char: "श", roman: "sha", sound: "‘sh’ as in ship", category: "sibilant", tip: "Raise the tongue towards the palate and let air hiss through.", examples: [{ word: "शाळा", meaning: "school" }, { word: "शेती", meaning: "farming" }] },
  { id: "Sha", char: "ष", roman: "ṣa", sound: "a deeper ‘sh’, tongue curled back", category: "sibilant", tip: "Made further back than श; common in words like ऋषी.", examples: [{ word: "ऋषी", meaning: "sage" }, { word: "पुष्प", meaning: "flower" }] },
  { id: "sa", char: "स", roman: "sa", sound: "‘s’ as in sun", category: "sibilant", tip: "Keep a narrow groove in the tongue and let air flow steadily.", examples: [{ word: "सूर्य", meaning: "sun" }, { word: "सहज", meaning: "natural, easy" }] },
  { id: "ha", char: "ह", roman: "ha", sound: "‘h’ as in hat", category: "sibilant", tip: "A breathy sound shaped by the vowel that follows it.", examples: [{ word: "हात", meaning: "hand" }, { word: "हवा", meaning: "air" }] },
];

export const words: VocabularyItem[] = [
  { id: "w-aai", word: "आई", roman: "aai", meaning: "mother", category: "Family", example: "आई घरी आहे." },
  { id: "w-vadil", word: "वडील", roman: "vaḍīl", meaning: "father", category: "Family" },
  { id: "w-bhau", word: "भाऊ", roman: "bhāū", meaning: "brother", category: "Family" },
  { id: "w-bahin", word: "बहीण", roman: "bahīṇ", meaning: "sister", category: "Family" },
  { id: "w-baal", word: "बाळ", roman: "bāḷ", meaning: "child, baby", category: "Family" },
  { id: "w-kaka", word: "काका", roman: "kākā", meaning: "uncle", category: "Family" },
  { id: "w-aaji", word: "आजी", roman: "ājī", meaning: "grandmother", category: "Family" },
  { id: "w-aajoba", word: "आजोबा", roman: "ājobā", meaning: "grandfather", category: "Family" },
  { id: "w-paani", word: "पाणी", roman: "pāṇī", meaning: "water", category: "Food & drink", example: "मला पाणी हवे." },
  { id: "w-chaha", word: "चहा", roman: "chahā", meaning: "tea", category: "Food & drink", example: "मला चहा हवा." },
  { id: "w-bhat", word: "भात", roman: "bhāt", meaning: "cooked rice", category: "Food & drink" },
  { id: "w-daal", word: "डाळ", roman: "ḍāḷ", meaning: "lentils", category: "Food & drink" },
  { id: "w-bhaji", word: "भाजी", roman: "bhājī", meaning: "vegetable curry", category: "Food & drink" },
  { id: "w-poli", word: "पोळी", roman: "poḷī", meaning: "flatbread", category: "Food & drink" },
  { id: "w-mithai", word: "मिठाई", roman: "miṭhāī", meaning: "sweet", category: "Food & drink" },
  { id: "w-doodh", word: "दूध", roman: "dūdh", meaning: "milk", category: "Food & drink" },
  { id: "w-aamba", word: "आंबा", roman: "āmbā", meaning: "mango", category: "Food & drink" },
  { id: "w-jhaad", word: "झाड", roman: "jhāḍ", meaning: "tree", category: "Nature" },
  { id: "w-phool", word: "फूल", roman: "phūl", meaning: "flower", category: "Nature" },
  { id: "w-nadi", word: "नदी", roman: "nadī", meaning: "river", category: "Nature" },
  { id: "w-dongar", word: "डोंगर", roman: "ḍongar", meaning: "mountain", category: "Nature" },
  { id: "w-surya", word: "सूर्य", roman: "sūrya", meaning: "sun", category: "Nature" },
  { id: "w-chandra", word: "चंद्र", roman: "chandra", meaning: "moon", category: "Nature" },
  { id: "w-paaus", word: "पाऊस", roman: "pāūs", meaning: "rain", category: "Nature" },
  { id: "w-ghar", word: "घर", roman: "ghar", meaning: "house, home", category: "Daily life" },
  { id: "w-shala", word: "शाळा", roman: "shāḷā", meaning: "school", category: "Daily life" },
  { id: "w-kaam", word: "काम", roman: "kām", meaning: "work", category: "Daily life" },
  { id: "w-vel", word: "वेळ", roman: "veḷ", meaning: "time", category: "Daily life" },
  { id: "w-rasta", word: "रस्ता", roman: "rastā", meaning: "road", category: "Daily life" },
  { id: "w-gaadi", word: "गाडी", roman: "gāḍī", meaning: "vehicle", category: "Daily life" },
  { id: "w-pustak", word: "पुस्तक", roman: "pustak", meaning: "book", category: "Daily life" },
  { id: "w-haat", word: "हात", roman: "hāt", meaning: "hand", category: "Daily life" },
  { id: "w-lokal", word: "लोकल", roman: "lokal", meaning: "local train", category: "Mumbai", example: "लोकल आली." },
  { id: "w-dabbawala", word: "डब्बावाला", roman: "ḍabbāvālā", meaning: "lunchbox courier", category: "Mumbai" },
  { id: "w-samudra", word: "समुद्र", roman: "samudra", meaning: "sea", category: "Mumbai" },
  { id: "w-maidan", word: "मैदान", roman: "maidān", meaning: "ground, field", category: "Mumbai" },
  { id: "w-bazar", word: "बाजार", roman: "bāzār", meaning: "market", category: "Mumbai" },
  { id: "w-ek", word: "एक", roman: "ek", meaning: "one", category: "Numbers" },
  { id: "w-don", word: "दोन", roman: "don", meaning: "two", category: "Numbers" },
  { id: "w-teen", word: "तीन", roman: "tīn", meaning: "three", category: "Numbers" },
  { id: "w-chaar", word: "चार", roman: "chār", meaning: "four", category: "Numbers" },
  { id: "w-paach", word: "पाच", roman: "pāch", meaning: "five", category: "Numbers" },
  { id: "w-kaay", word: "काय", roman: "kāy", meaning: "what", category: "Question words" },
  { id: "w-kon", word: "कोण", roman: "koṇ", meaning: "who", category: "Question words" },
  { id: "w-kuthe", word: "कुठे", roman: "kuṭhe", meaning: "where", category: "Question words" },
  { id: "w-kadhi", word: "कधी", roman: "kadhī", meaning: "when", category: "Question words" },
  { id: "w-kaa", word: "का", roman: "kā", meaning: "why", category: "Question words" },
];

export const phrases: PhraseItem[] = [
  { id: "p-namaste", marathi: "नमस्ते", roman: "namaste", meaning: "Hello (respectful)", category: "Greetings", use: "A warm, respectful greeting for elders and strangers." },
  { id: "p-namaskar", marathi: "नमस्कार", roman: "namaskār", meaning: "Hello / Goodbye", category: "Greetings", use: "The everyday polite greeting, usable at any time." },
  { id: "p-how-male", marathi: "आपण कसे आहात?", roman: "āpaṇ kase āhāt?", meaning: "How are you? (to a man)", category: "Greetings", use: "Formal and polite; address someone with respect." },
  { id: "p-how-female", marathi: "आपण कशी आहात?", roman: "āpaṇ kaśī āhāt?", meaning: "How are you? (to a woman)", category: "Greetings", use: "Use the feminine form when speaking to a woman." },
  { id: "p-fine", marathi: "मी ठीक आहे", roman: "mī ṭhīk āhe", meaning: "I am fine", category: "Greetings", use: "A simple reply when someone asks how you are." },
  { id: "p-thanks", marathi: "धन्यवाद", roman: "dhanyavād", meaning: "Thank you", category: "Greetings", use: "Polite thanks in shops, homes and offices." },
  { id: "p-please", marathi: "कृपया", roman: "kṛpayā", meaning: "Please", category: "Greetings", use: "Add it to requests to make them gentle." },
  { id: "p-sorry", marathi: "माफ करा", roman: "māph karā", meaning: "Sorry / Excuse me", category: "Greetings", use: "Apologise or get someone's attention." },
  { id: "p-goodday", marathi: "शुभ दिवस", roman: "shubh divas", meaning: "Have a good day", category: "Greetings", use: "A friendly way to part company." },
  { id: "p-metro", marathi: "मेट्रो स्टेशन कुठे आहे?", roman: "meṭro sṭeśan kuṭhe āhe?", meaning: "Where is the metro station?", category: "Getting around", use: "Ask for directions in the city." },
  { id: "p-where", marathi: "हे कुठे आहे?", roman: "he kuṭhe āhe?", meaning: "Where is this?", category: "Getting around", use: "Point at a place on a map and ask." },
  { id: "p-left", marathi: "डावीकडे जा", roman: "ḍāvīkaḍe jā", meaning: "Go to the left", category: "Getting around", use: "Simple directions: डावीकडे = left, उजवीकडे = right." },
  { id: "p-wait", marathi: "थोडे थांबा", roman: "ṭhoḍe thāmbā", meaning: "Wait a moment", category: "Getting around", use: "Politely ask someone to pause." },
  { id: "p-howlong", marathi: "किती वेळ लागेल?", roman: "kitī veḷ lāgel?", meaning: "How long will it take?", category: "Getting around", use: "Useful at ticket counters and busy platforms." },
  { id: "p-water", marathi: "मला पाणी हवे", roman: "malā pāṇī have", meaning: "I want water", category: "Food & drink", use: "At a restaurant or someone's home." },
  { id: "p-tea", marathi: "मला चहा हवा", roman: "malā chahā hava", meaning: "I want tea", category: "Food & drink", use: "The classic Mumbai tea-order sentence." },
  { id: "p-howmuch", marathi: "किती रुपये?", roman: "kitī rupaye?", meaning: "How much is it?", category: "Food & drink", use: "Ask the price at a stall or cafe." },
  { id: "p-menu", marathi: "मेन्यू द्या", roman: "menyū dyā", meaning: "Please give the menu", category: "Food & drink", use: "A polite request when you sit down." },
  { id: "p-cost", marathi: "हे किती रुपयांचे आहे?", roman: "he kitī rupayānche āhe?", meaning: "How much does this cost?", category: "Shopping", use: "Point to an item and ask its price." },
  { id: "p-cheaper", marathi: "थोडे स्वस्त करा", roman: "ṭhoḍe svasta karā", meaning: "Please lower the price a little", category: "Shopping", use: "A friendly way to bargain at a market." },
  { id: "p-help", marathi: "मदत करा", roman: "madat karā", meaning: "Help!", category: "Help", use: "Call for help in an emergency." },
  { id: "p-understand", marathi: "मला समजले नाही", roman: "malā samajale nāhī", meaning: "I did not understand", category: "Help", use: "No shame in asking for a slower repetition." },
  { id: "p-again", marathi: "पुन्हा सांगा", roman: "punhā sāṅgā", meaning: "Please say it again", category: "Help", use: "A short, polite request to repeat." },
  { id: "p-speak-marathi", marathi: "तुम्ही मराठी बोलता का?", roman: "tumhī marāṭhī boltā kā?", meaning: "Do you speak Marathi?", category: "Help", use: "A great way to practise with a native speaker." },
  { id: "p-local", marathi: "लोकल आली का?", roman: "lokal ālī kā?", meaning: "Has the local train come?", category: "Mumbai", use: "The question every Mumbai platform asks." },
  { id: "p-dabba", marathi: "डब्बा कुठे आहे?", roman: "ḍabbā kuṭhe āhe?", meaning: "Where is the lunchbox?", category: "Mumbai", use: "A nod to the city's famous dabbawala network." },
  { id: "p-crowd", marathi: "खूप गर्दी आहे", roman: "khūp gardī āhe", meaning: "There is a big crowd", category: "Mumbai", use: "During rush hour, this sentence is everywhere." },
  { id: "p-maidan", marathi: "मैदानावर जाऊया?", roman: "maidānāvar jāūyā?", meaning: "Shall we go to the ground?", category: "Mumbai", use: "A friendly invitation to a local maidan." },
];

export const sentences: SentenceItem[] = [
  { id: "s1", marathi: "मी शाळेत जातो.", roman: "mī shāḷet jāto", meaning: "I go to school.", pattern: "Subject + Place + Verb", parts: [{ text: "मी", role: "I (subject)" }, { text: "शाळेत", role: "to school (place)" }, { text: "जातो", role: "go (verb)" }] },
  { id: "s2", marathi: "तुम्ही कसे आहात?", roman: "tumhī kase āhāt?", meaning: "How are you? (to a man)", pattern: "Subject + Question word + Verb", parts: [{ text: "तुम्ही", role: "you (subject)" }, { text: "कसे", role: "how (question)" }, { text: "आहात", role: "are (verb)" }] },
  { id: "s3", marathi: "आज पाऊस पडत आहे.", roman: "āj pāūs paḍat āhe", meaning: "It is raining today.", pattern: "Time + Subject + Verb", parts: [{ text: "आज", role: "today (time)" }, { text: "पाऊस", role: "rain (subject)" }, { text: "पडत आहे", role: "is falling (verb)" }] },
  { id: "s4", marathi: "मला पुस्तक वाचायला आवडते.", roman: "malā pustak vāchāyalā āvaḍate", meaning: "I like reading books.", pattern: "Experiencer + Object + Verb", parts: [{ text: "मला", role: "to me (experiencer)" }, { text: "पुस्तक", role: "book (object)" }, { text: "वाचायला", role: "to read (purpose)" }, { text: "आवडते", role: "is liked (verb)" }] },
  { id: "s5", marathi: "ती गाणे गाते.", roman: "tī gāṇe gāte", meaning: "She sings songs.", pattern: "Subject + Object + Verb", parts: [{ text: "ती", role: "she (subject)" }, { text: "गाणे", role: "song (object)" }, { text: "गाते", role: "sings (verb)" }] },
  { id: "s6", marathi: "आम्ही चहा पितो.", roman: "āmhī chahā pito", meaning: "We drink tea.", pattern: "Subject + Object + Verb", parts: [{ text: "आम्ही", role: "we (subject)" }, { text: "चहा", role: "tea (object)" }, { text: "पितो", role: "drink (verb)" }] },
  { id: "s7", marathi: "मुलं मैदानावर खेळतात.", roman: "mul maidānāvar kheḷatāt", meaning: "Children play on the ground.", pattern: "Subject + Place + Verb", parts: [{ text: "मुलं", role: "children (subject)" }, { text: "मैदानावर", role: "on the ground (place)" }, { text: "खेळतात", role: "play (verb)" }] },
  { id: "s8", marathi: "काका बाजारात जातात.", roman: "kākā bāzārāt jātat", meaning: "Uncle goes to the market.", pattern: "Subject + Place + Verb", parts: [{ text: "काका", role: "uncle (subject)" }, { text: "बाजारात", role: "to the market (place)" }, { text: "जातात", role: "go (verb)" }] },
  { id: "s9", marathi: "हे माझे पुस्तक आहे.", roman: "he mājhe pustak āhe", meaning: "This is my book.", pattern: "Subject + Possessive + Noun + Verb", parts: [{ text: "हे", role: "this (subject)" }, { text: "माझे", role: "my (possessive)" }, { text: "पुस्तक", role: "book (noun)" }, { text: "आहे", role: "is (verb)" }] },
  { id: "s10", marathi: "तुमचे नाव काय आहे?", roman: "tumche nāv kāy āhe?", meaning: "What is your name?", pattern: "Possessive + Question word + Verb", parts: [{ text: "तुमचे", role: "your (possessive)" }, { text: "नाव", role: "name (noun)" }, { text: "काय", role: "what (question)" }, { text: "आहे", role: "is (verb)" }] },
  { id: "s11", marathi: "मी मराठी शिकत आहे.", roman: "mī marāṭhī shikat āhe", meaning: "I am learning Marathi.", pattern: "Subject + Object + Verb", parts: [{ text: "मी", role: "I (subject)" }, { text: "मराठी", role: "Marathi (object)" }, { text: "शिकत आहे", role: "am learning (verb)" }] },
  { id: "s12", marathi: "उद्या आम्ही समुद्राला जाऊ.", roman: "udyā āmhī samudrālā jāū", meaning: "Tomorrow we will go to the sea.", pattern: "Time + Subject + Place + Verb", parts: [{ text: "उद्या", role: "tomorrow (time)" }, { text: "आम्ही", role: "we (subject)" }, { text: "समुद्राला", role: "to the sea (place)" }, { text: "जाऊ", role: "will go (verb)" }] },
  { id: "s13", marathi: "लोकल स्टेशनावर आली.", roman: "lokal sṭeśanāvar ālī", meaning: "The local train arrived at the station.", pattern: "Subject + Place + Verb", parts: [{ text: "लोकल", role: "local train (subject)" }, { text: "स्टेशनावर", role: "at the station (place)" }, { text: "आली", role: "arrived (verb)" }] },
];

export const history: HistoryItem[] = [
  { id: "h1", year: "c. 500 BCE - 500 CE", title: "From Maharashtri Prakrit", body: "Marathi grew from Maharashtri, a Prakrit language spoken across the Deccan. Its grammar and much of its vocabulary still carry that ancestry.", source: "Encyclopaedia Britannica", url: "https://www.britannica.com/topic/Marathi-language" },
  { id: "h2", year: "13th century", title: "Dnyaneshwar's Dnyaneshwari", body: "Sant Dnyaneshwar wrote a Marathi commentary on the Bhagavad Gita, bringing philosophy into the language of ordinary people.", source: "Wikipedia: Dnyaneshwar", url: "https://en.wikipedia.org/wiki/Dnyaneshwar" },
  { id: "h3", year: "13th - 17th century", title: "The Bhakti movement", body: "Poet-saints such as Namdev, Eknath and Tukaram gave Marathi a voice of devotion, protest and everyday wisdom that still shapes its literature.", source: "Sahitya Akademi", url: "https://sahitya-akademi.gov.in/" },
  { id: "h4", year: "17th - 20th century", title: "The Modi script", body: "Before Devanagari became the standard, Marathi was widely written in Modi, a script used for records, letters and administration.", source: "Wikipedia: Modi script", url: "https://en.wikipedia.org/wiki/Modi_script" },
  { id: "h5", year: "1950 onwards", title: "A scheduled Indian language", body: "Marathi is included in the Eighth Schedule of the Constitution of India, recognising it as one of the country's major languages.", source: "Wikipedia: Eighth Schedule", url: "https://en.wikipedia.org/wiki/Eighth_Schedule_to_the_Constitution_of_India" },
  { id: "h6", year: "1966", title: "Official language of Maharashtra", body: "Marathi became the official language of Maharashtra, a milestone for its use in government, schools and public life.", source: "Government of Maharashtra", url: "https://maharashtra.gov.in/" },
  { id: "h7", year: "1913 / 1932", title: "Stage and screen", body: "Marathi theatre flourished through the nineteenth and twentieth centuries. Raja Harishchandra (1913) and Ayodhyecha Raja (1932) were early milestones of Marathi film.", source: "Wikipedia: Cinema of Maharashtra", url: "https://en.wikipedia.org/wiki/Cinema_of_Maharashtra" },
  { id: "h8", year: "2011 census", title: "More than eight crore speakers", body: "The Census of India records over 83 million native Marathi speakers, making it one of the world's widely spoken languages.", source: "Wikipedia: Marathi language", url: "https://en.wikipedia.org/wiki/Marathi_language" },
  { id: "h9", year: "Today", title: "A living, growing language", body: "From Mumbai's local trains to village-square performances, Marathi keeps absorbing new words while holding on to its old literary warmth.", source: "Wikipedia: Marathi language", url: "https://en.wikipedia.org/wiki/Marathi_language" },
];

export const quizQuestions: QuizQuestion[] = [
  { id: "q1", question: "Which letter makes the ‘ka’ sound?", options: ["क", "ख", "ग", "घ"], answer: "क", hint: "It is the first consonant of the throat group." },
  { id: "q2", question: "What does ‘पाणी’ mean?", options: ["Tea", "Water", "Rice", "Book"], answer: "Water", hint: "You drink it every day." },
  { id: "q3", question: "Which vowel sounds like ‘ee’ in ‘see’?", options: ["इ", "ई", "उ", "ऊ"], answer: "ई", hint: "It is the long partner of इ." },
  { id: "q4", question: "‘धन्यवाद’ means…", options: ["Sorry", "Please", "Thank you", "Welcome"], answer: "Thank you", hint: "You say it after someone helps you." },
  { id: "q5", question: "Which letter is the retroflex ‘na’?", options: ["न", "ण", "ञ", "म"], answer: "ण", hint: "Hear it in गाणे." },
  { id: "q6", question: "‘चहा’ is…", options: ["Tea", "Mango", "Road", "House"], answer: "Tea", hint: "A favourite drink at a Mumbai stall." },
  { id: "q7", question: "Marathi word order is usually…", options: ["Verb-Subject-Object", "Subject-Object-Verb", "Object-Verb-Subject", "Subject-Verb-Object"], answer: "Subject-Object-Verb", hint: "The verb usually comes last." },
  { id: "q8", question: "Which phrase asks ‘How are you?’", options: ["धन्यवाद", "आपण कसे आहात?", "माफ करा", "कृपया"], answer: "आपण कसे आहात?", hint: "It ends with ‘आहात?’." },
  { id: "q9", question: "‘झाड’ means…", options: ["Tree", "Sun", "Dog", "Hand"], answer: "Tree", hint: "It gives shade in summer." },
  { id: "q10", question: "Which vowel sounds like ‘oo’ in ‘tool’?", options: ["उ", "ऊ", "ए", "ओ"], answer: "ऊ", hint: "It is the long partner of उ." },
  { id: "q11", question: "A ‘डब्बावाला’ is known for…", options: ["Delivering lunch boxes", "Playing drums", "Writing poetry", "Selling flowers"], answer: "Delivering lunch boxes", hint: "Think of Mumbai's famous lunchbox relay." },
  { id: "q12", question: "‘मला पाणी हवे’ means…", options: ["I want water", "I have a book", "Where is the train?", "It is raining"], answer: "I want water", hint: "मला = to me; हवे = is wanted." },
];

export const mumbaiNotes: Record<string, string> = {
  अ: "The city's first local train leaves before sunrise.",
  आ: "Monsoon clouds roll in over the Arabian Sea.",
  इ: "Kala Ghoda's lanes fill with art every February.",
  ई: "Dabbawalas sort thousands of lunchboxes with remarkable precision.",
  उ: "The Queen's Necklace glows along Marine Drive at night.",
  ऊ: "Ferries sail past the Gateway of India.",
  ए: "One city, many languages, one shared Marathi thread.",
  ऐ: "Kanheri's old caves keep stories from another age.",
  ओ: "An evening cricket game at the local maidan.",
  औ: "A warm ‘कसं आहात?’ across a crowded platform.",
  अं: "The hum of the city behind every conversation.",
  क: "Kala Ghoda means ‘black horse’, a much-loved city landmark.",
  ख: "Khar is as famous for its sweets as for its streets.",
  ग: "Girgaon Chowpatty is where the city gathers at sunset.",
  घ: "Ghatkopar is a busy stop on the central line.",
  च: "Charni Road sits beside the sea and old libraries.",
  छ: "Chhatrapati Shivaji Maharaj Terminus is a UNESCO heritage building.",
  ज: "Juhu's beach is a favourite evening spot.",
  ट: "Tardeo keeps the city's old mill memories alive.",
  ड: "Dadar is the heart of many Marathi neighbourhoods.",
  म: "Mumbai's name itself carries the city's Marathi-Maori history.",
  श: "Shivaji Park has nurtured generations of cricketers.",
  स: "Sassoon Dock begins the day with the catch of the sea.",
  ह: "The harbour has welcomed arrivals for centuries.",
};
