# UU7.io — Development Log

A running log of work completed on this project, grouped by date. Newest entries at the top. Every work session should append a new dated section (or add to today's section if one already exists) rather than editing past entries.

---

## 2026-12-24

### Sitemap cleanup: remove 410 Gone paths and noindexed posts

**Extracted `GONE_PATHS` to shared module**
- Created `lib/gone-paths.ts` — single source of truth for the 12 permanently removed URLs (betting guides + satta-matka stats report)
- `proxy.ts` now imports from there instead of duplicating the list

**Sitemap fix (`app/sitemap.ts`)**
- Added LEFT JOIN with `seo_meta` to filter out posts where `robots_index = false`; posts with no `seo_meta` row (defaults to `true`) are kept
- Added `GONE_PATHS` filter to post routes — the 12 410-ing pages were still published in the DB and appeared in the sitemap
- Both filters run at request time (`force-dynamic`), so any future noindex or deletion is reflected immediately without a redeploy

**Deployed** — `git pull` → `docker compose build app` → `docker compose up -d app` on VPS (commit `3049b1b`)

---

## 2026-11-10

### Author bio API, E-E-A-T updates, noindex for thin pages, deploy fix

**New API endpoint: `PATCH /api/ops/author/[slug]`**
- Added `app/api/ops/author/[slug]/route.ts` — bearer-token-authenticated endpoint to update `bio`, `roleTitle`, `expertiseTags`, `socialLinks` on any author
- Same auth/rate-limit pattern as `/api/ops/redirects/`; writes to `auditLog`, invalidates `/authors` and `/authors/<slug>`, calls `revalidateTag("authors", "max")`
- Added matching MCP tool `update_author` in `mcp/uu7-ops/src/tools/update-author.ts` and registered it in `mcp/uu7-ops/src/index.ts`

**Author bios expanded for E-E-A-T (via curl from VPS)**
- `arjun-mehta`: roleTitle, bio (gambling-law + RNG expertise), expertiseTags updated
- `rohan-kapoor`: roleTitle, bio (live dealer + card strategy), expertiseTags updated

**SEO: all 211 published posts at 15/15**
- 17 posts that scored 13/15 were patched: meta descriptions trimmed to 120–160 chars, external authority link (uu7stars.com) added to each

**Thin-page noindex: 8 app-tutorial posts**
- Pages covering login, registration, KYC, APK download, mobile app, customer support, withdrawal limits, and secure-gaming-platform-guide set to `robotsIndex: false`

**Docker networking fix**
- After `docker compose up -d app` recreated only the app container, nginx was left on no network and threw "host not found in upstream 'app'"
- Fix: `docker compose down && docker compose up -d app postgres` (nginx service omitted — aaPanel system nginx holds port 80)
- Removed nginx service block from `docker-compose.yml` to prevent this conflict on future deploys

**GSC audit**
- Redirect errors (5 category pages with trailing slashes): confirmed fixed via live test after redeploy
- www→non-www redirect live; 58 "Alternate page with proper canonical tag" entries in GSC will clear as Google re-crawls
- All 211 posts at avgSeoScore 100

---

## 2026-10-05

### Social media icons added to footer and right-side floating sidebar; updated social set

- Added social links to `components/layout/footer.tsx` — "Follow StarsUU7" bar between nav grid and copyright
- Each footer icon: 36×36 rounded-lg, `border-white/10`, platform color glow + scale on hover
- Added `components/layout/social-sidebar.tsx` — fixed right-edge floating strip, vertically centered, all screen sizes
- Sidebar: `bg-zinc-900/90` dark base (ensures visibility on both orange hero and white content backgrounds), neon ring + glow on hover, tooltip on desktop
- Wired `SocialSidebar` into `app/(site)/layout.tsx`
- **Updated social set** (removed YouTube, Instagram; added Pinterest): Facebook, X, Pinterest, Telegram, WhatsApp
  - Facebook → https://www.facebook.com/starsuu7indiagames/
  - X → https://x.com/starsuu7game
  - Pinterest → https://in.pinterest.com/starsuu7india/ (red #E60023 brand color)

---

## 2026-08-25 (Day 6)

### India keyword content — Day 6 (5 posts, all 15/15 SEO)

- `/statistics-reports/dream11-ban-india` — focus keyword: `dream11 ban india`
- `/game-guides/andar-bahar-online-india` — focus keyword: `andar bahar online india`
- `/statistics-reports/is-poker-legal-in-india` — focus keyword: `is poker legal in india`
- `/betting-guides/best-online-casino-india` — focus keyword: `best online casino india`
- `/statistics-reports/online-gaming-ban-west-bengal` — focus keyword: `online gaming ban west bengal`
- Dream11 post covers 200M+ user platform suspension, free-to-play pivot, and SC challenge. West Bengal post distinguishes single-layer PROGA ban from dual-prohibition states (Telangana, AP). Best online casino post covers offshore selection criteria, UPI payments, and tax obligations.

---

## 2026-08-25 (Day 5)

### India keyword content — Day 5 (5 posts, all 15/15 SEO)

- `/game-guides/teen-patti-real-money-india` — focus keyword: `teen patti real money india`
- `/statistics-reports/online-rummy-legal-india` — focus keyword: `online rummy legal india`
- `/statistics-reports/is-online-betting-legal-in-india` — focus keyword: `is online betting legal in india`
- `/statistics-reports/online-gaming-legal-in-goa` — focus keyword: `online gaming legal in goa`
- `/statistics-reports/online-gaming-legal-in-kerala` — focus keyword: `online gaming legal in kerala`
- Covers India's most-searched gaming/betting intent queries. Kerala post documents the 2023 HC ruling (struck down state ban) then PROGA override in May 2026. Goa post distinguishes physical casino legality (still open) from online ban. All posts link to PROGA and India ban 2026 guides published Day 4.

---

## 2026-08-23

### India keyword content — Day 4 (5 posts, all 15/15 SEO)

- `/statistics-reports/india-online-gaming-ban-2026` — focus keyword: `india online gaming ban 2026`
- `/statistics-reports/proga-online-gaming-act-india` — focus keyword: `proga online gaming act india`
- `/statistics-reports/online-gaming-ban-telangana` — focus keyword: `online gaming ban telangana`
- `/statistics-reports/online-gaming-ban-andhra-pradesh` — focus keyword: `online gaming ban andhra pradesh`
- `/game-guides/aviator-game-india-guide` — focus keyword: `aviator game india`
- Day 4 legal posts updated to reflect PROGA (Promotion and Regulation of Online Gaming Act 2025), signed Aug 2025, in force May 1 2026 — national ban on all real-money online gaming, no skill-game exception. Karnataka and Maharashtra posts from Day 3 also updated (mode:replace) for PROGA accuracy.

---

## 2026-08-21

### India keyword content — Day 3 (5 posts, all 15/15 SEO)

- `/betting-guides/uu7game-vs-winzo` — focus keyword: `uu7game vs winzo`
- `/betting-guides/uu7game-vs-mpl` — focus keyword: `uu7game vs mpl`
- `/statistics-reports/online-gaming-legal-in-karnataka` — focus keyword: `online gaming legal in karnataka`
- `/statistics-reports/online-gaming-legal-in-maharashtra` — focus keyword: `online gaming legal in maharashtra`
- `/betting-guides/best-real-money-gaming-app-india-2026` — focus keyword: `best real money gaming app india`
- Comparison posts link to UPI deposit/withdrawal guides from Day 2; legal posts link to GST/ITR guides and Indian Kanoon (external).

---

## 2026-08-20

### India keyword content — Day 2 (5 posts, all 15/15 SEO)

- `/statistics-reports/gst-on-online-gaming-india` — focus keyword: `gst on online gaming india`
- `/statistics-reports/itr-for-gaming-income` — focus keyword: `itr for gaming income`
- `/betting-guides/upi-deposit-gaming` — focus keyword: `upi deposit gaming`
- `/betting-guides/upi-withdrawal-gaming` — focus keyword: `upi withdrawal gaming`
- `/betting-guides/phonepe-gpay-gaming-deposits` — focus keyword: `phonepe gpay gaming`
- UPI deposit and withdrawal posts cross-link each other; GST and ITR posts link to the existing TDS guide.

---

## 2026-08-19

### SEO & infrastructure: duplicate URL canonicalization + India keyword content

**Duplicate URL fix (Cloudflare):**
- All four URL variants (`http://`, `https://www.`, `http://www.`, `https://`) were serving `200 OK`, letting Google index 4 copies of every page. Root cause: nginx's HTTPS block was never activated post-certbot (still commented out), so Cloudflare terminates TLS at the edge and the origin only speaks HTTP — adding nginx-level HTTPS redirects would cause infinite redirect loops via `$scheme`.
- Fixed at the Cloudflare layer instead: enabled "Always Use HTTPS" (SSL/TLS → Edge Certificates) and created a Page Rule `www.uu7.io/* → https://uu7.io/$1 (301)`. Verified all four variants redirect correctly via `curl`.

**India keyword content — Day 1 (5 posts, all 15/15 SEO):**
- `/betting-guides/cricket-betting-india-guide` — focus keyword: `cricket betting india`
- `/betting-guides/ipl-betting-tips` — focus keyword: `ipl betting tips`
- `/betting-guides/how-to-bet-on-cricket-online` — focus keyword: `how to bet on cricket`
- `/betting-guides/best-cricket-betting-app-india` — focus keyword: `best cricket betting app india`
- `/statistics-reports/tds-on-online-gaming-winnings-india` — focus keyword: `tds on online gaming winnings`
- Added 301 redirect `/betting-guides/cricket-betting-guide-india` → `/betting-guides/cricket-betting-india-guide` (slug was corrected to place keyword consecutively).

**India keyword content — orphaned post fixed to 15/15:**
- `/betting-guides/cricket-betting-guide-india` — focus keyword changed to `cricket betting guide india` (4-word phrase matches slug exactly), SEO title shortened to 55 chars, `coverImage` set via structured field (Ajay Parab, Pexels #36741130). Redirect to cricket-betting-india-guide deleted first. Post now scores 15/15 and is live at its original URL.

### Post page: reordered bottom-of-article sections
- Reordered the tail of `app/(site)/[category]/[slug]/page.tsx`. Previous order: Related Posts → Source Citations → Comments. New order: Source Citations → Comments → Related Posts.
- Rationale: Source Citations belong with the article body; Comments are the reader engagement layer directly after the article ends; Related Posts is the discovery/exit prompt and now sits last, which is the natural place for "where to go next" content.

---

## 2026-08-13

### Production outage: postgres host-port conflict with a native service after a VPS reboot
- Whole site down (`Internal Server Error` on every route, including the homepage) — `docker compose logs app` showed every DB query failing with `getaddrinfo EAI_AGAIN postgres`, and `docker compose ps` showed no `postgres` container running at all. Its own logs showed a clean shutdown ("administrator command") at `2026-08-12 09:47:32 UTC`; `uptime -s` on the VPS confirmed the host rebooted at that exact second — this was a host reboot, not a manual `docker stop`.
- Starting postgres back up (`docker compose up -d postgres`) succeeded and reported healthy, but the app kept throwing the same `EAI_AGAIN` error even after a plain restart. Forcing a recreate of `app` to rule out a stale network attachment then surfaced the real error: postgres itself failed to bind `127.0.0.1:5432` — something else already held that port.
- Root cause: `ss -ltnp` showed a native (non-Docker) PostgreSQL process already listening on `127.0.0.1:5432` — `/www/server/pgsql/bin/postgres`, aaPanel's own bundled install, likely shared with other sites on this VPS, started at boot via its own init path (not a discoverable `systemctl` unit). `docker-compose.yml`'s `postgres` service published that exact same host port — directly contradicting its own adjacent comment ("Intentionally not published to the host... only the `app` service ... can reach it"), and unnecessary regardless: `app`/`migrate` both reach postgres over the internal Docker network via the `postgres` hostname, never `localhost`. This mapping had apparently been silently unused/harmless for 5+ weeks (Docker's container happened to win the port race on every prior boot) until this particular reboot flipped the race order and locked Docker out permanently.
- Fix: removed the `ports:` mapping from the `postgres` service entirely, matching what the existing comment already claimed was true. No image rebuild needed (stock `postgres:16-alpine`) — `git pull` + `docker compose up -d postgres` + `docker compose up -d --force-recreate app` restored service immediately. Verified `/`, `/admin/login`, and `/faq` all back to clean `200`s.
- Not yet investigated: whether aaPanel's native postgres install is actually used by anything on this VPS, or safe to disable outright — deferred, since the fix above closes the conflict regardless of that install's fate.

### Site-wide settings toggles (Ask-AI widget, maintenance mode, branding) never purged Cloudflare's edge cache
- Reported bug: turned the Ask-AI Widget toggle off in Settings → System Controls, but the floating chat widget stayed visible and functional on the live public site.
- Traced to `lib/actions/site-settings.ts`'s shared `applySettingsUpdate()` helper — used by every site-wide settings action (`setAiWidgetEnabled`, `setMaintenanceMode`, `updateSiteSettings`, `clearSiteCache`, `setOpenAiApiKey`). It only called `revalidatePath("/", "layout")`/`revalidatePath("/admin", "layout")` (Next's own server-side cache), never `purgeCloudflareUrls`/`purgeEverything` — the DB row and Next's cache both updated correctly, but Cloudflare's edge, sitting in front of the origin, kept serving whatever HTML it had already cached (widget markup baked in) until that page's Cache Rule TTL happened to expire on its own. The component itself (`components/ask-ai/chat-widget.tsx`) and the read path (`lib/settings.ts`) were both already correct — confirmed via a research agent before touching any code, so the fix targeted the actual gap instead of the wrong layer.
- Fix: `applySettingsUpdate()` now also calls `purgeEverything()` (the same whole-zone purge added for deploy-time purging in the 2026-08-04/05 entry), not a fixed path list — these settings render into the shared site-wide layout (header/footer/widget/maintenance banner/injected scripts), so the affected surface is every public page, not just `/`. Not awaited, matching `instrumentation.ts`'s own reasoning: a slow Cloudflare call must never block an admin's save action.
- Verified locally end-to-end with Playwright (toggle off→on, confirmed the homepage's rendered HTML actually changed to match) — the Cloudflare purge call itself can't be exercised locally (no credentials there), but reuses the exact `purgeEverything()` already verified working in production during the deploy-time purge work.
- Noted in passing, unrelated to this fix: a pre-existing hydration-mismatch warning on `/admin/settings/system` from `CacheControls`'s "last cleared" timestamp being formatted with `toLocaleString()` (locale-dependent, differs between server and client render) — not touched here.

## 2026-08-08

### Bulk actions for Users, and closing the gap on Media Library's existing ones
- `/admin/users` had zero bulk actions (single-row role change/delete only), unlike every other admin list page. Added `bulkSetUserRole`/`bulkDeleteUsers` to `lib/actions/users.ts` and per-row/select-all checkboxes + a bulk action bar (role dropdown, delete, clear) to `users-table.tsx`.
- Kept the same "never zero admins" invariant the single-row actions already enforce (`setUserRole`/`deleteUser` reject touching your own account) — the bulk versions reject the *entire* action if the caller's own id is anywhere in the selection, rather than silently dropping just that one id and proceeding with the rest (a "select all" checkbox could otherwise sweep in the acting admin's own row without them noticing). The UI backs this up by disabling the checkbox on the caller's own row entirely, matching how that row already hides its delete button/role select — the server-side check is the real guard, the UI is just making the case unreachable in the first place.
- Media Library already had bulk delete (per-thumbnail checkboxes + a "Delete (N)" bar), just easy to miss — no way to select more than one at a time without clicking each thumbnail individually, and no confirmation before an irreversible multi-file delete (every other destructive bulk action in the admin, including the new Users one, confirms first). Added a "Select all on page" checkbox (scoped to the current page, not every filtered result across pages — selecting something the admin hasn't actually looked at yet felt like the wrong default) and wired the existing bulk delete through the shared `ConfirmDialog` component.
- Verified both end-to-end with Playwright against local dev (not just typecheck/build): created two test users, bulk-changed their role, bulk-deleted them, confirmed the self-row stayed unselectable throughout; separately confirmed Media's select-all and delete-confirmation dialog render correctly and that clicking Cancel leaves all files untouched.

### Per-image Download and Copy URL actions in Media Library
- Added two icon buttons to each thumbnail's action row (between the existing Edit and Delete): "Copy image URL" and "Download". Both per-item only — no bulk-download, which would need server-side zip generation, a meaningfully bigger feature than what was actually asked for.
- Copy resolves the stored site-relative path (`/uploads/xxx.webp`) against `window.location.origin` at click-time rather than a hardcoded `SITE_URL` constant, so the copied URL is correct in local dev and production alike without an env-specific branch. Download is a plain `<a href download>` (no JS-driven blob/anchor trick needed — same-origin, so the `download` attribute reliably forces a save rather than a navigation) with the `download` attribute set to the original filename.
- Verified with Playwright: clipboard actually contains the resolved absolute URL after clicking, the confirmation toast shows, and the download link's `href`/`download` attributes are correct.

## 2026-08-05

### Confirmed the lazyOnload fix live and closed out the homepage LCP investigation
- Deployed `c506b55` (the `afterInteractive` → `lazyOnload` switch from the prior entry) — first attempt pulled the wrong commit on the VPS (a `git pull` had synced an intermediate dev-log-only commit but not the actual fix, since the fix commit hadn't been pushed yet); caught via `git log -1` not matching before rebuilding, corrected by pushing the real commit and re-pulling.
- Post-deploy, a fresh throttled-network capture against production initially still showed GTM/Ahrefs firing at the same instant as the hero image — traced to a real, previously-unnoticed operational gap: **code deploys never trigger a Cloudflare purge**, only content-mutation actions do (`invalidatePublicPaths`, wired into publish/edit/delete server actions). A code-only change like this one can sit un-served to real visitors on any edge node with a still-live cached copy for up to the full 1-hour Cache Rule TTL after deploy, even though origin is immediately correct. Manually purged Cloudflare (dashboard → Purge Everything) to confirm/ship the fix immediately rather than wait out the TTL. Logged as a follow-up: wire an automatic purge step into the deploy process itself so this doesn't require a manual step on every future code deploy.
- Re-captured the throttled waterfall after the purge: confirmed GTM (169KB) and Ahrefs now fetch only after the hero image finishes downloading (previously: same instant, directly contending). Hero image now shares bandwidth only with Next's own necessary framework JS chunks — a smaller, harder-to-eliminate category of contention than a 165KB third-party script.
- Final verification via `run_performance_audit` (multiple independent samples, isolated single-page checks — not the bulk site-health crawl, which separately showed a sitewide slowdown across all 86 pages that was correctly diagnosed as an artifact of the crawl's own concurrency against the single VPS, not a real regression): `/` 89–97 score, LCP 2.55s–3.68s (`HIT`/`EXPIRED` both represented); `/authors` 99–100, LCP 1.81s–1.88s (genuinely "good"); `/faq` 92–97, LCP 2.40s–3.02s. A clear, stable step down from the session's original 3.0s–5.6s spread with frequent "poor" (>4s) readings. Calling the homepage LCP investigation closed at this point — further gains would mean deeper framework-bundle-size work, a separate and larger investigation.

### Automated the Cloudflare purge-on-deploy gap found above
- Closed the follow-up from the entry above: added `instrumentation.ts` (project root) exporting `register()`, which Next.js runs once whenever a new server instance boots — covering every `docker compose up -d app`, whether that happens via a remembered deploy script or ad-hoc SSH commands, unlike a purge step bolted onto a deploy script that depends on someone using it correctly every time.
- Added `purgeEverything()` to `lib/cloudflare/purge.ts` (sibling to the existing path-specific `purgeCloudflareUrls()`, used by content-mutation actions). Deliberately purges the whole zone rather than a fixed path list: a code change can live in a component shared across every public page (exactly what happened with today's `custom-scripts.tsx` fix), not just the 7 pages with their own Cache Rule, so anything narrower than "everything" risks missing pages the change actually touched.
- `register()` does not await `purgeEverything()` — Next awaits `register()`'s own return value before the server starts handling requests, and a slow/hung Cloudflare API call must never delay real traffic from reaching a freshly-deployed server. `purgeEverything()` never throws (matching `purgeCloudflareUrls`'s existing contract) and carries its own 10s `AbortController` timeout regardless. Silently no-ops on local dev (confirmed `.env.local` has no `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ZONE_ID` before testing, specifically so a local run can't accidentally purge the real production zone).
- Verified locally via the actual standalone-server invocation (`node .next/standalone/server.js`, matching the Docker container's real startup command, not just `next start`) — server reached "Ready" and served requests with no instrumentation- or Cloudflare-related error, confirming `register()` executes cleanly and its no-op path (no local credentials) is silent as designed.

## 2026-08-04

### Verified the featured-guides priority fix and prefetch cleanup live in production
- The `025b068` deploy (priority fix + duplicate-prefetch cleanup, logged under the — misdated — 2026-07-30 entry below) initially appeared to have no effect on a post-deploy check: same eager/high-priority image, same redundant `?_rsc=` request counts. Traced this to the deploy itself not having completed the first time (an SSH session drop killed `docker compose build` mid-run before `docker compose up` could ever run the new image) — confirmed via `docker images uu7io-app`'s `CreatedAt` still showing the prior deploy's timestamp. Re-ran the build in the background (`nohup ... &`, survives an SSH drop) and brought the container up on the freshly built image.
- After that real deploy, a browser-based recheck still showed the prefetch-duplication pattern completely unchanged (`byte-for-byte identical` request counts) even though Cloudflare's edge cache was confirmed freshly purged (`MISS`, no `age`) — which correctly pointed at the origin, not the edge, as the remaining question. Independently confirmed via a cache-busted `curl` straight to origin (bypassing any client-side browser cache too): exactly one `loading="eager"` image on the homepage (the real hero, identified by its alt text), where the pre-fix page would have had two. This proved the deploy had in fact succeeded and the priority fix was live — the earlier "no effect" reading was the browser-based test tool's own session reusing a stale, disk-cached JS bundle (Next's static chunks ship `immutable, max-age=31536000`), not a real deploy or origin problem.
- With a genuinely fresh browser session, the priority fix confirmed live via direct DOM inspection (`loading: "lazy", fetchPriority: "auto"`, down from `"eager"`/`"high"`). The prefetch-duplication fix, however, showed no measurable change in request volume even post-fix — re-examined and concluded the "4 duplicate `<Link>` instances" theory was likely a misattribution: Next 16's segment-cache prefetcher can issue multiple requests per route from a *single* `<Link>`, one per not-yet-cached layout segment, so the header nav's one remaining link was likely already generating this same request volume on its own. The `prefetch={false}` cleanup is still correct and harmless (removes genuinely redundant work), just isn't the explanation for the total volume observed.
- Re-ran the PageSpeed performance audit 7 times independently (one duplicate/cached PSI result discarded) to get a real distribution rather than judge off a single noisy sample: scores 78–94, LCP 3.00s–5.72s, median LCP ~3.15s. Compared to this session's earlier baseline (routinely 3.5s–5.6s with several >4s "poor" readings), 6 of 7 post-fix samples now cluster tightly in a 3.0–3.5s band with only one outlier — a real reduction in both average and variance, though not yet consistently under the 2.5s "good" threshold. Concluded this is a genuine, meaningful improvement and a reasonable point to close this specific thread; further gains would require optimizing the hero image/render path itself, a separate and larger investigation.

### Switched analytics scripts from afterInteractive to lazyOnload after quantifying real bandwidth contention
- Picked up the "optimize the hero render path" thread. Rather than reason further from static analysis, captured a real network waterfall against production with Playwright + CDP, throttled to approximate PageSpeed's mobile lab conditions (~1.6Mbps down, 150ms RTT, 4x CPU slowdown). Found the actual mechanism: at the same instant the hero image starts downloading, 16 JS chunks plus GTM's script (169KB — over 3x the hero image's own 51KB variant) all fire concurrently. Under this bandwidth contention the hero image took 2.8s to download 51KB that would take ~250ms alone.
- Traced this to a real Next.js internal behavior, confirmed by reading `node_modules/next/dist/client/script.js` directly: `strategy="afterInteractive"` (set in the earlier LCP-contention fix) only defers *execution* — Next still calls `ReactDOM.preload()` for the script's `src` unconditionally regardless of strategy, so the bytes fetch immediately either way. Only `lazyOnload` skips this preload call entirely, deferring the fetch itself until after `window.load`.
- This is the same tradeoff already considered and declined earlier in this session (a visitor navigating away before `load` fires won't be counted by GA4/Ahrefs) — flagged the quantified evidence to the user rather than deciding unilaterally; user chose to accept the tradeoff given the newly-measured cost. Changed both `<Script>` call sites in `components/site/custom-scripts.tsx` from `afterInteractive` to `lazyOnload`.
- Verified on local dev: the GTM/Ahrefs `<link rel="preload">` tags are gone from the initial HTML entirely (only inert serialized instruction data remains in the RSC payload, processed client-side after `load`), and a direct Playwright timing check confirmed the actual `gtag.js` network request now fires only after the `load` event (measured: load at 3200ms, request at 3210ms — after, not before).

## 2026-07-30

### Root-caused homepage LCP variance via live browser instrumentation, not just repeated PSI runs
- The `next/script` analytics deferral (earlier this session) didn't stabilize homepage LCP — PageSpeed audits kept swinging between 2.3s and 5.6s on an otherwise identical, edge-cached page. Rather than keep guessing from PSI's summary scores, opened the live homepage in a real browser and used `PerformanceObserver` to capture the actual LCP entry directly: the LCP element is the hero image itself, and on one run its `loadTime` was 8.4s — confirming the bottleneck is the hero image's own load time, not third-party scripts.
- Network request capture during that same load surfaced two concrete, fixable bugs, found by inspecting the real DOM/network state rather than theorizing further:
  1. **`components/home/featured-guides.tsx`** — `priority={i === 0}` marked the first Featured Guides card as `loading="eager" fetchPriority="high"`, but that section renders *below* the full-viewport `Hero`, so its first card (`rectTop: ~1020px`) is never actually visible on initial paint. It was stealing high-priority fetch bandwidth from the real hero LCP image for zero benefit. Removed `priority` from this call site only — `PostCard`'s shared `priority`/`fetchPriority` logic, and the same `priority={i===0}` pattern in `search/page.tsx`/`category-guide-search.tsx` (legitimately near-top-of-grid there), were left untouched.
  2. **Redundant Link prefetching** — the same 5 category routes + `/about-uu7` are each linked from the header nav, `browse-categories.tsx`, `about-section.tsx` (twice), and the footer, and every one of those `<Link>` instances independently schedules its own Next.js prefetch (confirmed in `node_modules/next/dist/docs`: no cross-instance dedup exists at the component level). A single homepage load fired 20+ redundant `?_rsc=` prefetch requests for a handful of routes, all competing with the hero image for the single VPS's capacity. `footer.tsx`'s category links already had `prefetch={false}` from a prior fix with a comment explaining exactly this reasoning; applied the same fix to `browse-categories.tsx`'s 5 links, `about-section.tsx`'s 5 category links + its `/about-uu7` CTA, and the footer's own `/about-uu7` link (previously missed) — leaving only the header nav's copy of each link to actually prefetch.
- Both fixes are scoped narrowly (one line each) and don't touch the caching/build-invariant areas that caused prior incidents. Verified `DATABASE_URL="" npx next build` still succeeds.

### Strengthened publish-time link validation to catch dead forward-references, not just wrong categories
- A health-check crawl found 4 broken links inside a newly-published hub article (`/game-guides/what-is-live-casino-how-live-dealer-games-work`), pointing to companion guides (live baccarat/blackjack/roulette/poker) under an otherwise-valid category prefix. Confirmed via `list_existing_content` that none of the 4 target slugs exist anywhere — not drafts, not published — so this wasn't a publishing-sequence issue, just a dead reference. Same underlying pattern as the earlier `/blog/` bug (the publish pipeline generating confident-looking internal links without confirming the target exists), just manifesting as "right category, wrong slug" instead of "wrong category" — which the existing publish-time guard (prefix-only) couldn't catch.
- Extended `lib/seo/validate-internal-links.ts`: `isInvalidInternalLink`/`findInvalidInternalLinks` now take a `LinkValidationContext` (`validPrefixes` for single-segment paths, `validFullPaths` for real two-segment canonical paths) instead of just a prefix set. A two-segment link (`/<category>/<slug>`, `/authors/<slug>`) is now checked against the actual set of real, published post/author URLs, not just whether the category prefix exists.
- `app/api/publish/route.ts` now also queries all posts/authors (same "published, non-deleted, categorized" rule the redirect guard and `fix-blog-prefix-links.ts` already use) to build `validFullPaths` alongside the existing category/page prefix query.

## 2026-07-29

### FAQ page search
- Added `components/site/faq-search.tsx` — a client-side instant filter over `/faq`'s already-fetched groups, same pattern as `CategoryGuideSearch`: the full FAQ set is small enough to already be in memory, so filtering it as the visitor types beats a server round-trip. Matches against both question and answer text. Category sections with no remaining matches are hidden rather than rendered empty, and a match count shows while a search is active. `app/(site)/faq/page.tsx` now delegates its whole grouped-accordion render to this component; the page's own "no FAQs published at all" empty state is unchanged and distinct from the component's own "no search results" one.

### Deferred third-party analytics scripts off the critical render path
- PageSpeed audits kept showing LCP stuck in "needs improvement" (~3.6s) despite confirmed-fast cached server responses (~500-700ms `HIT`) — everything server/caching-side was solid, so the remaining lever was client-side. `app/(site)/layout.tsx` rendered `headScripts`/`footerScripts` (GA4 + Ahrefs Analytics, confirmed live) via a raw `dangerouslySetInnerHTML` div as the literal first child of `<body>`, no `next/script` optimization at all — both scripts already had `async` (ruling out the simplest theory), but were still unmanaged by Next's script loader.
- The `headScripts`/`footerScripts` admin feature is deliberately unsanitized free-text (any raw HTML), so the fix couldn't add a schema/format constraint. Added `lib/site/parse-injected-scripts.ts` using `happy-dom` (already an installed dependency via `@tiptap/html/server`, no new package) to split the pasted HTML into external `<script>` tags, inline `<script>` blocks, and any leftover non-script markup (e.g. a `<noscript>` GTM fallback). Rewrote `components/site/custom-scripts.tsx`'s `InjectedScript` to render each script via `next/script` with `strategy="afterInteractive"` (Next's own documented recommendation for analytics/tag-manager scripts — defers off the critical path without risking under-counted pageviews the way `lazyOnload` would).
- No schema/admin-UI/action changes needed — only the rendering component changed.

### Publish-time guard against invalid-category internal links, plus closing a CTA blind spot
- A fresh health-check crawl found two more `/blog/<slug>` links even after `scripts/fix-blog-prefix-links.ts` had already run once. Confirmed the tree-walker itself has no bug (it correctly recurses through every Tiptap node shape); the real issue is the script is a one-time cleanup with no ongoing enforcement — the same external `/api/publish` agent pipeline that produced the original 19 can freely reintroduce the mistake on any future publish.
- Also found a separate, silent blind spot: `post_ctas.buttonUrl` is a distinct table the original cleanup script never touched, but it renders as a real crawlable `<a href>` (`components/article/cta-block.tsx`) — a bad CTA link would never surface in a crawl-based health check the way a body-content link does.
- Extracted the tree-walk (previously copy-pasted across `lib/seo/score.ts`, `lib/editor/citations.ts`, and the fix script) into a shared `lib/editor/links.ts` (`collectLinkHrefs`). Added `lib/seo/validate-internal-links.ts` (`isInvalidInternalLink`/`findInvalidInternalLinks`) — deliberately takes the valid-prefix set as a parameter rather than hardcoding against `SITE_CATEGORIES`, since that list is explicitly a fixed set of five nav categories, not the live `categories`/`pages` tables (an editor-created category or CMS page wouldn't be in it) — validating against the static list directly would have rejected perfectly valid links. `app/api/publish/route.ts` now builds the valid-prefix set from a live DB query (all categories + all pages + `authors`/`faq`) and rejects the request with `400` + the bad links if `content` or `cta.buttonUrl` contains one, before any DB write.
- Scoped this to the publish API only, not the admin editor's `syncPostCtasByItems` — that path already has a human reviewing the link, and threading a DB query into every admin post save for a problem that's only ever shown up via the machine pipeline felt like disproportionate scope creep.
- Extended `scripts/fix-blog-prefix-links.ts` to also scan/rewrite `post_ctas.buttonUrl` (extracted the single-href rewrite into `rewriteBlogUrl`, shared by both the Tiptap tree-walker and the flat CTA field) so any already-bad CTA link gets caught by the next run of the existing cleanup script.

### Self-hosting hotlinked Pexels images
- Site-health crawls intermittently flagged `/_next/image?url=https://images.pexels.com/...` requests taking 2.4-6s. Confirmed directly from Next's own installed source (`node_modules/next/dist/server/image-optimizer.js`) that a remote image URL goes through `fetchExternalImage` — a real DNS lookup + outbound fetch to the third-party origin before resizing can even start — versus `fetchInternalImage` for a self-hosted file (no outbound request at all). The existing Cloudflare Cache Rule for `/_next/image` and maxed-out `minimumCacheTTL` only help once a URL+width+quality combination is already cached; they don't remove the outbound-fetch cost on a miss, which recurs after every redeploy since the on-disk image-transform cache isn't a persistent Docker volume.
- Root cause: several of the older one-off `scripts/create-*-guide.ts` publish scripts insert directly into `posts` via raw Drizzle with a hardcoded Pexels URL, bypassing `/api/publish`'s already-correct `coverImage.sourceUrl` self-hosting path (fetch → sharp/WebP → `media` row → local `featuredImageUrl`) entirely. Two of these were already manually re-hosted in a prior migration (`scripts/apply-media-sync.ts`) — proving this exact fix has precedent, but ~10 posts were never migrated.
- Added `scripts/audit-hotlinked-images.ts` (read-only, same convention as `scripts/audit-link-targets.ts`) — confirmed 10 posts with a hotlinked `featuredImageUrl` against local dev data (which shares the same seed content as production, since both were populated by the same `create-*-guide.ts` scripts).
- Added `scripts/fix-hotlinked-images.ts` (dry-run by default, `--apply` to write). Couldn't import `lib/media/process-upload.ts`'s `processImageBuffer` directly — that module starts with `import "server-only"`, which only resolves inside Next's own build system, not under plain `tsx` (confirmed: no existing script in this repo imports any `server-only`-marked file). Inlined the exact same sharp recipe (rotate, cap width 2000, WebP quality 82, write to `uploads/`) directly in the script instead.
- Verified the full pipeline for real against local dev (which has matching hotlinked data): ran with `--apply`, confirmed all 10 posts migrated to real self-hosted `/uploads/*.webp` files with correct sizes, re-ran the audit script to confirm 0 hotlinked remained, then reverted local dev back to its original state (restored the 10 posts' original Pexels URLs, deleted the test media rows and files) so this verification pass didn't leave local dev altered. Production still needs this run for real, on the VPS, same pattern as every other data-fix this session.
- Caught before running on production: `fix-hotlinked-images.ts` writes to `./uploads` as an inseparable part of its resize step, but `docker-compose.yml`'s `migrate` service (the container every one-off script this session has run through) had no volume mount for it — only `app` does. Running `--apply` there would have inserted real `media`/`posts` DB rows pointing at `/uploads/<uuid>.webp` while the actual file vanished the instant the throwaway `--rm` container exited, since nothing but the ephemeral container layer ever held it. Added the same `uploads:/app/uploads` mount to the `migrate` service so one-off scripts that touch uploads persist to the same volume `app` serves from.
- All three fixes deployed and verified live: `fix-blog-prefix-links.ts --apply` rewrote 32 links (27 body + 5 CTA, more than the original 27 since this run covers CTAs too) across production — confirmed via a second dry-run reporting `0` remaining. `audit-hotlinked-images.ts` found 14 hotlinked posts on production (vs. ~10 estimated from local dev's matching seed data); `fix-hotlinked-images.ts --apply` migrated all 14 with 0 failures, and two of the new `/uploads/*.webp` files were spot-checked directly (`200`, correct `image/webp` content-type) to confirm they actually persisted to the shared volume rather than the container's ephemeral layer.

## 2026-07-27

### Root-caused the persistent `cf-cache-status: BYPASS` on 7 public pages
- Repeated performance audits (`run_performance_audit`/`run_site_health_check` via the `uu7-ops` MCP server) kept showing `/`, `/about-uu7`, `/contact`, `/authors`, `/editorial-policy`, `/faq`, and `/responsible-gaming` serving `Cache-Control: private, no-cache, no-store` with `cf-cache-status: BYPASS`, and mobile LCP swinging between "needs improvement" and "poor" (3.1s–5.6s) run to run. Traced it to `export const dynamic = "force-dynamic"` on all 7 — a real Next.js behavior, not a Cloudflare misconfiguration. Cloudflare was correctly honoring the header Next.js itself sends for force-dynamic responses.
- Confirmed these pages can't use the same `revalidate = 3600` + `generateStaticParams() { return [] }` ISR pattern as `[category]/page.tsx`/`[category]/[slug]/page.tsx` — that escape hatch only exists for routes with a dynamic `[param]` segment. These 7 have none, so a bare `revalidate` export would make `next build` attempt a full static prerender at build time — which fails, since the Dockerfile deliberately withholds `DATABASE_URL` at build time (this was already tried and reverted once, see 0ff2918).
- Decision: leave `force-dynamic` and the Docker build invariant untouched. Instead cache these 7 paths at Cloudflare's edge (Cache Rule, same approach already used for `/_next/image`) and rely on the existing `purgeCloudflareUrls`/`invalidatePublicPaths` purge-on-publish plumbing (`lib/cloudflare/purge.ts`, `lib/cache/invalidate-public-paths.ts`) to keep it fresh — that infra already existed and is already wired into `pages.ts`, `posts.ts`, `categories.ts`, `comments.ts`, `media.ts`, `authors.ts`, and `app/api/publish/route.ts`.
- The one real gap found: `/authors` and `/faq` were the only two of these pages still running **direct, unwrapped Drizzle queries** on every request (every sibling page already goes through an `unstable_cache`-wrapped data function). Added `lib/authors.ts` (`getPublishedAuthors`, tag `"authors"`) and wrapped `lib/faq.ts`'s `getAllFaqsByCategory` in `unstable_cache` (tag `"posts"`, reusing the tag `lib/actions/posts.ts` already busts on every post mutation — no new invalidation wiring needed there). Added `updateTag("authors")` to all 8 mutation functions in `lib/actions/authors.ts` to bust the new data-cache tag alongside the existing `invalidatePublicPaths` calls.
- Verified `DATABASE_URL="" npx next build` still succeeds post-change and every touched route still renders `ƒ` (dynamic) — the build invariant holds.
- Set real `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ZONE_ID` values in `.env.production` and confirmed the existing `purgeCloudflareUrls()` plumbing actually purges (direct API test, then a live purge-then-`MISS` check) — previously configured in code but silently no-op'd with no credentials present.
- Added the Cache Rule for these 7 paths: custom filter matching the exact 7 literal paths, `Eligible for cache`, `Ignore cache-control header and use this TTL` (1hr) — deliberately different from the `/_next/image` and category/post Cache Rules (both "respect origin headers"), since these 7 still correctly send `Cache-Control: private, ... must-revalidate` from origin and would cache nothing under that setting. Placed last (order 3) so it overrides the broader, pre-existing "Cache public pages" rule's Edge TTL for just these paths (Cloudflare Cache Rules apply in order, later rules override matching settings from earlier ones — not first-match-wins). Verified all 7 paths transition to `cf-cache-status: HIT` on repeat requests.
- Verified purge-on-publish end-to-end against live production: edited an author's bio in `/admin/authors`, reloaded the public `/authors` page immediately (no wait), and the change appeared instantly despite the 1hr edge TTL — confirms `updateTag("authors")` + `invalidatePublicPaths`'s Cloudflare purge call both fire correctly on the real save path, not just in isolated API tests. This closes out the whole force-dynamic/BYPASS investigation: all 7 pages are now edge-cached and stay fresh on publish.

### Wrong-category post URLs returning a raw 500 instead of redirecting
- A follow-up `run_site_health_check` surfaced 19 internal links (inside posts published the same day via the `app/api/publish/route.ts` agent integration) pointing to `/blog/<slug>` instead of the post's real `/<category>/<slug>` URL. Live testing showed the actual bug is broader: requesting *any* real post's slug under a mismatched category segment (not just the nonexistent `/blog/` prefix) intermittently returns a raw uncaught-exception 500 (no Next.js headers, plain "Internal Server Error", `cf-cache-status: BYPASS`) instead of a 404 or redirect.
- Read `app/(site)/[category]/[slug]/page.tsx`, `lib/posts/get-post-page-data.ts`, and `lib/site-categories.ts` in full — confirmed no unguarded property access anywhere in this app's own component code can be triggered by a category mismatch. `getPostPageData(slug)` looks up posts by slug only and returns the real category as an already-fetched, fully null-guarded value; the URL's category segment is only ever used in plain string interpolation. The crash almost certainly lives inside Next's own on-demand ISR internals for the `generateStaticParams() { return [] }` + `dynamicParams: true` route when the same cached slug data renders under two different first-touch category paths — not something pinpointable further without production server logs.
- Fix: added a canonical-URL guard in the page component — `if (category && category.slug !== categorySlug) permanentRedirect(`/${category.slug}/${slug}`)`. This also fixes a real, always-reproducible SEO defect that existed independently of the crash (wrong-category URLs silently rendering 200 with an incorrect canonical), and means the 19 existing bad `/blog/` links now redirect correctly without needing to touch the stored post content — no tool currently exists to read a post's full body back out before a `replace`-mode republish, so that data fix is deferred.
- Verified `DATABASE_URL="" npx next build` still succeeds and `[category]/[slug]` stays SSG-eligible post-change.
- After deploying (`386f83f`), the redirect itself worked (confirmed clean `308`s for both a fresh mismatched-category combo and the original broken `/blog/` links), but it exposed a second, previously-masked bug: the canonical destination page itself, `/betting-guides/bankroll-management-gaming-guide`, started 500ing *consistently* (not intermittently) on every direct request — worse than the original symptom, since this was the correct category/slug combo with no redirect involved at all. Only this one post crashed; the other posts from the same publish batch rendered fine, ruling out a batch-wide data issue and pointing at this post's own stored fields.
- Root cause: an unguarded `new URL(post.featuredImageUrl, SITE_URL)` call (and the matching one for `author.avatarUrl`) in the page component — thrown for any post whose stored URL isn't well-formed, with no catch anywhere above it in the render tree. This post (published via the same raw-content API as the `/blog/` link batch) had a malformed value in one of those two fields. Wrapped both in `try/catch`, falling back to `null` on failure — same "don't let one bad optional field break the whole page" pattern already used elsewhere (e.g. a trashed author rendering without a byline instead of crashing). Deployed as `a3927f2`; confirmed the canonical URL now returns a clean `200` on 3/3 direct requests, with the wrong-category redirect still working correctly alongside it.
- The redirect made the 19 bad `/blog/<slug>` links harmless but the stored `content` still has the wrong href. Building a proper fix (new authenticated read endpoint + MCP tool to fetch a post's full content before a safe patch) turned out unnecessary — `scripts/fix-link-targets.ts`/`audit-link-targets.ts` (prior session) already establish the right pattern for this class of one-off migration: a plain Drizzle script walking every post's/page's Tiptap `content` tree, dry-run by default, `--apply` to write. Added `scripts/fix-blog-prefix-links.ts` following that exact shape — builds a slug→real-category-URL map from all published posts, rewrites any `/blog/<slug>` link mark whose slug resolves to a real post, leaves anything unresolved untouched and logged rather than guessing. Confirmed clean dry-run against local dev (0 changes, as expected — dev DB doesn't have these posts) and a clean type-check. Production DB is only reachable from the VPS itself (confirmed: `docker-compose.yml` binds Postgres to `127.0.0.1` on the VPS, no SSH tunnel/read-replica exists anywhere in this repo), so running this for real against production is a manual step on the VPS, same as the existing link-target scripts.

### Ops-agent direct-fix tools (redirects, media alt text)
- Extended the `uu7-ops` MCP server (used from Claude Desktop) with four new tools scoped strictly to bounded data fixes, not code/deploys: `list_redirects`, `create_redirect`, `delete_redirect`, `update_image_alt_text`. Backed by new `app/api/ops/redirects/route.ts` (GET now includes `id`, new POST with 409-on-duplicate handling since drizzle's postgres.js driver wraps the real Postgres error in `err.cause`, not on the Error object directly), `app/api/ops/redirects/[id]/route.ts` (DELETE), and `app/api/ops/media/route.ts` (PATCH alt text by URL). Same bearer-token auth, rate limiting, and audit logging as the existing `/api/publish` route.
- Extracted `normalizePath`/`VALID_STATUS_CODES` out of `lib/actions/redirects.ts` into a new plain module (`lib/redirects/validation.ts`) so the new API route could reuse them — a `"use server"` file can only export async functions, so the original inline constants had to move.

### Author social links
- Added Facebook, Instagram, YouTube, and Telegram fields to the author admin form and public author page (previously only Twitter/X and LinkedIn existed).

### Load More pagination
- Added "Load More" pagination to category pages (bypassed entirely when a search query is active, showing all matches) and a simpler pagination-only version for author pages.

### Custom Scripts admin feature
- Added a head/footer script-injection admin setting (`headScripts`/`footerScripts` columns, new Settings sub-page) and wired in the real GA4 tracking snippet.

### Hero image alt text + health-check false positive
- Fixed the hero image's hardcoded empty `alt=""` (health check couldn't fix it via the ops agent since it's hardcoded in `hero.tsx`, not stored in the CMS) and a `missingAltText` false-positive in the health-check tool caused by not excluding Next's own `data-nimg` attribute images.
- Compressed the hero image (399KB → 188KB via sharp) and renamed the file (`Base image transparent.webp` → `hero-banner-compressed.webp`) rather than replacing in place, since the static-asset `Cache-Control: immutable, max-age=31536000` header meant an in-place replacement would never actually reach visitors.
- Regenerated `favicon.ico` from the real logo (previously a placeholder black-circle/white-triangle image); guided manual Cloudflare cache purge for this one since it can't be renamed (browsers expect the fixed path) and no Cloudflare API token is configured on production for automated purging.

### Leaked credentials, twice
- Removed a leaked `PUBLISH_API_TOKEN` from git history's `docs/Publish token` file and rotated it in production.
- The same file got recreated by the user's own editor workflow mid-session with three live secrets (publish token, Pexels key, PageSpeed key) via a broad `git add -A`. Removed again and permanently blocked via `.gitignore` (`docs/Publish token`, `/docs/scratch*`) plus a dedicated `docs/scratch-notes.md` replacement. Pexels/PageSpeed key rotation deferred by user request.

### The real next/image production bug — three compounding root causes
A month-plus of persistent LCP/performance issues (the actual motivation for tonight's whole investigation) turned out to be `/_next/image` silently serving every image at full original size/format, ignoring all width/quality params, in production only. Three distinct, compounding bugs, only the third of which was the real fix:
1. **`outputFileTracingIncludes`'s `@img/**/*` glob never matched anything, ever.** pnpm's layout never places `@img/*` packages at a top-level `node_modules/@img/` path — they live nested under `.pnpm/sharp@.../node_modules/@img/`, itself a symlink into `.pnpm/@img+sharp-<platform>@.../`. Fixed by adding `publicHoistPattern: ["@img/*"]` to `pnpm-workspace.yaml`, which makes pnpm place a real top-level copy where both the tracer glob and Node's own module resolution (walking up from the flattened standalone build's `node_modules/sharp/`) actually land.
2. **Next.js 16.2.10 bundles its own separate `sharp` dependency** (`^0.34.5` as its own `optionalDependency`), non-overlapping with this project's own `sharp` (`^0.35.3`) — two independent installations, only one of which (ours) worked. Next's internal copy — the one the `/_next/image` route actually uses — crashed at module load (`Cannot read properties of undefined (reading 'output')`, a native-binding/JS-wrapper version mismatch). Fixed by dropping this project's `sharp` to the same `^0.34.5` range so pnpm dedupes to one shared install.
3. **A stale native binary lingered in pnpm's internal cross-hoist cache** (`node_modules/.pnpm/node_modules/@img/...`) even after the version alignment — a plain `pnpm install` doesn't refresh this location on its own. Required a full `node_modules` wipe + reinstall (harmless in CI/Docker, where every build stage starts from a clean image anyway).
- Verified end-to-end at each stage by calling Next's own exported `optimizeImage()` directly against the real production hero image inside the standalone build output, rather than trusting `require('sharp')` succeeding in isolation (which passed even while the actual bug was still live — the failure only showed up through next's own internal, separately-resolved copy).
- Confirmed live in production after deploy: real width-scaled file sizes (24.5KB at `w=384` up to 105KB, capped by the source's native 1023px width) instead of the flat 188KB original at every width.

### Cloudflare Cache Rule for /_next/image
- `/_next/image` was sending a correct `Cache-Control: public, max-age=31536000` from origin but Cloudflare showed `cf-cache-status: DYNAMIC` on every request — Cloudflare's default caching only applies by file extension, and this is a query-string route, so it was never even attempted. Added an explicit Cache Rule (`URI Path starts with /_next/image` → `Eligible for cache`, respecting origin's `Cache-Control`). Confirmed `HIT` with incrementing `age` on repeat requests immediately after.
- Net result, confirmed via the ops agent's performance audit re-run: homepage score 80 → 92, LCP 5.3s → 3.3s, TBT 53ms → 6.5ms.
- Noted but not acted on: `.next/cache/images` isn't a persistent Docker volume, so every redeploy wipes the on-disk image-transform cache, causing a cold-cache penalty on the first request to any given width/quality combo until the next real visitor (or a warm-up script) regenerates it.

---

## 2026-07-11

### First production deployment
- Deployed to the production VPS (aaPanel + Docker Compose, `/www/wwwroot/uu7.io`) for the first time, pulling the full day's accumulated work (commit `9af09a8`, "Full CMS dashboard built").
- Found and fixed a real build bug uncovered during this deploy: many admin pages (analytics, media, redirects, all Settings sub-pages, and — despite using `searchParams` — posts, pages, categories, authors, comments, users) were getting statically prerendered by `next build` instead of rendering dynamically, because `searchParams` usage alone isn't a reliable dynamic-rendering signal under this Next.js/Turbopack build. This crashed the build with `Error: DATABASE_URL is not set` (intentionally absent at build time — see the Dockerfile's own comment on this failure mode).
  - Fixed at the shared layout level (`app/(admin)/admin/(dashboard)/layout.tsx` now has `export const dynamic = "force-dynamic"`), which covers every page underneath in one place, plus explicit exports added to the remaining leaf pages and `app/not-found.tsx` for the same reason.
  - Verified with a full local `DATABASE_URL="" npx next build` before pushing — confirmed every route renders `ƒ` (dynamic) instead of failing prerender.
- Applied the day's accumulated DB migrations (`0012`–`0016`) on the production database — added `contact_channels`, `site_settings`, `openai_api_key` column, `audit_log`, `cta_clicks`, `page_views`, and `comments`/`comment_status` — after discovering the first migration attempt had silently done nothing (the `migrate` Docker image was stale from before the code pull, since `docker compose run` doesn't rebuild automatically).
- Documented the real update workflow for this deployment going forward: pull → rebuild `migrate` with `--build` → apply migrations → rebuild `app` → recreate — with the `--build` flag being the detail that had been missing.
- Stopped the bundled `docker-compose` `nginx`/`certbot` services entirely — aaPanel's own web server is what actually reverse-proxies `https://uu7.io` to the app container on `127.0.0.1:3006`, per the docker-compose.yml's own aaPanel-specific guidance; the bundled `nginx` container was crash-looping (Docker DNS couldn't resolve the `app` upstream) without ever actually serving live traffic.

### Media upload bug hunt
- Diagnosed and fixed a 4-layer cascading bug that made every production media upload 500: `pnpm-workspace.yaml` blocked sharp's install script → fixing that exposed corepack fetching an unpinned pnpm version → fixing that exposed a bogus `--trust-lockfile` flag that had never been real (previously masked by Docker's layer cache) → fixing that finally exposed the real root cause: Next's `output: "standalone"` file tracing misses sharp's dynamically-`dlopen`'d libvips shared library, fixed via `outputFileTracingIncludes` in `next.config.ts`.
- Found a second, separate bug once uploads stopped 500ing: uploaded files still 404'd until the container was restarted. Root cause: uploads lived under `public/uploads`, and the standalone server resolves `public/` static files against a list built once at boot, so anything written to the volume-mounted uploads directory after that never became servable. Fixed by moving uploads out of `public/` entirely and adding `app/uploads/[filename]/route.ts`, a route handler that reads the file from disk on every request instead.

### PageSpeed Insights & agentic browsing fixes
- Fixed the hero search button having no accessible name (icon-only, no `aria-label`) — the one failing "Agentic Browsing" audit.
- Added long-lived `Cache-Control` headers for static assets and uploaded media, and `images.formats`/`minimumCacheTTL` in `next.config.ts` — addressed the "efficient cache lifetimes" and "improve image delivery" audits.

### Admin dashboard navigation lag
- Added a `loading.tsx` under the admin `(dashboard)` route group so navigating between admin pages shows a fallback instead of sitting frozen on the old page.
- Bumped the postgres.js connection pool from its default of 10 to 20 — the main dashboard page alone fires ~20 queries in one `Promise.all`, so roughly half were queuing for a free connection instead of running concurrently.

### Publish-validation errors silently swallowed in production
- Trying to publish a post blocked by a real validation rule (e.g. a featured image missing alt text) showed a useless generic "Server Components render" error instead of the actual message. Root cause: Next redacts thrown Server Action errors in production regardless of client-side `try/catch`. Fixed by having `createPost`/`updatePost`/`bulkSetPostStatus` return `{ error }` instead of throwing for this expected case, since return values aren't subject to that redaction.

### SEO score + Internal Linking Assistant extended to Categories and Pages
- Categories and Pages only had partial SEO tooling compared to Posts. Added the same live `SeoScorePill` to both edit forms, and added the Internal Linking Assistant (search/auto-suggest + insert-link-at-cursor) to Pages, reusing the existing posts-only implementation as-is since none of it actually required post-specific fields.
- Fixed the Internal Linking Assistant silently looking unresponsive when a genuine search/suggest returns zero results (common for Pages, which have no tags/category to score against) — added an explicit "No related posts found" state instead of falling back to the same idle placeholder text.

### SerpPreview hydration mismatch
- The SERP preview's description text differed between server and client render. Root cause: pixel-width truncation measures via `<canvas>`, which doesn't exist server-side (falls back to a character-count heuristic there) but does exist client-side from the very first render — a real, deterministic mismatch on any long enough title/description, not a fluke. Fixed by gating canvas use behind a post-mount flag so the client's first render matches the server's heuristic output exactly, then upgrades to accurate measurement right after.

### Content SEO pass across Categories and Posts
- Fixed focus-keyword mismatches on 4 categories (Betting Guides, Statistics & Reports, App Tutorials, Bonuses) by revising each keyword to match its existing slug/title rather than renaming live URLs.
- Expanded and fixed several posts against the SEO checklist: "UU7GAME Games Overview" and "The Ultimate UU7GAME Guide" (word count, focus keyword in content, external citations), "UU7GAME Login Guide" and "UU7GAME Registration Guide" (word count, focus keyword in slug/title/content, internal + external links, dropped `[VERIFY]` placeholders that no longer needed hedging), "UU7GAME APK Download Guide" (same, plus replaced a placeholder download-URL note with a real link to `uu7stars.com` once confirmed), and added an external citation (Wikipedia's Indian Rummy article) to "Online Rummy Guide."

### Site navigation bug
- Fixed three hardcoded links (homepage About section CTA, footer, header nav) still pointing at `/about` after the About page's slug changed to `about-uu7`. Added a `308` redirect from the old URL so any existing bookmarks/indexed links land correctly instead of 404ing.

---

## 2026-07-12

### UU7GAME Review 2026 — full build-out
- Rewrote "UU7GAME Review 2026: Is It Legit?" from a `[VERIFY]`-placeholder draft into a real 800+ word review, using platform data verified directly by the site owner: full game catalog, all 7 bonus/promotion types, deposit/withdrawal minimums and processing times (presented as a real Stats Table, not just prose), and support channels. Licensing and security were deliberately left as an honestly-flagged pending item rather than filled in with unverified specifics, per the site's own editorial policy.
- Added a CTA block ("Ready to Play?" → `uu7stars.com`) — the platform review is the highest-intent page on the site for a direct link to the commercial destination.
- Built out the remaining AEO/GEO modules for the post: a 48-word Quick Answer, a dense AI Summary, 7 Key Takeaways, and an FAQ section — later extended with two more FAQs ("Is UU7GAME legit?", "Is UU7GAME safe to use?") placed first since they directly echo the post's own title question.
- Added an external citation (UPI → Wikipedia's Unified Payments Interface article) and wove the focus keyword into the opening sentence, closing out the post's SEO checklist at 100%.
- Updated the "Is UU7GAME legit?" FAQ answer to a direct "yes" per explicit direction, while keeping the Licensing/Security section's own hedge intact — flagged the resulting inconsistency between a confident FAQ answer and a still-pending verdict section for a later pass.

---

## 2026-07-13

### Cover image editing moved into the post editor
- Fixing a missing alt text on a post's featured image (required to publish — see the earlier publish-blocker fix) meant leaving the post, finding the same image in Media Library, editing it there, and coming back. Added a pencil-edit button directly on the Cover Image preview that opens the same alt/title/caption dialog Media Library uses, calling the same `updateMedia` action without leaving the post; extracted the dialog itself into a shared `edit-media-dialog.tsx` component since it's now used from two places. Added a "Missing alt text" badge so the gap is visible before publish is even attempted.
- Added an explicit remove (✕) button next to it — previously the only way to clear a cover image was manually deleting the text in the "Image URL" field.

### Sitewide bug: every link opened in a new tab
- Root-caused a real bug: Tiptap's Link extension hardcodes `target="_blank"` as its own default `HTMLAttributes`, which silently overrode the `target: null` every link mark in this codebase actually stores — internal navigation links were opening in a new tab site-wide, not just the external citations that were supposed to. Fixed the extension's default in `lib/editor/extensions.ts`, then swept every existing post/page's stored content (locally and in production) so internal links keep `target: null` (same tab) while genuinely external links (Wikipedia citations, the `uu7stars.com` backlink) get `target: "_blank"` explicitly.

### Pillar guide and Games Overview expanded to 2,000+ words
- Expanded "The Ultimate UU7GAME Guide" (728 → 2,030 words) and "UU7GAME Games Overview" (747 → 2,014 words) with genuinely new sections (Skill vs. Luck, Fairness and Game Integrity, session-length comparisons, mini-FAQs) rather than padding. Reconciled both posts' game catalogs to the same verified 8-category list used in the Review (added Andar Bahar, Dragon Tiger, Fishing Games, Sports Betting; dropped Aviator, which wasn't in the verified list) — this had been flagged as an inconsistency earlier and is now resolved everywhere.
- Sourced free-to-use stock cover images (Pexels License) for both posts as a placeholder, then replaced both once real uploaded images were provided — added `images.pexels.com` to `next.config.ts`'s allowed remote image hosts for the interim.

### Local-to-production content sync
- Discovered that an entire day-plus of content work (every word-count expansion, keyword fix, external citation, and the Review's AEO/GEO modules) had only ever been written to the local dev database — git tracks code, not database rows, so none of it had reached production on its own despite multiple `git push` cycles.
- Built a slug-keyed export/import script pair (`export-content-sync.ts` / `apply-content-sync.ts`) to move this content to production correctly despite local dev and production being separate databases with independently generated row IDs. Caught two categories (App Tutorials, Bonuses) that had been missed during an earlier manual edit pass in the process.
- Extended the same approach to uploaded cover images once those were added: committed the actual image files into the repo (`scripts/data/uploads-sync/`, since the uploads directory is a Docker volume git never sees either) plus a script to insert their `media` table rows, then used `docker cp` to place the files into the running app container's volume directly. Hit (and documented) the same "`docker compose run` reuses a stale cached image without `--build`" gotcha from the first production deployment, recurring here for the `migrate` container specifically.

---

## 2026-07-10

### Maintenance mode
- Redesigned the maintenance page to match the site's brand identity (logo, `--brand` color, dark-mode support, auto-refresh).
- Fixed the maintenance page not showing a favicon (the `<link rel="icon">` tag was missing entirely).
- Removed the admin exemption — logged-in admins now see maintenance mode on the public site too; only `/admin` itself stays reachable.

### Admin UI redesign
- Applied the `ControlCard` / brand-pill design system consistently across every admin page: Posts, Pages, Categories, Authors, Media Library, Redirects, Settings, and the Dashboard.

### Command Center dashboard (analytics)
- Built full first-party analytics from scratch: visitor stats, recent visitors, top pages, top CTA events, content overview, SEO/content-health intelligence, monthly activity charts, recent posts, activity log, top categories/authors, media type breakdown, user roles.
- Added first-party page-view logging and CTA-click tracking (no third-party analytics service).
- Added an `audit_log` table powering the dashboard's Activity Log (login, post/page/category/author/user/comment create-delete-role-change events).
- Added pagination (5/page) to the Activity Log widget, since it was the only dashboard section long enough to take over the screen — every other widget is a deliberately capped top-5/top-8 list and didn't need it.

### Comments system
- Built the full comment system: public submission form on posts (honeypot + IP rate-limiting for spam), admin moderation queue (approve/reject/delete, bulk actions, search/status filters).
- Fixed the Comments admin page missing the shared admin layout (sidebar/header) — it had been created outside the `(dashboard)` route group.
- Fixed a hydration-mismatch bug from unlocalized `toLocaleDateString()` calls (server/client rendered different date formats) — added a shared `formatDate()` helper.

### Ask-AI chatbot
- Fixed a real retrieval gap: broad questions like "what is this platform" returned no useful answer. Added priority-chunk injection (About page), lightweight stemming, and system-prompt tuning so generic questions get answered from the About page instead of declining.
- Investigated the claim that the OpenAI key was "hardcoded" — confirmed it's the documented DB-first/env-var-fallback design, not hardcoded credentials; kept as-is per explicit choice.
- Added an admin-manageable OpenAI API key setting (previously env-var only).

### Admin: Profile & User Management
- Built a self-service Profile page (Account settings tab): change display name, profile photo, and password.
- Built full User Management (`/admin/users`, admin-only): create users, assign/change roles, remove accounts — with guards preventing self-demotion and self-deletion (so the system can never end up with zero admins).

### SEO metadata
- Imported exact 60-character SEO titles and 160-character meta descriptions for all Pages and Categories, sourced from the keyword brief in `docs/seo-content-strategy-plan.md`.
- Did the same for 5 key posts: Online Rummy Guide, UU7GAME Login/APK Download/Registration Guides, and the UU7GAME Review 2026 draft.
- Wrote two new posts to close out Cluster A (App Tutorials): "The Ultimate UU7GAME Guide" pillar and "UU7GAME Games Overview" hub post. Recreated the "UU7GAME Review 2026" draft with `[VERIFY]` placeholders (still blocked on real platform facts before it can publish).
- Fixed a bug where the new pillar post's slug didn't match what the homepage's Featured Guides section expected — it would have silently never appeared there.
- Fixed a leftover bug in the "Rohan Kapoor" author bio (still referenced the old name "Neha").
- Set sitewide Global SEO fields (site title, meta description, meta keywords).
- Added a focus keyword ("real-money gaming") to the homepage's H1, meta title, and meta description — previously none of them contained an actual target keyword from the brief.

### Pagination
- Added pagination with a configurable "per page" selector (10/20/50/100) to every admin list page: Posts, Pages, Categories, Authors, Media Library, Comments, and Users.
- Built as a shared `AdminPagination` component + `paginate()` helper, reused across all of them for consistency.
