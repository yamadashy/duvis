window.BENCHMARK_DATA = {
  "lastUpdate": 1798283399816,
  "repoUrl": "https://github.com/yamadashy/duvis",
  "entries": {
    "duvis Performance": [
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "8b7a62f0b47f5f36f51ef21b8f2d84be116f9f29",
          "message": "ci: add performance benchmark history workflow\n\nMirror the perf-benchmark-history pattern from yamadashy/repomix so we\ncan spot scanner regressions over time. Each push to main runs the\nrelease binary against a 50k-file synthetic fixture across\nUbuntu/macOS/Windows, takes the median of 20-30 timed runs, and\ngithub-action-benchmark publishes the series to gh-pages\n(`dev/bench/`).\n\nThe fixture is generated fresh per job (10 × 10 × 500 small files,\n3 levels deep). Median + IQR are recorded so CI can alert when a commit\ncrosses 130% of the previous best.\n\nThe workflow only triggers on `main` for now and ignores doc/UI-only\nchanges since they don't affect scan timing.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-06T19:42:05+09:00",
          "tree_id": "47f163c89dbec4a615a964ecfe3281bebd899558",
          "url": "https://github.com/yamadashy/duvis/commit/8b7a62f0b47f5f36f51ef21b8f2d84be116f9f29"
        },
        "date": 1778064386200,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 85.66,
            "range": "±33.1",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 70.14ms, Q3: 103.24ms\nMin: 57.01ms, Max: 154.42ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 57.43,
            "range": "±0.87",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 57.11ms, Q3: 57.98ms\nMin: 56.44ms, Max: 58.65ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 454.59,
            "range": "±2.65",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 453.39ms, Q3: 456.04ms\nMin: 448.87ms, Max: 465.02ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "8182dfd621daa9a472b1550ffee04ebe176c8f1e",
          "message": "refactor(entry): collapse is_dir + children into EntryKind enum\n\nEarlier `Entry` carried both `is_dir: bool` and `children: Option<Vec<Entry>>`,\nencoding the same fact twice. Nothing prevented an inconsistent value\n(`is_dir: false` with `Some(children)`) from being constructed, and each\noutput backend chose a different field to dispatch on.\n\nReplace the two fields with `kind: EntryKind { File, Dir(Vec<Entry>) }`.\nNow \"is this a directory?\" and \"does it have children?\" are the same\nquestion at the type level. Add `Entry::file(...)` / `Entry::dir(...)`\nconstructors so the (kind, size) pair stays consistent — the dir\nconstructor sums the children's sizes for the caller.\n\n`Serialize` is implemented by hand to keep the v0.1.0 wire shape:\n`is_dir: bool` + optional `children: [...]`. The browser UI and any AI\nagent consuming `/data.json` see no change.\n\nCallers (scanner, output/{tree,json,analyze}, ui server tests) now use\n`entry.is_dir()` / `entry.children()` accessor methods. Tests added in\nentry.rs cover the dir-size invariant, the file-no-children invariant,\nand the wire-format round trip.\n\nResolves Codex review item #3 from the earlier post-3a9e94c audit.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-06T21:30:49+09:00",
          "tree_id": "5dc51785ae6d5b9988c121fe6141eec60d88b526",
          "url": "https://github.com/yamadashy/duvis/commit/8182dfd621daa9a472b1550ffee04ebe176c8f1e"
        },
        "date": 1778070782725,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 129.73,
            "range": "±48",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 96.49ms, Q3: 144.49ms\nMin: 55.74ms, Max: 178.29ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 56.16,
            "range": "±0.95",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.66ms, Q3: 56.62ms\nMin: 54.8ms, Max: 57.11ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 719.42,
            "range": "±48.32",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 692.94ms, Q3: 741.26ms\nMin: 680.07ms, Max: 774.87ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "c7a2e38b0badd965c68e9712fab942f24685577a",
          "message": "refactor(build): write generated UI to OUT_DIR, ship prebuilt/ui.html\n\nEarlier `build.rs` wrote the bundled browser UI into `src/ui/index.html`\n(gitignored), and Cargo.toml's `include` list pulled it into the\npublished tarball. Two complaints, both raised by Codex:\n1. Generated artifacts inside `src/` confuse readers and `git status`.\n2. The gitignored output forced `cargo publish --allow-dirty`, weakening\n   the safety check that the tarball matches HEAD.\n\nRestructure:\n\n- `prebuilt/ui.html` is now committed and is the canonical bundle that\n  ships in the tarball (Cargo.toml `include` lists it).\n- `build.rs` writes only to `$OUT_DIR/ui.html`. Two paths:\n  * dev / repo build (`ui/` exists): runs `npm run build`, copies\n    `ui/dist/index.html` → OUT_DIR. `prebuilt/` is NOT touched, so the\n    working tree stays clean during routine cargo builds.\n  * end-user install from crates.io (`ui/` excluded from tarball):\n    copies `prebuilt/ui.html` → OUT_DIR. No Node required.\n- `src/ui.rs` reads via `include_str!(concat!(env!(\"OUT_DIR\"), \"/ui.html\"))`.\n- `prebuilt/ui.html` is refreshed by an explicit `just ui-build-prebuilt`\n  step, which is invoked automatically inside `just publish` /\n  `just publish-dry` so the published tarball always reflects the\n  current `ui/src/`.\n- `cargo publish` (and dry-run) no longer need `--allow-dirty`. The\n  publish recipe also auto-commits the `prebuilt/ui.html` refresh if\n  there's a diff, keeping the working tree clean.\n- `src/ui/` directory and its `.gitignore` removed, plus the\n  `/src/ui/index.html` line in the root `.gitignore`.\n- `ui/scripts/copy-to-rust.mjs` renamed to\n  `ui/scripts/copy-to-prebuilt.mjs` to reflect its new role.\n\nEnd-user `cargo install duvis` flow is unchanged: tarball contains\n`prebuilt/ui.html`, build.rs uses it, no Node ever invoked.\n\nResolves Codex review item #4 from the post-3a9e94c audit.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-06T21:36:00+09:00",
          "tree_id": "ac8f58a73ba0b1b2a541baea7829b6401978e639",
          "url": "https://github.com/yamadashy/duvis/commit/c7a2e38b0badd965c68e9712fab942f24685577a"
        },
        "date": 1778071098592,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 105.68,
            "range": "±43",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 86.81ms, Q3: 129.81ms\nMin: 73.03ms, Max: 188.28ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 56.71,
            "range": "±0.93",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 56.46ms, Q3: 57.39ms\nMin: 56.03ms, Max: 59.95ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 470.19,
            "range": "±75.92",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 462.57ms, Q3: 538.49ms\nMin: 455.58ms, Max: 587.63ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "08a1cfe3b0338552e4442c71150c1410a9ffe7c4",
          "message": "build: gitignore prebuilt/ui.html, accept --allow-dirty on publish\n\nWalked back committing the prebuilt UI bundle. Tracking it in git would\nadd ~200KB on every UI change, bloating history for an artifact that's\ndeterministically derivable from `ui/src/`.\n\nprebuilt/ui.html is now gitignored and regenerated by `just ui-build-prebuilt`\nright before each publish. Cargo include still ships it, so end users\nwho `cargo install duvis` get the bundle without needing Node.\n\nTrade-off: `cargo publish` needs `--allow-dirty` again (the file is\nuntracked at publish time). The justfile publish/publish-dry recipes\ntake care of that — manual `cargo publish` outside the recipe would\nneed to remember the flag.\n\nEverything else from the OUT_DIR refactor stays: `prebuilt/ui.html`\nlocation is cleaner than `src/ui/index.html`, build.rs writes only to\n$OUT_DIR, and dev cargo build never touches the working tree.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-06T22:21:02+09:00",
          "tree_id": "cb69376e06b02db9f1aa2b7409699f30712a73eb",
          "url": "https://github.com/yamadashy/duvis/commit/08a1cfe3b0338552e4442c71150c1410a9ffe7c4"
        },
        "date": 1778073943048,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 64.47,
            "range": "±42.31",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 52.04ms, Q3: 94.35ms\nMin: 50.72ms, Max: 194.94ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 56.18,
            "range": "±0.94",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.74ms, Q3: 56.68ms\nMin: 54.45ms, Max: 57.69ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 518.77,
            "range": "±3.36",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 516.53ms, Q3: 519.89ms\nMin: 512.37ms, Max: 527.43ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "48730822fe2fa03cf645d967bab964dd21177c96",
          "message": "fix(cli): exit silently on SIGPIPE instead of printing 'Broken pipe'\n\n`duvis ~/ghq --json | head` was surfacing\n`Error: Broken pipe (os error 32)` on stderr because Rust's runtime\ninstalls SIG_IGN for SIGPIPE, turning every dropped pipe write into an\nio::Error that bubbles up through anyhow.\n\nRestore SIGPIPE's default disposition (SIG_DFL) at startup on Unix so the\nprocess is killed by the signal — same behavior as `cat`, `du`, `grep`,\nripgrep, fd, and any other Unix CLI that streams to stdout. The exit\nstatus becomes 141 under `set -o pipefail`, which is the expected POSIX\nconvention. No-op on Windows.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-06T23:10:14+09:00",
          "tree_id": "a2ea9503ac891f2d57d3b2a44ff548a049599a32",
          "url": "https://github.com/yamadashy/duvis/commit/48730822fe2fa03cf645d967bab964dd21177c96"
        },
        "date": 1778076755540,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 88.31,
            "range": "±30.24",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 70.35ms, Q3: 100.59ms\nMin: 48.45ms, Max: 153.17ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 46.39,
            "range": "±1.01",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 46.02ms, Q3: 47.03ms\nMin: 45.69ms, Max: 49.31ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 459.97,
            "range": "±26.08",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 457.18ms, Q3: 483.26ms\nMin: 455.37ms, Max: 510.62ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "4d52742fdbae875be5d52258f439479124cb84f1",
          "message": "refactor!: drop deletion-flavored language from CLI, UI, and categories\n\nduvis is read-only by design — but a lot of the original output and UI\ncopy was nudging the reader toward deletions (\"Potentially reclaimable\",\n\"Safe to delete\", \"Rebuildable\", \"safely deletable\", \"natural delete\nunit\"). Strip all of it. duvis describes what's there; what to do about\nit is the user's call.\n\nCLI / Rust:\n- Remove `Category::is_deletable()` and `Category::deletable_hint()`\n- `--analyze` no longer prints per-row hints or a \"Potentially\n  reclaimable\" total — just a per-category size summary\n- `--analyze` doc string reworded (\"Show a per-category size summary\")\n- `meta_block()` no longer ships `deletable_categories` to the UI\n- Rebuild snapshot to match the new analyze output\n\nUI:\n- Drop the \"Reclaimable\" stat block (replaced with a neutral \"Files\"\n  count)\n- Remove the \"Safe to delete\" / \"Rebuildable\" tag chips on the detail\n  panel and the corresponding \"Hint\" section\n- `CategoryMeta.tag` (\"safe\" | \"warn\") removed; `desc` is now a plain\n  factual one-liner (\"Package and tool caches\", \"Build artifacts\", ...)\n- `aggregate()` no longer computes `deletable`\n- Delete leftover CSS for the removed surfaces\n\nAlso fix a related miscategorization: `.ts` was being tagged as `media`\n(it's the MPEG transport-stream extension), but in practice every `.ts`\nfile on a developer's disk is TypeScript. Drop it from the media list.\n\nREADME:\n- Options table: \"reclaimable size\" → \"per-category size summary\"\n- Output examples: drop the \"(rebuildable)\" annotation and the\n  \"Potentially reclaimable\" line\n- Categories section: \"natural delete unit\" → \"natural grouping unit\",\n  drop the `rm -rf node_modules` example\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T21:33:53+09:00",
          "tree_id": "f90b7c9871346d5be8ddd82224e96a7b6d31c508",
          "url": "https://github.com/yamadashy/duvis/commit/4d52742fdbae875be5d52258f439479124cb84f1"
        },
        "date": 1778157381336,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 106.65,
            "range": "±18.75",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 95.99ms, Q3: 114.74ms\nMin: 80.04ms, Max: 187.76ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 45.7,
            "range": "±1.03",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 45.25ms, Q3: 46.28ms\nMin: 44.85ms, Max: 46.61ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 452.54,
            "range": "±10.9",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 451.15ms, Q3: 462.05ms\nMin: 445.81ms, Max: 481.29ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "f1a6e51eb80772ae202e361adf2f5f156aa51ff5",
          "message": "ci: publish to crates.io via Trusted Publishing instead of an API token\n\nAdd `.github/workflows/cargo-publish.yml`, mirroring the structure of\npdfvision's npm publish workflow but pointing at crates.io's OIDC-based\nTrusted Publishing (GA'd by crates.io in mid-2025).\n\nBehavior:\n- `workflow_dispatch` trigger with a `dry-run` input\n- fails early if Cargo.toml version is already on crates.io\n- runs fmt / clippy / cargo test / UI typecheck\n- builds prebuilt/ui.html so the published tarball ships the latest UI\n- mints a short-lived publish token via `rust-lang/crates-io-auth-action`\n  (no CARGO_REGISTRY_TOKEN secret in this repo)\n- on real (non-dry) publish, also creates the GitHub Release tag\n\nDrop the corresponding `just publish` recipe — local publishing was\nuseful when we only had API tokens, but mixing the two paths invites\n\"oops, I published from my laptop with the wrong branch checked out\"\nmistakes. Local `just publish-dry` stays for sanity-checking the\npackage contents without uploading.\n\nSetup still required (one-time, on crates.io dashboard):\n  duvis → Settings → Trusted Publishers → Add\n    Repository owner: yamadashy\n    Repository name:  duvis\n    Workflow filename: cargo-publish.yml\n    Environment:      (leave blank)\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T22:11:54+09:00",
          "tree_id": "80502b65f7aa46c51937a6348664f69d46e55a9f",
          "url": "https://github.com/yamadashy/duvis/commit/f1a6e51eb80772ae202e361adf2f5f156aa51ff5"
        },
        "date": 1778159713274,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 49.79,
            "range": "±2.95",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 48.99ms, Q3: 51.94ms\nMin: 48.21ms, Max: 86.29ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 55.85,
            "range": "±1.82",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.08ms, Q3: 56.91ms\nMin: 54.56ms, Max: 58.84ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 528.9,
            "range": "±10.01",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 525.79ms, Q3: 535.8ms\nMin: 519.9ms, Max: 637.23ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "04602c5733a10b1c98554f6bb2e3b78ebb1ef430",
          "message": "ci(publish): split into verify/publish/release jobs with least-privilege scopes\n\nCodex review of the original single-job cargo-publish.yml flagged two\nreal holes and a few smaller things. Address them:\n\nMust-fix:\n- `workflow_dispatch` lets you pick any ref from the Actions UI, and\n  crates.io's trusted-publisher entry has no Environment policy to\n  restrict branch. A feature branch dispatch could therefore publish a\n  modified workflow. Gate the publish + release jobs to\n  `github.ref == 'refs/heads/main'`.\n\nShould-fix:\n- The original job carried `contents: write` for the entire publish run\n  (needed only by `gh release create`), so any third-party action in the\n  same job — `setup-node`, `rust-toolchain`, `rust-cache` — implicitly\n  inherited write access alongside the live crates.io token. Split into\n  three jobs: verify (read-only), publish (id-token + read), release\n  (contents:write only). The crates.io token never coexists with\n  contents:write in the same job context.\n- The dry-run path was minting an OIDC token even though\n  `cargo publish --dry-run` doesn't upload. Move dry-run into the verify\n  job, which never calls `crates-io-auth-action`. Real publishes are the\n  only path that mints a token.\n\nNice-to-have:\n- `concurrency: cargo-publish` blocks racing dispatches.\n- `set -euo pipefail` on bash steps so failed pipes don't slip through.\n\nWhat's NOT changed (deliberate, with rationale):\n- Third-party actions are still tag-pinned (`@v4`, `@v2`, `@v1`,\n  `@stable`) rather than SHA-pinned. Tag pinning is the industry\n  baseline; SHA pinning is stricter but adds maintenance churn. The\n  actions used (actions/*, rust-lang/*, dtolnay/rust-toolchain,\n  Swatinem/rust-cache) are de-facto standards with active maintainers,\n  so the trade-off favors readability for a solo-maintained crate.\n- `cargo semver-checks` is not added here; that's a feature decision\n  (do we want semver enforcement at all?) and belongs in its own change.\n\nBranch protection on main + a GitHub Actions Environment named \"release\"\n(with deployment-branch policy) would close the remaining gap, but both\nrequire dashboard setup outside this workflow file.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T22:27:34+09:00",
          "tree_id": "11db4038fcff7a14bda58b9b38bd408d5469ca52",
          "url": "https://github.com/yamadashy/duvis/commit/04602c5733a10b1c98554f6bb2e3b78ebb1ef430"
        },
        "date": 1778160603029,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 64.86,
            "range": "±24.21",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 54.59ms, Q3: 78.79ms\nMin: 50.92ms, Max: 117.68ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 72.45,
            "range": "±0.64",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 72.21ms, Q3: 72.84ms\nMin: 66.93ms, Max: 73.46ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 517.69,
            "range": "±4.04",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 514.93ms, Q3: 518.97ms\nMin: 505.67ms, Max: 538.83ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "8066ef38ed747e81b177ce0cde31f008f1fc5bbc",
          "message": "chore: bump version to 0.1.1\n\nPatch release covering everything since 0.1.0:\n\nBug fixes\n- Restore default SIGPIPE behavior so `duvis ... | head` exits silently\n  instead of printing \"Error: Broken pipe (os error 32)\".\n- Drop `.ts` from the media-extension list — TypeScript files vastly\n  outnumber MPEG transport-stream files in real codebases, and\n  classifying `index.ts` as `media` was a daily annoyance.\n\nRead-only stance, fully implemented\n- Remove deletion-flavored language from the CLI: `--analyze` no longer\n  prints `(rebuildable)`, `(safely deletable)`, or \"Potentially\n  reclaimable: …\".\n- Remove deletion-flavored language from the browser UI: the\n  \"Reclaimable\" stat block, \"Safe to delete\" / \"Rebuildable\" tag chips,\n  and the per-category \"Hint\" section are gone.\n- Add a deliberately disabled \"Move to trash\" button in the detail panel\n  that, on hover, explains duvis is read-only by design and points the\n  user at their OS-native delete tools.\n\nDocs\n- Pronunciation note (`/ˈduːvɪs/`).\n- Vite-style intro: tagline, scannable feature list, then prose.\n- \"How sizes are measured\" section (st_blocks vs apparent, sparse files,\n  Windows fallback) split out of the lead.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T22:33:32+09:00",
          "tree_id": "91d281d8aa37b096a58bf13595b004065e689146",
          "url": "https://github.com/yamadashy/duvis/commit/8066ef38ed747e81b177ce0cde31f008f1fc5bbc"
        },
        "date": 1778160995080,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 85.76,
            "range": "±51.51",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 64.24ms, Q3: 115.75ms\nMin: 52.32ms, Max: 151.94ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 56.63,
            "range": "±0.56",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 56.43ms, Q3: 56.99ms\nMin: 56ms, Max: 58.06ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 507.22,
            "range": "±6.19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 504.93ms, Q3: 511.12ms\nMin: 500.41ms, Max: 538.89ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "533c2fd0eb816723863ade311cba87132513e8c7",
          "message": "ci(publish): also gate jobs through GitHub Actions Environment 'release'\n\nAdds `environment: release` to the publish + release jobs so the\ndeployment-branch policy configured in repo settings (main only)\nparticipates in the gating, on top of the existing\n`if: github.ref == 'refs/heads/main'` workflow-file check.\n\nThree independent gates now all have to agree to publish:\n  1. GitHub Actions Environment policy refuses to schedule the job from\n     a non-main ref.\n  2. `if: github.ref == 'refs/heads/main'` in the workflow file catches\n     misconfigurations of (1).\n  3. crates.io's trusted publisher entry pins environment=release, so a\n     workflow that drops `environment: release` can't get an OIDC token.\n\nDefense in depth: any one of these can be removed by mistake without\nopening a publish path.\n\nSetup left for the user (one-time, on crates.io dashboard):\n  duvis → Settings → Trusted Publishers → Edit/Re-add\n    Environment: release   (was blank)\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T22:40:02+09:00",
          "tree_id": "004465bc9709480ef4cb4bc15f0b2715291de7c1",
          "url": "https://github.com/yamadashy/duvis/commit/533c2fd0eb816723863ade311cba87132513e8c7"
        },
        "date": 1778161469880,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 85.49,
            "range": "±39.37",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 64.36ms, Q3: 103.73ms\nMin: 54.2ms, Max: 141.37ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 56.66,
            "range": "±0.79",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 56.44ms, Q3: 57.23ms\nMin: 56.25ms, Max: 60.04ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 345.77,
            "range": "±3.21",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 344.39ms, Q3: 347.6ms\nMin: 343.02ms, Max: 366.49ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "5ef9c39f37fdb2e178567930ce1759fb46af95d4",
          "message": "feat(cli): add --version / -V flag\n\nclap's `version` attribute pulls the version string from CARGO_PKG_VERSION\nat build time, so `duvis --version` (and the conventional `-V` short form)\nnow print `duvis <version>` instead of erroring out with \"unexpected\nargument '--version' found\". Standard Unix CLI hygiene that v0.1.0/0.1.1\nshipped without.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T22:49:15+09:00",
          "tree_id": "578f8c5c8fde73f47ed6b8af592b87a09496146e",
          "url": "https://github.com/yamadashy/duvis/commit/5ef9c39f37fdb2e178567930ce1759fb46af95d4"
        },
        "date": 1778161893828,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 88.49,
            "range": "±20.53",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 71.59ms, Q3: 92.12ms\nMin: 49.06ms, Max: 117.32ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 39.9,
            "range": "±0.55",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 39.78ms, Q3: 40.33ms\nMin: 39.46ms, Max: 48.07ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 516.45,
            "range": "±5.82",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 513.03ms, Q3: 518.85ms\nMin: 509.84ms, Max: 540.58ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "4d433b6202ea1838315afe38c2e97dbf7a06922a",
          "message": "docs(cli): expand --help into AI-agent-readable sections\n\nThe previous --help was a flat list of one-line descriptions. Repomix's\nhelp is the bar to clear: an agent reading it cold should be able to\ndrive the tool without ever opening the README. Mirror that density.\n\nChanges:\n- Group flags under \"Output Format\" / \"Display Options\" / \"UI Server\n  Options\" headings via clap's `help_heading`. Output formats appear\n  first because they're the primary axis of choice.\n- Long-form per-flag descriptions (one paragraph each on `--help`,\n  one line each on `-h`) covering: what it does, how it interacts with\n  related flags, gotchas (e.g. --top selects by size regardless of\n  --sort), and units / value names where relevant.\n- `long_about` on the command itself states the tool's purpose, the\n  three output modes, and the read-only stance up front.\n- `after_help` carries an EXAMPLES block with five copy-paste-ready\n  invocations, including a `--json | jq` recipe for agent pipelines.\n\nVisible to a first-time agent reader on `-h` (~30 lines, scannable),\nor on `--help` (paragraphs per flag, the full briefing).\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T22:55:28+09:00",
          "tree_id": "327091ae80bb21416500529d5908a06360dba0a3",
          "url": "https://github.com/yamadashy/duvis/commit/4d433b6202ea1838315afe38c2e97dbf7a06922a"
        },
        "date": 1778162338647,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 129.71,
            "range": "±42.29",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 100.8ms, Q3: 143.09ms\nMin: 66.5ms, Max: 193.81ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 57.27,
            "range": "±1.8",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 56.75ms, Q3: 58.55ms\nMin: 56.06ms, Max: 62.64ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 510.25,
            "range": "±5.09",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 508.01ms, Q3: 513.1ms\nMin: 504.99ms, Max: 559.97ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "e8371e2f22d8109db5f27a039996624a86067502",
          "message": "docs(cli): make -h and --help produce the same detailed output\n\nThe previous version exploited clap's two-tier help (short doc on -h,\nlong doc on --help), but the user prefers a single canonical help\noutput. Drop `long_about` and collapse every per-flag doc comment into\na single paragraph (no blank `///` line) so clap can't split short and\nlong.\n\nResult: typing `duvis -h` and `duvis --help` now produces identical\noutput — the full briefing every time. Sectioning, value names, and\nEXAMPLES block are unchanged.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T23:19:08+09:00",
          "tree_id": "51aba1f83561b10cc8755bd2cfee9f403e057ffa",
          "url": "https://github.com/yamadashy/duvis/commit/e8371e2f22d8109db5f27a039996624a86067502"
        },
        "date": 1778163688297,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 112.01,
            "range": "±31.64",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 89.05ms, Q3: 120.69ms\nMin: 77.44ms, Max: 184.97ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 58.84,
            "range": "±3.63",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 57.25ms, Q3: 60.88ms\nMin: 56.1ms, Max: 72ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 461.84,
            "range": "±21.23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 457.75ms, Q3: 478.98ms\nMin: 455.91ms, Max: 682.03ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "50775f7832fef7616c2d01bd4525406b6b907a64",
          "message": "docs(cli): document why --help is written so densely\n\nAdd a top-of-file editing note explaining that `--help` is a\nfirst-class deliverable for AI agents (not just humans), so future\nedits should keep the same density: precise per-flag behavior, explicit\ngotchas (e.g. --top selects by size regardless of --sort), single\nparagraph per `///` block to keep `-h` and `--help` identical, and a\nworking `--json | jq` example in `after_help`.\n\nWithout this note, a future me — or another contributor — might trim\ndescriptions down to one-liners thinking they're being concise, and\nsilently degrade the agent UX.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T23:21:27+09:00",
          "tree_id": "16e8126c14356bcda8168111e69152cfbf28e653",
          "url": "https://github.com/yamadashy/duvis/commit/50775f7832fef7616c2d01bd4525406b6b907a64"
        },
        "date": 1778163916823,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 149.66,
            "range": "±36.87",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 128.92ms, Q3: 165.79ms\nMin: 75.55ms, Max: 216.62ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 55.82,
            "range": "±0.73",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.44ms, Q3: 56.17ms\nMin: 54.82ms, Max: 56.8ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 525.64,
            "range": "±68.37",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 519.43ms, Q3: 587.8ms\nMin: 507.91ms, Max: 632.8ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "009e9e11e0c943240d1983da5bd93473701eaa8a",
          "message": "docs(cli): tighten --help based on agent dogfooding (Codex review)\n\nAsked Codex (acting as an AI agent) to drive duvis using only the\ninformation in --help, then report every gap. Specific surprises it\nhit, now addressed in the help text:\n\n- `size` field semantics weren't documented. Codex saw a 1-byte file\n  report 4096 and a sparse file report 0, but had no way to know it's\n  `st_blocks * 512` (allocated disk bytes). Now stated in the --json\n  description.\n- `children` array conditions weren't documented. Codex didn't know\n  that files never carry it, and that depth-limited or --top-trimmed\n  directories silently omit it. Now stated.\n- --analyze silently ignores --depth / --top / --sort / --reverse —\n  Codex tried `duvis . --analyze --depth 1 --top 1` and got the full\n  summary regardless. Now stated explicitly on each affected flag and\n  on --analyze itself.\n- --analyze's `item count` is the number of category roots in each\n  bucket (e.g. one `target/` = 1 build item), not the file count\n  inside categorized directories. Now stated.\n- PATH accepted files even though --help said \"directory\". Now says\n  \"file or directory\".\n- Permission-denied paths are skipped silently with a stderr warning\n  and exit 0. An agent watching exit codes wouldn't know to check\n  stderr. Now stated on the PATH description.\n- Symlink behavior was vague — actually they appear as leaf entries\n  reporting the symlink's own disk usage, not the target's. Now\n  stated.\n- --ui's display flags also being ignored wasn't called out. Now\n  stated.\n\nAlso dropped agent-distracting prose (\"feeding into MCP servers\",\n\"persisting as a snapshot\", \"see the README for why this number\") in\nfavor of the schema/limits/behavior info Codex actually needed.\n\nExamples block: replaced `duvis .` (would produce ~20k lines on a\nproject root, agents would copy verbatim) with depth-limited variants.\n\nEditing-note checklist updated with the four checks Codex's review\nrevealed: schema completeness, default output size, ignored flag\ninteractions, stderr/non-zero exit behaviors.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T23:28:26+09:00",
          "tree_id": "c430b0f7105a0ddadcdbba6e0273fc47f8ab299f",
          "url": "https://github.com/yamadashy/duvis/commit/009e9e11e0c943240d1983da5bd93473701eaa8a"
        },
        "date": 1778164239280,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 109.01,
            "range": "±39.19",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 81.43ms, Q3: 120.61ms\nMin: 50.66ms, Max: 165.95ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 72.98,
            "range": "±1.3",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 72.56ms, Q3: 73.86ms\nMin: 65.51ms, Max: 89.65ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 515.47,
            "range": "±4.11",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 513.97ms, Q3: 518.09ms\nMin: 509.58ms, Max: 563.73ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "d2f9221758c64711a8a277c77aa2e7d62de8b1d8",
          "message": "docs(cli): trim --help — duvis is read-only, agents can just try it\n\nThe previous round of edits (after Codex review) pushed --help toward\n\"pre-document every edge case\" — exact JSON field semantics, when\n`children` is omitted, error stderr behavior, which flag is ignored in\nwhich mode, etc. That made sense for a tool where running the wrong\ncommand had a cost. duvis doesn't have that cost: it's read-only, it\ncan't damage anything, and `duvis . --json | head` answers most schema\nquestions in milliseconds.\n\nSo flip the default: orient the agent, then trust them to try things.\nEach flag's description is now one short sentence covering purpose\nand (where it matters) mutual exclusivity. We deliberately don't\nspell out:\n  - JSON field semantics — visible by running with `--json | head`\n  - which display flags are ignored by --analyze / --ui — visible\n    immediately on a single run\n  - exact stderr / exit behavior — same\n\nEditing note rewritten to capture the new stance: \"if a sentence's job\ncould be done by the agent running the command itself, it probably\ndoesn't belong here.\"\n\nExamples block trimmed to four entries — the most likely first reach\nfor tree / analyze / json / ui flows. `duvis .` stays out (unbounded\nrecursive output is a poor first impression even with `| head`).\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-08T00:28:20+09:00",
          "tree_id": "d982a2776a6b99a1a05b8dc19e22ad4e9c961f98",
          "url": "https://github.com/yamadashy/duvis/commit/d2f9221758c64711a8a277c77aa2e7d62de8b1d8"
        },
        "date": 1778167849566,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 82.72,
            "range": "±25.63",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 65.78ms, Q3: 91.4ms\nMin: 54.97ms, Max: 150.38ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 56.13,
            "range": "±1.02",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.75ms, Q3: 56.78ms\nMin: 55.22ms, Max: 57.55ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 512.12,
            "range": "±5.13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 510.43ms, Q3: 515.56ms\nMin: 508ms, Max: 546.35ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "8f1f906f39135f49e8f2c5bee513172a99b63a45",
          "message": "chore: bump version to 0.1.2\n\nPatch release covering everything since v0.1.1:\n\n- Add `--version` / `-V` flag. v0.1.0 and v0.1.1 shipped without one;\n  standard Unix CLI hygiene.\n- Rewrite `--help` to be a proper deliverable for AI agents (and\n  humans). Group flags into Output Format / Display Options / UI Server\n  Options sections, add an EXAMPLES block, and make `-h` and `--help`\n  produce identical output. Density is tuned to \"orient and let the\n  agent try things\" — duvis is read-only, so over-documenting edge\n  cases buys little.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-08T00:29:37+09:00",
          "tree_id": "e2c1bf51c9bfd2114941ed123e57a151df45376c",
          "url": "https://github.com/yamadashy/duvis/commit/8f1f906f39135f49e8f2c5bee513172a99b63a45"
        },
        "date": 1778168160939,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 149.3,
            "range": "±51.02",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 110.7ms, Q3: 161.72ms\nMin: 63.19ms, Max: 187.68ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 57.47,
            "range": "±1.16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 57.09ms, Q3: 58.25ms\nMin: 56.73ms, Max: 58.95ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 361.7,
            "range": "±60.2",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 358.24ms, Q3: 418.44ms\nMin: 356.44ms, Max: 470.54ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "349a7176dd86c81f5b477c66dd5125dbd7106539",
          "message": "feat(category): add extended categories (archive, installer, vm_image, model_cache, backup)\n\nTwo-tier category model: the existing seven categories become \"core\"\n(always reserved in the legend, even at 0 bytes — their colors are a\nstable visual vocabulary worth preserving across scans), plus five\n\"extended\" categories that only appear in the legend when at least one\nmatching entry is present in the scan. So a typical project root still\nshows the same compact legend, but a scan of `~` on an AI dev machine\nwill surface a `model_cache` row, and a scan of `~/Downloads` will\nsurface `installer`.\n\nNew categories:\n- `archive`     — .zip, .tar.gz, .tgz, .tbz2, .txz, .gz, .bz2, .xz,\n                  .7z, .rar, .zst\n- `installer`   — .dmg, .pkg, .msi, .exe, .deb, .rpm, .AppImage, .snap,\n                  .flatpak, .apk\n- `vm_image`    — .vdi, .vmdk, .qcow2, .vhd, .vhdx, .iso, plus the\n                  literal `data.img.raw` filename (OrbStack)\n- `model_cache` — .ollama, .lmstudio, .huggingface (moved out of cache;\n                  these are now matched before the generic cache rules\n                  so they win the more-specific categorization)\n- `backup`      — Time Machine Backups, Backups.backupdb, *.bak,\n                  *.backup, *.old\n\nAll five fit duvis's existing \"regenerability + behavior\" axis, so we\ndidn't have to dilute the category model with an iOS/Mac-style\n\"content type\" axis. Photos / Mail / Music etc. are explicitly NOT\nadded — those would break the axis and pull duvis toward end-user\nstorage management, which isn't its job.\n\nImplementation:\n- src/category.rs: enum extended, Tier enum, classify rules, tests\n- ui/src/lib/types.ts: Category union extended\n- ui/src/lib/categories.ts: CategoryMeta gets a `tier` field, five new\n  entries added\n- ui/src/components/Legend.tsx: render core then (if non-empty) an\n  \"Extended\" subsection\n- ui/src/styles/tokens.css: five new --cat-* color variables (dark and\n  light themes)\n\nNotable gotchas handled in tests:\n- `.raw` is excluded from both vm_image and media (overlap between\n  Sony α photo RAWs and OrbStack-style raw VM disk images would be a\n  judgment call either way; the literal `data.img.raw` is special-cased\n  for the common OrbStack case)\n- `.ts` stays excluded from media (TypeScript files >> MPEG transport\n  streams in real codebases)\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-09T11:42:11+09:00",
          "tree_id": "491b6bf113afa205623e31ec388f81939a52c97c",
          "url": "https://github.com/yamadashy/duvis/commit/349a7176dd86c81f5b477c66dd5125dbd7106539"
        },
        "date": 1778294664853,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 78.26,
            "range": "±56.19",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 55.06ms, Q3: 111.25ms\nMin: 51.19ms, Max: 150.83ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 58.81,
            "range": "±1.2",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 58.21ms, Q3: 59.41ms\nMin: 58.01ms, Max: 60.29ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 535.13,
            "range": "±21.06",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 532.95ms, Q3: 554.01ms\nMin: 526.77ms, Max: 630.23ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "c3de23dd07da999a46edd13fb96010a8614c2cde",
          "message": "fix(scanner): dedupe hardlinked files by inode (count-once policy)\n\nBefore, a 1 GB file with two hardlinks contributed 2 GB to the total.\nduvis now matches `du`'s default and counts each (dev, inode) once: the\nfirst walker to claim the inode reports the bytes, later links report 0.\n\nA new --hardlinks <count-once|count-each> flag exposes the knob.\ncount-once is the default; count-each restores the legacy behavior.\n\nImplementation:\n- Pull a ScanCtx through scan_recursive carrying the policy and a shared\n  Mutex<HashSet<(dev, ino)>>. Insertions only happen for regular files\n  with nlink > 1, so the lock is rarely touched in typical trees.\n- Symlinks/FIFOs/sockets are excluded from dedup — their footprint is\n  trivial and reporting \"0 B\" for them would be more surprising than\n  helpful.\n- Windows keeps the previous apparent-size behavior; the std Metadata\n  API can't surface a portable file id.\n\nNote: the public Rust API (scan, scan_with_progress, ui::serve) gained\na HardlinkPolicy parameter. Allowed under 0.x SemVer; CLI is the\nprimary surface.\n\nBumps version to 0.1.3.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-09T12:14:58+09:00",
          "tree_id": "13ddf7feac994eeb301781e50f0e23bfbf28166d",
          "url": "https://github.com/yamadashy/duvis/commit/c3de23dd07da999a46edd13fb96010a8614c2cde"
        },
        "date": 1778296659816,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 73.85,
            "range": "±11.28",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 68.89ms, Q3: 80.17ms\nMin: 64.35ms, Max: 93.91ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 54.34,
            "range": "±0.55",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 54.01ms, Q3: 54.56ms\nMin: 53.65ms, Max: 56.2ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 638.05,
            "range": "±9.45",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 632.02ms, Q3: 641.47ms\nMin: 607.8ms, Max: 697.81ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "63ad044b412d56e52a217ef3a0cdc5cb65d6ffc9",
          "message": "Merge pull request #1 from yamadashy/fix/windows-build-dead-code\n\nfix(scanner): silence dead_code warning on Windows",
          "timestamp": "2026-05-09T12:37:26+09:00",
          "tree_id": "50c4ca467861bca467cb545ef0ff0f1dc245a7eb",
          "url": "https://github.com/yamadashy/duvis/commit/63ad044b412d56e52a217ef3a0cdc5cb65d6ffc9"
        },
        "date": 1778297977116,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 94.2,
            "range": "±31.92",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 69.29ms, Q3: 101.21ms\nMin: 50.59ms, Max: 137.09ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 57.81,
            "range": "±0.62",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 57.49ms, Q3: 58.11ms\nMin: 57.02ms, Max: 58.76ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 533.04,
            "range": "±10.4",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 526.75ms, Q3: 537.15ms\nMin: 524.18ms, Max: 552.23ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2a9724e6db366adca979f94d9f3162b6ac74101",
          "message": "Merge pull request #2 from yamadashy/fix/v0.1.3-codex-review\n\nfix(v0.1.3): address Codex review on extended categories + hardlink work",
          "timestamp": "2026-05-09T17:31:46+09:00",
          "tree_id": "7c39c045f45b43a7fddf9cb84816c5d191d5d8f1",
          "url": "https://github.com/yamadashy/duvis/commit/e2a9724e6db366adca979f94d9f3162b6ac74101"
        },
        "date": 1778315662669,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 63.21,
            "range": "±16.73",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 55.59ms, Q3: 72.32ms\nMin: 51.69ms, Max: 97.25ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 56.63,
            "range": "±1.06",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 56.11ms, Q3: 57.17ms\nMin: 55.71ms, Max: 59.73ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 523.84,
            "range": "±99.9",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 516.25ms, Q3: 616.15ms\nMin: 511.27ms, Max: 842.8ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8dfea0fee6064b71bc69c833dbfae707d68d487e",
          "message": "Merge pull request #3 from yamadashy/chore/renovate-setup\n\nchore: add Renovate config",
          "timestamp": "2026-05-09T18:11:49+09:00",
          "tree_id": "347341a27cc743c2a5541becb690bd8d365dd6bf",
          "url": "https://github.com/yamadashy/duvis/commit/8dfea0fee6064b71bc69c833dbfae707d68d487e"
        },
        "date": 1778318029171,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 71.05,
            "range": "±36.09",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 51.04ms, Q3: 87.13ms\nMin: 46.21ms, Max: 116.05ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 56.9,
            "range": "±0.69",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 56.5ms, Q3: 57.19ms\nMin: 56.2ms, Max: 58.77ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 449.04,
            "range": "±4.89",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 447.82ms, Q3: 452.71ms\nMin: 446.11ms, Max: 485.48ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60b89190bbc5fe158bc9c71127d3ce4903908fbc",
          "message": "Merge pull request #4 from yamadashy/feat/json-meta-and-ndjson\n\nfeat(json,ndjson): wrap JSON in {meta, tree}, add --ndjson stream",
          "timestamp": "2026-05-09T19:06:52+09:00",
          "tree_id": "2a74204d085cd5557f19749688ee01a3b0524787",
          "url": "https://github.com/yamadashy/duvis/commit/60b89190bbc5fe158bc9c71127d3ce4903908fbc"
        },
        "date": 1778321389240,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 95.09,
            "range": "±29.43",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 83.57ms, Q3: 112.99ms\nMin: 53.81ms, Max: 255.7ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 56.16,
            "range": "±0.64",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.72ms, Q3: 56.37ms\nMin: 55.06ms, Max: 57.59ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 533.06,
            "range": "±5.25",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 530.91ms, Q3: 536.16ms\nMin: 527.06ms, Max: 554.04ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e3271374eb5970a13afc64425fb2ade888976ce4",
          "message": "Merge pull request #5 from yamadashy/feat/largest-flag\n\nfeat(largest): add --largest N flat global largest-entries query",
          "timestamp": "2026-05-09T19:44:01+09:00",
          "tree_id": "5d6cf3384a4483062de6575452613f2719b61d9e",
          "url": "https://github.com/yamadashy/duvis/commit/e3271374eb5970a13afc64425fb2ade888976ce4"
        },
        "date": 1778323564397,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 56.25,
            "range": "±12.54",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 54.6ms, Q3: 67.15ms\nMin: 52.54ms, Max: 137.25ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 55.42,
            "range": "±0.73",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.09ms, Q3: 55.82ms\nMin: 53.89ms, Max: 57.76ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 446.03,
            "range": "±6.67",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 444.74ms, Q3: 451.4ms\nMin: 443.52ms, Max: 477.91ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "d1c5611ee0145062e635b48cb313e36a09981c5f",
          "message": "fix(ci): use --max-depth in perf benchmark (was --depth)\n\nThe benchmark script was passing `--depth 1` to duvis, which clap\nrejected with \"unexpected argument\" — every run aborted before\nmeasuring anything, the workflow had been failing silently on every\npush to main since PR #25 (2026-05-17).\n\nThe CLI option has always been `--max-depth` (see `--help`); the\nbenchmark script was just out of sync with it. Local repro:\n\n  $ duvis /tmp --depth 1\n  error: unexpected argument '--depth' found\n\n  $ BENCH_RUNS=3 node .github/scripts/perf-benchmark-history/bench-run.mjs .\n  darwin: median=26.01ms (±1ms)\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-22T00:30:00+09:00",
          "tree_id": "e72be0092da8d92f2a7c92d14e5645429e7b10ce",
          "url": "https://github.com/yamadashy/duvis/commit/d1c5611ee0145062e635b48cb313e36a09981c5f"
        },
        "date": 1779377657347,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 71.17,
            "range": "±38.48",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 62.45ms, Q3: 100.92ms\nMin: 54.98ms, Max: 163.38ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 72,
            "range": "±6.86",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 65.65ms, Q3: 72.51ms\nMin: 62.99ms, Max: 73.7ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 454.59,
            "range": "±8.05",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 450.68ms, Q3: 458.73ms\nMin: 449.24ms, Max: 484.9ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e1b3ee604c6967624517de81ef5a99bee703b6d",
          "message": "Merge pull request #29 from yamadashy/renovate/cargo-non-major-dependencies\n\nfix(deps): update cargo non-major dependencies",
          "timestamp": "2026-05-23T20:25:37+09:00",
          "tree_id": "a5d0f962773bb80b505872e657292859d372d41f",
          "url": "https://github.com/yamadashy/duvis/commit/1e1b3ee604c6967624517de81ef5a99bee703b6d"
        },
        "date": 1779535682073,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 85.73,
            "range": "±33.01",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 77.73ms, Q3: 110.74ms\nMin: 72.21ms, Max: 154.81ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 43.13,
            "range": "±1.03",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 42.85ms, Q3: 43.89ms\nMin: 42.48ms, Max: 45.74ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 514.07,
            "range": "±4.5",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 511.63ms, Q3: 516.13ms\nMin: 508.63ms, Max: 567.65ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d74aaa7adde95e22328404cddb390bc8fcbb5d53",
          "message": "Merge pull request #30 from yamadashy/renovate/major-github-actions\n\nchore(deps): update actions/checkout action to v6",
          "timestamp": "2026-05-23T20:26:05+09:00",
          "tree_id": "5a21ef38b531fba9969acad2281a63e86b738d39",
          "url": "https://github.com/yamadashy/duvis/commit/d74aaa7adde95e22328404cddb390bc8fcbb5d53"
        },
        "date": 1779535835493,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 56.89,
            "range": "±31.79",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 48.7ms, Q3: 80.49ms\nMin: 47.76ms, Max: 150.59ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 55.99,
            "range": "±1.32",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.76ms, Q3: 57.07ms\nMin: 55.08ms, Max: 58.36ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 537.53,
            "range": "±75.05",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 517.92ms, Q3: 592.97ms\nMin: 509.78ms, Max: 627.54ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b617a0cf6fcd02a2bc888b655b8c8c3f918944c0",
          "message": "Merge pull request #32 from yamadashy/claude/duvis-toon-compression-xErPN\n\nfeat(output): Add --toon format for token-efficient LLM output",
          "timestamp": "2026-05-25T23:59:51+09:00",
          "tree_id": "73609d3295e1116e100f2914e98542ac26d02562",
          "url": "https://github.com/yamadashy/duvis/commit/b617a0cf6fcd02a2bc888b655b8c8c3f918944c0"
        },
        "date": 1779721423499,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 52.84,
            "range": "±9.6",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 48.61ms, Q3: 58.21ms\nMin: 46.97ms, Max: 129.02ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 55.71,
            "range": "±0.66",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.36ms, Q3: 56.02ms\nMin: 54.7ms, Max: 56.38ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 534.41,
            "range": "±101.38",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 527.93ms, Q3: 629.31ms\nMin: 521.67ms, Max: 715.16ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "f4c64ca7fa0fa9f672fc567ebe5b22c611179317",
          "message": "chore(release): v0.1.8\n\nPatch release rolling up post-v0.1.7 work. No breaking changes to the\nexisting wire formats — JSON / NDJSON / data.json / --largest remain\nbyte-identical for unchanged inputs.\n\nHighlights:\n\n- feat(render): `--toon` output format (#32) — emits the same\n  {meta, tree} DTO as `--json` but encoded in TOON\n  (Token-Oriented Object Notation) for ~30-50% fewer tokens when\n  feeding the dump to an LLM. Works with `--largest` for a flat,\n  tabular representation. Both renderers share `json::build_root()`\n  and `largest::build_largest_root()` so tree shaping cannot drift\n  between formats.\n- fix(ui) (#31): adapt to React 19 / TypeScript 6 / biome 2 / Vite 8\n  majors. TS 6 `baseUrl` deprecation was failing build.rs → tsc →\n  every Rust CI job; React 19 removed the global JSX namespace;\n  biome 2 added several a11y / CSS rules. All addressed without\n  user-visible UI changes.\n- fix(deps) (#29, #30): cargo non-major + actions/checkout v6 bumps.\n- fix(ci): perf-benchmark-history script was passing `--depth`\n  (renamed to `--max-depth` in the CLI long ago); silent matrix\n  failure that pre-dated v0.1.7. Now green again.\n- docs(readme): added a sunburst hero screenshot stacked under the\n  existing treemap one so the \"treemap, sunburst, and list views\"\n  pitch in the intro is actually shown.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-26T00:06:56+09:00",
          "tree_id": "42e1441219dea879b4b7c75d00b5b7227facc866",
          "url": "https://github.com/yamadashy/duvis/commit/f4c64ca7fa0fa9f672fc567ebe5b22c611179317"
        },
        "date": 1779721762152,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 110.4,
            "range": "±60.14",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 74.19ms, Q3: 134.33ms\nMin: 52.37ms, Max: 205.87ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 56.73,
            "range": "±11.11",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.92ms, Q3: 67.03ms\nMin: 55.11ms, Max: 75.11ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 464.47,
            "range": "±22.83",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 455.34ms, Q3: 478.17ms\nMin: 450.01ms, Max: 562.38ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b24ca8e9067cccac950df9e7f88d86a2bbabc841",
          "message": "Merge pull request #34 from yamadashy/renovate/cargo-non-major-dependencies\n\nfix(deps): update rust crate serde_json to 1.0.150",
          "timestamp": "2026-05-30T14:03:33+09:00",
          "tree_id": "97f6760e9a9304f73b0826faee5b46ba956499ca",
          "url": "https://github.com/yamadashy/duvis/commit/b24ca8e9067cccac950df9e7f88d86a2bbabc841"
        },
        "date": 1780117653336,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 115.76,
            "range": "±50.93",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 89.83ms, Q3: 140.76ms\nMin: 68.82ms, Max: 199.74ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 57.65,
            "range": "±16.7",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 56.88ms, Q3: 73.58ms\nMin: 55.59ms, Max: 76.95ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 458.92,
            "range": "±7.6",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 456.36ms, Q3: 463.96ms\nMin: 451.48ms, Max: 484.4ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48e69d90a2f0b0d9d52dbf5238c5c88f895d1c8b",
          "message": "Merge pull request #35 from yamadashy/renovate/github-actions\n\nchore(deps): update dependency node to v24.17.0",
          "timestamp": "2026-06-30T00:07:34+09:00",
          "tree_id": "9c6d09c7074e1ffc0a07f84c9df7c9db70a3d069",
          "url": "https://github.com/yamadashy/duvis/commit/48e69d90a2f0b0d9d52dbf5238c5c88f895d1c8b"
        },
        "date": 1782745846192,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 50.34,
            "range": "±14.86",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 48.98ms, Q3: 63.83ms\nMin: 48ms, Max: 88.91ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 40.21,
            "range": "±0.48",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 39.85ms, Q3: 40.33ms\nMin: 39.41ms, Max: 41.81ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 520.32,
            "range": "±3.79",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 518.01ms, Q3: 521.79ms\nMin: 513.59ms, Max: 559.53ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a46cc695684d2865cc24407732b8fbb0fe084ef",
          "message": "Merge pull request #39 from yamadashy/renovate/cargo-non-major-dependencies\n\nchore(deps): update rust crate insta to 1.48.0",
          "timestamp": "2026-06-30T00:07:38+09:00",
          "tree_id": "50c9657a8f14425e5782b1b33e0fab18bd5fc65b",
          "url": "https://github.com/yamadashy/duvis/commit/2a46cc695684d2865cc24407732b8fbb0fe084ef"
        },
        "date": 1782746123016,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 128.6,
            "range": "±51.59",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 91.22ms, Q3: 142.81ms\nMin: 72.22ms, Max: 189.86ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 57.68,
            "range": "±6.39",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 55.28ms, Q3: 61.67ms\nMin: 54.49ms, Max: 69.97ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 505.37,
            "range": "±9.33",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 500.41ms, Q3: 509.75ms\nMin: 489.28ms, Max: 544.29ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ccfa9f357bbda64f6a392baeadbc659c19248d35",
          "message": "Merge pull request #40 from yamadashy/renovate/major-github-actions\n\nchore(deps): update github-actions to v7",
          "timestamp": "2026-07-04T17:59:30+09:00",
          "tree_id": "25693bc01e20bab6517c69f4682f2da24beeec97",
          "url": "https://github.com/yamadashy/duvis/commit/ccfa9f357bbda64f6a392baeadbc659c19248d35"
        },
        "date": 1783155800568,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 100.84,
            "range": "±56.82",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 69.78ms, Q3: 126.61ms\nMin: 51.92ms, Max: 161.41ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 58.07,
            "range": "±0.6",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 57.74ms, Q3: 58.34ms\nMin: 56.89ms, Max: 63.34ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 550.68,
            "range": "±213.84",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 543.15ms, Q3: 756.98ms\nMin: 536.19ms, Max: 889.27ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "edd7e808e1aaa9e906dca4ae298b561f9f20b3c5",
          "message": "Merge pull request #43 from yamadashy/renovate/github-actions\n\nchore(deps): update dependency node to v24.18.0",
          "timestamp": "2026-07-04T17:59:59+09:00",
          "tree_id": "6bf33c1e472e1f8e9cb5ea48e93b8eab91bed8b7",
          "url": "https://github.com/yamadashy/duvis/commit/edd7e808e1aaa9e906dca4ae298b561f9f20b3c5"
        },
        "date": 1783155938586,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 61.55,
            "range": "±32.73",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 59.25ms, Q3: 91.98ms\nMin: 51.09ms, Max: 132.45ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 60,
            "range": "±1.02",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 59.59ms, Q3: 60.61ms\nMin: 59.05ms, Max: 60.96ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 521.88,
            "range": "±6.29",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 518.99ms, Q3: 525.28ms\nMin: 514.52ms, Max: 534.15ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1bf47b88f9f5d44168bc7d95ad15f8e6fb78b32f",
          "message": "Merge pull request #54 from yamadashy/ci/skip-claude-review-for-bots\n\nci(claude-review): Skip review job for bot-triggered runs",
          "timestamp": "2026-11-15T01:13:17+09:00",
          "tree_id": "00241249cad41f87f3ded9bc28df2c9b280ec136",
          "url": "https://github.com/yamadashy/duvis/commit/1bf47b88f9f5d44168bc7d95ad15f8e6fb78b32f"
        },
        "date": 1794672966314,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 77.39,
            "range": "±13.51",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 72.92ms, Q3: 86.43ms\nMin: 65.16ms, Max: 188.35ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 27.69,
            "range": "±0.88",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 27.19ms, Q3: 28.07ms\nMin: 26.5ms, Max: 31.75ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 423.03,
            "range": "±76.12",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 408.72ms, Q3: 484.84ms\nMin: 381.63ms, Max: 593.47ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71f3931ab537aead07a3950b7386234e186b8c16",
          "message": "Merge pull request #45 from yamadashy/renovate/cargo-non-major-dependencies\n\nfix(deps): update cargo non-major dependencies",
          "timestamp": "2026-11-15T12:04:26+09:00",
          "tree_id": "f34be3cfaf6c53b0b70d1a1f2525a97054377b89",
          "url": "https://github.com/yamadashy/duvis/commit/71f3931ab537aead07a3950b7386234e186b8c16"
        },
        "date": 1794712038000,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 65.2,
            "range": "±10.9",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 57.25ms, Q3: 68.15ms\nMin: 53.46ms, Max: 82.93ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 68.49,
            "range": "±0.68",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 68.03ms, Q3: 68.7ms\nMin: 66.83ms, Max: 70.85ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 587.98,
            "range": "±12.59",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 586.11ms, Q3: 598.69ms\nMin: 578.26ms, Max: 630.33ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd79b36fbfe4453dbc2db9ef6f6276d584185ac2",
          "message": "Merge pull request #49 from yamadashy/renovate/github-actions\n\nchore(deps): update dependency node to v24.22.2",
          "timestamp": "2026-11-15T12:04:37+09:00",
          "tree_id": "b95f01339a24cbd0de410faa10cfc47388f8f7a3",
          "url": "https://github.com/yamadashy/duvis/commit/dd79b36fbfe4453dbc2db9ef6f6276d584185ac2"
        },
        "date": 1794712175532,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 164.82,
            "range": "±37.19",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 149.78ms, Q3: 186.98ms\nMin: 119.86ms, Max: 252.49ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 27.7,
            "range": "±1.11",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 27.3ms, Q3: 28.41ms\nMin: 26.91ms, Max: 35.74ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 376.04,
            "range": "±5.98",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 372.55ms, Q3: 378.53ms\nMin: 367.93ms, Max: 410.45ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ac933c1f892ebaa21a145f1c19db380a4e6a892f",
          "message": "Merge pull request #55 from yamadashy/renovate/github-actions\n\nchore(deps): update dependency node to v24.22.3",
          "timestamp": "2026-11-28T02:00:40+09:00",
          "tree_id": "58d6518e486cb34fb8a27f97554456157988e70e",
          "url": "https://github.com/yamadashy/duvis/commit/ac933c1f892ebaa21a145f1c19db380a4e6a892f"
        },
        "date": 1795799129586,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 158.2,
            "range": "±53.18",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 113.37ms, Q3: 166.55ms\nMin: 93.28ms, Max: 195.47ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 53.61,
            "range": "±1.05",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 52.78ms, Q3: 53.83ms\nMin: 52.17ms, Max: 55.58ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 578.58,
            "range": "±11.05",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 574.6ms, Q3: 585.66ms\nMin: 569.69ms, Max: 611.96ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b9e1b0167acf7eb9ed9bd3f4a9f1b0c58e00ffc",
          "message": "Merge pull request #47 from yamadashy/renovate/major-github-actions\n\nchore(deps): update github-actions (major)",
          "timestamp": "2026-11-28T02:13:09+09:00",
          "tree_id": "8173bf9abfacb93ce7e45cd3ee5890ecd894ef43",
          "url": "https://github.com/yamadashy/duvis/commit/7b9e1b0167acf7eb9ed9bd3f4a9f1b0c58e00ffc"
        },
        "date": 1795799687888,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 68.01,
            "range": "±22.26",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 55.79ms, Q3: 78.05ms\nMin: 49.04ms, Max: 111.08ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 45.07,
            "range": "±0.61",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 44.8ms, Q3: 45.4ms\nMin: 44.58ms, Max: 45.97ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 351.45,
            "range": "±13.34",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 345.95ms, Q3: 359.29ms\nMin: 342.7ms, Max: 374.85ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "578e7c27d105f8d02fe5de70f3c29b263ae1e4d6",
          "message": "Merge pull request #59 from yamadashy/renovate/github-actions\n\nchore(deps): update dependency node to v26.15.0",
          "timestamp": "2026-12-19T10:05:35+09:00",
          "tree_id": "92aeb555bc4a4b87b6692b1a3a31f1dcc402d0c8",
          "url": "https://github.com/yamadashy/duvis/commit/578e7c27d105f8d02fe5de70f3c29b263ae1e4d6"
        },
        "date": 1797642646577,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 176.6,
            "range": "±50.32",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 156.26ms, Q3: 206.58ms\nMin: 94.28ms, Max: 236.64ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 42.7,
            "range": "±0.63",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 42.32ms, Q3: 42.95ms\nMin: 41.95ms, Max: 43.88ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 578.53,
            "range": "±13.73",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 574.11ms, Q3: 587.84ms\nMin: 571.71ms, Max: 621.93ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ff247609618ebb1291a9c60b45931b2d6c08620",
          "message": "Merge pull request #73 from yamadashy/renovate/github-actions\n\nchore(deps): update dependency node to v26.15.1",
          "timestamp": "2026-12-26T20:06:50+09:00",
          "tree_id": "ab6a87c2790007e3f1f7a83ea101b45f24743da5",
          "url": "https://github.com/yamadashy/duvis/commit/1ff247609618ebb1291a9c60b45931b2d6c08620"
        },
        "date": 1798283398934,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "duvis scan (50k files) [macOS]",
            "value": 116.23,
            "range": "±26.68",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 100.13ms, Q3: 126.8ms\nMin: 81.03ms, Max: 173.26ms"
          },
          {
            "name": "duvis scan (50k files) [Linux]",
            "value": 48.96,
            "range": "±1.19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 48.11ms, Q3: 49.31ms\nMin: 47.39ms, Max: 50.89ms"
          },
          {
            "name": "duvis scan (50k files) [Windows]",
            "value": 270.17,
            "range": "±6.59",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 268.06ms, Q3: 274.66ms\nMin: 262.05ms, Max: 279.24ms"
          }
        ]
      }
    ]
  }
}