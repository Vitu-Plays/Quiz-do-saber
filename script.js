/*Array das perguntas do quiz, alternativas corretas, dica e explicações das respostas corretas*/

const questions = [
    {
        q: "Qual a capital do Brasil?",
        answers: ["São Paulo", "Brasilia", "Rio de Janeiro", "Salvador"],
        correct: 1,
        info: "Brasília foi inaugurada em 1960 para ser a capital planejada do Brasil, localizada no Distrito Federal.",
        dica: "Não é a cidade mais populosa do país."
    },
    {
        q: "Qual foi o período da Ditadura Militar no Brasil?",
        answers: ["1930 - 1945", "1964 - 1985", "1889 - 1930", "1945 - 1964"],
        correct: 1,
        info: "A Ditadura Militar durou 21 anos, começando com o golpe de 64 e terminando em 85.",
        dica: "O regime começou na década de 60 e terminou no ano da redemocratização, em 1985."
    },
    {
        q: "Quantos continentes existem no mundo?",
        answers: ["5", "7", "8", "4"],
        correct: 1,
        info: "Os continentes são: África, América do Norte, América do Sul, Antártida, Ásia, Europa e Oceania.",
        dica: "A América é considerada dividida em dois continentes."
    },
    {
        q: "Quem foi o primeiro presidente do Brasil?",
        answers: ["Getúlio Vargas", "Deodoro da Fonseca", "Juscelino Kubitschek", "Dom Pedro II"],
        correct: 1,
        info: "Deodoro da Fonseca foi o primeiro presidente do Brasil após a Proclamação da República, em 1889.",
        dica: "Ele assumiu o cargo logo após o fim da monarquia."
    },
    {
        q: "Qual é o valor aproximado do número Pi?",
        answers: ["2,14", "3,14", "4,14", "3,41"],
        correct: 1,
        info: "O Pi (π) é a razão entre o perímetro de uma circunferência e seu diâmetro.",
        dica: "O valor começa com 3."
    },
    {
        q: "Qual é o maior oceano do planeta Terra?",
        answers: ["Atlântico", "Pacífico", "Índico", "Ártico"],
        correct: 1,
        info: "O Oceano Pacífico é o maior e o mais profundo do planeta.",
        dica: "Ele cobre quase metade da superfície oceânica da Terra."
    },
    {
        q: "Qual gás os seres humanos liberam durante a respiração?",
        answers: ["Oxigênio", "Nitrogênio", "Gás Carbônico", "Hidrogênio"],
        correct: 2,
        info: "Nós expiramos o dióxido de carbono (CO₂) como subproduto.",
        dica: "As plantas utilizam esse gás para a fotossíntese."
    },
    {
        q: "O que aconteceu em 22 de abril de 1500 na história do Brasil?",
        answers: ["Proclamação da República", "Independência", "Chegada dos Portugueses", "Abolição da Escravidão"],
        correct: 2,
        info: "Nesta data, a esquadra de Pedro Álvares Cabral avistou o Monte Pascoal.",
        dica: "Foi o primeiro contato oficial de Portugal com as terras brasileiras."
    }
];

/*Controla quais perguntas são exibidas e guarda quantas perguntas o usuário acertou*/
let currentQuestionIndex = 0;
let score = 0;

/*Conexão com o HTML*/

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const explanationBox = document.getElementById('explanation-box');
const explanationTitle = document.querySelector('#explanation-box h3');
const explanationText = document.getElementById('explanation-text');
const counter = document.getElementById('question-counter');

/*Quando o usuario clicar no botão "começar" a função startQuiz é executada. Quando o usuario clicar no botão "próxima" ele avança para outra pergunta ou mostra o resultado final. */

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

/*Esconde a tela inicial, mostra a tela do quiz e chama a primeira pergunta*/

function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    showQuestion();
}

/**/

function showQuestion() {
    resetState(); /*Remove os botões e esconde explicações da pergunta anterior*/
    let currentQuestion = questions[currentQuestionIndex]; /*Pega a pergunta atual*/
    counter.innerText = `${currentQuestionIndex + 1}/${questions.length}`; /*atualiza o contador*/
    questionText.innerText = currentQuestion.q; /*mostra a proxima pergunta*/

    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.innerText = answer;
        button.addEventListener('click', () => selectAnswer(index, currentQuestion.correct));
        answerButtons.appendChild(button);
    });
}

function resetState() { /*Ela prepara a tela para a próxima pergunta*/
    nextBtn.classList.add('hidden');
    explanationBox.classList.add('hidden');
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}



function selectAnswer(index, correct) { /*essa função é chamada quando um usuario clica em uma resposta*/
    const buttons = answerButtons.querySelectorAll('button');
    const currentQuestion = questions[currentQuestionIndex];
    
    if (index === correct) { /*aqui ela verifica se o usuario certou a pergunta e marca mais um ponto de acerto e mostra a caixinha de explicação*/
        // ACERTOU
        buttons[index].classList.add('correct');
        score++;
        explanationTitle.innerText = "Parabéns! Explicação:";
        explanationText.innerText = currentQuestion.info;
        explanationBox.style.borderLeft = "5px solid #2ecc71"; // Verde
    } else { /*Aqui ela verifica se o usuario errou a pergunta e mostra uma caixinha de dica para quando ele for tentar de novo*/
        // ERROU
        buttons[index].classList.add('wrong');
        
        explanationTitle.innerText = "Quase lá! Aqui vai uma dica:";
        explanationText.innerText = currentQuestion.dica;
        explanationBox.style.borderLeft = "5px solid #e74c3c"; // Vermelho
    }

    // Desativa todos os botões para não clicar de novo
    buttons.forEach(btn => btn.disabled = true);
    
    explanationBox.classList.remove('hidden');
    nextBtn.classList.remove('hidden');
}

/*esconde o quiz e mostra a pontuação final do usuario*/

function showResult() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    document.getElementById('score-text').innerText = `Você acertou ${score} de ${questions.length} questões!`;
}