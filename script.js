const categories = [
  {
    id: "geography",
    name: "Geography Galaxy",
    icon: "🌍",
    gradient: "linear-gradient(135deg, #4facfe, #00f2fe)",
    description: "Continents, capitals, landmarks, and natural wonders.",
    badges: ["world tour", "map master", "15 questions"],
    questions: [
      {
        question: "What is the capital city of France?",
        choices: ["Paris", "Lyon", "Marseille", "Nice"],
        answer: "Paris",
        fact: "Paris has been France’s capital since 987 CE and is nicknamed the “City of Light.”",
      },
      {
        question: "Which country’s flag has a red circle on a white background?",
        choices: ["Japan", "Canada", "Switzerland", "Bangladesh"],
        answer: "Japan",
        fact: "Japan’s flag is called the Nisshōki, symbolizing the rising sun that inspired the country’s nickname.",
      },
      {
        question: "The Nile River flows through which continent?",
        choices: ["Africa", "Asia", "South America", "Europe"],
        answer: "Africa",
        fact: "Stretching over 6,650 km, the Nile crosses 11 African countries before reaching the Mediterranean Sea.",
      },
      {
        question: "What is the largest ocean on Earth?",
        choices: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"],
        answer: "Pacific Ocean",
        fact: "Covering about one-third of Earth’s surface, the Pacific is larger than all dry land combined.",
      },
      {
        question: "Which country is home to the Great Wall?",
        choices: ["China", "India", "Japan", "Mongolia"],
        answer: "China",
        fact: "Building the Great Wall took more than 2,000 years and stretches over 13,000 miles of northern China.",
      },
      {
        question: "On which continent is Australia located?",
        choices: ["Australia", "Europe", "Asia", "South America"],
        answer: "Australia",
        fact: "Australia is both a country and the smallest continent, surrounded by the Indian and Pacific Oceans.",
      },
      {
        question: "What is the capital of Japan?",
        choices: ["Tokyo", "Kyoto", "Osaka", "Hiroshima"],
        answer: "Tokyo",
        fact: "Tokyo is one of the most populated metropolitan areas in the world with over 37 million residents.",
      },
      {
        question: "What is the coldest continent on Earth?",
        choices: ["Antarctica", "Europe", "Asia", "North America"],
        answer: "Antarctica",
        fact: "Antarctica holds the record for the lowest temperature ever recorded: -128.6°F (-89.2°C).",
      },
      {
        question: "Which country’s flag has red and white stripes with stars?",
        choices: ["United States", "United Kingdom", "Australia", "France"],
        answer: "United States",
        fact: "The U.S. flag has 13 stripes for the original colonies and 50 stars for today’s states.",
      },
      {
        question: "In which country is the Amazon Rainforest primarily located?",
        choices: ["Brazil", "Peru", "Colombia", "Bolivia"],
        answer: "Brazil",
        fact: "About 60% of the Amazon lies within Brazil, providing 20% of the world’s oxygen supply.",
      },
      {
        question: "Which continent was historically nicknamed the “Dark Continent”?",
        choices: ["Africa", "Asia", "Australia", "Europe"],
        answer: "Africa",
        fact: "European explorers used the nickname because much of Africa was unmapped to them in the 19th century.",
      },
      {
        question: "What is the tallest mountain in the world?",
        choices: ["Mount Everest", "K2", "Kangchenjunga", "Lhotse"],
        answer: "Mount Everest",
        fact: "Mount Everest reaches 29,032 feet (8,849 m) above sea level in the Himalayas along the Nepal-Tibet border.",
      },
      {
        question: "What is the largest hot desert on Earth?",
        choices: ["Sahara Desert", "Arabian Desert", "Gobi Desert", "Great Victoria Desert"],
        answer: "Sahara Desert",
        fact: "The Sahara spans 3.6 million square miles, covering much of North Africa.",
      },
      {
        question: "Which country’s capital city is London?",
        choices: ["United Kingdom", "United States", "Canada", "Australia"],
        answer: "United Kingdom",
        fact: "London began as the Roman settlement Londinium nearly 2,000 years ago.",
      },
      {
        question: "What is the main language spoken in Brazil?",
        choices: ["Portuguese", "Spanish", "English", "French"],
        answer: "Portuguese",
        fact: "Brazil is the largest Portuguese-speaking country in the world due to its colonial history.",
      },
    ],
  },
  {
    id: "history",
    name: "History Legends",
    icon: "🏰",
    gradient: "linear-gradient(135deg, #f83600, #f9d423)",
    description: "Empires, inventions, revolutions, and remarkable people.",
    badges: ["timeline", "leaders", "15 questions"],
    questions: [
      {
        question: "Who was the first President of the United States?",
        choices: ["George Washington", "Thomas Jefferson", "John Adams", "Benjamin Franklin"],
        answer: "George Washington",
        fact: "Washington was unanimously elected and served two terms from 1789 to 1797.",
      },
      {
        question: "In what year did World War II end?",
        choices: ["1945", "1939", "1942", "1950"],
        answer: "1945",
        fact: "World War II ended after Germany surrendered in May 1945 and Japan surrendered in September 1945.",
      },
      {
        question: "Which ancient wonder was located in Egypt?",
        choices: ["Great Pyramid of Giza", "Hanging Gardens of Babylon", "Colossus of Rhodes", "Temple of Artemis"],
        answer: "Great Pyramid of Giza",
        fact: "It’s the only ancient wonder still standing and was built around 2560 BCE.",
      },
      {
        question: "Who is credited with reaching the Americas in 1492?",
        choices: ["Christopher Columbus", "Marco Polo", "Ferdinand Magellan", "Vasco da Gama"],
        answer: "Christopher Columbus",
        fact: "Columbus sailed under the Spanish flag and landed in the Bahamas in October 1492.",
      },
      {
        question: "Which French heroine was known as the 'Maid of Orléans'?",
        choices: ["Joan of Arc", "Marie Curie", "Eleanor of Aquitaine", "Catherine de' Medici"],
        answer: "Joan of Arc",
        fact: "Joan claimed divine guidance, helped France win key battles, and was canonized a saint in 1920.",
      },
      {
        question: "Which document signed in 1215 limited the power of English kings?",
        choices: ["Magna Carta", "Bill of Rights", "Petition of Right", "Domesday Book"],
        answer: "Magna Carta",
        fact: "Magna Carta, signed by King John, is considered a cornerstone of constitutional law.",
      },
      {
        question: "Which empire built the mountain city of Machu Picchu?",
        choices: ["Inca Empire", "Aztec Empire", "Maya Empire", "Roman Empire"],
        answer: "Inca Empire",
        fact: "Machu Picchu was built around 1450 in the Andes and rediscovered by Hiram Bingham in 1911.",
      },
      {
        question: "Which Italian city is often called the birthplace of the Renaissance?",
        choices: ["Florence", "Rome", "Venice", "Milan"],
        answer: "Florence",
        fact: "Florence fostered artists like Leonardo da Vinci and Michelangelo thanks to the Medici family’s patronage.",
      },
      {
        question: "What was the name of the ship that carried the Pilgrims in 1620?",
        choices: ["Mayflower", "Santa Maria", "Beagle", "Endeavour"],
        answer: "Mayflower",
        fact: "The Mayflower carried about 102 passengers to present-day Massachusetts, leading to Plymouth Colony.",
      },
      {
        question: "Who invented the movable-type printing press in Europe?",
        choices: ["Johannes Gutenberg", "Isaac Newton", "Galileo Galilei", "Leonardo da Vinci"],
        answer: "Johannes Gutenberg",
        fact: "Gutenberg’s press revolutionized mass communication in the 1450s, spreading knowledge rapidly.",
      },
      {
        question: "Which American civil rights leader delivered the “I Have a Dream” speech?",
        choices: ["Martin Luther King Jr.", "Malcolm X", "Rosa Parks", "Frederick Douglass"],
        answer: "Martin Luther King Jr.",
        fact: "King delivered the speech in Washington, D.C., during the 1963 March for Jobs and Freedom.",
      },
      {
        question: "Which country was the birthplace of the Industrial Revolution?",
        choices: ["Great Britain", "Germany", "United States", "France"],
        answer: "Great Britain",
        fact: "Britain’s coal, iron, and textile innovations in the late 1700s sparked the Industrial Revolution.",
      },
      {
        question: "Which war ended with the Treaty of Versailles?",
        choices: ["World War I", "World War II", "Napoleonic Wars", "Franco-Prussian War"],
        answer: "World War I",
        fact: "Signed in 1919, the Treaty of Versailles imposed heavy reparations on Germany.",
      },
      {
        question: "Who was the first human to travel into space?",
        choices: ["Yuri Gagarin", "Neil Armstrong", "Valentina Tereshkova", "Alan Shepard"],
        answer: "Yuri Gagarin",
        fact: "On April 12, 1961, Soviet cosmonaut Yuri Gagarin orbited Earth aboard Vostok 1.",
      },
      {
        question: "Which Egyptian queen formed alliances with Julius Caesar and Mark Antony?",
        choices: ["Cleopatra VII", "Nefertiti", "Hatshepsut", "Sobekneferu"],
        answer: "Cleopatra VII",
        fact: "Cleopatra ruled Egypt for 21 years and was the last active pharaoh of the Ptolemaic dynasty.",
      },
      {
        question: "In what year did the Berlin Wall fall?",
        choices: ["1989", "1971", "1991", "1961"],
        answer: "1989",
        fact: "The Berlin Wall fell on November 9, 1989, signaling the approaching end of the Cold War.",
      },
      {
        question: "Which Viking explorer is credited with reaching North America around the year 1000?",
        choices: ["Leif Erikson", "Erik the Red", "Harald Bluetooth", "Ragnar Lodbrok"],
        answer: "Leif Erikson",
        fact: "Erikson landed in a place he called Vinland, believed to be part of modern-day Canada.",
      },
      {
        question: "Who painted the Mona Lisa?",
        choices: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Sandro Botticelli"],
        answer: "Leonardo da Vinci",
        fact: "The Mona Lisa has been on display at the Louvre in Paris since 1797 and is protected behind bulletproof glass.",
      },
      {
        question: "Which ancient civilization built the Parthenon?",
        choices: ["Ancient Greeks", "Romans", "Persians", "Egyptians"],
        answer: "Ancient Greeks",
        fact: "Completed in 432 BCE, the Parthenon in Athens honored the goddess Athena.",
      },
      {
        question: "Which U.S. document begins with the words “We the People”?",
        choices: ["The Constitution", "The Declaration of Independence", "The Bill of Rights", "The Articles of Confederation"],
        answer: "The Constitution",
        fact: "The U.S. Constitution was signed in 1787 and is the supreme law of the United States.",
      },
    ],
  },
  {
    id: "math",
    name: "Math Mission",
    icon: "➗",
    gradient: "linear-gradient(135deg, #ff758c, #ff7eb3)",
    description: "Numbers, patterns, geometry, and clever calculations.",
    badges: ["logic", "problem solving", "15 questions"],
    questions: [
      {
        question: "What is 8 + 7?",
        choices: ["15", "14", "16", "13"],
        answer: "15",
        fact: "Adding turns two groups into one larger group, a core arithmetic skill.",
      },
      {
        question: "What is 9 × 6?",
        choices: ["54", "45", "63", "48"],
        answer: "54",
        fact: "The 9 times table has a pattern: the digits of the answers add up to 9.",
      },
      {
        question: "What is the square root of 81?",
        choices: ["9", "8", "7", "6"],
        answer: "9",
        fact: "Square roots undo squaring: 9 × 9 = 81, so √81 = 9.",
      },
      {
        question: "What is π rounded to two decimal places?",
        choices: ["3.14", "3.10", "3.12", "3.16"],
        answer: "3.14",
        fact: "Pi is the ratio of a circle’s circumference to its diameter and is an irrational number.",
      },
      {
        question: "A rectangle is 5 units long and 3 units wide. What is its perimeter?",
        choices: ["16 units", "15 units", "18 units", "20 units"],
        answer: "16 units",
        fact: "Perimeter is the total distance around a shape, so 5+5+3+3 = 16.",
      },
      {
        question: "What is 12 ÷ 4?",
        choices: ["3", "4", "6", "2"],
        answer: "3",
        fact: "Division tells how many equal groups can be made from a whole.",
      },
      {
        question: "What is 15% of 200?",
        choices: ["30", "25", "20", "35"],
        answer: "30",
        fact: "Fifteen percent is 0.15; multiplying 200 by 0.15 gives 30.",
      },
      {
        question: "What is 7 squared (7²)?",
        choices: ["49", "42", "56", "35"],
        answer: "49",
        fact: "Squaring a number means multiplying it by itself: 7 × 7 = 49.",
      },
      {
        question: "What is the next prime number after 13?",
        choices: ["17", "15", "19", "21"],
        answer: "17",
        fact: "Prime numbers have exactly two factors: 1 and themselves.",
      },
      {
        question: "What is the mean of 4, 8, 10, and 14?",
        choices: ["9", "8", "10", "12"],
        answer: "9",
        fact: "Add the numbers (36) and divide by how many there are (4) to get 9.",
      },
      {
        question: "What is the greatest common factor (GCF) of 12 and 18?",
        choices: ["6", "3", "9", "12"],
        answer: "6",
        fact: "The GCF is the largest number that divides both 12 and 18 without a remainder.",
      },
      {
        question: "What is 3 to the power of 4 (3⁴)?",
        choices: ["81", "64", "27", "12"],
        answer: "81",
        fact: "3 × 3 × 3 × 3 = 81; exponents represent repeated multiplication.",
      },
      {
        question: "What fraction does 0.25 represent?",
        choices: ["1/4", "1/5", "1/2", "1/3"],
        answer: "1/4",
        fact: "Moving the decimal two places gives 25/100, which simplifies to 1/4.",
      },
      {
        question: "Solve for x: 2x + 6 = 16.",
        choices: ["5", "6", "4", "8"],
        answer: "5",
        fact: "Subtract 6 from both sides and divide by 2 to isolate x.",
      },
      {
        question: "What is the sum of the interior angles of a triangle?",
        choices: ["180°", "90°", "270°", "360°"],
        answer: "180°",
        fact: "No matter the shape of the triangle, its interior angles always add up to 180 degrees.",
      },
    ],
  },
  {
    id: "science",
    name: "Science Spark",
    icon: "🔬",
    gradient: "linear-gradient(135deg, #00c9ff, #92fe9d)",
    description: "Biology, chemistry, physics, Earth, and space facts.",
    badges: ["curious mind", "lab coat", "15 questions"],
    questions: [
      {
        question: "What process do plants use to make their own food?",
        choices: ["Photosynthesis", "Respiration", "Transpiration", "Fermentation"],
        answer: "Photosynthesis",
        fact: "During photosynthesis, plants convert sunlight, carbon dioxide, and water into glucose and oxygen.",
      },
      {
        question: "What is the outermost solid layer of the Earth called?",
        choices: ["Crust", "Mantle", "Core", "Lithosphere"],
        answer: "Crust",
        fact: "Earth’s crust is thinner under oceans and thicker under continents.",
      },
      {
        question: "Which element has the chemical symbol O?",
        choices: ["Oxygen", "Osmium", "Oganesson", "Gold"],
        answer: "Oxygen",
        fact: "Oxygen makes up about 21% of Earth’s atmosphere and is vital for most life forms.",
      },
      {
        question: "What force keeps the planets in orbit around the Sun?",
        choices: ["Gravity", "Magnetism", "Friction", "Electricity"],
        answer: "Gravity",
        fact: "Isaac Newton described gravity as a universal force between all masses.",
      },
      {
        question: "Which gas makes up most of the Earth’s atmosphere?",
        choices: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"],
        answer: "Nitrogen",
        fact: "Nitrogen accounts for about 78% of the air we breathe.",
      },
      {
        question: "What is the largest organ of the human body?",
        choices: ["Skin", "Liver", "Heart", "Lungs"],
        answer: "Skin",
        fact: "Skin protects us, regulates temperature, and covers about 2 square meters in adults.",
      },
      {
        question: "What tool is used to measure temperature?",
        choices: ["Thermometer", "Barometer", "Anemometer", "Seismometer"],
        answer: "Thermometer",
        fact: "Modern thermometers often use digital sensors, but the first used mercury or alcohol in glass.",
      },
      {
        question: "When liquid water turns into gas, what is the process called?",
        choices: ["Evaporation", "Condensation", "Sublimation", "Transpiration"],
        answer: "Evaporation",
        fact: "Evaporation occurs on the surface of a liquid and is part of Earth’s water cycle.",
      },
      {
        question: "Which planet is known as the Red Planet?",
        choices: ["Mars", "Venus", "Jupiter", "Mercury"],
        answer: "Mars",
        fact: "Mars looks red because iron-rich dust on its surface oxidizes, just like rust.",
      },
      {
        question: "Animals that are warm-blooded and produce milk for their young belong to which group?",
        choices: ["Mammals", "Reptiles", "Amphibians", "Fish"],
        answer: "Mammals",
        fact: "Mammals also have hair or fur and most give birth to live young.",
      },
      {
        question: "About how fast does light travel in a vacuum?",
        choices: ["300,000 km/s", "150,000 km/s", "75,000 km/s", "1,000 km/s"],
        answer: "300,000 km/s",
        fact: "Light moves at about 186,000 miles per second, the universe’s speed limit.",
      },
      {
        question: "Which part of a cell is known as the powerhouse?",
        choices: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"],
        answer: "Mitochondria",
        fact: "Mitochondria convert food energy into ATP, the cell’s usable energy currency.",
      },
      {
        question: "What is the chemical formula for water?",
        choices: ["H₂O", "CO₂", "H₂O₂", "O₂"],
        answer: "H₂O",
        fact: "Water molecules contain two hydrogen atoms bonded to one oxygen atom.",
      },
      {
        question: "Who proposed the theory of relativity?",
        choices: ["Albert Einstein", "Isaac Newton", "Niels Bohr", "Galileo Galilei"],
        answer: "Albert Einstein",
        fact: "Einstein’s theory showed how time and space are linked and led to E=mc².",
      },
      {
        question: "What is the process called when plants release water vapor through their leaves?",
        choices: ["Transpiration", "Condensation", "Evaporation", "Precipitation"],
        answer: "Transpiration",
        fact: "Transpiration helps pull water from roots to leaves and cools the plant.",
      },
    ],
  },
  {
    id: "coding",
    name: "Code Camp (Beginner)",
    icon: "💻",
    gradient: "linear-gradient(135deg, #f953c6, #b91d73)",
    description: "HTML, CSS, JavaScript, Python, and computing basics.",
    badges: ["logic", "problem solver", "15 questions"],
    questions: [
      {
        question: "What does HTML stand for?",
        choices: [
          "HyperText Markup Language",
          "HighText Machine Language",
          "Hyperlink Transfer Machine",
          "Home Tool Markup Language",
        ],
        answer: "HyperText Markup Language",
        fact: "HTML provides the structure of a web page; browsers read its tags to display content.",
      },
      {
        question: "In coding, what is a 'bug'?",
        choices: ["An error in a program", "A type of virus", "A fast algorithm", "A hardware chip"],
        answer: "An error in a program",
        fact: "Grace Hopper popularized the term after finding a moth causing issues in a computer in 1947.",
      },
      {
        question: "Which language is mainly used for styling web pages?",
        choices: ["CSS", "Python", "C++", "SQL"],
        answer: "CSS",
        fact: "CSS controls layout, colors, and fonts, separating presentation from HTML structure.",
      },
      {
        question: "What does CSS stand for?",
        choices: [
          "Cascading Style Sheets",
          "Creative Style Scripts",
          "Computer Styled Sections",
          "Coding Simple Styles",
        ],
        answer: "Cascading Style Sheets",
        fact: "The “cascading” part means styles can override each other based on order and specificity.",
      },
      {
        question: "In JavaScript, which symbol typically ends a statement?",
        choices: [";", ".", ":", ","],
        answer: ";",
        fact: "Semicolons clarify where statements finish, making code easier to read for humans and browsers.",
      },
      {
        question: "What is the result of the boolean expression true && false in JavaScript?",
        choices: ["false", "true", "null", "undefined"],
        answer: "false",
        fact: "The AND operator (&&) only returns true when both values are true.",
      },
      {
        question: "Which HTML tag is used to include JavaScript code?",
        choices: ["<script>", "<code>", "<js>", "<javascript>"],
        answer: "<script>",
        fact: "The <script> tag can link to external files or contain inline code inside web pages.",
      },
      {
        question: "In Python, which data type is created with square brackets []?",
        choices: ["List", "Tuple", "Dictionary", "Set"],
        answer: "List",
        fact: "Lists in Python are ordered, mutable collections, perfect for storing sequences.",
      },
      {
        question: "What is an algorithm?",
        choices: [
          "A step-by-step set of instructions",
          "A computer virus",
          "A programming language",
          "A code editor",
        ],
        answer: "A step-by-step set of instructions",
        fact: "Algorithms can be written in any language and are the blueprint for solving problems.",
      },
      {
        question: "Which command prints text to the browser console in JavaScript?",
        choices: ["console.log()", "print()", "alert()", "echo()"],
        answer: "console.log()",
        fact: "Developers use console.log to debug and inspect values during development.",
      },
      {
        question: "Which Git command downloads the latest changes from a remote repository?",
        choices: ["git pull", "git push", "git clone", "git status"],
        answer: "git pull",
        fact: "git pull combines fetching new data and merging it into your current branch in one step.",
      },
      {
        question: "Which HTML element creates a hyperlink?",
        choices: ["<a>", "<link>", "<href>", "<url>"],
        answer: "<a>",
        fact: "The anchor tag (<a>) works with the href attribute to link to pages, files, or sections.",
      },
      {
        question: "Which CSS property changes text color?",
        choices: ["color", "font-style", "background-color", "text-decoration"],
        answer: "color",
        fact: "CSS can target a single element, a class, or an entire page with the color property.",
      },
      {
        question: "What does the === operator check in JavaScript?",
        choices: [
          "Strict equality",
          "Assignment",
          "Loose equality",
          "Greater than comparison",
        ],
        answer: "Strict equality",
        fact: "=== compares both value and type, preventing surprises like '5' == 5 returning true.",
      },
      {
        question: "What does IDE stand for?",
        choices: [
          "Integrated Development Environment",
          "Internet Development Engine",
          "Internal Debugger Extension",
          "Interactive Data Editor",
        ],
        answer: "Integrated Development Environment",
        fact: "IDEs bundle tools like editors, debuggers, and terminals into one workspace.",
      },
    ],
  },
];

