        const questions = [
            {
                question: "What is a DataFrame?",
                options: ["A video compression format", "A single scalar value", "A 3D graphical model", "A 2D labeled data structure like a spreadsheet"],
                correct: 3,
                explanation: "A DataFrame is Pandas' primary data structure, representing tabular data with rows and columns."
            },
            {
                question: "How do you read a CSV file in Pandas?",
                options: ["pd.open('file.csv')", "pd.read_csv('file.csv')", "csv.read('file.csv')", "pd.load('file.csv')"],
                correct: 1,
                explanation: "pd.read_csv() is the standard function to load comma-separated values into a DataFrame."
            },
            {
                question: "What does df.head() do?",
                options: ["Deletes the first row of data", "Shows only the column headers", "Shows the first 5 rows of the DataFrame", "Calculates the sum of the first column"],
                correct: 2,
                explanation: "df.head() returns the first n rows (default 5) for a quick preview of the data."
            },
            {
                question: "How do you select a single column 'Age' from DataFrame df?",
                options: ["df['Age']", "df.select('Age')", "df(Age)", "df.Age()"],
                correct: 0,
                explanation: "Columns can be accessed using dictionary-style indexing df['Age'] or attribute access df.Age."
            },
            {
                question: "What is the purpose of df.groupby()?",
                options: ["To sort data alphabetically", "To remove duplicate rows", "To visualize data as a graph", "To group data based on categories for aggregation"],
                correct: 3,
                explanation: "groupby() splits the data into groups based on some criteria, allowing you to apply functions like sum() or mean() to each group."
            },
            {
                question: "What does df.describe() do?",
                options: ["Generates descriptive statistics (mean, std, min, max) for numerical columns", "Describes the text content of the dataframe", "Prints the list of column names", "Shows the first row of the dataframe"],
                correct: 0,
                explanation: "df.describe() provides a quick statistical summary of your dataset, which is a great first step in Exploratory Data Analysis (EDA)."
            },
            {
                question: "How do you filter a DataFrame to show only rows where column 'A' is greater than 5?",
                options: ["df.filter('A' > 5)", "df.get('A' > 5)", "df[df['A'] > 5]", "df.where('A' > 5)"],
                correct: 2,
                explanation: "This is called 'Boolean Indexing'. df['A'] > 5 creates a mask of True/False values, and passing this mask to df[] selects only the True rows."
            },
            {
                question: "What is the difference between .loc and .iloc?",
                options: [".loc is faster than .iloc", ".loc selects by Label (name); .iloc selects by Integer Index (position)", ".loc is for selecting columns only", ".iloc is for selecting rows only"],
                correct: 1,
                explanation: ".loc['row_name'] uses the actual index label. .iloc[0] uses the zero-based position, regardless of the index name."
            },
            {
                question: "Which function is used to remove rows with missing values (NaN)?",
                options: ["df.delete()", "df.remove()", "df.clean()", "df.dropna()"],
                correct: 3,
                explanation: "df.dropna() removes any row (or column) that contains at least one missing value. Alternatively, df.fillna() can replace them with a value."
            },
            {
                question: "How do you combine two DataFrames based on a common key (similar to SQL JOIN)?",
                options: ["pd.merge()", "pd.combine()", "pd.add()", "pd.mix()"],
                correct: 0,
                explanation: "pd.merge() is a powerful function for joining datasets on specific columns, supporting inner, outer, left, and right joins."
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
