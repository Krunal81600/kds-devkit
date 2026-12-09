# Usage

`node src/cli.js URL [--links]` prints JSON. The optional flag checks up to 20 unique same-origin links sequentially with HEAD and does not follow link-check redirects. Initial fetch follows redirects. Requests time out after 10 seconds each; initial response bodies are limited to 2 MB. Exit codes: 0 success, 1 HTTP error or failed link check, 2 invalid arguments or request failure. `elapsedMs` measures time to response headers, not full page load. Use only trusted URLs and authorized targets.

Programmatic use: `import {audit} from './src/audit.js'`; call `await audit(url, {checkLinks:true})`.
