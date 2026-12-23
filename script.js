const dictionary = {
 Spanish: [
  {word:"Hola",meaning:"Hello",category:"Greetings",say:"Hola"},
  {word:"Gracias",meaning:"Thank you",category:"Greetings",say:"Gracias"},
  {word:"Por favor",meaning:"Please",category:"Greetings",say:"Por favor"},
  {word:"Adiós",meaning:"Goodbye",category:"Greetings",say:"Adiós"},
  {word:"Agua",meaning:"Water",category:"Food",say:"Agua"},
  {word:"Pan",meaning:"Bread",category:"Food",say:"Pan"},
  {word:"Manzana",meaning:"Apple",category:"Food",say:"Manzana"},
  {word:"¿Dónde?",meaning:"Where?",category:"Travel",say:"Dónde"},
  {word:"Aeropuerto",meaning:"Airport",category:"Travel",say:"Aeropuerto"},
  {word:"Sí",meaning:"Yes",category:"Basics",say:"Sí"},
  {word:"No",meaning:"No",category:"Basics",say:"No"},
  {word:"Amigo",meaning:"Friend",category:"Basics",say:"Amigo"}
 ],
 French: [
  {word:"Bonjour",meaning:"Hello / Good morning",category:"Greetings",say:"Bonjour"},
  {word:"Merci",meaning:"Thank you",category:"Greetings",say:"Merci"},
  {word:"S'il vous plaît",meaning:"Please",category:"Greetings",say:"S'il vous plaît"},
  {word:"Au revoir",meaning:"Goodbye",category:"Greetings",say:"Au revoir"},
  {word:"Eau",meaning:"Water",category:"Food",say:"Eau"},
  {word:"Pain",meaning:"Bread",category:"Food",say:"Pain"},
  {word:"Pomme",meaning:"Apple",category:"Food",say:"Pomme"},
  {word:"Où ?",meaning:"Where?",category:"Travel",say:"Où"},
  {word:"Aéroport",meaning:"Airport",category:"Travel",say:"Aéroport"},
  {word:"Oui",meaning:"Yes",category:"Basics",say:"Oui"},
  {word:"Non",meaning:"No",category:"Basics",say:"Non"},
  {word:"Ami",meaning:"Friend",category:"Basics",say:"Ami"}
 ],
 German: [
  {word:"Hallo",meaning:"Hello",category:"Greetings",say:"Hallo"},
  {word:"Danke",meaning:"Thank you",category:"Greetings",say:"Danke"},
  {word:"Bitte",meaning:"Please",category:"Greetings",say:"Bitte"},
  {word:"Tschüss",meaning:"Goodbye",category:"Greetings",say:"Tschüss"},
  {word:"Wasser",meaning:"Water",category:"Food",say:"Wasser"},
  {word:"Brot",meaning:"Bread",category:"Food",say:"Brot"},
  {word:"Apfel",meaning:"Apple",category:"Food",say:"Apfel"},
  {word:"Wo?",meaning:"Where?",category:"Travel",say:"Wo"},
  {word:"Flughafen",meaning:"Airport",category:"Travel",say:"Flughafen"},
  {word:"Ja",meaning:"Yes",category:"Basics",say:"Ja"},
  {word:"Nein",meaning:"No",category:"Basics",say:"Nein"},
  {word:"Freund",meaning:"Friend",category:"Basics",say:"Freund"}
 ],
 Japanese: [
  {word:"こんにちは",meaning:"Hello",category:"Greetings",say:"こんにちは"},
  {word:"ありがとう",meaning:"Thank you",category:"Greetings",say:"ありがとう"},
  {word:"お願いします",meaning:"Please",category:"Greetings",say:"おねがいします"},
  {word:"さようなら",meaning:"Goodbye",category:"Greetings",say:"さようなら"},
  {word:"水",meaning:"Water",category:"Food",say:"みず"},
  {word:"パン",meaning:"Bread",category:"Food",say:"パン"},
  {word:"りんご",meaning:"Apple",category:"Food",say:"りんご"},
  {word:"どこ？",meaning:"Where?",category:"Travel",say:"どこ"},
  {word:"空港",meaning:"Airport",category:"Travel",say:"くうこう"},
  {word:"はい",meaning:"Yes",category:"Basics",say:"はい"},
  {word:"いいえ",meaning:"No",category:"Basics",say:"いいえ"},
  {word:"友達",meaning:"Friend",category:"Basics",say:"ともだち"}
 ]
};

