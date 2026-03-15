import os from 'os';
import { startRepl } from './repl.js';

const state = {
  currentDir: os.homedir()
};

console.log('Welcome to Data Processing CLI!');
console.log(`You are currently in ${state.currentDir}`);

startRepl(state);