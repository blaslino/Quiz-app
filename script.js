// Variables globales y referencias al DOM 
const questions = [
    {
        question: "¿Quien es el mejor jugador de futbol en la historia?",
        options: ["Messi", "Ronaldo", "Pelé", "Maradona"],
        correctAnswer: "Messi"
    },
    {
        question: "¿Cual es una comida tipica de Argentina?",
        options: ["Gohan", "Sushi", "Cazuela de mariscos", "Asado"],
        correctAnswer: "Asado"
    },

    {
        question: "¿Cuál es el país más grande del mundo por superficie?",
        options: ["China", "Canadá", "Estados Unidos", "Rusia"],
        correctAnswer: "Rusia"
    },
    {
        question: "¿En qué continente se encuentra Egipto?",
        options: ["África", "Asia", "Europa", "América"],
        correctAnswer: "África"
    },
    {
        question: "¿Cuál es el océano más grande del planeta?",
        options: ["Atlántico", "Índico", "Ártico", "Pacífico"],
        correctAnswer: "Pacífico"
    },
    {
        question: "¿Quién escribió Cien años de soledad?",
        options: ["Mario Vargas Llosa", "Gabriel García Márquez", "Isabel Allende", "Pablo Neruda"],
        correctAnswer: "Gabriel García Márquez"
    },
    {
        question: "¿Cuántos planetas hay en el sistema solar?",
        options: ["7", "8", "9", "10"],
        correctAnswer: "8"
    },
    {
        question: "¿Quién pintó La última cena?",
        options: ["Miguel Ángel", "Leonardo da Vinci", "Van Gogh", "Picasso"],
        correctAnswer: "Leonardo da Vinci"
    },
];

let currentQuestionIndex = 0;
let score = 0;
let answeredThisQuestion = false;

// Referencias a los elementos del DOM
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const resultDiv = document.getElementById("result");
const quizContainer = document.getElementById("quiz-container");


//Funciones principales 

// Muestra la pregunta actual y sus opcione 
function displayQuestion() {
    answeredThisQuestion = false;
    resultDiv.textContent = ''; 
    nextBtn.style.display = 'none'; 
    
    // Obtener la pregunta actual del array
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    // Esto para limpiar las opciones anteriores
    optionsContainer.innerHTML = '';
    
    // Crear y añadir los botones de opción
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => checkAnswer(option, button));
        optionsContainer.appendChild(button);
    });
}

/**
 * Verifica la respuesta seleccionada por el usuario (Ayuda IA)
 * @param {string} selectedOption - La opción seleccionada.
 * @param {HTMLElement} clickedButton - El botón que fue presionado.
 */
function checkAnswer(selectedOption, clickedButton) {
    if (answeredThisQuestion) {
        return; // Salir si ya se respondió
    }
    
    answeredThisQuestion = true;
    const currentQuestion = questions[currentQuestionIndex];

    // Deshabilitar todos los botones de opciones
    Array.from(optionsContainer.children).forEach(button => {
        button.disabled = true;
        button.classList.add('disabled'); 
    });

    if (selectedOption === currentQuestion.correctAnswer) {
        score++;
        resultDiv.textContent = "¡Correcto!";
        clickedButton.classList.add('correct');
        resultDiv.className = 'correct-result';
    } else {
        resultDiv.textContent = `¡Incorrecto! La respuesta es: ${currentQuestion.correctAnswer}`;
        clickedButton.classList.add('incorrect');
        resultDiv.className = 'incorrect-result';
    }

    // Mostrar el botón de siguiente
    nextBtn.style.display = 'block';
}


/* Pasa a la siguiente pregunta o muestra el resultado final */
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResult();
    }
}

// Muestra el resultado final del quiz
function showResult() {
    quizContainer.innerHTML = ''; 

    const finalMessage = document.createElement('h2');
    finalMessage.textContent = `¡Juego terminado, tu puntuación fue de ${score} de ${questions.length}!`;
    quizContainer.appendChild(finalMessage);

    const restartButton = document.createElement('button');
    restartButton.textContent = 'Jugar de nuevo';
    restartButton.classList.add('restart-btn');
    restartButton.addEventListener('click', restartQuiz);
    quizContainer.appendChild(restartButton); 
}

//Reinicia el quiz a su estado inicial.
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answeredThisQuestion = false;

    // Reconstruir el HTML del quiz
    quizContainer.innerHTML = `
        <p id="question">Aquí irá la pregunta.</p>
        <div id="options-container"></div>
        <button id="next-btn" style="display:none;">Siguiente</button>
        <div id="result"></div>
    `;

    // Esto es impo para que el código funcione después de un reinicio
    questionElement = document.getElementById("question");
    optionsContainer = document.getElementById("options-container");
    nextBtn = document.getElementById("next-btn");
    resultDiv = document.getElementById("result");
    
    nextBtn.addEventListener('click', nextQuestion);

    // Iniciar el quiz
    displayQuestion();
}

// --- Event Listeners iniciales y llamada a la función de inicio ---
nextBtn.addEventListener('click', nextQuestion);
displayQuestion(); 