// Extra everyday vocabulary and phrases. The app works offline with this built-in phrase bank.
const extraWords = {
 Spanish: [
  ["Buenos días","Good morning","Greetings"],["Buenas tardes","Good afternoon","Greetings"],["Buenas noches","Good evening / Good night","Greetings"],["¿Cómo estás?","How are you?","Greetings"],["Estoy bien","I am fine","Greetings"],["Mucho gusto","Nice to meet you","Greetings"],["Hasta luego","See you later","Greetings"],["Perdón","Excuse me / Sorry","Greetings"],["Lo siento","I'm sorry","Greetings"],["De nada","You're welcome","Greetings"],
  ["Casa","House","Basics"],["Familia","Family","Basics"],["Amor","Love","Basics"],["Amigo","Friend","Basics"],["Tiempo","Time / Weather","Basics"],["Hoy","Today","Basics"],["Mañana","Tomorrow","Basics"],["Ayuda","Help","Basics"],["Dinero","Money","Basics"],["Feliz","Happy","Basics"],
  ["Uno","One","Basics"],["Dos","Two","Basics"],["Tres","Three","Basics"],["Grande","Big","Basics"],["Pequeño","Small","Basics"],["Bueno","Good","Basics"],["Malo","Bad","Basics"],["Caliente","Hot","Basics"],["Frío","Cold","Basics"],["Hermoso","Beautiful","Basics"],
  ["Desayuno","Breakfast","Food"],["Almuerzo","Lunch","Food"],["Cena","Dinner","Food"],["Leche","Milk","Food"],["Café","Coffee","Food"],["Té","Tea","Food"],["Arroz","Rice","Food"],["Pollo","Chicken","Food"],["Fruta","Fruit","Food"],["Verduras","Vegetables","Food"],
  ["Estación","Station","Travel"],["Hotel","Hotel","Travel"],[" boleto","Ticket","Travel"],["Calle","Street","Travel"],["Izquierda","Left","Travel"],["Derecha","Right","Travel"],["Recto","Straight","Travel"],["Baño","Bathroom","Travel"],["¿Cuánto cuesta?","How much does it cost?","Travel"],["Necesito ayuda","I need help","Travel"]
 ],
 French: [
  ["Bonjour","Good morning","Greetings"],["Bonsoir","Good evening","Greetings"],["Bonne nuit","Good night","Greetings"],["Comment ça va ?","How are you?","Greetings"],["Je vais bien","I am fine","Greetings"],["Enchanté(e)","Nice to meet you","Greetings"],["À bientôt","See you soon","Greetings"],["Excusez-moi","Excuse me","Greetings"],["Je suis désolé(e)","I'm sorry","Greetings"],["De rien","You're welcome","Greetings"],
  ["Maison","House","Basics"],["Famille","Family","Basics"],["Amour","Love","Basics"],["Ami","Friend","Basics"],["Temps","Time / Weather","Basics"],["Aujourd'hui","Today","Basics"],["Demain","Tomorrow","Basics"],["Aide","Help","Basics"],["Argent","Money","Basics"],["Heureux","Happy","Basics"],
  ["Un","One","Basics"],["Deux","Two","Basics"],["Trois","Three","Basics"],["Grand","Big","Basics"],["Petit","Small","Basics"],["Bon","Good","Basics"],["Mauvais","Bad","Basics"],["Chaud","Hot","Basics"],["Froid","Cold","Basics"],["Beau","Beautiful","Basics"],
  ["Petit-déjeuner","Breakfast","Food"],["Déjeuner","Lunch","Food"],["Dîner","Dinner","Food"],["Lait","Milk","Food"],["Café","Coffee","Food"],["Thé","Tea","Food"],["Riz","Rice","Food"],["Poulet","Chicken","Food"],["Fruit","Fruit","Food"],["Légumes","Vegetables","Food"],
  ["Gare","Station","Travel"],["Hôtel","Hotel","Travel"],["Billet","Ticket","Travel"],["Rue","Street","Travel"],["Gauche","Left","Travel"],["Droite","Right","Travel"],["Tout droit","Straight ahead","Travel"],["Toilettes","Bathroom","Travel"],["Combien ça coûte ?","How much does it cost?","Travel"],["J'ai besoin d'aide","I need help","Travel"]
 ],
 German: [
  ["Guten Morgen","Good morning","Greetings"],["Guten Tag","Good afternoon / Hello","Greetings"],["Guten Abend","Good evening","Greetings"],["Wie geht es dir?","How are you?","Greetings"],["Mir geht es gut","I am fine","Greetings"],["Freut mich","Nice to meet you","Greetings"],["Bis später","See you later","Greetings"],["Entschuldigung","Excuse me","Greetings"],["Es tut mir leid","I'm sorry","Greetings"],["Gern geschehen","You're welcome","Greetings"],
  ["Haus","House","Basics"],["Familie","Family","Basics"],["Liebe","Love","Basics"],["Freund","Friend","Basics"],["Zeit","Time","Basics"],["Heute","Today","Basics"],["Morgen","Tomorrow","Basics"],["Hilfe","Help","Basics"],["Geld","Money","Basics"],["Glücklich","Happy","Basics"],
  ["Eins","One","Basics"],["Zwei","Two","Basics"],["Drei","Three","Basics"],["Groß","Big","Basics"],["Klein","Small","Basics"],["Gut","Good","Basics"],["Schlecht","Bad","Basics"],["Heiß","Hot","Basics"],["Kalt","Cold","Basics"],["Schön","Beautiful","Basics"],
  ["Frühstück","Breakfast","Food"],["Mittagessen","Lunch","Food"],["Abendessen","Dinner","Food"],["Milch","Milk","Food"],["Kaffee","Coffee","Food"],["Tee","Tea","Food"],["Reis","Rice","Food"],["Hähnchen","Chicken","Food"],["Obst","Fruit","Food"],["Gemüse","Vegetables","Food"],
  ["Bahnhof","Station","Travel"],["Hotel","Hotel","Travel"],["Fahrkarte","Ticket","Travel"],["Straße","Street","Travel"],["Links","Left","Travel"],["Rechts","Right","Travel"],["Geradeaus","Straight ahead","Travel"],["Toilette","Bathroom","Travel"],["Wie viel kostet das?","How much does it cost?","Travel"],["Ich brauche Hilfe","I need help","Travel"]
 ],
 Japanese: [
  ["おはようございます","Good morning","Greetings"],["こんにちは","Good afternoon / Hello","Greetings"],["こんばんは","Good evening","Greetings"],["元気ですか？","How are you?","Greetings"],["元気です","I am fine","Greetings"],["はじめまして","Nice to meet you","Greetings"],["またね","See you later","Greetings"],["すみません","Excuse me","Greetings"],["ごめんなさい","I'm sorry","Greetings"],["どういたしまして","You're welcome","Greetings"],
  ["家","House","Basics"],["家族","Family","Basics"],["愛","Love","Basics"],["友達","Friend","Basics"],["時間","Time","Basics"],["今日","Today","Basics"],["明日","Tomorrow","Basics"],["助け","Help","Basics"],["お金","Money","Basics"],["幸せ","Happy","Basics"],
  ["一","One","Basics"],["二","Two","Basics"],["三","Three","Basics"],["大きい","Big","Basics"],["小さい","Small","Basics"],["良い","Good","Basics"],["悪い","Bad","Basics"],["暑い","Hot","Basics"],["寒い","Cold","Basics"],["美しい","Beautiful","Basics"],
  ["朝ごはん","Breakfast","Food"],["昼ごはん","Lunch","Food"],["晩ごはん","Dinner","Food"],["牛乳","Milk","Food"],["コーヒー","Coffee","Food"],["お茶","Tea","Food"],["ご飯","Rice","Food"],["鶏肉","Chicken","Food"],["果物","Fruit","Food"],["野菜","Vegetables","Food"],
  ["駅","Station","Travel"],["ホテル","Hotel","Travel"],["切符","Ticket","Travel"],["道","Street","Travel"],["左","Left","Travel"],["右","Right","Travel"],["まっすぐ","Straight ahead","Travel"],["トイレ","Bathroom","Travel"],["いくらですか？","How much does it cost?","Travel"],["助けが必要です","I need help","Travel"]
 ]
};
for (const lang of Object.keys(extraWords)) {
  const existing = new Set(dictionary[lang].map(item => item.word.toLowerCase()));
  extraWords[lang].forEach(([word, meaning, category]) => {
    const cleanWord = word.trim();
    if (!existing.has(cleanWord.toLowerCase())) dictionary[lang].push({word:cleanWord, meaning, category, say:cleanWord});
  });
}

