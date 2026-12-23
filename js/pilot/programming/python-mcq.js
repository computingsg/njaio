        const questions = [
            {
                question: "What is Python?",
                options: ["A high-level interpreted programming language", "A compiled low-level language like C++", "A relational database management system", "A graphical user interface designer"],
                correct: 0,
                explanation: "Python is a popular high-level programming language known for its readability and versatility."
            },
            {
                question: "How do you print 'Hello World' in Python?",
                options: ["echo 'Hello World'", "System.out.println('Hello World')", "print('Hello World')", "console.log('Hello World')"],
                correct: 2,
                explanation: "The print() function is used to output text to the console in Python."
            },
            {
                question: "Which symbol is used for comments in Python?",
                options: ["//", "/* */", "--", "#"],
                correct: 3,
                explanation: "In Python, the hash symbol (#) is used to start a single-line comment."
            },
            {
                question: "What is a list in Python?",
                options: ["A single numerical value", "A collection of ordered items", "A block of code or function", "A database table or schema"],
                correct: 1,
                explanation: "A list is a mutable, ordered sequence of items, defined using square brackets []."
            },
            {
                question: "Why is Python popular for AI?",
                options: ["It has a large ecosystem of libraries like NumPy and PyTorch", "It runs directly on the hardware without an OS", "It is the only language that supports mathematics", "It was created specifically by an AI model"],
                correct: 0,
                explanation: "Python's popularity in AI stems from its simplicity and the vast collection of powerful libraries available for data science and machine learning."
            },
            {
                question: "How do you assign the value 10 to a variable named 'x'?",
                options: ["10 = x", "x = 10", "x : 10", "set x 10"],
                correct: 1,
                explanation: "In Python, the equals sign (=) is the assignment operator. It assigns the value on the right to the variable name on the left."
            },
            {
                question: "Which loop is best when you want to iterate through a list of items?",
                options: ["if loop", "while loop", "for loop", "do-while loop"],
                correct: 2,
                explanation: "A 'for' loop is designed to iterate over a sequence (like a list or string). Example: 'for item in list:'."
            },
            {
                question: "How do you define a function in Python?",
                options: ["def my_function():", "function my_function():", "func my_function():", "define my_function():"],
                correct: 0,
                explanation: "The 'def' keyword is used to start a function definition, followed by the function name and parentheses."
            },
            {
                question: "What is a Dictionary in Python?",
                options: ["A simple list of text strings", "A sorted array of numbers", "A physical book digitized", "A collection of Key-Value pairs"],
                correct: 3,
                explanation: "Dictionaries store data values in key:value pairs. Example: {'name': 'Alice', 'age': 25}. You access values by their key."
            },
            {
                question: "How do you use code from another file or library (like 'math')?",
                options: ["include math", "import math", "use math", "require math"],
                correct: 1,
                explanation: "The 'import' keyword loads an external module so you can use its functions. Example: 'import math' allows you to use 'math.sqrt()'."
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
