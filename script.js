// script.js
let currentQuestion = 0;
const quizQuestions = [
    {
        question: "Qual tecnologia substitui a luz solar nas fazendas verticais?",
        options: ["Lâmpadas fluorescentes", "Iluminação LED", "Luz incandescente", "Luz ultravioleta"],
        answer: 1
    },
    {
        question: "Qual instituição americana pesquisou agricultura no espaço?",
        options: ["Embrapa", "FAO", "NASA", "ONU"],
        answer: 2
    },
    {
        question: "Qual é uma grande vantagem da agricultura vertical?",
        options: ["Maior uso de terra", "Economia de água", "Maior emissão de CO₂", "Dependência do clima"],
        answer: 1
    }
];

function populateGallery() {
    const gallery = document.getElementById('gallery');
    const images = [
        "https://picsum.photos/id/1015/400/300",
        "https://picsum.photos/id/1077/400/300",
        "https://picsum.photos/id/201/400/300",
        "https://picsum.photos/id/133/400/300",
        "https://picsum.photos/id/292/400/300",
        "https://picsum.photos/id/866/400/300"
    ];
    
    gallery.innerHTML = images.map(src => `
        <img src="${src}" alt="Agricultura vertical" class="gallery-img">
    `).join('');
}

// Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle('dark');
    const btn = document.getElementById('dark-mode-toggle');
    btn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
}

// Quiz
function showQuiz() {
    currentQuestion = 0;
    document.getElementById('quiz-modal').style.display = 'flex';
    loadQuestion();
}

function closeQuiz() {
    document.getElementById('quiz-modal').style.display = 'none';
}

function loadQuestion() {
    const q = quizQuestions[currentQuestion];
    document.getElementById('quiz-question').innerHTML = `<h3>${q.question}</h3>`;
    
    const optionsDiv = document.getElementById('quiz-options');
    optionsDiv.innerHTML = q.options.map((option, index) => `
        <button onclick="checkAnswer(${index})">${option}</button>
    `).join('');
    
    document.getElementById('next-btn').style.display = 'none';
}

function checkAnswer(selected) {
    const q = quizQuestions[currentQuestion];
    const buttons = document.querySelectorAll('#quiz-options button');
    
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.answer) {
            btn.style.background = '#4CAF50';
            btn.style.color = 'white';
        }
        if (i === selected && i !== q.answer) {
            btn.style.background = '#f44336';
            btn.style.color = 'white';
        }
    });
    
    document.getElementById('next-btn').style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        alert('🎉 Parabéns! Você completou o quiz sobre Agricultura Vertical!');
        closeQuiz();
    }
}

// Navigation
function setupNavigation() {
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                document.querySelector('.nav-menu').classList.remove('active');
            }
        });
    });
}

// Mobile Menu
document.getElementById('menu-toggle').addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    populateGallery();
    setupNavigation();
    
    // Dark mode toggle
    document.getElementById('dark-mode-toggle').addEventListener('click', toggleDarkMode);
    
    // Keyboard support for quiz
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") {
            const modal = document.getElementById('quiz-modal');
            if (modal.style.display === 'flex') closeQuiz();
        }
    });
    
    console.log('%c✅ Site de Agricultura Vertical carregado com sucesso!', 'color: #228B22; font-size: 14px;');
});