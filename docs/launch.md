# Launch

What the Chrome Web Store asks of AnyKey, for publishing and for its Featured badge, and which milestone (M7 to M10 in `docs/design.md`) covers each part. Tick an item when it is done.

## The Featured badge

**Update, September 2026:** Google closed self-nominations and is ending the Featured badge program later in 2026 ([announcement](https://developer.chrome.com/blog/cws-review-updates-2026)). This section stays for the record; the best practices it points to still shape the review.

Featured extensions "follow our technical best practices and meet a high standard of user experience and design". The store's team reviews each one by hand, and no one can pay for the badge.

Once AnyKey is public, nominate it from the [One Stop Support](https://support.google.com/chrome_webstore/contact/one_stop_support) page ("I want to nominate my extension…", offered as a trial). A nomination needs:

- an extension that the nominating account owns;
- English language support;
- the extension published and public;
- no active policy violations;
- core features that work without an account or a payment.

The Established publisher badge takes no work of ours: it comes once the publisher's identity is verified and the account has a positive track record with Google services.

Sources: [badges](https://support.google.com/chrome_webstore/answer/1050673#cws_badges), [discovery](https://developer.chrome.com/docs/webstore/discovery), [best practices](https://developer.chrome.com/docs/webstore/best_practices/), [images](https://developer.chrome.com/docs/webstore/images), [a great listing](https://developer.chrome.com/docs/webstore/best_listing).

## Technical best practices

Checked on 2026-09-24:

- [x] Manifest V3, with a service worker.
- [x] Permissions: `storage`, `scripting` and host access to every site, each for a reason PERMISSIONS.md gives, and no install warning beyond the one a content script on every site brings.
- [x] No remote code, and no `eval` or `new Function` in any bundle.
- [x] AnyKey sends nothing anywhere. Settings sync through the browser's own sync.
- [x] A page where AnyKey was used (scrolled, cheatsheet opened) still goes into the back/forward cache: AnyKey has no `unload` handler and keeps no port open.
- [x] No errors or warnings in the console of a web page, the popup, the options page or the service worker.
- [x] End-to-end tests (Playwright) as well as unit tests.
- [x] M10: the back/forward cache and console checks run as E2E tests (`e2e/release.spec.ts`), so no later change undoes them.

## Onboarding (M7)

- [x] A welcome page opens when AnyKey is installed, and never on an update.
- [x] AnyKey's keys work on the welcome page itself, so people can try them where they read about them.
- [x] It teaches the popup's key and how to give anything on a page a key. The tabs open before the install need no reload: AnyKey starts in them.

## Presets (M8)

- [x] `pnpm test:live` checks the GitHub and YouTube presets on the live sites, signed out.
- [x] GitHub and YouTube pass `docs/preset-checklist.md` on the live sites, signed in and signed out, and are marked `verified: true` (GitHub version 3, YouTube version 2).
- [x] Reddit passes the checklist by hand and is marked `verified: true` (version 2), so no Unverified badge is left for a reviewer to see.

## Store listing (M9)

Images, all PNG, made by `pnpm store:images` into `store/images` (`store/listing.md` says which goes where):

- [x] Store icon, 128×128: the artwork 96×96 in the middle and 16 px clear on each side, working on light and dark backgrounds. The toolbar icon fills its square (120×118 of 128), so the listing gets its own.
- [x] 1 to 5 screenshots, 1280×800, full bleed with square corners, showing the real UI: five, on a made-up recipe site (`store/demo.html`) and AnyKey's own pages. Made again after M8, without Unverified badges.
- [x] Small promo tile, 440×280 (required): no text, saturated colors, clear at half size.
- [x] Marquee, 1400×560: optional, but the store's carousel shows only items that have one.
- [x] A short demo video on YouTube (recommended): made in `store/video` (Remotion) from stills of AnyKey on the demo page, 40 seconds, and rendered after M8 into `store/video/out/anykey-demo.mp4`. On YouTube at https://youtu.be/DBxblfXS87c, in the listing.

Text, ready to paste in `store/listing.md`:

- [x] Title: the manifest name, "AnyKey: Keyboard Shortcuts for Any Website" since 1.0.1, so store search finds it by what it does; `short_name` stays AnyKey.
- [x] Summary: the manifest description, at most 132 characters (113 now).
- [x] Description: an overview paragraph, then the features. No lists of keywords.
- [x] Category: Accessibility.
- [x] Privacy practices: the single purpose and the permission justifications from PERMISSIONS.md, and what AnyKey does with data, matching the privacy policy.
- [x] A privacy policy, a website and a support page, at public URLs: [PRIVACY.md](https://github.com/JatinAssudaney/AnyKey/blob/main/PRIVACY.md), [the repository](https://github.com/JatinAssudaney/AnyKey) and [its Issues](https://github.com/JatinAssudaney/AnyKey/issues).

## Release (M10)

- [x] Version 1.0.0.
- [ ] A manual test pass in Google Chrome on macOS (so far: Brave): install Chrome, load `dist/chrome-mv3` unpacked at `chrome://extensions`, and go through the manual lists.
- [x] Windows, without a Windows machine: every E2E test also runs as Windows (the `windows` project in `playwright.config.ts`), with a Windows user agent, which takes AnyKey's own Windows paths (Ctrl where a Mac has Cmd, the keycaps, the key recorder). What only Windows itself shows stays unchecked: AltGr keyboards, and the keys Chrome on Windows keeps (Ctrl+W, Ctrl+Tab and the rest listed in `src/core/conflicts.ts`). A friend's PC for a quarter of an hour, or a Windows virtual machine on the Mac (UTM or Parallels), would cover them; otherwise Issues will.
- [x] `pnpm zip`, for the upload: `dist/anykey-1.0.0-chrome.zip`, about 200 kB.

### Developer account (by hand, start early)

Registering is quick, but the email checks take a while. From [Register your developer account](https://developer.chrome.com/docs/webstore/register) and [Set up your account](https://developer.chrome.com/docs/webstore/set-up-account):

- [x] Choose the Google account to publish with. Its email can't be changed once registered (moving means a new account and transferring AnyKey to it), so Google suggests an account just for publishing, one you check often: store alerts and review results go there.
- [x] Turn on [2-Step Verification](https://developer.chrome.com/docs/webstore/program-policies/two-step-verification) for that account (Google Account, Security). The store requires it before the first publish and before every update.
- [x] Open the [developer dashboard](https://chrome.google.com/webstore/devconsole), accept the developer agreement and policies, and pay the one-time registration fee.
- [ ] In the dashboard's Account page, fill in the publisher name (shown under AnyKey's title in the store) and the contact email, then click the verification link Google sends to it. No physical address: AnyKey sells nothing.
- [x] Declare yourself a [trader or a non-trader](https://developer.chrome.com/docs/webstore/program-policies/trader-disclosure) (EU consumer law): a trader publishes for a trade, business or profession and gives a verified legal name and contact details; a non-trader publishes outside one. It is your declaration to make. The listing shows non-trader.

### Submit (by hand)

- [x] Upload the demo video to YouTube (public or unlisted), and send me its link for `store/listing.md`.
- [x] In the dashboard: Add new item, then upload the zip from `pnpm zip` (`dist/anykey-1.0.0-chrome.zip`).
- [x] Store listing tab: paste the text from `store/listing.md`, upload the images from `store/images`, and add the video's link.
- [x] Privacy tab: as `store/listing.md` says (single purpose, the permission justifications, no remote code, the data use boxes, and PRIVACY.md's URL).
- [x] Distribution: free, public, every region.
- [x] Test instructions (optional, for the reviewer): as `store/listing.md` says.
- [x] Submit for review. The dashboard emails the result; a rejection names the policy, and what to fix goes into a new upload. Submitted on 25 September 2026, version 1.0.0.
- [x] ~~Once AnyKey is public: nominate it for the Featured badge.~~ Not possible: Google closed self-nominations and is ending the Featured badge in 2026 ([announcement](https://developer.chrome.com/blog/cws-review-updates-2026)). Ratings, which now weigh recent reviews more, take its place.
- [x] Once AnyKey is public: its store link in README.md (Install, and the badge) and the repository's About website. Published on 26 September 2026: https://chromewebstore.google.com/detail/anykey/emmemmnaljoepcaghoememjlmofagnol

## After launch (1.0.1)

- [x] Search: the name and summary carry what people search for (keyboard shortcuts, browsing from the keyboard, link hints), and the description's first lines say it plainly. No keyword lists (the store's spam policy forbids them) and no other extension named ([best listing](https://developer.chrome.com/docs/webstore/best-listing): don't "reference similar or competing extensions").
- [x] A "Rate AnyKey" link in the settings header, to the store's reviews. Nothing is offered for a review.
- [x] Upload `dist/anykey-1.0.1-chrome.zip` and paste the new description from `store/listing.md` (by hand). Published.

## Four more presets (1.0.2)

- [x] Presets for Gmail, Hacker News, Stack Overflow and Wikipedia, with live tests for Hacker News and Wikipedia (Gmail needs an account, and Stack Overflow shows headless browsers a Cloudflare check).
- [x] GitHub version 4: its star button is now `[data-testid="star-button"]`, and signed out its issue lists no longer select with `x`, so the live test checks that `x` reaches GitHub and the tab stays open.
- [ ] Check Gmail and Stack Overflow by hand with `docs/preset-checklist.md`, signed in, and mark their shortcuts `verified: true` in a new `version` of each. Check GitHub's `S` signed in too (starred and not), then mark it verified again.
- [ ] Render the demo video again: the Settings scene's headline names the new presets (`store/video/README.md`).
- [x] Upload `dist/anykey-1.0.2-chrome.zip` and paste the new description from `store/listing.md` (by hand). Published by 8 November 2026 (submitted on the 2nd). The first submission was rejected at once for excessive keywords (Yellow Argon: its description listed all seven preset sites, twice), so the description now names three as examples.

## Languages and search (1.0.3)

Languages: Spanish, German, Hindi and Simplified Chinese, with English as the default. Preset labels wait for 1.0.4.

- [x] Move the popup, options page, welcome page and manifest text to `src/locales/en.json`.
- [x] Move the in-page UI, core, storage and background text there too.
- [x] Add the locale check (`pnpm lint:locales`), the Translations section of `CONTRIBUTING.md`, the issue form and the "Text and languages" section of `docs/design.md`.
- [ ] Translate into each language, and look over each one in Brave.
- [x] Change the English title in `src/locales/en.json` and `store/listing.md` to "AnyKey: Custom Keyboard Shortcuts for Any Website". It only adds a word, so it keeps every phrase AnyKey ranks for now. Keep the summary as it is for this release.
- [x] Choose each language's title and summary by what people there search for, not word for word from English.
- [x] Write `store/listing.{es,de,hi,zh_CN}.md`, naming at most three sites as examples (Yellow Argon).
- [x] Decide when to ask for a rating, then build it: at most twice, dismissible, after several successful shortcuts or hints, with nothing offered in return (the store's policy bans incentivized reviews).
- [x] Bump to 1.0.3, update the README's line on languages, `pnpm zip`, upload, and paste each language's description into the dashboard. Live by 10 November 2026.

Search ranks in Chrome Web Store search (US, signed out), from before the new title (9 November 2026) through the weeks after 1.0.3 went public on 10 November, with AnyKey's users on each day (2 ratings throughout). `pnpm store:rank` checks them again; run it 14 days after each listing change:

| Search | 9 Nov | 21 Nov | 26 Nov | 28 Nov | 6 Dec | 11 Dec | 19 Dec | 23 Dec | 28 Dec |
|---|---|---|---|---|---|---|---|---|---|
| anykey | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| shortcut keys website | 5 | 4 | 7 | 5 | 4 | 4 | 3 | 3 | 2 |
| keyboard shortcuts for any website | 6 | 6 | 6 | 6 | 3 | 5 | 4 | 4 | 3 |
| link hints | 7 | 8 | 14 | 11 | 6 | 7 | 6 | 6 | 4 |
| keyboard shortcuts | 57 | 39 | 52 | 44 | 30 | 31 | 30 | 30 | 23 |
| keyboard shortcut | 65 | 49 | 72 | 62 | 32 | 33 | 43 | 39 | 26 |
| keyboard navigation | 89 | 63 | 86 | 78 | 46 | 50 | 50 | 51 | 27 |
| custom keyboard shortcuts | below about 430 | 6 | 9 | 6 | 4 | 5 | 6 | 5 | 5 |
| browse without mouse | below about 430 | not in the first 60 | not in the first 10 | not checked | not checked | not checked | not checked | not checked | not checked |
| mouse free browsing, vim keyboard, vimium | not listed | not listed | not listed | not checked | not checked | not checked | not checked | not checked | not checked |
| (users) | 19 | 28 | 33 | 38 | 47 | 50 | 54 | 56 | 69 |

"custom keyboard shortcuts" is the phrase the new title added. For the searches AnyKey isn't in, the store stops loading results early (after 10 to about 80), so those can't be measured. The 21 November ranks were a peak: by 26 November the broad searches had fallen back close to 9 November, while "custom keyboard shortcuts" held in the top 10, so the new title's gain is the one that lasted. By 28 November every search had climbed back part of the way, and "custom keyboard shortcuts" was at 6 again: ranks swing several places in a few days, so judge a change by the trend over several checks. On 6 December every search was at its best yet, the broad ones about twice as high as on 9 November, with users up from 19 to 47 and no new ratings: the climb follows installs. By 11 December they had held there, within the usual few places of day-to-day swing, as users grew more slowly (47 to 50). On 19 December most were still there (54 users), but "keyboard shortcut" had slipped from 33 to 43: check it again before reading anything into one result. On 23 December it was back to 39, and the rest held. Between 23 and 28 December users jumped from 56 to 69, with no listing change, and every broad search reached its best yet ("keyboard navigation" from 51 to 27).

After that check, one change per release, 14 days apart, so each result can be told apart:

- [ ] Start the summary with "Keyboard navigation for any website: ...", within its 132 characters.
- [ ] Add short captions to the screenshots.
- [ ] Check the dashboard's Store Insights for how many installs come from search, and which searches.
