# AllrightSoft

## 2026-12-12 service status

서비스 중: 트레인갤러리, USED PICK(웹·앱), 우리여정, MORI CAM, 미러루. 서비스 중지: Jira Obsidian, K Stock, COTEEPET, EMOTOWN. 중지 제품은 개발 이력 그룹에만 표시하고 서비스 접속 링크는 제공하지 않습니다. 아래 날짜별 기록은 과거 상태입니다.

Interactive catalog at https://allrightsoftware.com/ . GitHub Pages publishes
`main:/`. Preserve `CNAME`, canonical URL, Naver verification, robots, sitemap,
HTTPS and existing email/DNS routing when updating the site.

## Language-aware catalog and introductions · 2026-12-14

- Catalog, creator link hub, product names, descriptions and actions follow the
  visitor's browser languages in order. Supported locales match Train Gallery:
  `ko-KR`, `en-US`, `en-IN`, `pt-BR`, `ja-JP`, `hi-IN`. Unsupported languages fall
  back to English. A `lang` query or a saved language choice takes precedence;
  the selector's automatic option returns to browser detection.
- `locales.js` contains the shared translations and locale resolution. The
  original `script.js` product list remains the source for status, ordering,
  approved images and destinations. Existing product functions and Korean
  used-market scope are preserved in translated descriptions.
- Product introductions can be linked with `?app=woori-journey`, `?app=mori-cam`
  and the other existing product IDs; `lang` is optional. Selection preserves
  both parameters. Google Play links pass the selected `hl` language and do not
  force a `gl` country. This changes language presentation, not country availability.
- `mirror/index.html`, `mirror/privacy.html` and `mirror/page-locales.js` mirror
  the product project's approved six-locale introduction and policy. Policy text
  is dated December 14 and retains on-device camera processing, ads and device
  settings facts. Update these from `C:/DeVelop/mirror/public/{about.html,privacy.html,page-locales.js}`;
  the public site's policy back link opens its introduction and the introduction's
  action opens Google Play. No personal photos or account data are copied.
- `python links/build.py` regenerates the creator hub from the same product list;
  `python links/build.py --check` must pass. Its Making Dreamer brand stays separate
  from the company catalog in every language.
- The December 14 local browser check passed 64 cases: six locales plus French
  fallback, all six active catalog entries, five hub cards, mirror introduction
  and privacy, explicit and saved language choice, 320px/390px/1440px layouts,
  image dialog and Escape, and no JavaScript page errors. Evidence lives in
  `.workbench/locale-release-20261214/local/qa-result.json`; the same harness can
  check the published origin. Hosting/search/DNS files are unchanged.

## SNS link hub · 2026-12-13

- Profile link: `https://allrightsoftware.com/links/`. Separate mobile-first landing page for 만드는 몽상가; the company catalog remains unchanged.
- Only active, publicly linked products in `script.js` appear. SNS priority: 우리여정 → 미러루 → MORI CAM → 트레인갤러리 → USED PICK, per the December 12 Career_Management operations decision. USED PICK web and Android share one card. Discontinued/review products and unverified App Store links are excluded.
- Update canonical project status and the public catalog first, then run `python links/build.py` and `python links/build.py --check` before deploying catalog changes. Static HTML works without JavaScript. The priority list is presentation order only.
- Icons are reduced-size copies of existing launcher/store assets: couple `public/icons/icon-192.png`, mirror `mipmap-xxxhdpi/ic_launcher.png`, MORI-CAM `store-assets/play-2026-11-26-necut/icon-mori-necut-512.png`, Training_App `assets/icon.png`, USED_WEB Android `store_icon.png`. No private project data are included.
- The SNS hub is branded only 만드는 몽상가, without the company logo/name or company-home link. Compact mobile spacing retains 44px action targets. Footer cross-links the three existing creator channels. The company homepage itself is unchanged.

## Current presentation · 2026-12-18

