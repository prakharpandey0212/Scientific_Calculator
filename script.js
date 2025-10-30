document.addEventListener('DOMContentLoaded', () => {
    const displayInput = document.getElementById('displayInput');
    const displayResult = document.getElementById('displayResult');
    let ans = 0; // Stores the last calculated answer
    let memory = 0; // Stores a value for memory operations

    // A map to convert button IDs to displayable characters and their corresponding evaluation functions
    const buttonFunctions = {
        'shift': () => {
            // Shift functionality
        },
        'alpha': () => {
            // Alpha functionality
        },
        'mode': () => {
            // Mode functionality
        },
        'on': () => {
            // ON button logic - acts like AC in this case for simplicity
            clearAll();
        },
        'AC': () => {
            clearAll();
        },
        'DEL': () => {
            const currentInput = displayInput.innerText;
            if (currentInput.length > 1) {
                displayInput.innerText = currentInput.slice(0, -1);
            } else {
                displayInput.innerText = '0';
            }
        },
        '=': () => {
            evaluateExpression();
        },
        'M+': () => {
            try {
                memory += parseFloat(displayResult.innerText);
            } catch (e) {
                displayResult.innerText = 'Error';
            }
        },
        'Ans': () => {
            insert(ans);
        },
        '√': 'Math.sqrt(',
        'x²': '**2',
        'x³': '**3',
        '1/x': '1/',
        '1/x²': '1/(',
        '^': '**',
        'ln': 'Math.log(',
        'x!': '!',
        'sin': 'Math.sin(',
        'cos': 'Math.cos(',
        'tan': 'Math.tan(',
        'log': 'Math.log10(',
        '10^X': '10**',
        '(': '(',
        ')': ')',
        '%': '/100*',
        'EXP': 'e',
        'pol': '', // Placeholder for more complex functions
        'nCr': '', // Placeholder for more complex functions
        'b/c': '', // Placeholder for more complex functions
        'RGL': '', // Placeholder for more complex functions
        'ENG': '', // Placeholder for more complex functions
        ',': ',',
        'x': '*',
        '+': '+',
        '-': '-',
        '.': '.',
        '0': '0',
        '1': '1',
        '2': '2',
        '3': '3',
        '4': '4',
        '5': '5',
        '6': '6',
        '7': '7',
        '8': '8',
        '9': '9'
    };

    // Main functions
    function insert(value) {
        if (displayInput.innerText === '0' || displayInput.innerText === 'Error') {
            displayInput.innerText = value;
        } else {
            displayInput.innerText += value;
        }
    }

    function clearAll() {
        displayInput.innerText = '0';
        displayResult.innerText = '0';
    }

    function evaluateExpression() {
        try {
            let expr = displayInput.innerText;

            // Handle factorials (e.g., 5!)
            expr = expr.replace(/(\d+)!/g, (match, n) => {
                let num = parseInt(n);
                if (num < 0) throw new Error("Factorial of negative number");
                let result = 1;
                for (let i = 2; i <= num; i++) {
                    result *= i;
                }
                return result;
            });

            // Handle special replacements
            expr = expr.replace(/Ans/g, ans)
                       .replace(/log\(/g, 'Math.log10(')
                       .replace(/ln\(/g, 'Math.log(')
                       .replace(/√\(/g, 'Math.sqrt(')
                       .replace(/sin\(/g, 'Math.sin(')
                       .replace(/cos\(/g, 'Math.cos(')
                       .replace(/tan\(/g, 'Math.tan(');

            ans = eval(expr);

            if (!isFinite(ans)) {
                throw new Error("Invalid input");
            }

            displayResult.innerText = ans;
        } catch (e) {
            displayResult.innerText = 'Error';
            ans = 0;
        }
    }

    // Event listener setup
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', () => {
            const buttonId = button.id;
            const handler = buttonFunctions[buttonId];

            if (typeof handler === 'function') {
                handler(); // Execute the function directly
            } else if (typeof handler === 'string') {
                insert(handler); // Insert the mapped string
            }
            // For buttons without a function, we do nothing
        });
    });
});