const phraseBank = {
 Spanish: [["How are you?","¿Cómo estás?"],["What is your name?","¿Cómo te llamas?"],["My name is...","Me llamo..."],["Where is the bathroom?","¿Dónde está el baño?"],["I don't understand","No entiendo"],["Can you help me?","¿Puedes ayudarme?"],["I love you","Te quiero"],["Good night","Buenas noches"],["See you tomorrow","Hasta mañana"],["How much does it cost?","¿Cuánto cuesta?"]],
 French: [["How are you?","Comment ça va ?"],["What is your name?","Comment tu t'appelles ?"],["My name is...","Je m'appelle..."],["Where is the bathroom?","Où sont les toilettes ?"],["I don't understand","Je ne comprends pas"],["Can you help me?","Pouvez-vous m'aider ?"],["I love you","Je t'aime"],["Good night","Bonne nuit"],["See you tomorrow","À demain"],["How much does it cost?","Combien ça coûte ?"]],
 German: [["How are you?","Wie geht es dir?"],["What is your name?","Wie heißt du?"],["My name is...","Ich heiße..."],["Where is the bathroom?","Wo ist die Toilette?"],["I don't understand","Ich verstehe nicht"],["Can you help me?","Kannst du mir helfen?"],["I love you","Ich liebe dich"],["Good night","Gute Nacht"],["See you tomorrow","Bis morgen"],["How much does it cost?","Wie viel kostet das?"]],
 Japanese: [["How are you?","元気ですか？"],["What is your name?","お名前は何ですか？"],["My name is...","私の名前は…です"],["Where is the bathroom?","トイレはどこですか？"],["I don't understand","わかりません"],["Can you help me?","手伝ってくれますか？"],["I love you","愛しています"],["Good night","おやすみなさい"],["See you tomorrow","また明日"],["How much does it cost?","いくらですか？"]]
};
// Easy pronunciation guides written with familiar English letters. These are learner-friendly approximations.
const pronunciationGuides = {
 French: {
  "Comment ça va ?":"koh-mahn sah vah",
  "Comment tu t'appelles ?":"koh-mahn ty tah-pell",
  "Je m'appelle...":"zhuh mah-pell",
  "Où sont les toilettes ?":"oo sohn lay twah-let",
  "Je ne comprends pas":"zhuh nuh kohm-prahn pah",
  "Pouvez-vous m'aider ?":"poo-vay voo meh-day",
  "Je t'aime":"zhuh tem",
  "Bonne nuit":"bun nwee",
  "À demain":"ah duh-man",
  "Combien ça coûte ?":"kohm-byen sah koot"
 }
};

