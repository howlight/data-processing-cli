import readline from 'readline';

export function startRepl(currentDir) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> '
  });

  rl.prompt();

  rl.on('line', (line) => {
    const input = line.trim();

    if (input === '.exit') {
      console.log('Thank you for using Data Processing CLI!');
      process.exit();
    }

    const parts = input.split(' ');
    const command = parts[0];
    const args = parts.slice(1);

    const allowedCommands = ['cd', 'ls', 'up'];

    if (!allowedCommands.includes(command)) {
      console.log('Invalid input');
      rl.prompt();
      return;
    }

    console.log(`Command: ${command}`);
    console.log(`Args:`, args);
    console.log(`You are currently in ${currentDir}`);

    rl.prompt();
  });

  rl.on('SIGINT', () => {
    console.log('Thank you for using Data Processing CLI!');
    process.exit();
  });
}