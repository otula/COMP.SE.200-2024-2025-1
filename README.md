# Utility library unit tests

[![Unit tests and coverage](https://github.com/ruowen6/se200-p2/actions/workflows/ci.yml/badge.svg)](https://github.com/ruowen6/se200-p2/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/ruowen6/se200-p2/badge.svg?branch=main)](https://coveralls.io/github/ruowen6/se200-p2?branch=main)

Unit tests for ten selected functions of the utility library in `src/`, made for the COMP.SE.200 Software Testing course, Part 2.
The tested files are `toNumber`, `isEmpty`, `toFinite`, `get`, `reduce`, `ceil`, `eq`, `filter`, `words` and `chunk`.
The `src/.internal` folder is excluded from the tests and from the coverage reports.

## Running the tests locally

Requirements: Node.js 22 and npm.

```bash
npm ci
npm test            # run all tests
npm run coverage    # run the tests and print coverage; writes coverage/index.html and coverage/lcov.info
npm run report      # run the tests and write an HTML report to mochawesome-report/
npm run test:ci     # the command used in GitHub Actions: tests, coverage and the HTML report in one run
```

## CI pipeline

The GitHub Actions workflow in `.github/workflows/ci.yml` runs on every push and pull request.
It installs the dependencies, runs `npm run test:ci`, sends `coverage/lcov.info` to Coveralls and saves the reports as a build artifact.

---

## Original template notes

This is a project template for students participating in Software Testing course
at Tampere University.

The repository only contains the source code that is under testing, `package.json` skeleton
and LICENSE file.

Source code folder contains a separate license file that must **NOT** be removed under any circumstances!
Removing this license file directly violates terms and conditions of the software under testing.
Individuals who remove or modify the license file will also carry the consequences.
