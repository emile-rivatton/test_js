import figlet from "./node/node_modules/figlet/dist/node-figlet.cjs";

async function doStuff() {
    const text = await figlet.text("je bench plus que toi");
    console.log(text);
}

doStuff();

import chalk from './node/node_modules/chalk/source/index.js';

console.log(chalk.blue('je bench plus que toi'));