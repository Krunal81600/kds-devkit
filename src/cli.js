#!/usr/bin/env node
import {audit} from './audit.js';
const [url,...flags]=process.argv.slice(2);
if(!url||url==='--help'){console.log('Usage: kds-devkit <http(s) URL> [--links]');process.exit(0)}
if(flags.some(f=>f!=='--links')){console.error('Unknown option');process.exit(2)}
try{const report=await audit(url,{checkLinks:flags.includes('--links')});console.log(JSON.stringify(report,null,2));if(report.status>=400||report.linkChecks?.some(l=>l.status>=400||l.error))process.exitCode=1}catch(e){console.error(e.message);process.exitCode=2}
