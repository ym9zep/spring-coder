#!/usr/bin/env node

import { Command } from 'commander';
import { initCommand } from './commands/init.js';

const program = new Command();

program
  .name('spring-coder')
  .description('AI Coding Tools Skills Installer')
  .version('1.0.0');

program
  .command('init')
  .description('Initialize AI coding tool skills in the current project')
  .action(initCommand);

program.parse();
