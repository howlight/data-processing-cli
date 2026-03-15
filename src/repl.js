import readline from 'readline';

export function startRepl() {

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

    rl.prompt();
  })

  rl.on('SIGINT', () => {
    console.log('Thank you for using Data Processing CLI!');
    process.exit();
  });

}