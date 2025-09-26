// Quiz Application JavaScript

class QuizApp {
    constructor() {
        this.questions = [
            {
                id: 1,
                question: "What is the capital city of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2,
                explanation: "Paris is the capital and largest city of France."
            },
            {
                id: 2,
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1,
                explanation: "Mars is called the Red Planet due to its reddish appearance caused by iron oxide on its surface."
            },
            {
                id: 3,
                question: "What is the largest ocean on Earth?",
                options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                correct: 3,
                explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
            },
            {
                id: 4,
                question: "Who painted the famous artwork 'The Starry Night'?",
                options: ["Pablo Picasso", "Vincent van Gogh", "Leonardo da Vinci", "Claude Monet"],
                correct: 1,
                explanation: "Vincent van Gogh painted 'The Starry Night' in 1889 while at the asylum in France."
            },
            {
                id: 5,
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correct: 2,
                explanation: "Au is the chemical symbol for gold, derived from the Latin word 'aurum'."
            },
            {
                id: 6,
                question: "Which programming language is known as the 'language of the web'?",
                options: ["Python", "Java", "JavaScript", "C++"],
                correct: 2,
                explanation: "JavaScript is often called the 'language of the web' as it runs in web browsers."
            },
            {
                id: 7,
                question: "What is the smallest unit of matter?",
                options: ["Molecule", "Atom", "Electron", "Proton"],
                correct: 1,
                explanation: "An atom is the smallest unit of ordinary matter that forms a chemical element."
            },
            {
                id: 8,
                question: "Which country is home to the kangaroo?",
                options: ["New Zealand", "South Africa", "Australia", "Argentina"],
                correct: 2,
                explanation: "Kangaroos are native to Australia and are found nowhere else in the wild."
            },
            {
                id: 9,
                question: "What is the process by which plants make their own food?",
                options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
                correct: 1,
                explanation: "Photosynthesis is the process by which plants use sunlight to synthesize nutrients from carbon dioxide and water."
            },
            {
                id: 10,
                question: "Which is the longest river in the world?",
                options: ["Amazon River", "Nile River", "Mississippi River", "Yangtze River"],
                correct: 1,
                explanation: "The Nile River is traditionally considered the longest river in the world at approximately 6,650 km."
            }
        ];

        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timePerQuestion = 30;
        this.timer = null;
        this.timeRemaining = this.timePerQuestion;
        this.userAnswers = [];
        this.quizStartTime = null;
        this.quizEndTime = null;
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.showScreen('start-screen');
    }

