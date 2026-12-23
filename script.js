// Each word has translations in all supported languages.
const words = [
  { category: "Greetings", translations: {
    English: "Hello", Gujarati: "નમસ્તે", Hindi: "नमस्ते",
    Spanish: "Hola", French: "Bonjour", German: "Hallo", Japanese: "こんにちは"
  }},
  { category: "Greetings", translations: {
    English: "Thank you", Gujarati: "આભાર", Hindi: "धन्यवाद",
    Spanish: "Gracias", French: "Merci", German: "Danke", Japanese: "ありがとう"
  }},
  { category: "Greetings", translations: {
    English: "Goodbye", Gujarati: "આવજો", Hindi: "अलविदा",
    Spanish: "Adiós", French: "Au revoir", German: "Tschüss", Japanese: "さようなら"
  }},
  { category: "Food", translations: {
    English: "Water", Gujarati: "પાણી", Hindi: "पानी",
    Spanish: "Agua", French: "Eau", German: "Wasser", Japanese: "水"
  }},
  { category: "Food", translations: {
    English: "Apple", Gujarati: "સફરજન", Hindi: "सेब",
    Spanish: "Manzana", French: "Pomme", German: "Apfel", Japanese: "りんご"
  }},
  { category: "Food", translations: {
    English: "Bread", Gujarati: "રોટલી", Hindi: "रोटी",
    Spanish: "Pan", French: "Pain", German: "Brot", Japanese: "パン"
  }},
  { category: "Travel", translations: {
    English: "Where?", Gujarati: "ક્યાં?", Hindi: "कहाँ?",
    Spanish: "¿Dónde?", French: "Où ?", German: "Wo?", Japanese: "どこ？"
  }},
  { category: "Travel", translations: {
    English: "Airport", Gujarati: "વિમાનમથક", Hindi: "हवाई अड्डा",
    Spanish: "Aeropuerto", French: "Aéroport", German: "Flughafen", Japanese: "空港"
  }},
  { category: "Basics", translations: {
    English: "Yes", Gujarati: "હા", Hindi: "हाँ",
    Spanish: "Sí", French: "Oui", German: "Ja", Japanese: "はい"
  }},
  { category: "Basics", translations: {
    English: "No", Gujarati: "ના", Hindi: "नहीं",
    Spanish: "No", French: "Non", German: "Nein", Japanese: "いいえ"
  }},
  { category: "Basics", translations: {
    English: "Friend", Gujarati: "મિત્ર", Hindi: "दोस्त",
    Spanish: "Amigo", French: "Ami", German: "Freund", Japanese: "友達"
  }}
];

const speechCodes = {
  English: "en-US", Gujarati: "gu-IN", Hindi: "hi-IN",
  Spanish: "es-ES", French: "fr-FR", German: "de-DE", Japanese: "ja-JP"
};

let learned = JSON.parse(localStorage.getItem("learnedWords") || "[]");
let quizIndex = 0;
let quizScore = 0;
let quizWords = [];

function getNativeLanguage() {
  return document.getElementById("nativeLanguage").value;
}
function getLearnLanguage() {
  return document.getElementById("learnLanguage").value;
}

function showPage(pageName) {
  const pages = document.getElementsByClassName("page");
  for (let page of pages) page.classList.add("hidden");
  document.getElementById(pageName).classList.remove("hidden");
  if (pageName === "vocabulary") showWords();
}

function showWords() {
  const native = getNativeLanguage();
  const learning = getLearnLanguage();
  const category = document.getElementById("category").value;
  const list = document.getElementById("wordList");
  list.innerHTML = "";

  words.forEach((item, index) => {
    if (category !== "All" && item.category !== category) return;

    const learnedAlready = learned.includes(index);
    const card = document.createElement("div");
    card.className = "word-card";
    card.innerHTML = `
      <small>${item.category}</small>
      <h3>${item.translations[learning]}</h3>
      <p>Meaning: ${item.translations[native]}</p>
      <button onclick="listenWord(${index})">🔊 Listen</button>
      <button onclick="markLearned(${index})">${learnedAlready ? "✓ Learned" : "Mark learned"}</button>
    `;
    list.appendChild(card);
  });
}

function listenWord(index) {
  const word = words[index].translations[getLearnLanguage()];
  if (!("speechSynthesis" in window)) {
    alert("Speech is not supported in this browser.");
    return;
  }
  const speech = new SpeechSynthesisUtterance(word);
  speech.lang = speechCodes[getLearnLanguage()];
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

function markLearned(index) {
  if (!learned.includes(index)) {
    learned.push(index);
    localStorage.setItem("learnedWords", JSON.stringify(learned));
  }
  updateStats();
  showWords();
}

function updateStats() {
  document.getElementById("learnedCount").textContent = learned.length;
  document.getElementById("scoreCount").textContent =
    Number(localStorage.getItem("quizCorrect") || 0);
}

function startQuiz() {
  // Use the first five words for a simple practice test.
  quizWords = words.slice(0, 5);
  quizIndex = 0;
  quizScore = 0;
  showQuestion();
}

function showQuestion() {
  const native = getNativeLanguage();
  const learning = getLearnLanguage();
  const current = quizWords[quizIndex];
  const correctAnswer = current.translations[native];

  // Create three possible answers, including the correct one.
  let options = [correctAnswer];
  words.forEach(item => {
    const answer = item.translations[native];
    if (!options.includes(answer) && options.length < 3) options.push(answer);
  });
  options.sort(() => Math.random() - 0.5);

  let html = `<p>Question ${quizIndex + 1} of ${quizWords.length}</p>`;
  html += `<h3>What does "${current.translations[learning]}" mean?</h3>`;
  options.forEach(option => {
    html += `<button onclick="checkAnswer(this, '${option.replace(/'/g, "\\'")}', '${correctAnswer.replace(/'/g, "\\'")}')">${option}</button>`;
  });
  document.getElementById("quizBox").innerHTML = html;
}

function checkAnswer(button, answer, correctAnswer) {
  const buttons = document.querySelectorAll("#quizBox button");
  buttons.forEach(item => item.disabled = true);

  if (answer === correctAnswer) {
    quizScore++;
    button.style.background = "#b9efc9";
  } else {
    button.style.background = "#ffc8c8";
  }

  const next = document.createElement("button");
  next.textContent = quizIndex === quizWords.length - 1 ? "See Result" : "Next Question";
  next.className = "main-button";
  next.onclick = nextQuestion;
  document.getElementById("quizBox").appendChild(next);
}

function nextQuestion() {
  quizIndex++;
  if (quizIndex < quizWords.length) {
    showQuestion();
  } else {
    let oldScore = Number(localStorage.getItem("quizCorrect") || 0);
    localStorage.setItem("quizCorrect", oldScore + quizScore);
    document.getElementById("quizBox").innerHTML =
      `<h2>Your score: ${quizScore} / ${quizWords.length}</h2>
       <p>Great effort! Keep practising every day.</p>
       <button class="main-button" onclick="startQuiz()">Try Again</button>`;
    updateStats();
  }
}

document.getElementById("category").addEventListener("change", showWords);
document.getElementById("nativeLanguage").addEventListener("change", showWords);
document.getElementById("learnLanguage").addEventListener("change", showWords);

updateStats();
