# Student template

[![CI](https://github.com/th0ng/COMP.SE.200-2024-2025-1/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/th0ng/COMP.SE.200-2024-2025-1/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/th0ng/COMP.SE.200-2024-2025-1/badge.svg?branch=main)](https://coveralls.io/github/th0ng/COMP.SE.200-2024-2025-1?branch=main)

## Running the tests locally

Requires Node.js 22.5 or newer. No third-party packages are used; tests run on the
built-in `node:test` runner.

```sh
npm ci              # installs nothing beyond the lockfile, kept for CI parity
npm test            # runs the test suite
npm run coverage    # runs the suite with coverage; writes coverage/lcov.info
```

## Continuous integration

`.github/workflows/ci.yml` runs on every push and pull request to `main`. It installs
Node.js (22.x and 24.x), runs `npm ci` and `npm run coverage`, prints the test results
to the Actions console, and uploads `coverage/lcov.info` to Coveralls. Authentication to
Coveralls uses the built-in `GITHUB_TOKEN`; no tokens are stored in the repository.

## Purpose of this repository

This is a project template for students participating in Software Testing course
at Tampere University.

The repository only contains the source code that is under testing, `package.json` skeleton
and LICENSE file.

Source code folder contains a separate license file that must **NOT** be removed under any circumstances!
Removing this license file directly violates terms and conditions of the software under testing.
Individuals who remove or modify the license file will also carry the consequences.