const state = {
  currentCategory: null,
  currentQuestions: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  correctAnswers: 0,
  totalQuestions: 0,
  questionAnswered: false,
  timerInterval: null,
  timeLeft: 20,
  options: {
    shuffle: true,
    timer: false,
    streak: true,
    facts: true,
    quick: false,
    audio: false,
  },
  highscores: {},
  lastCategoryId: null,
};

const elements = {
  categoryGrid: document.getElementById("category-grid"),
  categoriesSection: document.querySelector(".categories"),
  optionsPanel: document.querySelector(".options-panel"),
  quizScreen: document.getElementById("quiz-screen"),
  quizTitle: document.getElementById("quiz-title"),
  questionCounter: document.getElementById("question-counter"),
  scoreValue: document.getElementById("score-value"),
  streakValue: document.getElementById("streak-value"),
  highscoreValue: document.getElementById("highscore-value"),
  questionText: document.getElementById("question-text"),
  choices: document.getElementById("choices"),
  progressFill: document.getElementById("progress-fill"),
  nextButton: document.getElementById("next-button"),
  funFact: document.getElementById("fun-fact"),
  timer: document.getElementById("timer"),
  backButton: document.getElementById("back-button"),
  randomPlay: document.getElementById("random-play"),
  clearHighscores: document.getElementById("clear-highscores"),
  resultScreen: document.getElementById("result-screen"),
  resultSummary: document.getElementById("result-summary"),
  replayButton: document.getElementById("replay-button"),
  newCategoryButton: document.getElementById("new-category-button"),
  optionInputs: {
    shuffle: document.getElementById("option-shuffle"),
    timer: document.getElementById("option-timer"),
    streak: document.getElementById("option-streak"),
    facts: document.getElementById("option-facts"),
    quick: document.getElementById("option-quick"),
    audio: document.getElementById("option-audio"),
  },
};

