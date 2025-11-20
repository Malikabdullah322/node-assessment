1. Semantic Versioning:
   Uses MAJOR.MINOR.PATCH.
   - MAJOR: breaking changes
   - MINOR: new features (no break)
   - PATCH: bug fixes

2. ^ symbol:
   ^4.1.2 allows updates to MINOR and PATCH.
   Range: >=4.1.2 <5.0.0

3. dependencies vs devDependencies:
   - dependencies: needed in production.
   - devDependencies: only needed during development.
