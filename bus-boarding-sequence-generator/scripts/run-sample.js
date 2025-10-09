#!/usr/bin/env node
const path = require('path');
const child = require('child_process');

const target = path.join(__dirname, '..', 'backend', 'scripts', 'run-sample.js');
child.fork(target, [], { stdio: 'inherit' });