const phrases = {
 Spanish:["Yo como una manzana.","Por favor, agua.","¿Cómo estás?"],
 French:["Je mange une pomme.","De l'eau, s'il vous plaît.","Comment allez-vous ?"],
 German:["Ich esse einen Apfel.","Wasser, bitte.","Wie geht es dir?"],
 Japanese:["私はりんごを食べます。","水をお願いします。","お元気ですか？"]
};
const $ = s => document.querySelector(s);
let language = "Spanish", quizQuestions=[], qIndex=0, score=0, answered=false;
let progress = JSON.parse(localStorage.getItem("lingobloom-progress") || '{"learned":[],"attempts":0,"correct":0,"streak":1}');
function save(){localStorage.setItem("lingobloom-progress",JSON.stringify(progress));updateStats();}
function updateStats(){
 $("#words-stat").textContent=progress.learned.length;
 $("#streak-stat").textContent=progress.streak;
 $("#side-streak").textContent=progress.streak+" day streak";
 $("#accuracy-stat").textContent=progress.attempts?Math.round(progress.correct/progress.attempts*100)+"%":"0%";
}
function showToast(msg){let t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800);}
function speak(text){
 if(!("speechSynthesis" in window)){showToast("Speech is not supported in this browser.");return;}
 const utterance=new SpeechSynthesisUtterance(text);
 utterance.lang={Spanish:"es-ES",French:"fr-FR",German:"de-DE",Japanese:"ja-JP"}[language];
 speechSynthesis.cancel();speechSynthesis.speak(utterance);
}
let dailyMode = false;
function getVisibleWords(){
 const filter = $("#category-filter").value;
 let words = dictionary[language].filter(w => filter === "All" || w.category === filter);
 if (dailyMode) {
   const dayNumber = Math.floor(Date.now() / 86400000);
   const startAt = (dayNumber * 7) % words.length;
   words = Array.from({length:Math.min(10, words.length)}, (_, i) => words[(startAt + i) % words.length]);
 }
 const query = $("#word-search").value.trim().toLocaleLowerCase();
 if (query) words = words.filter(w => w.word.toLocaleLowerCase().includes(query) || w.meaning.toLocaleLowerCase().includes(query));
 return words;
}
function renderWords(){
 const words = getVisibleWords();
 const grid = $("#word-grid");
 if (!words.length) {
   grid.innerHTML = '<div class="empty-state"><b>No exact match found.</b><p>Try another spelling or search an English meaning such as “water”, “hello” or “thank you”.</p></div>';
   return;
 }
 grid.innerHTML = words.map((w,i)=>`<article class="word-card"><div><div class="word-top"><span class="word-category">${w.category.toUpperCase()}</span><span>✦</span></div><h4>${w.word}</h4><div class="word-translation">${w.meaning}</div></div><div class="word-actions"><button class="reveal-btn" data-word="${encodeURIComponent(w.word)}">${progress.learned.includes(language+":"+w.word)?"✓ Learned":"Mark as learned"}</button><button class="speak-btn" data-say="${encodeURIComponent(w.say)}">🔊 Listen</button></div></article>`).join("");
 grid.querySelectorAll(".reveal-btn").forEach(btn=>btn.onclick=()=>{const word=decodeURIComponent(btn.dataset.word);if(!progress.learned.includes(language+":"+word)){progress.learned.push(language+":"+word);save();}btn.textContent="✓ Learned";btn.disabled=true;showToast("Great work! Word saved.");});
 grid.querySelectorAll(".speak-btn").forEach(btn=>btn.onclick=()=>speak(decodeURIComponent(btn.dataset.say)));
}
let translationRequestId = 0;
let searchTimer = null;
function escapeHTML(value){return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function makePronunciation(text, lang){
 const known = pronunciationGuides[lang]?.[text];
 if (known) return known;
 // Friendly, approximate English-letter reading for searched translations.
 if (lang === "French") {
   return text.toLowerCase()
    .replace(/eau/g,"oh").replace(/oi/g,"wah").replace(/ou/g,"oo")
    .replace(/ai|ei/g,"eh").replace(/au/g,"oh").replace(/ch/g,"sh")
    .replace(/gn/g,"ny").replace(/j/g,"zh").replace(/ç/g,"s")
    .replace(/qu/g,"k").replace(/ph/g,"f").replace(/tion\b/g,"syon")
    .replace(/([bcdfghjklmnpqrstvwxz])s?\b/g,"$1");
 }
 if (lang === "Spanish") return text.toLowerCase().replace(/ll/g,"y").replace(/ñ/g,"ny").replace(/j/g,"h").replace(/v/g,"b");
 if (lang === "German") return text.toLowerCase().replace(/sch/g,"sh").replace(/ tsch/g," ch").replace(/w/g,"v").replace(/z/g,"ts").replace(/ü/g,"ue").replace(/ö/g,"oe").replace(/ä/g,"ae").replace(/ß/g,"ss");
 if (lang === "Japanese") {
   const kana = {"あ":"a","い":"i","う":"u","え":"e","お":"o","か":"ka","き":"ki","く":"ku","け":"ke","こ":"ko","さ":"sa","し":"shi","す":"su","せ":"se","そ":"so","た":"ta","ち":"chi","つ":"tsu","て":"te","と":"to","な":"na","に":"ni","ぬ":"nu","ね":"ne","の":"no","は":"ha","ひ":"hi","ふ":"fu","へ":"he","ほ":"ho","ま":"ma","み":"mi","む":"mu","め":"me","も":"mo","や":"ya","ゆ":"yu","よ":"yo","ら":"ra","り":"ri","る":"ru","れ":"re","ろ":"ro","わ":"wa","を":"o","ん":"n","が":"ga","ぎ":"gi","ぐ":"gu","げ":"ge","ご":"go","ざ":"za","じ":"ji","ず":"zu","ぜ":"ze","ぞ":"zo","だ":"da","ぢ":"ji","づ":"zu","で":"de","ど":"do","ば":"ba","び":"bi","ぶ":"bu","べ":"be","ぼ":"bo","ぱ":"pa","ぴ":"pi","ぷ":"pu","ぺ":"pe","ぽ":"po","ー":"-","、":",","。":"."};
   return [...text].map(ch=>kana[ch] || ch).join("");
 }
 return text;
}
function showTranslationCard(english, translated, sourceLabel="ONLINE TRANSLATION"){
 const grid = $("#word-grid");
 const pronunciation = makePronunciation(translated, language);
 grid.innerHTML = `<article class="translation-result"><span class="category-tag">${sourceLabel} · ${language.toUpperCase()}</span><h3>${escapeHTML(translated)}</h3><p class="pronunciation-guide"><strong>Pronunciation (English letters):</strong> ${escapeHTML(pronunciation)} <small>(approximate)</small></p><p><strong>English:</strong> ${escapeHTML(english)}</p><button class="listen-translation">🔊 Listen to translation</button></article>`;
 grid.querySelector(".listen-translation").onclick=()=>speak(translated);
}
async function searchTranslations(){
 const query = $("#word-search").value.trim();
 const grid = $("#word-grid");
 const requestId = ++translationRequestId;
 if (!query) { renderWords(); return; }
 const normalized = query.toLocaleLowerCase();
 const phraseMatch = phraseBank[language].find(([english, translated]) => english.toLocaleLowerCase() === normalized || translated.toLocaleLowerCase() === normalized);
 if (phraseMatch) { showTranslationCard(phraseMatch[0], phraseMatch[1], "PHRASE TRANSLATION"); return; }
 const vocabMatch = dictionary[language].find(item => item.word.toLocaleLowerCase() === normalized || item.meaning.toLocaleLowerCase() === normalized);
 if (vocabMatch) { showTranslationCard(vocabMatch.meaning, vocabMatch.word, "VOCABULARY TRANSLATION"); return; }
 grid.innerHTML = '<div class="empty-state"><b>Searching for your translation…</b><p>New words and sentences are translated online.</p></div>';
 const langCode = {Spanish:"es",French:"fr",German:"de",Japanese:"ja"}[language];
 try {
   const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(query)}&langpair=en|${langCode}`;
   const response = await fetch(url);
   if (!response.ok) throw new Error("Translation service unavailable");
   const data = await response.json();
   const translated = data?.responseData?.translatedText;
   if (requestId !== translationRequestId) return;
   if (!translated || data.responseStatus !== 200 || translated.toLowerCase() === query.toLowerCase()) throw new Error("No translation found");
   showTranslationCard(query, translated, "ONLINE TRANSLATION");
 } catch (error) {
   if (requestId !== translationRequestId) return;
   grid.innerHTML = '<div class="empty-state"><b>Translation not available right now.</b><p>Check your internet connection or try another word or sentence. Saved vocabulary still works offline.</p></div>';
 }
}
function startVoiceSearch(){
 const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
 if (!Recognition) { showToast("Voice search is not supported in this browser. Try Chrome."); return; }
 const recognition = new Recognition();
 recognition.lang = "en-IN";
 recognition.interimResults = false;
 recognition.maxAlternatives = 1;
 $("#mic-search").classList.add("listening");
 showToast("Listening… speak a word or phrase");
 recognition.onresult = event => { $("#word-search").value = event.results[0][0].transcript; dailyMode=false; $("#daily-banner").classList.add("hidden"); searchTranslations(); };
 recognition.onerror = () => showToast("Couldn't hear that. Please try again.");
 recognition.onend = () => $("#mic-search").classList.remove("listening");
 recognition.start();
}
function openDailyLesson(){
 dailyMode=true; $("#word-search").value=""; $("#category-filter").value="All";
 $("#daily-banner").classList.remove("hidden");
 setPage("vocabulary"); renderWords();
}

function setPage(page){
 document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
 $("#"+page+"-page").classList.remove("hidden");
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
 $("#page-title").innerHTML=({home:'Good day! <span>Ready to grow?</span>',vocabulary:'Your word bank <span>starts here.</span>',grammar:'Make sentences <span>with confidence.</span>',quiz:'Practice makes <span>progress.</span>'})[page];
 if(page==="vocabulary")renderWords();
 if(page==="grammar"){$("#grammar-example").textContent=phrases[language][0];$("#please-example").textContent=phrases[language][1];$("#question-example").textContent=phrases[language][2];}
}
document.querySelectorAll(".nav-item").forEach(b=>b.onclick=()=>setPage(b.dataset.page));
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>setPage(b.dataset.go));
$("#language-select").onchange=e=>{language=e.target.value;dailyMode=false;$("#daily-banner").classList.add("hidden");renderWords();setPage(document.querySelector(".nav-item.active").dataset.page);showToast("Learning language changed to "+language);};
$("#category-filter").onchange=()=>{dailyMode=false;$("#daily-banner").classList.add("hidden");renderWords();};
$("#word-search").oninput=()=>{dailyMode=false;$("#daily-banner").classList.add("hidden");clearTimeout(searchTimer);searchTimer=setTimeout(searchTranslations,350);};
$("#clear-search").onclick=()=>{$("#word-search").value="";dailyMode=false;$("#daily-banner").classList.add("hidden");renderWords();};
$("#mic-search").onclick=startVoiceSearch;
$("#start-lesson").onclick=openDailyLesson;
const quizPool=[
 {q:"What does “Hola” mean?",a:["Goodbye","Hello","Please","Water"],correct:"Hello",lang:"Spanish"},
 {q:"What does “Merci” mean?",a:["Thank you","Good night","Friend","Yes"],correct:"Thank you",lang:"French"},
 {q:"What does “Wasser” mean?",a:["Bread","Apple","Water","Airport"],correct:"Water",lang:"German"},
 {q:"What does “ありがとう” mean?",a:["Hello","Thank you","Goodbye","No"],correct:"Thank you",lang:"Japanese"},
 {q:"Which word means “Please” in Spanish?",a:["Adiós","Agua","Por favor","Amigo"],correct:"Por favor",lang:"Spanish"},
 {q:"What does “Oui” mean?",a:["No","Yes","Please","Where"],correct:"Yes",lang:"French"},
 {q:"What does “Brot” mean?",a:["Water","Friend","Bread","Apple"],correct:"Bread",lang:"German"},
 {q:"What does “こんにちは” mean?",a:["Hello","Thank you","Airport","Goodbye"],correct:"Hello",lang:"Japanese"}
];
function startQuiz(){quizQuestions=quizPool.filter(q=>q.lang===language);if(quizQuestions.length<5)quizQuestions=quizPool.slice(0,5);quizQuestions=quizQuestions.sort(()=>Math.random()-.5).slice(0,5);qIndex=0;score=0;renderQuestion();}
function renderQuestion(){
 answered=false;const q=quizQuestions[qIndex];
 $("#quiz-content").innerHTML=`<div class="question-count">QUESTION ${qIndex+1} OF ${quizQuestions.length}</div><div class="question-text">${q.q}</div><div class="answers">${q.a.map(a=>`<button class="answer-btn">${a}</button>`).join("")}</div><p id="feedback" aria-live="polite"></p><button id="next-question" class="next-btn" style="display:none">${qIndex===quizQuestions.length-1?"See results":"Next question →"}</button>`;
 document.querySelectorAll(".answer-btn").forEach(btn=>btn.onclick=()=>{if(answered)return;answered=true;const correct=btn.textContent===q.correct;progress.attempts++;if(correct){score++;progress.correct++;btn.classList.add("correct");$("#feedback").textContent="Correct! Well done ✨";}else{btn.classList.add("wrong");$("#feedback").textContent="Not quite. Correct answer: "+q.correct;document.querySelectorAll(".answer-btn").forEach(b=>{if(b.textContent===q.correct)b.classList.add("correct");});}document.querySelectorAll(".answer-btn").forEach(b=>b.disabled=true);save();$("#next-question").style.display="inline-block";});
 $("#next-question").onclick=()=>{qIndex++;if(qIndex<quizQuestions.length)renderQuestion();else showResults();};
}
function showResults(){
 const pct=Math.round(score/quizQuestions.length*100);
 $("#quiz-content").innerHTML=`<div class="quiz-start-icon">🏆</div><div class="result-score">${score}/${quizQuestions.length}</div><h4>${pct>=80?"Amazing work!":pct>=60?"Good effort!":"Keep practising!"}</h4><p>You scored ${pct}% on this quiz. Every practice session helps you improve.</p><button class="primary-btn" id="retry-quiz">Try again →</button>`;
 $("#retry-quiz").onclick=startQuiz;
}
$("#begin-quiz").onclick=startQuiz;
updateStats();
