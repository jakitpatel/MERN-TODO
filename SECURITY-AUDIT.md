# Security audit — 2026-12-23

Baseline: master at 27ab4fc15254947a1c1fecdd0698610dfc1f8529 (merged PR #36). Audit used npm 11.21.3 on Node 24.24.0 and the npm advisory registry. All 26 non-vendored files were retrieved through the GitHub connector and verified against Git blob hashes. Six reachable commit trees were enumerated; the only different non-vendored historical blobs were two previous lockfiles.

## Dependency results

| npm audit scope | Critical | High | Moderate | Low | Total before | After |
|---|---:|---:|---:|---:|---:|---:|
| Backend | 3 | 7 | 2 | 3 | 15 | 0 |
| Frontend incl. tooling | 24 | 76 | 128 | 9 | 237 | 0 |

These are npm package-level vulnerability findings (including affected parent packages), not distinct CVEs or proven exploitable application flaws. Backend: 3 direct, 12 transitive; frontend: 2 direct, 235 transitive. The original backend lock has 74 dependency entries and frontend 1,532. After: 86 backend and 118 frontend entries reported by npm. The alternative Yarn lock was separately queried against npm's bulk advisory endpoint: 1,355 unique package/version pairs, 119 affected pairs, 323 advisory matches (263 distinct advisory URLs). All 76 tracked vendor manifests were inspected: 75 versioned pairs (one browser sub-manifest has no version), 15 affected pairs, 43 advisory matches. These results overlap with npm and must not be added to the totals. Handlebars 4.7.10 has no reported matching advisory in the audited lock versions. Other minimist versions remained affected before remediation.

See the package-level and version-level inventory in SECURITY-DEPENDENCIES.md. The dependency findings come from exact versions, not merely outdated versions. Some advisories refer to features not used in this application.

## Source review and remediation

- No authentication or per-user authorization: all CRUD routes were open to anyone able to reach the API. Retained the local single-user demo's functionality while enforcing loopback binding, restricting Host and Origin, and documenting the prohibition on public exposure. This is not a substitute for authentication; a shared deployment is blocked.
- Broad CORS and uncontrolled request payloads: added explicit local allowlist, 16 KiB strict JSON limit, rejected compressed bodies, explicit field/type/length/enum validation, and Mongoose schema validation. No user-controlled query object is accepted. Malformed IDs, missing records and database errors now return controlled status codes instead of hanging or dereferencing a null document.
- Added Helmet headers, disabled X-Powered-By, sanitized database error logs and removed todo data console logging. Client only makes relative same-origin requests, aborts stale reads, handles errors and waits for successful writes before clearing/navigating. External new-tab link has rel=noopener noreferrer.
- The original server had a credential-free local MongoDB URI, not a secret. Config is now environment-based, .env files ignored. Pattern review for common token formats, private keys, credential-bearing URLs and literal secret assignments found no matches in current non-vendored text or the two distinct historical lockfiles. No vendor file content, LFS, other refs, Actions secrets or deployed infrastructure was comprehensively secret-scanned.
- CRA/react-scripts, Axios, direct body-parser and redundant Yarn lock removed. Express 5, Mongoose 9, React 19, React Router 7, Bootstrap 5 and Vite 8 installed with exact direct versions and regenerated npm lockfiles. Third-party dev dependencies are separate from runtime. All 2,003 root node_modules blobs removed from the proposed tree and ignored; historical Git objects are not rewritten.
- Added backend HTTP and schema tests, client interaction tests, an optional isolated real MongoDB test, CI and Dependabot configuration. Root README documents Node 24 and npm usage.

## Verification

Both clean npm ci --ignore-scripts installs passed. [GitHub Actions run 51322283482](https://github.com/jakitpatel/MERN-TODO/actions/runs/51322283482) passed all 9 backend tests on the initial PR revision, including the real MongoDB 8 integration test. Frontend: 4 passed (list, edit, create, update, failed create); Vite production build passed. The HTTP suite uses a model double and the component tests mock fetch. The follow-up workflow also exercises the production build through Chrome at 390 and 1280 pixels with MongoDB, including editing and persistence after reload. Check the latest run for its result. Both post-change npm audits reported zero vulnerabilities including development dependencies. This is a point-in-time result, not a guarantee of security.

## Before merge and deployment

GitHub connector rejected Dependabot, code scanning and secret scanning alert API endpoints; owner must independently inspect the repository Security tab. Confirm the latest GitHub Actions run passes, test production reverse proxy/browser routing, assess existing MongoDB server compatibility and backup/migration needs, perform independent secret and source scans, and review all dependency changes. A public or shared deployment requires authentication, object-level authorization, HTTPS, rate limiting and a properly secured MongoDB deployment. Do not merge or deploy until reviewed.
