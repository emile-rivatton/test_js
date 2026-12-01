import figlet from "./node/node_modules/figlet/dist/node-figlet.cjs";

async function doStuff() {
    const text = await figlet.text("je cours plus vite que toi");
    console.log(text);
}

doStuff();

import chalk from './node/node_modules/chalk/source/index.js';

console.log(chalk.blue('je cours plus vite que toi'));