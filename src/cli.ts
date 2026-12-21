#! /usr/bin/env node

import { Barrelsby } from './';
import { getArgs } from './args';

getArgs().then(args => Barrelsby(args.parse() as any));
