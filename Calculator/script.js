const calculator = document.querySelector('.Calculator');
const display = document.getElementById('inputBox');
const status = document.getElementById('calculation-status');

function calculate(expression) {
    const numberPattern = /\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)/iy;
    const operatorPattern = /\s*([+*/%\-])/y;
    let position = 0;

    function readNumber() {
        numberPattern.lastIndex = position;
        const match = numberPattern.exec(expression);
        if (!match) return null;
        position = numberPattern.lastIndex;
        return Number(match[1]);
    }

    let term = readNumber();
    if (term === null) return null;
    let total = 0;

    // Finish each product, quotient or remainder before adding its term to the total.
    while (position < expression.length) {
        operatorPattern.lastIndex = position;
        const operator = operatorPattern.exec(expression);
        if (!operator) return null;
        position = operatorPattern.lastIndex;
        const number = readNumber();
        if (number === null) return null;

        switch (operator[1]) {
            case '+':
            case '-':
                total += term;
                term = operator[1] === '+' ? number : -number;
                break;
            case '*':
                term *= number;
                break;
            case '/':
                term /= number;
                break;
            case '%':
                term %= number;
                break;
        }
    }
    return total + term;
}

function evaluateDisplay() {
    const result = calculate(display.value.trim());
    if (result === null) return;
    if (!Number.isFinite(result)) {
        status.textContent = 'The expression has no finite result.';
        return;
    }
    display.value = String(result);
}

function clearStatus() {
    status.textContent = '';
}

display.addEventListener('input', clearStatus);
display.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.isComposing) {
        event.preventDefault();
        evaluateDisplay();
    }
});

calculator.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const key = button.textContent.trim();
    clearStatus();
    switch (key) {
        case 'AC':
            display.value = '';
            break;
        case 'DEL':
            display.value = display.value.slice(0, -1);
            break;
        case '=':
            evaluateDisplay();
            break;
        default:
            display.value += key;
    }
});
