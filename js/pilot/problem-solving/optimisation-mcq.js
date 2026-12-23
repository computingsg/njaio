        const questions = [
            {
                question: "What is the primary goal of optimisation in machine learning training?",
                options: ["To make the source code look prettier", "To artificially increase the size of the dataset", "To sort all data points alphabetically", "To minimize a loss function (error) by adjusting model parameters"],
                correct: 3,
                explanation: "Training an AI model is essentially an optimization problem where we try to find the set of weights that results in the lowest possible error on the training data."
            },
            {
                question: "How does Gradient Descent find the minimum of a function?",
                options: ["It jumps to random points until it gets lucky", "It calculates the integral of the function", "It calculates the slope (gradient) and takes a step in the opposite direction (downhill)", "It asks the user for the answer"],
                correct: 2,
                explanation: "Imagine being on a foggy mountain. Gradient descent feels the slope under your feet and takes a step downhill. By repeating this, you eventually reach the bottom (minimum loss)."
            },
            {
                question: "What happens if your Learning Rate is too high?",
                options: ["The model might overshoot the minimum and fail to converge (diverge)", "The training will be very slow but precise", "The computer will overheat", "The model will learn too much and overfit immediately"],
                correct: 0,
                explanation: "The learning rate controls the step size. If the step is too big, you might step right over the valley (minimum) and end up on the other side, potentially bouncing back and forth forever."
            },
            {
                question: "How does Stochastic Gradient Descent (SGD) differ from standard Gradient Descent?",
                options: ["It requires a quantum computer", "It updates weights using a single random sample (or small batch) instead of the whole dataset", "It guarantees finding the global minimum every time", "It moves uphill instead of downhill"],
                correct: 1,
                explanation: "Standard Gradient Descent calculates the error for *all* data points before one step (slow). SGD takes a step after seeing just one or a few examples, which is much faster and adds noise that can help escape local minima."
            },
            {
                question: "What is a 'Local Minimum' problem in optimization?",
                options: ["When the minimum is too small to see", "When the algorithm runs only on a local computer", "When the error becomes negative", "When the algorithm stops at a valley that is not the lowest point in the entire landscape"],
                correct: 3,
                explanation: "In complex landscapes, there are many small valleys (local minima). The algorithm might get stuck in a shallow one, thinking it's the bottom, while the true deepest valley (global minimum) is further away."
            },
            {
                question: "What is an 'Objective Function'?",
                options: ["The mathematical function we want to maximize or minimize (like profit or error)", "The goal of the project written in English", "A function that objects to bad data", "A button on the screen"],
                correct: 0,
                explanation: "The objective function mathematically defines the goal. In AI, it's often a 'Loss Function' we want to minimize, or a 'Reward Function' we want to maximize."
            },
            {
                question: "What are 'Constraints' in an optimization problem?",
                options: ["The maximum speed limit of the CPU", "Conditions or limits that the solution must satisfy (e.g., budget < $100)", "The syntax errors in the code", "The physical size of the monitor"],
                correct: 1,
                explanation: "Constraints define the feasible region for the solution. You might want to minimize cost (objective) subject to quality remaining above 90% (constraint)."
            },
            {
                question: "What is the purpose of Regularization (e.g., L1, L2)?",
                options: ["To make the model training faster", "To make the model physically larger", "To sort the data automatically", "To penalize complex models to prevent overfitting"],
                correct: 3,
                explanation: "Regularization adds a penalty term to the loss function based on the size of the weights, encouraging the model to keep weights small and simple, which improves generalization."
            },
            {
                question: "What is Hyperparameter Tuning?",
                options: ["Tuning a musical instrument", "Adjusting the volume of the computer", "Systematically searching for the best settings (like learning rate, batch size) for the model", "Writing better comments in code"],
                correct: 2,
                explanation: "Model parameters (weights) are learned during training. Hyperparameters (like 'K' in KNN or learning rate) must be set *before* training, and finding the best ones is a trial-and-error optimization process."
            },
            {
                question: "What is 'Early Stopping'?",
                options: ["Stopping training when the performance on a validation set starts to get worse, to prevent overfitting", "Unplugging the computer power cord", "Stopping the project due to lack of funds", "Pausing the video game"],
                correct: 0,
                explanation: "If we train for too long, the model might start memorizing the training data (overfitting). Early stopping monitors validation error and halts training when it stops improving."
            }
        ];
        
        function renderQuestions() {
            const container = document.getElementById('questions-container');
            container.innerHTML = '';
            questions.forEach((q, index) => {
                const qDiv = document.createElement('div');
                qDiv.className = 'question-container';
                qDiv.innerHTML = `
                    <div class="question-header">
                        <div class="question-number">Question ${index + 1}</div>
                        <button class="reset-btn" onclick="resetQuestion(${index})">Reset</button>
                    </div>
                    <div class="question-text">${q.question}</div>
                    <div class="options">
                        ${q.options.map((opt, i) => `
                            <div class="option" onclick="checkAnswer(${index}, ${i}, this)" data-index="${i}">
                                ${opt}
                            </div>
                        `).join('')}
                    </div>
                    <div class="explanation" id="explanation-${index}"></div>
                `;
                container.appendChild(qDiv);
            });
        }

        function checkAnswer(qIndex, optIndex, element) {
            if (element.classList.contains('selected')) return; 
            
            const question = questions[qIndex];
            const options = element.parentElement.children;
            
            for (let opt of options) {
                opt.classList.add('selected');
                if (opt.dataset.index == question.correct) {
                    opt.classList.add('correct'); 
                }
            }
            
            const explanationDiv = document.getElementById(`explanation-${qIndex}`);
            if (optIndex === question.correct) {
                element.classList.add('correct');
                explanationDiv.className = 'explanation correct';
                explanationDiv.innerHTML = `<strong>✓ Correct!</strong><br>${question.explanation}`;
            } else {
                element.classList.add('incorrect');
                explanationDiv.className = 'explanation incorrect';
                explanationDiv.innerHTML = `<strong>✗ Incorrect.</strong><br>${question.explanation}`;
            }
            explanationDiv.style.display = 'block';
        }

        function resetQuestion(index) {
            const container = document.getElementById('questions-container').children[index];
            const options = container.querySelectorAll('.option');
            options.forEach(opt => {
                opt.className = 'option';
            });
            const explanation = document.getElementById(`explanation-${index}`);
            explanation.style.display = 'none';
        }

        renderQuestions();
