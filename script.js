const display = document.querySelector('.display');
const buttons = document.querySelector('.buttons');

let firstOperand = null;
let secondOperand = null;
let currentOperator = null;
let waitingForSecondOperand = false;

// Esta função reseta todas as variáveis e o display
function resetCalculator() {
    firstOperand = null;
    secondOperand = null;
    currentOperator = null;
    waitingForSecondOperand = false;
    display.textContent = '0';
}

// Esta função atualiza o display
function updateDisplay(value) {
    if (display.textContent === '0' || waitingForSecondOperand) {
        display.textContent = value;
        waitingForSecondOperand = false;
    } else {
        display.textContent += value;
    }
}

// Esta função lida com os números clicados
function handleNumber(number) {
    updateDisplay(number);
}

// Esta função lida com os operadores clicados
function handleOperator(operator) {
    if (currentOperator && waitingForSecondOperand) {
        currentOperator = operator;
        return;
    }

    const inputValue = parseFloat(display.textContent);

    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (currentOperator) {
        const result = calculate(firstOperand, inputValue, currentOperator);
        display.textContent = result;
        firstOperand = result;
    }

    waitingForSecondOperand = true;
    currentOperator = operator;
}

// Esta função realiza o cálculo
function calculate(first, second, operator) {
    if (operator === '+') {
        return first + second;
    } else if (operator === '-') {
        return first - second;
    } else if (operator === '×') {
        return first * second;
    } else if (operator === '÷') {
        return first / second;
    }
    return second;
}

// Esta função lida com o botão de igual (=)
function handleEquals() {
    if (!currentOperator || waitingForSecondOperand) {
        return;
    }

    secondOperand = parseFloat(display.textContent);
    const result = calculate(firstOperand, secondOperand, currentOperator);

    display.textContent = result;
    firstOperand = result;
    currentOperator = null;
    waitingForSecondOperand = true;
}

// Evento de clique para todos os botões
buttons.addEventListener('click', (event) => {
    const target = event.target;
    if (target.matches('button')) {
        if (target.classList.contains('number')) {
            handleNumber(target.textContent);
        } else if (target.classList.contains('operator')) {
            handleOperator(target.textContent);
        } else if (target.classList.contains('equals')) {
            handleEquals();
        } else if (target.classList.contains('clear')) {
            resetCalculator();
        }
    }
});