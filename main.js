import * as calculator from './calculator.js';
import * as mathUtils from './mathUtils.js';

import { getFileExtension, joinPathSegments, getAbsolutePath, getPathDetails } from './pathUtils.js';

const relativePath = './main.js';

console.log('Absolute path:', getAbsolutePath(relativePath));
console.log('File extension:', getFileExtension(relativePath));
console.log('Joined path:', joinPathSegments('src', 'controllers', 'app.js'));
console.log('Path details:', getPathDetails(relativePath));


console.log('--- Calculator examples ---');
console.log(`5 + 3 = ${calculator.add(5, 3)}`);
console.log(`10 - 4 = ${calculator.subtract(10, 4)}`);
console.log(`calculate("multiply", 6, 7) = ${calculator.calculate('multiply', 6, 7)}`);

try {
    console.log(`10 / 2 = ${calculator.divide(10, 2)}`);
    console.log('Attempting division by zero...');
    console.log(calculator.divide(10, 0));
} catch (error) {
    console.error(`Division error: ${error.message}`);
}

console.log('\n--- Math utils examples ---');
console.log(`isEven(8) -> ${mathUtils.isEven(8)}`);
console.log(`isOdd(13) -> ${mathUtils.isOdd(13)}`);
console.log(`square(9) -> ${mathUtils.square(9)}`);
console.log(`cube(3) -> ${mathUtils.cube(3)}`);

