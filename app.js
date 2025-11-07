const API_URL = '/api/quizbot';

const startJourneyBtn = document.getElementById('start-journey-btn');
const launchQuizBtn = document.getElementById('launch-quiz-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const chooseTopicBtn = document.getElementById('choose-topic-btn');

const welcomeScreen = document.getElementById('welcome-screen');
const topicHub = document.getElementById('topic-hub');
const quizArea = document.getElementById('quiz-area');
const resultsScreen = document.getElementById('results-screen');

const topicCards = [...document.querySelectorAll('.topic-card:not(.coming-soon)')];
const stageToggles = [...document.querySelectorAll('.stage-toggle')];
const stageDescription = document.getElementById('stage-description');

const quizTopicLabel = document.getElementById('quiz-topic-label');
const quizQuestionCount = document.getElementById('quiz-question-count');
const stageBadge = document.getElementById('stage-badge');
const questionText = document.getElementById('question-text');
const answersGrid = document.getElementById('answers-grid');
const nextQuestionBtn = document.getElementById('next-question-btn');

const liveScore = document.getElementById('live-score');
const liveTimer = document.getElementById('live-timer');
const liveStreak = document.getElementById('live-streak');

const finalScore = document.getElementById('final-score');
const finalAccuracy = document.getElementById('final-accuracy');
const finalStreak = document.getElementById('final-streak');
const summaryText = document.getElementById('summary-text');

const stageBadges = {
  easy: 'Stage 1 · Easy Warm-Up',
  medium: 'Stage 2 · Core Challenge',
  hard: 'Stage 3 · Expert Mastery'
};

const stageBlurbs = {
  easy: 'Stage 1 • Easy mode for warm-up confidence.',
  medium: 'Stage 2 • Medium mode for thoughtful explorers.',
  hard: 'Stage 3 • Hard mode for ultimate quiz heroes.'
};

const kahootIcons = ['▲', '◆', '●', '■'];

const geographyQuestions = {
  easy: [
    { q: 'What is the capital city of France?', a: 'Paris', choices: ['Paris', 'Lyon', 'Marseille', 'Nice'] },
    { q: 'Which country has a flag with a red circle on a white background?', a: 'Japan', choices: ['Japan', 'Canada', 'Switzerland', 'Bangladesh'] },
    { q: 'The Nile River flows through which continent?', a: 'Africa', choices: ['Africa', 'Asia', 'South America', 'Europe'] },
    { q: 'What is the largest ocean on Earth?', a: 'Pacific Ocean', choices: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'] },
    { q: 'Which country is home to the Great Wall?', a: 'China', choices: ['China', 'India', 'Japan', 'Mongolia'] },
    { q: 'Which continent is Australia located on?', a: 'Australia', choices: ['Australia', 'Europe', 'Asia', 'South America'] },
    { q: 'What is the capital of Japan?', a: 'Tokyo', choices: ['Tokyo', 'Kyoto', 'Osaka', 'Hiroshima'] },
    { q: 'What is the coldest continent on Earth?', a: 'Antarctica', choices: ['Antarctica', 'Europe', 'Asia', 'North America'] },
    { q: 'Which country’s flag has red and white stripes with stars?', a: 'United States', choices: ['United States', 'United Kingdom', 'Australia', 'France'] },
    { q: 'The Amazon Rainforest is mainly found in which country?', a: 'Brazil', choices: ['Brazil', 'Peru', 'Colombia', 'Bolivia'] },
    { q: 'Which continent is known as the “Dark Continent”?', a: 'Africa', choices: ['Africa', 'Asia', 'Australia', 'Europe'] },
    { q: 'What is the tallest mountain in the world?', a: 'Mount Everest', choices: ['Mount Everest', 'K2', 'Kangchenjunga', 'Lhotse'] },
    { q: 'What is the largest desert on Earth?', a: 'Sahara Desert', choices: ['Sahara Desert', 'Arabian Desert', 'Gobi Desert', 'Kalahari Desert'] },
    { q: 'Which country’s capital city is London?', a: 'United Kingdom', choices: ['United Kingdom', 'United States', 'Canada', 'Australia'] },
    { q: 'What is the main language spoken in Brazil?', a: 'Portuguese', choices: ['Portuguese', 'Spanish', 'English', 'French'] },
    { q: 'Which ocean is on the east coast of the United States?', a: 'Atlantic Ocean', choices: ['Atlantic Ocean', 'Pacific Ocean', 'Indian Ocean', 'Arctic Ocean'] },
    { q: 'The Eiffel Tower is located in which city?', a: 'Paris', choices: ['Paris', 'London', 'Rome', 'Berlin'] },
    { q: 'What is the currency used in the United States?', a: 'US Dollar', choices: ['US Dollar', 'Euro', 'Pound', 'Yen'] },
    { q: 'Which country is shaped like a boot?', a: 'Italy', choices: ['Italy', 'Spain', 'Greece', 'Portugal'] },
    { q: 'What is the capital city of Canada?', a: 'Ottawa', choices: ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'] }
  ],
  medium: [
    { q: 'Which river runs through Baghdad?', a: 'Tigris', choices: ['Tigris', 'Euphrates', 'Nile', 'Jordan'] },
    { q: 'Which two countries share the longest international border in the world?', a: 'Canada and USA', choices: ['Canada and USA', 'Russia and China', 'Argentina and Chile', 'India and China'] },
    { q: 'What is the smallest country in the world?', a: 'Vatican City', choices: ['Vatican City', 'Monaco', 'Nauru', 'San Marino'] },
    { q: 'Which mountain range separates Europe and Asia?', a: 'Ural Mountains', choices: ['Ural Mountains', 'Alps', 'Caucasus', 'Carpathians'] },
    { q: 'What is the capital of Argentina?', a: 'Buenos Aires', choices: ['Buenos Aires', 'Lima', 'Santiago', 'Montevideo'] },
    { q: 'Which African country has three capital cities?', a: 'South Africa', choices: ['South Africa', 'Nigeria', 'Egypt', 'Kenya'] },
    { q: 'The Great Barrier Reef is located off the coast of which country?', a: 'Australia', choices: ['Australia', 'New Zealand', 'Indonesia', 'Philippines'] },
    { q: 'Which country’s flag has a red maple leaf?', a: 'Canada', choices: ['Canada', 'Japan', 'Denmark', 'Singapore'] },
    { q: 'What is the largest island in the world?', a: 'Greenland', choices: ['Greenland', 'New Guinea', 'Borneo', 'Madagascar'] },
    { q: 'The Danube River flows through how many countries?', a: '10', choices: ['10', '8', '6', '12'] },
    { q: 'What is the capital city of Turkey?', a: 'Ankara', choices: ['Ankara', 'Istanbul', 'Izmir', 'Antalya'] },
    { q: 'Which desert covers most of Northern Africa?', a: 'Sahara Desert', choices: ['Sahara Desert', 'Arabian Desert', 'Namib Desert', 'Kalahari Desert'] },
    { q: 'Which country has the city of Marrakesh?', a: 'Morocco', choices: ['Morocco', 'Spain', 'Tunisia', 'Algeria'] },
    { q: 'What are the two official languages of Canada?', a: 'English and French', choices: ['English and French', 'English and Spanish', 'French and Spanish', 'English and German'] },
    { q: 'The Dead Sea borders which two countries?', a: 'Israel and Jordan', choices: ['Israel and Jordan', 'Israel and Egypt', 'Jordan and Saudi Arabia', 'Israel and Lebanon'] },
    { q: 'Which European country is famous for its windmills and tulips?', a: 'Netherlands', choices: ['Netherlands', 'Belgium', 'Denmark', 'Germany'] },
    { q: 'What is the capital of South Korea?', a: 'Seoul', choices: ['Seoul', 'Busan', 'Incheon', 'Daegu'] },
    { q: 'Which country has the most time zones?', a: 'France', choices: ['France', 'Russia', 'USA', 'China'] },
    { q: 'What is the largest lake in Africa?', a: 'Lake Victoria', choices: ['Lake Victoria', 'Lake Tanganyika', 'Lake Malawi', 'Lake Chad'] },
    { q: 'Which country’s flag is blue with a yellow cross?', a: 'Sweden', choices: ['Sweden', 'Finland', 'Ukraine', 'Norway'] }
  ],
  hard: [
    { q: 'What is the least populated country in the world?', a: 'Vatican City', choices: ['Vatican City', 'Tuvalu', 'Nauru', 'San Marino'] },
    { q: 'Which city is known as the “City of Canals”?', a: 'Venice', choices: ['Venice', 'Amsterdam', 'Bruges', 'Stockholm'] },
    { q: 'What is the longest river in South America?', a: 'Amazon River', choices: ['Amazon River', 'Paraná River', 'Orinoco River', 'São Francisco River'] },
    { q: 'Which country has the most volcanoes?', a: 'Indonesia', choices: ['Indonesia', 'Japan', 'Iceland', 'Philippines'] },
    { q: 'What is the highest capital city in the world (by elevation)?', a: 'La Paz', choices: ['La Paz', 'Quito', 'Bogotá', 'Kathmandu'] },
    { q: 'The Atacama Desert is located in which country?', a: 'Chile', choices: ['Chile', 'Peru', 'Bolivia', 'Argentina'] },
    { q: 'What is the only country that starts with the letter Q?', a: 'Qatar', choices: ['Qatar', 'Quatar', 'Quebec', 'Quito'] },
    { q: 'Which sea is the saltiest natural body of water?', a: 'Dead Sea', choices: ['Dead Sea', 'Red Sea', 'Black Sea', 'Mediterranean Sea'] },
    { q: 'What is the capital of Kazakhstan?', a: 'Astana (Nur-Sultan)', choices: ['Astana (Nur-Sultan)', 'Almaty', 'Tashkent', 'Baku'] },
    { q: 'Which country has the most islands in the world?', a: 'Sweden', choices: ['Sweden', 'Indonesia', 'Philippines', 'Canada'] },
    { q: 'What is the southernmost city in the world?', a: 'Ushuaia', choices: ['Ushuaia', 'Punta Arenas', 'Invercargill', 'Anchorage'] },
    { q: 'The Sundarbans mangrove forest lies in which two countries?', a: 'India and Bangladesh', choices: ['India and Bangladesh', 'India and Sri Lanka', 'Bangladesh and Myanmar', 'India and Nepal'] },
    { q: 'What is the largest landlocked country in the world?', a: 'Kazakhstan', choices: ['Kazakhstan', 'Mongolia', 'Bolivia', 'Chad'] },
    { q: 'Which African country was never colonized?', a: 'Ethiopia', choices: ['Ethiopia', 'Liberia', 'Egypt', 'Morocco'] },
    { q: 'What is the tallest waterfall in the world?', a: 'Angel Falls', choices: ['Angel Falls', 'Tugela Falls', 'Niagara Falls', 'Victoria Falls'] },
    { q: 'Which country’s flag features a dragon?', a: 'Bhutan', choices: ['Bhutan', 'Wales', 'Nepal', 'Laos'] },
    { q: 'What is the only continent without an active volcano?', a: 'Australia', choices: ['Australia', 'Africa', 'Europe', 'North America'] },
    { q: 'The Ural Mountains are located in which country?', a: 'Russia', choices: ['Russia', 'Kazakhstan', 'Ukraine', 'Belarus'] },
    { q: 'What is the deepest lake in the world?', a: 'Lake Baikal', choices: ['Lake Baikal', 'Lake Tanganyika', 'Caspian Sea', 'Lake Superior'] },
    { q: 'Which island nation is known as the “Pearl of the Indian Ocean”?', a: 'Sri Lanka', choices: ['Sri Lanka', 'Maldives', 'Mauritius', 'Seychelles'] }
  ]
};

let currentTopic = 'geography';
let currentDifficulty = 'easy';
let currentQuestions = [];
let questionIndex = 0;
let score = 0;
let timer = null;
let timeLeft = 30;
let streak = 0;
let bestStreak = 0;
let correctAnswers = 0;

function setActivePanel(panel) {
  [welcomeScreen, topicHub, quizArea, resultsScreen].forEach((el) => {
    el.classList.add('hidden');
    el.classList.remove('active');
  });
  panel.classList.remove('hidden');
  panel.classList.add('active');
}

function updateStageVisuals() {
  stageDescription.textContent = stageBlurbs[currentDifficulty];
  stageBadge.classList.remove('easy', 'medium', 'hard');
  stageBadge.classList.add(currentDifficulty);
  stageBadge.textContent = stageBadges[currentDifficulty];
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startTimer(seconds = 30) {
  clearInterval(timer);
  timeLeft = seconds;
  updateTimer();
  timer = setInterval(() => {
    timeLeft -= 1;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timer);
      revealAnswer(null);
    }
  }, 1000);
}

function updateTimer() {
  liveTimer.textContent = timeLeft > 0 ? `${timeLeft}` : '0';
  liveTimer.style.color = timeLeft <= 5 ? '#ef476f' : '#1f2a44';
}

function updateScoreboard() {
  liveScore.textContent = score;
  liveStreak.textContent = streak;
}

function loadQuestion() {
  const total = currentQuestions.length;
  if (questionIndex >= total) {
    showResults();
    return;
  }

  const question = currentQuestions[questionIndex];
  quizQuestionCount.textContent = `Question ${questionIndex + 1} / ${total}`;
  questionText.textContent = question.q;

  const choices = shuffle(question.choices || []);
  answersGrid.innerHTML = '';
  choices.forEach((choice, index) => {
    const button = document.createElement('button');
    button.className = `answer-option ${['triangle', 'diamond', 'circle', 'square'][index % 4]}`;
    button.dataset.answer = choice;
    button.innerHTML = `
      <span class="answer-icon">${kahootIcons[index % kahootIcons.length]}</span>
      <span>${choice}</span>
    `;
    button.addEventListener('click', () => revealAnswer(choice));
    answersGrid.appendChild(button);
  });

  nextQuestionBtn.disabled = true;
  startTimer(currentDifficulty === 'hard' ? 35 : currentDifficulty === 'medium' ? 30 : 25);
}

function revealAnswer(selected) {
  clearInterval(timer);

  const question = currentQuestions[questionIndex];
  const buttons = [...document.querySelectorAll('.answer-option')];
  buttons.forEach((button) => {
    button.classList.add('disabled');
    const value = button.dataset.answer;
    if (value === question.a) {
      button.classList.add('correct');
    }
    if (selected && value === selected && value !== question.a) {
      button.classList.add('incorrect');
    }
  });

  if (selected === question.a) {
    const points = currentDifficulty === 'hard' ? 200 : currentDifficulty === 'medium' ? 150 : 100;
    score += points;
    correctAnswers += 1;
    streak += 1;
    bestStreak = Math.max(bestStreak, streak);
  } else {
    streak = 0;
  }

  updateScoreboard();
  nextQuestionBtn.disabled = false;
}

function showResults() {
  setActivePanel(resultsScreen);
  finalScore.textContent = score;
  const accuracy = currentQuestions.length ? Math.round((correctAnswers / currentQuestions.length) * 100) : 0;
  finalAccuracy.textContent = `${accuracy}%`;
  finalStreak.textContent = bestStreak;
  summaryText.textContent = `You tackled ${currentQuestions.length} questions in ${stageBadges[currentDifficulty]} of ${quizTopicLabel.textContent}. Ready to climb again?`;
}

function resetQuizState() {
  score = 0;
  streak = 0;
  bestStreak = 0;
  correctAnswers = 0;
  questionIndex = 0;
  updateScoreboard();
  updateTimer();
}

function beginQuiz() {
  resetQuizState();
  currentQuestions = shuffle([...geographyQuestions[currentDifficulty]]);
  quizTopicLabel.textContent = 'Geography Galaxy';
  updateStageVisuals();
  setActivePanel(quizArea);
  loadQuestion();
}

startJourneyBtn.addEventListener('click', () => setActivePanel(topicHub));

topicCards.forEach((card) => {
  card.addEventListener('click', () => {
    topicCards.forEach((other) => other.classList.remove('active-topic'));
    card.classList.add('active-topic');
    currentTopic = card.dataset.topic;
  });
});

stageToggles.forEach((toggle) => {
  toggle.addEventListener('click', () => {
    stageToggles.forEach((other) => other.classList.remove('active'));
    toggle.classList.add('active');
    currentDifficulty = toggle.dataset.difficulty;
    updateStageVisuals();
  });
});

launchQuizBtn.addEventListener('click', () => {
  if (currentTopic !== 'geography') return;
  beginQuiz();
});

nextQuestionBtn.addEventListener('click', () => {
  questionIndex += 1;
  loadQuestion();
});

playAgainBtn.addEventListener('click', () => {
  beginQuiz();
});

chooseTopicBtn.addEventListener('click', () => {
  setActivePanel(topicHub);
});

setActivePanel(welcomeScreen);

