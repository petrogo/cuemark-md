# Publishing cuemark to npm

Status checked 2026-12-22: the name **`cuemark` is available** on the npm
registry (404). The tarball builds clean: 13 files, 31.5 kB packed,
installs and runs from a fresh project. Tests run automatically via
`prepublishOnly`.

Publishing needs Yun's own npm account (this machine is not logged in).

## One-time setup

1. Create an account at https://www.npmjs.com/signup (if needed).
2. Enable two-factor authentication (required for publishing):
   npmjs.com → avatar → Account → Two-Factor Authentication.
3. Log in on the publishing machine:

```bash
npm login        # opens browser auth flow
npm whoami       # confirm username
```

## Publish

```bash
cd cuemark-js
npm test                 # 16 tests
npm pack --dry-run       # inspect tarball contents
npm publish              # prompts for 2FA one-time code
```

Then verify:

```bash
npm view cuemark
npm install cuemark      # in a scratch project
```

## Later releases

```bash
npm version patch        # or minor / major; updates package.json + git tag
# update CHANGELOG.md
npm publish
```

Notes:

- Name is unscoped (`cuemark`), `publishConfig.access` is already `public`.
- The npm tarball contains only `src/`, README, CHANGELOG, LICENSE
  (playground/tests/examples stay in the repo).
- If the name gets taken before publishing, fall back to a scope:
  rename to `@<username>/cuemark` in package.json and publish again
  (access public already set).
- Consider adding `repository`/`homepage` to package.json once a public
  repo exists; not required for publishing.