- The single source for order and operational status is Career_Management's
  `career_system/career_dossier/source/CAREER_SOURCE_MASTER.json`, `personal_projects`.
  The catalog derives `operationalStatus` and order from it, without a separate
  priority/classification registry. Thirteen entries represent twelve public
  projects because USED PICK keeps separate web and Android entries.
- The illustrated studio banner and Gaegu notes accompany three status tabs
  (서비스 중 → 서비스 중지 → 서비스 예정). The product strip sits below the tabs
  on narrow screens. Direct app links select the corresponding group and item.
  Stopped products retain descriptions without service links.
- Click or use the arrow keys to change products. Image enlargement, Escape
  closing and focus return are available. Reduced-motion preferences are honored.
- Contact is the owner's explicitly authorized `tndud2505@naver.com` and
  `010-3940-3506`. Other private career/profile fields are not site content.
- This company site is independent of the personal Career_Profile site and
  career document generation workflow.

## Image provenance

Keep intrinsic image ratios and dated filenames. Generated layout concepts are
references only; they are never actual product screens. Previous assets are
retained for recovery.

| Entry | Selected source and limits |
| --- | --- |
| K Stock | Live public LG Electronics chart captured 2026-11-13; screenshot ends above the unrelated sponsor ad. Chart/research UI, not order execution. |
| USED PICK | Live Intel Core i5-12400F listings captured 2026-11-13. Displayed asking prices, not completed transactions. |
| Train Gallery | Actual native calendar and Vlog editor captures from approved November 6 store materials, with licensed sample exercise content. No claim of a newly captured production device. |
| 우리여정 | November 12 approved diary/map promotional composition using synthetic sample records. The underlying diary sample is October 23; not a new production capture. No private family pictures copied. |
| USED PICK 앱 | November 13 approved Picky composition and November 12 search poster, based on real Android TWA captures. Illustrations are promotional artwork. |
| MORI CAM | November 14 actual app UI: approved lemon/blue-vase sample camera and four-shot save/share screens. These are sample previews, not physical-camera or personal-face evidence. |
| 화장거울 | `assets/final/mirror_brows_side_20261203.jpg`, unchanged copy of the approved December 3 Google Play anonymous diagram: 스토어 소개용 화면 구성 예시, 실제 사용자 얼굴·실제 기기 촬영 아님. |
| Doll Toss | November 13 actual development-game introduction, copied from the approved operations screenshot. This is not proof of a public playable release. |
| Virtual MCU | Live public circuit/pin-route view captured November 13. Idle/build-required state; not proof of firmware execution. |
| Jira Obsidian | Latest safe approved September 9 installed-app sample-project capture. No private tenant data or release-version claim. |
| 대화 분석 | Approved September 8 fictional-conversation report, not a personal conversation. |
| COTEEPET / EMOTOWN | Existing October 11 actual public catalog captures; no newer safe approved source selected. Kept in the middle 폐기 history group at the owner's request. |

## Link and release boundaries

- Train Gallery opens the public Google Play package
  `com.trainingapp.traingallery`.
- USED PICK web and Android remain separate entries. The Android action opens
  the public Google Play listing for `com.usedpick.app`:
  https://play.google.com/store/apps/details?id=com.usedpick.app .
  Its official store title is `USED PICK — 중고 PC 부품 시세`; the web entry
  continues to open https://used-pick.com/ .
- 우리여정 opens the public Google Play listing for `app.dulharu.couple`:
  https://play.google.com/store/apps/details?id=app.dulharu.couple .
  The former trial APK action is removed. Family records and access restrictions
  remain private.
- Both listings were publicly available without login in South Korea on
  November 14, with install text and `SoftwareApplication` / `InStock` metadata.
  This confirms the Korean listings, not availability in every configured
  country or physical-device installation. Source evidence:
  `C:/DeVelop/Career_Management/career_system/products/operations-evidence/2026-11-14/app-public-status.json`.
  A later update under review does not make an already-public app unreleased.
