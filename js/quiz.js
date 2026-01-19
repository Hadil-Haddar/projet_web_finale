// Quiz Functionality
const quizForm = document.getElementById('quizForm');
if (quizForm) {
    const quizAnswers = {
        q1: 'c',
        q2: 'a',
        q3: 'b',
        q4: 'a',
        q5: 'b',
        q6: 'b',
        q7: 'b',
        q8: 'a',
        q9: 'a',
        q10: 'b'
    };

    const quizQuestions = {
        q1: 'Quel langage est principalement utilisé pour les applications web côté serveur?',
        q2: 'Quelle est la fonction principale d\'une base de données?',
        q3: 'Quel framework JavaScript est utilisé pour construire des interfaces utilisateur?',
        q4: 'Git est un outil de...',
        q5: 'Quel est le rôle du CSS?',
        q6: 'SQL est utilisé pour...',
        q7: 'Quel est le type de données d\'une variable en JavaScript?',
        q8: 'RESTful API utilise principalement quels verbes HTTP?',
        q9: 'L\'héritage en POO permet de...',
        q10: 'Quel est le principal avantage du responsive design?'
    };

    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();

        let score = 0;
        const answers = [];

        for (let i = 1; i <= 10; i++) {
            const questionKey = `q${i}`;
            const selectedAnswer = document.querySelector(`input[name="${questionKey}"]:checked`);

            if (!selectedAnswer) {
                alert(`Veuillez répondre à la question ${i}`);
                return;
            }

            const userAnswer = selectedAnswer.value;
            const isCorrect = userAnswer === quizAnswers[questionKey];

            if (isCorrect) {
                score++;
            }

            answers.push({
                question: quizQuestions[questionKey],
                number: i,
                isCorrect: isCorrect
            });
        }

        displayResults(score, answers);
    });

    function displayResults(score, answers) {
        const quizContainer = document.querySelector('.quiz-container');
        const resultsContainer = document.getElementById('resultsContainer');
        const scoreText = document.getElementById('scoreText');
        const scorePercentage = document.getElementById('scorePercentage');
        const answersReview = document.getElementById('answersReview');

        scoreText.textContent = `${score}/10`;
        const percentage = (score / 10) * 100;
        scorePercentage.textContent = `${Math.round(percentage)}%`;

        let reviewHTML = '<h3>Réponses Correctes</h3>';
        answers.forEach(answer => {
            const className = answer.isCorrect ? 'correct' : 'incorrect';
            const status = answer.isCorrect ? '✓ Correct' : '✗ Incorrect';
            reviewHTML += `
                <div class="answer-item ${className}">
                    <strong>Q${answer.number}: ${answer.isCorrect ? '✓' : '✗'}</strong>
                    <p>${answer.question}</p>
                </div>
            `;
        });

        answersReview.innerHTML = reviewHTML;
        quizForm.style.display = 'none';
        resultsContainer.style.display = 'block';
    }
}