import chalk from 'chalk';
import { pathToFileURL } from 'url';

export function displayMenu() {
  console.log(chalk.bold.green('\nWelcome to Node Assessment App'));
  console.log(chalk.blue('================ MENU OPTIONS ================'));
  console.log(chalk.cyan('1. Run calculator examples'));
  console.log(chalk.cyan('2. Manage files'));
  console.log(chalk.cyan('3. View activity log'));
  console.log(chalk.cyan('4. Exit'));
  console.log(chalk.blue('===\n'));
}

export function showWelcome(message) {
  console.log(chalk.green(message));
}

export function showError(message) {
  console.error(chalk.red(message));
}

export function showWarning(message) {
  console.warn(chalk.yellow(message));
}

export function showInfo(message) {
  console.info(chalk.blue(message));
}

const invokedDirectly =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (invokedDirectly) {
  showWelcome('Welcome message: System ready!');
  showError('Error message: Something went wrong.');
  showWarning('Warning message: Please check your inputs.');
  showInfo('Info message: Documentation updated.');
  displayMenu();
}