- MORI CAM is `서비스 중 · Android 앱`. Its `Google Play에서 보기` action opens
  the public Korean production listing for `com.moricam.app`:
  https://play.google.com/store/apps/details?id=com.moricam.app&hl=ko&gl=KR .
  Verified release information supplied for this update (November 25, 2026):
  HTTP 200, title `모리캠 - 컬러 필름 네컷 사진`, version `2.18.5`.
  The former prerelease APK action and review-state copy are replaced. This
  confirms the Korean listing, not other-country availability or installation
  on a physical device. The existing approved November 14 images are preserved.
- 화장거울 is `서비스 중 · Android 앱`. Its `Google Play에서 보기` action opens
  the public Korean listing for `kr.suyong.mirrorfocus`:
  https://play.google.com/store/apps/details?id=kr.suyong.mirrorfocus&hl=ko&gl=KR .
  Confirmed public facts supplied for this update (December 3, 2026): HTTP 200,
  install button, version `0.1.4`, update date `2026-12-03`. It enlarges facial
  areas and adjusts brightness for makeup, with side-by-side or stacked comparison.
  Store copy states on-device camera/face-coordinate processing, no sign-up and
  no ads. Only the approved anonymous store diagram is used; source stays private.
  Other-country availability and physical-device installation are not confirmed.
- Doll Toss is under 검토 중 and remains a developing 3D game. It has an internal catalog introduction
  and approved screenshot only, with no external test URL or playable-release claim.
- All twelve public projects remain visible with their source operational
  status and actual platform/build stage. Explicitly excluded projects are not
  restored. COTEEPET and EMOTOWN remain 폐기 history without active promotion.
- Jira Obsidian links the existing official Obsidian Context Map for Jira
  Marketplace listing. Do not describe development builds as public releases.
- 대화 분석 is labelled as a developing app and keeps its existing TXT-import link. It explores conversation evidence;
  it does not diagnose feelings or relationships.

## Preview and recovery

```powershell
python -m http.server 4198 --bind 127.0.0.1 --directory C:\DeVelop\AllrightSoft
```

The final source replaces the former banner/card catalog. Recovery base:
`16b0c48580ac8d7687a021d56d0968edee94d094`.

The November 13 baseline checked all ten selections and their original links;
1440px desktop and 390px/320px mobile showed no horizontal overflow. The grouped left
list, mobile collapse, image dialog/Escape/focus return and title-level actions
were checked.
Protected hosting/search files remain byte-identical. The November 15 ordering update
uses the existing Pages pipeline with a focused check of groups, status labels
and the affected history/review panels;
publication proof is stored under Career_Management's
`career_system/products/operations-evidence/2026-11-15/allrightsoft/`.

## Search registration

Canonical homepage: `https://allrightsoftware.com/`. Google Search Console's
existing domain property and homepage indexing were confirmed November 11;
the sitemap was submitted successfully with one discovered page. Naver ownership
verification, sitemap registration and homepage collection request completed
November 11. Registration does not guarantee ranking or immediate recrawling.
Keep the issued Naver token and public proof files in future releases.

## Downloads and support

Use /support/ for the product directory. Publish authorized public APKs here under unique product-version tags. Keep previews marked as prereleases. Update the product link in support/index.html to the verified versioned asset. Never use a repository-wide latest link across products.

Keep historical links in MORI-CAM-Downloads, Train-Gallery-Downloads and dulharu-android. Train-Gallery-Support also hosts Yeobaek Memo policy pages. Keep existing Play, account deletion, app-ads.txt and profile URLs intact.

Jira integration is discontinued. Preserve [support](https://tndud2505-ops.github.io/jira-obsidian-support/support.html), [terms](https://tndud2505-ops.github.io/jira-obsidian-support/terms.html), [privacy](https://tndud2505-ops.github.io/jira-obsidian-support/privacy.html), [security](https://tndud2505-ops.github.io/jira-obsidian-support/security.html), [docs](https://tndud2505-ops.github.io/jira-obsidian-support/docs.html) and [Issues](https://github.com/tndud2505-ops/jira-obsidian-support/issues) for existing users.
