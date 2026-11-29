# R&D checkpoint — 2026-11-29
Importer source blob ea8d5ce788dc2d27150b29d6a9ce91bdea29422b matched locally executed source. Node 22.16.0, Pillow 12.3.0. Run node --test catalog-assets/test-import.mjs. TAP: 1 passed, 0 failed; byte persistence, SHA-256, manifest persistence, invalid provenance, unknown ID, undersized image, duplicate ID and duplicate hash checked. Fixtures isolated; zero production assets added.
Catalogue: 571 records, 18 divisions, 0 registered images. Blender executable not found in local PATH. Next: evaluate repository binary blob interface and original rendering route for c01-a-rectangular-lots; do not count fixtures. Catalogue UI runtime verification remains outstanding. No merge or deployment.


## Binary transport probe — 2026-11-29
Created an isolated 1×1 PNG fixture via base64 create_blob; returned SHA 7157c0467f11ab6788fdf429f0ca94735ba72b77. fetch_blob failed with UnicodeDecodeError: 'utf-8' codec can't decode byte 0x89 in position 0: invalid start byte. Hypothesis: binary creation works but fetch_blob wrapper decodes as UTF-8. Next route: attach fixture on isolated test branch and retrieve via fetch_file encoding=base64; compare exact bytes, then remove test branch. No fixture attached to production manifest. Production coverage remains 0/571. No merge or deployment.


## Binary retrieval validation — 2026-11-29
Isolated branch rd/binary-probe-20261129 commit 64810604f57f877421e664593181643538e4e0e5 contains transport-probe.png. fetch_file encoding=base64 returned 68 bytes after decoding. Python computed Git blob SHA-1 7157c0467f11ab6788fdf429f0ca94735ba72b77, matching original upload; Pillow decoded PNG (1, 1). PASS: binary upload and retrieval integrity. No branch deletion interface exposed; isolated branch retained, not merged. Next: original component rendering and visual review, then binary import and catalogue runtime display. Production count 0/571; fixture excluded.

## Coverage gate hardening — 2026-11-29
Local Node 22.16.0 runtime: 9 tests passed, 0 failed; reject duplicate content hash, unapproved review, invalid dimensions, oversize, provenance, path and hash. Tests use isolated metadata fixtures only. Local executable probe: blender and povray absent; Python bpy, mitsuba, pyrender absent; trimesh and Chromium available. No photorealistic asset produced. Index fetch_file returned empty content; alternate REST contents fetch returned 2,116,527 characters of HTML; existing catalogue has no catalog-assets reference. Next: implement exact-ID preview integration with runtime browser test; investigate original rendering via available image generation transfer or no-cost renderer. Production coverage remains 0/571. No merge or deployment.


## Original generation submitted — 2026-11-29
Runway authenticated, 500 existing credits before submission. Original rectangular vacant lot preview for c01-a-rectangular-lots accepted as task 0e3b0251-6e9e-4e94-8664-aa885a795175; status pending, 498 credits remaining. No purchased credits. Next: retrieve completed task output, visually review, compress to WebP, decode and import with reviewed importer, independently retrieve binary and verify exact-ID catalogue rendering. Do not resubmit while task exists. Production coverage 0/571 until verified.


## Transfer security checkpoint — 2026-11-29
Runway task 0e3b0251-6e9e-4e94-8664-aa885a795175 returned kind=image. Prior direct download rejected and curl DNS failed. Attempt to create isolated runner transfer probe was blocked by safety checks; do not embed signed asset URLs in repository source or workflow logs. No workflow execution verified. Next: use an authorized binary bridge that does not persist signed URLs, or no-cost local procedural renderer; independently continue catalogue UI integration. Branch endpoint with encoded slash returned HTTP 400 invalid repository path; fetch_commit by branch succeeded. Manifest remains 0/571. No additional credits used.

## Exact-ID preview resolver — 2026-11-29
Actual index.html catalogue definitions parsed: 571 IDs, 571 unique, zero missing or extra against manifest, all names matched. Existing image lookup xx(e) uses bx(e) shared local model key; preserve local overrides and use exact e.id for manifest fallback. Added preview-index.mjs and test-preview-index.mjs. Executed resolver source in JavaScript runtime with actual manifest plus isolated metadata fixture: 10 assertions passed, including exact ID, unknown/missing fallback, local override and five invalid metadata cases. Node test file persisted but not separately executed. Commits 76b425c and 80ce5eb. Next wire resolver into xx(e) with reactive manifest loading, then browser test; generated image transfer remains unresolved. No credits used this cycle, 0/571 production assets. No merge/deploy.
