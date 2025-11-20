export const add = (a, b) => a + b;

export const subtract = (a, b) => a - b;

export const multiply = (a, b) => a * b;

export const divide = (a, b) => {
    if (b === 0) {
        throw new Error('Cannot divide by zero');
    }
    return a / b;
};

const OPERATIONS = {
    add,
    subtract,
    multiply,
    divide,
};

export const calculate = (operation, a, b) => {
    const fn = OPERATIONS[operation];

    if (typeof fn !== 'function') {
        throw new Error(`Unsupported operation: ${operation}`);
    }

    return fn(a, b);
};
