import os from 'os';
import { startRepl } from './repl.js';

const currentDir = os.homedir();

console.log('Welcome to Data Processing CLI!');
console.log(`You are currently in ${currentDir}`);

startRepl(currentDir);