let audioContext;

const HIGHSCORE_KEY = "quizbot-highscores";

function init() {
  loadHighscores();
  renderCategories();
  attachListeners();
}

function loadHighscores() {
  try {
    const saved = localStorage.getItem(HIGHSCORE_KEY);
    if (saved) {
      state.highscores = JSON.parse(saved);
    }
  } catch (error) {
    console.warn("Unable to load highscores", error);
    state.highscores = {};
  }
}

function saveHighscores() {
  try {
    localStorage.setItem(HIGHSCORE_KEY, JSON.stringify(state.highscores));
  } catch (error) {
    console.warn("Unable to save highscores", error);
  }
}

function renderCategories() {
  elements.categoryGrid.innerHTML = "";
  categories.forEach((category) => {
    const card = document.createElement("article");
    card.className = "category-card";
    card.dataset.category = category.id;
    card.style.background = `${category.gradient}`;

    card.innerHTML = `
      <div class="icon">${category.icon}</div>
      <h3>${category.name}</h3>
      <p>${category.description}</p>
      <div class="badge-stack">
        ${category.badges
          .map((badge) => `<span class="badge">${badge}</span>`)
          .join("")}
        <span class="badge">${category.questions.length} Qs</span>
      </div>
    `;

    card.addEventListener("click", () => startQuiz(category.id));
    elements.categoryGrid.appendChild(card);
  });
}

