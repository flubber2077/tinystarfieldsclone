import Bot from './lib/bot.ts';
import generateField from './lib/generateField.ts';
import { LOCAL } from './lib/constants.ts';

const dryRun = LOCAL;

await Bot.run(generateField, { dryRun });
