const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const characterGrid = document.getElementById("characterGrid");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const restartQuiz = document.getElementById("restartQuiz");

const savedTheme = localStorage.getItem("idolmaster-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("idolmaster-theme", isDark ? "dark" : "light");
});

const characters = [
  {
    name: "Haruka Amami",
    unit: "765PRO Allstars",
    icon: "🎀",
    desc: "A imagem clássica da idol esforçada: gentil, otimista e sempre tentando unir todos ao redor."
  },
  {
    name: "Chihaya Kisaragi",
    unit: "765PRO Allstars",
    icon: "🎙️",
    desc: "Focada em canto, emoção e superação. Uma das figuras mais dramáticas e musicais da franquia."
  },
  {
    name: "Takane Shijou",
    unit: "765PRO Allstars",
    icon: "🌙",
    desc: "Elegante, misteriosa e quase lunar. Mistura aura nobre, presença serena e charme enigmático."
  },
  {
    name: "Uzuki Shimamura",
    unit: "Cinderella Girls",
    icon: "🌸",
    desc: "Doçura, esforço e esperança. Representa a idol comum que brilha pela persistência."
  },
  {
    name: "Mika Jougasaki",
    unit: "Cinderella Girls",
    icon: "💖",
    desc: "Carisma gyaru, energia de palco e coração afetuoso por trás do visual chamativo."
  },
  {
    name: "Mirai Kasuga",
    unit: "Million Live!",
    icon: "⭐",
    desc: "Energia pura, entusiasmo e aquela sensação de começo brilhante no teatro da 765PRO."
  },
  {
    name: "Teru Tendo",
    unit: "SideM",
    icon: "🔥",
    desc: "Ex-advogado que vira idol. Carrega justiça, liderança e vontade de proteger sorrisos."
  },
  {
    name: "Mano Sakuragi",
    unit: "Shiny Colors",
    icon: "🕊️",
    desc: "Suave, delicada e acolhedora. Sua força aparece no cuidado e no crescimento silencioso."
  },
  {
    name: "Temari Tsukimura",
    unit: "Gakuen iDOLM@STER",
    icon: "💎",
    desc: "Presença intensa, talento moderno e uma aura de rivalidade escolar cheia de ambição."
  }
];

function renderCharacters() {
  characterGrid.innerHTML = characters
    .map((character) => `
      <article class="character-card">
        <div class="character-avatar" aria-hidden="true">${character.icon}</div>
        <div class="character-content">
          <h3>${character.name}</h3>
          <span>${character.unit}</span>
          <p>${character.desc}</p>
        </div>
      </article>
    `)
    .join("");
}

renderCharacters();

const quiz = [
  {
    question: "No palco, você prefere ser lembrado por quê?",
    answers: [
      { text: "Por emocionar todo mundo com uma canção", type: "vocal" },
      { text: "Por levantar a energia da plateia", type: "center" },
      { text: "Por uma presença misteriosa e inesquecível", type: "cool" }
    ]
  },
  {
    question: "Qual cenário combina mais com sua performance?",
    answers: [
      { text: "Um palco clássico cheio de luzes", type: "center" },
      { text: "Uma noite estrelada e elegante", type: "cool" },
      { text: "Um teatro íntimo com foco na voz", type: "vocal" }
    ]
  },
  {
    question: "Como você lidaria com uma apresentação difícil?",
    answers: [
      { text: "Treinaria até sentir segurança", type: "vocal" },
      { text: "Sorriria e tentaria animar todos", type: "center" },
      { text: "Respiraria fundo e manteria a postura", type: "cool" }
    ]
  },
  {
    question: "Escolha uma palavra-chave:",
    answers: [
      { text: "Esperança", type: "center" },
      { text: "Voz", type: "vocal" },
      { text: "Mistério", type: "cool" }
    ]
  }
];

const results = {
  center: {
    title: "Center Idol",
    text: "Você combina com a idol que une o grupo: calorosa, esforçada e capaz de transformar insegurança em brilho. Vibe Haruka, Uzuki e Mirai."
  },
  vocal: {
    title: "Vocal Idol",
    text: "Sua força está na emoção. Você combina com idols que carregam profundidade, sensibilidade e uma voz que parece contar uma história. Vibe Chihaya."
  },
  cool: {
    title: "Cool & Mysterious Idol",
    text: "Você tem uma aura mais reservada e marcante. Seu brilho não grita: ele aparece como lua cheia no palco. Vibe Takane e Shiny Colors."
  }
};

let currentQuestion = 0;
let score = {
  center: 0,
  vocal: 0,
  cool: 0
};

function showQuestion() {
  const item = quiz[currentQuestion];
  questionEl.textContent = item.question;
  answersEl.innerHTML = "";

  item.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = answer.text;
    button.addEventListener("click", () => selectAnswer(answer.type));
    answersEl.appendChild(button);
  });
}

function selectAnswer(type) {
  score[type] += 1;
  currentQuestion += 1;

  if (currentQuestion < quiz.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const finalType = Object.keys(score).sort((a, b) => score[b] - score[a])[0];
  const result = results[finalType];

  questionEl.innerHTML = `Resultado: <span>${result.title}</span>`;
  answersEl.innerHTML = `<p class="question">${result.text}</p>`;
  restartQuiz.classList.remove("hidden");
}

restartQuiz.addEventListener("click", () => {
  currentQuestion = 0;
  score = {
    center: 0,
    vocal: 0,
    cool: 0
  };
  restartQuiz.classList.add("hidden");
  showQuestion();
});

showQuestion();
