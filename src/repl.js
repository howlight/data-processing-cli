import readline from 'readline';
import { up, cd, ls } from './navigation.js';

export function startRepl(state) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> '
  });

  rl.prompt();

  rl.on('line', async (line) => {
    const input = line.trim();

    if (input === '.exit') {
      console.log('Thank you for using Data Processing CLI!');
      process.exit();
    }

    const parts = input.split(' ');
    const command = parts[0];
    const args = parts.slice(1);

    try {
      switch (command) {
        case 'up':
          up(state);
          break;

        case 'cd':
          if (!args[0]) {
            console.log('Invalid input');
            rl.prompt();
            return;
          }
          await cd(state, args[0]);
          break;

        case 'ls':
          await ls(state);
          break;

        default:
          console.log('Invalid input');
          rl.prompt();
          return;
      }

      console.log(`You are currently in ${state.currentDir}`);

    } catch {
      console.log('Operation failed');
    }

    rl.prompt();
  });

  rl.on('SIGINT', () => {
    console.log('Thank you for using Data Processing CLI!');
    process.exit();
  });
}