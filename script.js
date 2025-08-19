document.addEventListener('DOMContentLoaded', function () {
    const fnumber = document.getElementById('fnumber');
    const snumber = document.getElementById('snumber');
    const result = document.getElementById('result');

    function calculate(operation) {
        const num1 = parseFloat(fnumber.value);
        const num2 = parseFloat(snumber.value);

        if (isNaN(num1) || isNaN(num2)) {
            result.textContent = 'Please enter both numbers';
            return;
        }

        let res;
        switch (operation) {
            case 'add':
                res = num1 + num2;
                break;
            case 'sub':
                res = num1 - num2;
                break;
            case 'div':
                res = num2 !== 0 ? num1 / num2 : 'Cannot divide by zero';
                break;
            case 'mul':
                res = num1 * num2;
                break;
            case 'mod':
                res = num2 !== 0 ? num1 % num2 : 'Cannot mod by zero';
                break;
        }
        result.textContent = 'Result: ' + res;
    }

    document.getElementById('add').onclick = () => calculate('add');
    document.getElementById('sub').onclick = () => calculate('sub');
    document.getElementById('div').onclick = () => calculate('div');
    document.getElementById('mul').onclick = () => calculate('mul');
    document.getElementById('mod').onclick = () => calculate('mod');
});