#! /usr/bin/env node

import { Barrelsby } from './';
import { getArgs } from './args';

Barrelsby(getArgs().parseSync() as any);