function attachListeners() {
  elements.nextButton.addEventListener("click", handleNext);
  elements.backButton.addEventListener("click", resetToCategories);
  elements.randomPlay.addEventListener("click", () => {
    const random = categories[Math.floor(Math.random() * categories.length)];
    startQuiz(random.id);
  });
  elements.clearHighscores.addEventListener("click", () => {
    state.highscores = {};
    saveHighscores();
    if (state.currentCategory) {
      updateHighscoreDisplay(state.currentCategory.id);
    }
  });
  elements.replayButton.addEventListener("click", () => {
    if (state.lastCategoryId) {
      startQuiz(state.lastCategoryId);
    }
  });
  elements.newCategoryButton.addEventListener("click", resetToCategories);
}

function readOptions() {
  state.options = {
    shuffle: elements.optionInputs.shuffle.checked,
    timer: elements.optionInputs.timer.checked,
    streak: elements.optionInputs.streak.checked,
    facts: elements.optionInputs.facts.checked,
    quick: elements.optionInputs.quick.checked,
    audio: elements.optionInputs.audio.checked,
  };
}

function startQuiz(categoryId) {
  const category = categories.find((cat) => cat.id === categoryId);
  if (!category) return;

  readOptions();

  state.currentCategory = category;
  state.lastCategoryId = categoryId;
  state.currentQuestions = [...category.questions];
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.correctAnswers = 0;
  state.currentIndex = 0;
  state.questionAnswered = false;

  if (state.options.shuffle) {
    shuffleArray(state.currentQuestions);
  }

  if (state.options.quick) {
    state.currentQuestions = state.currentQuestions.slice(0, 5);
  }

  state.totalQuestions = state.currentQuestions.length;

  elements.quizTitle.textContent = category.name;
  updateScoreboard();
  updateHighscoreDisplay(category.id);
  updateProgress();
  elements.funFact.classList.add("hidden");

  switchScreen("quiz");
  showQuestion();
  elements.quizScreen.scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateHighscoreDisplay(categoryId) {
  const highscore = state.highscores[categoryId] ?? 0;
  elements.highscoreValue.textContent = highscore;
}

function switchScreen(target) {
  if (target === "quiz") {
    elements.quizScreen.classList.remove("hidden");
    elements.resultScreen.classList.add("hidden");
    elements.categoriesSection.classList.add("hidden");
    elements.optionsPanel.classList.add("hidden");
  } else if (target === "result") {
    elements.quizScreen.classList.add("hidden");
    elements.resultScreen.classList.remove("hidden");
    elements.categoriesSection.classList.add("hidden");
    elements.optionsPanel.classList.remove("hidden");
  } else {
    elements.quizScreen.classList.add("hidden");
    elements.resultScreen.classList.add("hidden");
    elements.categoriesSection.classList.remove("hidden");
    elements.optionsPanel.classList.remove("hidden");
  }
}

function showQuestion() {
  stopTimer();
  elements.funFact.classList.add("hidden");
  elements.funFact.textContent = "";

  const question = state.currentQuestions[state.currentIndex];
  elements.questionText.textContent = question.question;
  elements.questionCounter.textContent = `${state.currentIndex + 1} / ${state.totalQuestions}`;

  elements.choices.innerHTML = "";
  const shuffledChoices = getShuffledChoices(question.choices);
  shuffledChoices.forEach((choice) => {
    const listItem = document.createElement("li");
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = choice;
    button.dataset.choice = choice;
    button.addEventListener("click", () => handleChoice(button));
    listItem.appendChild(button);
    elements.choices.appendChild(listItem);
  });

  elements.nextButton.disabled = true;
  state.questionAnswered = false;
  state.timeLeft = 20;
  if (state.options.timer) {
    elements.timer.classList.remove("hidden");
    updateTimerDisplay();
    startTimer();
  } else {
    elements.timer.classList.add("hidden");
  }

  updateProgress();
}

function handleChoice(button) {
  if (state.questionAnswered) return;

  state.questionAnswered = true;
  stopTimer();

  const question = state.currentQuestions[state.currentIndex];
  const selected = button.dataset.choice;
  const isCorrect = selected === question.answer;

  if (isCorrect) {
    state.correctAnswers += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const base = 100;
    const points = state.options.streak && state.streak > 1 ? base * 2 : base;
    state.score += points;
    button.classList.add("correct");
    playSound("correct");
  } else {
    state.streak = 0;
    button.classList.add("wrong");
    playSound("wrong");
  }

  lockChoices(button, question.answer);
  updateScoreboard();
  revealFunFact(question, isCorrect);
  updateProgress();

  elements.nextButton.disabled = false;
}

function handleTimeout() {
  if (state.questionAnswered) return;
  state.questionAnswered = true;
  state.streak = 0;
  stopTimer();

  const question = state.currentQuestions[state.currentIndex];
  lockChoices(null, question.answer);
  updateScoreboard();
  revealFunFact(question, false, "Time's up! The correct answer was highlighted.");
  playSound("timeout");
  updateProgress();

  elements.nextButton.disabled = false;
}

function lockChoices(selectedButton, correctAnswer) {
  const buttons = elements.choices.querySelectorAll(".choice-button");
  buttons.forEach((btn) => {
    btn.classList.add("disabled");
    if (btn.dataset.choice === correctAnswer) {
      btn.classList.add("correct");
    }
  });

  if (selectedButton && selectedButton.dataset.choice !== correctAnswer) {
    selectedButton.classList.add("wrong");
  }
}

function handleNext() {
  if (!state.questionAnswered) return;

  state.currentIndex += 1;
  if (state.currentIndex >= state.totalQuestions) {
    finishQuiz();
  } else {
    showQuestion();
  }
}

function finishQuiz() {
  switchScreen("result");

  const categoryName = state.currentCategory?.name ?? "the quiz";
  const accuracy = Math.round((state.correctAnswers / state.totalQuestions) * 100);
  const summary = `You scored ${state.score} points in ${categoryName} and answered ${state.correctAnswers} of ${state.totalQuestions} correctly. Best streak: ${state.bestStreak}. Accuracy: ${accuracy}%.`;
  elements.resultSummary.textContent = summary;

  if (state.currentCategory) {
    const existingHigh = state.highscores[state.currentCategory.id] ?? 0;
    if (state.score > existingHigh) {
      state.highscores[state.currentCategory.id] = state.score;
      saveHighscores();
    }
  }
}

function resetToCategories() {
  stopTimer();
  state.currentCategory = null;
  switchScreen("categories");
  elements.categoriesSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateScoreboard() {
  elements.scoreValue.textContent = state.score;
  elements.streakValue.textContent = state.streak;
}

function updateProgress() {
  const progress = state.totalQuestions
    ? ((state.currentIndex + (state.questionAnswered ? 1 : 0)) / state.totalQuestions) * 100
    : 0;
  elements.progressFill.style.width = `${progress}%`;
}

function revealFunFact(question, isCorrect, overrideMessage) {
  if (!state.options.facts) return;

  let message = overrideMessage ?? (isCorrect ? "Nice!" : "Good to know!");
  elements.funFact.textContent = `${message} Fun fact: ${question.fact}`;
  elements.funFact.classList.remove("hidden");
}

function startTimer() {
  stopTimer();
  state.timerInterval = setInterval(() => {
    state.timeLeft -= 1;
    updateTimerDisplay();
    if (state.timeLeft <= 0) {
      handleTimeout();
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function updateTimerDisplay() {
  elements.timer.textContent = state.timeLeft;
  if (state.timeLeft <= 5) {
    elements.timer.style.background = "rgba(255, 94, 122, 0.5)";
  } else {
    elements.timer.style.background = "rgba(255, 255, 255, 0.12)";
  }
}

function getShuffledChoices(choices) {
  const copy = [...choices];
  shuffleArray(copy);
  return copy;
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function playSound(type) {
  if (!state.options.audio) return;

  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = audioContext;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    const now = ctx.currentTime;
    let frequency = 440;
    switch (type) {
      case "correct":
        frequency = 660;
        break;
      case "wrong":
        frequency = 220;
        break;
      case "timeout":
        frequency = 180;
        break;
      default:
        frequency = 440;
    }

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.4);
  } catch (error) {
    console.warn("Unable to play sound", error);
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopTimer();
  } else if (!state.questionAnswered && state.options.timer && state.currentCategory) {
    startTimer();
  }
});

init();


