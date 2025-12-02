document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('input-form');
    const userInput = document.getElementById('user-input');
    const conversationDisplay = document.getElementById('conversation-display');
    const fileTreeDisplay = document.getElementById('file-tree');

    // --- Mock Data ---
    const mockFileTree = {
        'public/': {
            'index.html': null,
            'style.css': null,
            'script.js': null,
        },
        'src/': {
            'agent.py': null,
        },
        'README.md': null,
        'package.json': null,
    };

    // --- Initial Setup ---
    displayWelcomeMessage();
    renderFileTree(mockFileTree, fileTreeDisplay);

    // --- Event Listeners ---
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const messageText = userInput.value.trim();
        if (messageText) {
            appendMessage(messageText, 'user');
            userInput.value = '';
            // Simulate a thinking delay
            setTimeout(() => {
                generateJulesResponse(messageText);
            }, 500 + Math.random() * 500);
        }
    });

    // --- Core Functions ---
    function appendMessage(text, sender) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', sender === 'user' ? 'user-message' : 'jules-message');
        messageElement.textContent = text;
        conversationDisplay.appendChild(messageElement);
        conversationDisplay.scrollTop = conversationDisplay.scrollHeight; // Auto-scroll to the latest message
    }

    function displayWelcomeMessage() {
        appendMessage("Hello! I'm Jules. How can I help you with your software engineering task today?", 'jules');
    }

    function generateJulesResponse(userText) {
        // In a real application, this would be an API call.
        // For this demo, we'll just provide a simple, canned response.
        const response = `I've received your request: "${userText}". I am now processing it. For this demonstration, I'll just show this static response. In a real scenario, I would be executing tools and performing the task.`;
        appendMessage(response, 'jules');
    }

    function renderFileTree(tree, container, level = 0) {
        const ul = document.createElement('ul');
        ul.style.paddingLeft = `${level * 20}px`;
        ul.style.listStyleType = 'none';

        for (const name in tree) {
            const li = document.createElement('li');
            const isDirectory = name.endsWith('/');
            li.textContent = isDirectory ? `📁 ${name}` : `📄 ${name}`;
            li.style.cursor = 'pointer';

            if (isDirectory && tree[name]) {
                const nestedContainer = document.createElement('div');
                li.appendChild(nestedContainer);
                renderFileTree(tree[name], nestedContainer, level + 1);
            }

            ul.appendChild(li);
        }
        container.appendChild(ul);
    }

    // --- Calculator Logic ---
    const calcDisplay = document.getElementById('calc-display');
    let currentInput = '';
    let previousInput = '';
    let operator = null;
    let shouldResetScreen = false;

    document.querySelectorAll('.calc-btn').forEach(button => {
        button.addEventListener('click', () => {
            if (button.classList.contains('number')) {
                handleNumber(button.innerText);
            } else if (button.classList.contains('operator')) {
                handleOperator(button.innerText);
            } else if (button.classList.contains('equals')) {
                calculate();
            } else if (button.classList.contains('clear')) {
                clearCalculator();
            } else if (button.classList.contains('decimal')) {
                handleDecimal();
            }
        });
    });

    function handleNumber(num) {
        if (currentInput.length < 12) {
            if (shouldResetScreen) {
                currentInput = num;
                shouldResetScreen = false;
            } else {
                currentInput += num;
            }
            updateDisplay();
        }
    }

    function handleOperator(op) {
        if (currentInput === '') return;
        if (previousInput !== '' && !shouldResetScreen) {
            calculate();
        }
        operator = op;
        previousInput = currentInput;
        shouldResetScreen = true;
    }

    function calculate() {
        if (operator === null || shouldResetScreen) return;

        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);

        if (isNaN(prev) || isNaN(current)) return;

        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    result = 'Error';
                    clearCalculator();
                    calcDisplay.innerText = 'Error';
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }

        // Limit decimals to reasonable length
        if (!Number.isInteger(result)) {
             result = parseFloat(result.toFixed(8)).toString();
        } else {
             result = result.toString();
        }

        currentInput = result;
        operator = null;
        shouldResetScreen = true;
        updateDisplay();
    }

    function clearCalculator() {
        currentInput = '';
        previousInput = '';
        operator = null;
        updateDisplay();
    }

    function handleDecimal() {
        if (!currentInput.includes('.')) {
            currentInput += '.';
            updateDisplay();
        }
    }

    function updateDisplay() {
        calcDisplay.innerText = currentInput === '' ? '0' : currentInput;
    }
});