import fs from 'fs';
import type Yargs from 'yargs';
import { importEsm } from './importEsm';
import { Arguments, getOptionsConfig } from './options/options';

const configParser = (configPath: string): any => {
  const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

  // Backwards compatibility for directory string, as opposed to an array
  if (config.directory && typeof config.directory === 'string') {
    config.directory = [config.directory];
  }

  return config;
};

export async function getArgs(): Promise<Yargs.Argv<Arguments>> {
  // yargs 18 is ESM only and no longer offers a singleton instance.
  const { default: yargs } = await importEsm<{ default: typeof Yargs }>('yargs');

  // @ts-ignore Work around deep types.
  return yargs(process.argv.slice(2))
    .usage('Usage: barrelsby [options]')
    .example('barrelsby', 'Run barrelsby')

    .options(getOptionsConfig(configParser))

    .version()
    .alias('v', 'version')
    .default('v', false)
    .help('h')
    .alias('h', 'help')
    .default('h', false);
}
