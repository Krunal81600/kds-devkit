# KDS DevKit

A small, dependency-free Node.js command-line toolkit for basic website QA. Version 0.1.0.

## Quick start

Requires Node.js 22 or newer. Clone or extract this project, then run:

```sh
node src/cli.js https://example.org --links
npm test
```

Use `npm link` for a local `kds-devkit` command. Not yet published to npm.

## Features

HTTP status and response-header latency, HTML title and description presence, selected security headers, same-origin link discovery and optional bounded HEAD checks. Outputs JSON. See [documentation](docs/usage.md).

## Limitations

HTML extraction is heuristic, not a browser or full HTML parser. HEAD responses can differ from GET. Missing headers are observations, not proof of vulnerabilities. No JavaScript rendering, accessibility certification, responsive testing, PDF reports or Lighthouse integration yet. Only scan sites you are authorized to test; do not expose this CLI as an untrusted URL-fetching service.

## Contributing

Open an issue or pull request with a reproducible example and tests. Run `npm test` before submitting. Never include secrets or private customer data.

MIT licensed. See LICENSE.