    bindEvents() {
        // Start button
        document.getElementById('start-btn').addEventListener('click', () => {
            this.startQuiz();
        });

        // Restart button
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.restartQuiz();
        });
    }

    showScreen(screenId) {
        // Hide all screens first
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => {
            screen.classList.remove('active');
            screen.classList.add('hidden');
        });

        // Small delay to ensure proper cleanup, then show target screen
        setTimeout(() => {
            const targetScreen = document.getElementById(screenId);
            if (targetScreen) {
                targetScreen.classList.remove('hidden');
                targetScreen.classList.add('active');
            }
        }, 50);
    }

    startQuiz() {
        // Stop any existing timer
        this.stopTimer();
        
        // Reset quiz state
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.quizStartTime = new Date();
        
        // Update displays
        document.getElementById('current-score').textContent = '0';
        
        this.showScreen('quiz-screen');
        
        // Small delay to ensure screen is shown before loading question
        setTimeout(() => {
            this.displayQuestion();
            this.updateProgress();
            this.startTimer();
        }, 100);
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        const questionElement = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options-container');
        
        if (!question || !questionElement || !optionsContainer) {
            return;
        }
        
        questionElement.textContent = question.question;
        
        // Clear previous options
        optionsContainer.innerHTML = '';
        
        // Create option buttons
        question.options.forEach((option, index) => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'option-btn';
            optionBtn.innerHTML = `
                <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                ${option}
            `;
            
            optionBtn.addEventListener('click', () => {
                this.selectAnswer(index);
            });
            
            optionsContainer.appendChild(optionBtn);
        });

        // Hide feedback
        const feedbackContainer = document.getElementById('feedback-container');
        if (feedbackContainer) {
            feedbackContainer.classList.add('hidden');
        }
    }

    selectAnswer(selectedIndex) {
        const question = this.questions[this.currentQuestionIndex];
        const options = document.querySelectorAll('.option-btn');
        
        // Disable all options
        options.forEach(option => {
            option.classList.add('disabled');
            option.style.pointerEvents = 'none';
        });

        // Stop timer
        this.stopTimer();

        // Record user answer
        this.userAnswers[this.currentQuestionIndex] = selectedIndex;

        // Show correct/incorrect styling
        const isCorrect = selectedIndex === question.correct;
        
        options.forEach((option, index) => {
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                option.classList.add('incorrect');
            }
        });

        // Update score
        if (isCorrect) {
            this.score++;
        }

        // Show feedback
        this.showFeedback(isCorrect, question.explanation);

        // Update score display
        document.getElementById('current-score').textContent = this.score;

        // Move to next question after delay
        setTimeout(() => {
            this.nextQuestion();
        }, 2500);
    }

    showFeedback(isCorrect, explanation) {
        const feedbackContainer = document.getElementById('feedback-container');
        const feedbackResult = document.getElementById('feedback-result');
        const feedbackExplanation = document.getElementById('feedback-explanation');

        if (feedbackContainer && feedbackResult && feedbackExplanation) {
            feedbackResult.textContent = isCorrect ? '✅ Correct!' : '❌ Incorrect';
            feedbackResult.className = `feedback-result ${isCorrect ? 'correct' : 'incorrect'}`;
            feedbackExplanation.textContent = explanation;

            feedbackContainer.classList.remove('hidden');
        }
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex < this.questions.length) {
            this.displayQuestion();
            this.updateProgress();
            this.resetTimer();
            this.startTimer();
        } else {
            this.endQuiz();
        }
    }

    updateProgress() {
        const currentQuestionElement = document.getElementById('current-question');
        const progressFill = document.getElementById('progress-fill');
        
        if (currentQuestionElement) {
            currentQuestionElement.textContent = this.currentQuestionIndex + 1;
        }
        
        if (progressFill) {
            const progressPercentage = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
            progressFill.style.width = `${progressPercentage}%`;
        }
    }

    startTimer() {
        this.timeRemaining = this.timePerQuestion;
        this.updateTimerDisplay();
        
        this.timer = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();
            
            if (this.timeRemaining <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    resetTimer() {
        this.stopTimer();
        this.timeRemaining = this.timePerQuestion;
        this.updateTimerDisplay();
    }

    updateTimerDisplay() {
        const timerSeconds = document.getElementById('timer-seconds');
        const timerProgress = document.getElementById('timer-progress');
        
        if (timerSeconds) {
            timerSeconds.textContent = this.timeRemaining;
        }
        
        if (timerProgress) {
            // Update circular progress
            const circumference = 2 * Math.PI * 45; // radius is 45
            const progress = (this.timeRemaining / this.timePerQuestion) * circumference;
            timerProgress.style.strokeDashoffset = circumference - progress;
            
            // Change color when time is running out
            if (this.timeRemaining <= 10) {
                timerProgress.style.stroke = 'var(--color-error)';
                if (timerSeconds) {
                    timerSeconds.style.color = 'var(--color-error)';
                }
            } else {
                timerProgress.style.stroke = 'var(--color-primary)';
                if (timerSeconds) {
                    timerSeconds.style.color = 'var(--color-text)';
                }
            }
        }
    }

    timeUp() {
        const question = this.questions[this.currentQuestionIndex];
        const options = document.querySelectorAll('.option-btn');
        
        // Disable all options
        options.forEach(option => {
            option.classList.add('disabled');
            option.style.pointerEvents = 'none';
        });

        // Stop timer
        this.stopTimer();

        // Record no answer
        this.userAnswers[this.currentQuestionIndex] = -1;

        // Show correct answer
        if (options[question.correct]) {
            options[question.correct].classList.add('correct');
        }

        // Show feedback
        this.showFeedback(false, question.explanation);

        // Move to next question after delay
        setTimeout(() => {
            this.nextQuestion();
        }, 2500);
    }

    endQuiz() {
        this.quizEndTime = new Date();
        this.stopTimer();
        this.showResults();
        this.showScreen('results-screen');
    }

    showResults() {
        const totalQuestions = this.questions.length;
        const percentage = Math.round((this.score / totalQuestions) * 100);
        const timeTaken = Math.round((this.quizEndTime - this.quizStartTime) / 1000);
        const incorrectAnswers = totalQuestions - this.score;

        // Update result displays
        const finalScoreElement = document.getElementById('final-score');
        const finalPercentageElement = document.getElementById('final-percentage');
        const correctAnswersElement = document.getElementById('correct-answers');
        const incorrectAnswersElement = document.getElementById('incorrect-answers');
        const timeTakenElement = document.getElementById('time-taken');

        if (finalScoreElement) finalScoreElement.textContent = this.score;
        if (finalPercentageElement) finalPercentageElement.textContent = percentage;
        if (correctAnswersElement) correctAnswersElement.textContent = this.score;
        if (incorrectAnswersElement) incorrectAnswersElement.textContent = incorrectAnswers;
        if (timeTakenElement) timeTakenElement.textContent = `${timeTaken}s`;

        // Performance message and icon
        const performanceIcon = document.getElementById('performance-icon');
        const performanceText = document.getElementById('performance-text');

        let icon, message;
        if (percentage >= 90) {
            icon = '🏆';
            message = 'Outstanding! You\'re a quiz champion!';
        } else if (percentage >= 80) {
            icon = '🎯';
            message = 'Excellent work! Great knowledge!';
        } else if (percentage >= 70) {
            icon = '👍';
            message = 'Good job! You passed the quiz!';
        } else if (percentage >= 50) {
            icon = '📚';
            message = 'Not bad! Keep studying and try again!';
        } else {
            icon = '💪';
            message = 'Don\'t give up! Practice makes perfect!';
        }

        if (performanceIcon) performanceIcon.textContent = icon;
        if (performanceText) performanceText.textContent = message;
    }

    restartQuiz() {
        // Stop any running timer
        this.stopTimer();
        
        // Reset all state
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timeRemaining = this.timePerQuestion;
        this.userAnswers = [];
        this.quizStartTime = null;
        this.quizEndTime = null;
        
        // Reset displays
        const currentScoreElement = document.getElementById('current-score');
        const progressFillElement = document.getElementById('progress-fill');
        const timerSecondsElement = document.getElementById('timer-seconds');
        const timerProgressElement = document.getElementById('timer-progress');

        if (currentScoreElement) currentScoreElement.textContent = '0';
        if (progressFillElement) progressFillElement.style.width = '0%';
        if (timerSecondsElement) {
            timerSecondsElement.textContent = this.timePerQuestion;
            timerSecondsElement.style.color = 'var(--color-text)';
        }
        if (timerProgressElement) {
            timerProgressElement.style.strokeDashoffset = '0';
            timerProgressElement.style.stroke = 'var(--color-primary)';
        }

        // Clear any existing content
        const optionsContainer = document.getElementById('options-container');
        if (optionsContainer) {
            optionsContainer.innerHTML = '';
        }

        const feedbackContainer = document.getElementById('feedback-container');
        if (feedbackContainer) {
            feedbackContainer.classList.add('hidden');
        }
        
        // Show start screen
        this.showScreen('start-screen');
    }
}

// Initialize the quiz app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});

// Handle visibility change to pause/resume timer when tab is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause timer logic can be added here if needed
    } else {
        // Resume timer logic can be added here if needed
    }
});

// Prevent context menu on option buttons for better mobile experience
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.option-btn')) {
        e.preventDefault();
    }
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Check if we're in quiz screen
    const quizScreen = document.getElementById('quiz-screen');
    if (!quizScreen || !quizScreen.classList.contains('active')) return;

    // Handle number keys 1-4 for option selection
    if (e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        const options = document.querySelectorAll('.option-btn');
        if (options[optionIndex] && !options[optionIndex].classList.contains('disabled')) {
            options[optionIndex].click();
        }
    }
    
    // Handle A-D keys for option selection
    if (e.key.toLowerCase() >= 'a' && e.key.toLowerCase() <= 'd') {
        const optionIndex = e.key.toLowerCase().charCodeAt(0) - 'a'.charCodeAt(0);
        const options = document.querySelectorAll('.option-btn');
        if (options[optionIndex] && !options[optionIndex].classList.contains('disabled')) {
            options[optionIndex].click();
        }
    }
});