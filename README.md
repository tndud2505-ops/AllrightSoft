# AllrightSoft

## Service status

트레인갤러리, USED PICK(웹·앱), 우리여정, MORI CAM, 미러루, 월급도둑(Clock In / Out), 클로 갤러리(Claw Gallery), 여백 메모, 펀치 이펙트, FitRoom을 운영합니다.

서비스가 중지된 Jira Obsidian, K Stock, COTEEPET, EMOTOWN은 서비스 접속 링크 없이 개발 이력 그룹에만 표시합니다. 아래 날짜별 기록은 과거 상태입니다.

Interactive catalog at https://allrightsoftware.com/ . GitHub Pages publishes
`main:/`. Preserve `CNAME`, canonical URL, Naver verification, robots, sitemap,
HTTPS and existing email/DNS routing when updating the site.

## Language-aware catalog and introductions

- Catalog, creator link hub, product names, descriptions and actions follow the
  visitor's browser languages in order. Supported locales:
  `ko-KR`, `en-US`, `en-IN`, `pt-BR`, `ja-JP`, `hi-IN`, `de-DE`. Unsupported languages fall
  back to English. A `lang` query or a saved language choice takes precedence;
  the selector's automatic option returns to browser detection.
- `locales.js` contains the shared translations and locale resolution. The
  original `script.js` product list remains the source for status, ordering,
  approved images and destinations. Existing product functions and Korean
  used-market scope are preserved in translated descriptions.
- App pages (mori-cam, woori-journey introduction, yeobaek-memo, clock-in-out, punch-fx,
  train-gallery) use the shared `page-locales.js`. The HTML keeps the original text, and
  translations sit in the page's `localeData`. Change both when a text changes.
  Yeobaek Memo's privacy policy keeps one file per language (`privacy-xx.html`).
- Product introductions can be linked with `?app=woori-journey`, `?app=mori-cam`
  and the other existing product IDs; `lang` is optional. Selection preserves
  both parameters. Google Play links pass the selected `hl` language and do not
  force a `gl` country. This changes language presentation, not country availability.
- `mirror/index.html`, `mirror/privacy.html` and `mirror/page-locales.js` mirror
  the product project's approved six-locale introduction and policy. Policy text
  is dated December 14 and retains on-device camera processing, ads and device
  settings facts. Update these from `C:/DeVelop/mirror/public/{about.html,privacy.html,page-locales.js}`;
  the public site's policy back link opens its introduction and the introduction's
  action opens Google Play. No personal photos or account data are copied. German was
  added here first; carry it into the product project before the next copy.
- `python links/build.py` regenerates the creator hub from the same product list;
  `python links/build.py --check` must pass. Its Making Dreamer brand stays separate
  from the company catalog in every language.
- Historical browser results for the December 14 catalog remain in
  `.workbench/locale-release-20261214/local/qa-result.json`. That run predates
  the current status tabs and the two new releases.

## SNS link hub

- [만드는 몽상가](https://allrightsoftware.com/links/) lists active products in this order.
  우리여정 → 미러루 → 월급도둑 → 클로 갤러리 → MORI CAM → 트레인갤러리 → USED PICK.
- Seven cards offer six official Google Play listings, the USED PICK website and the Claw Gallery browser game on itch.io. Both USED PICK links share one card. Discontinued products, previews, test APKs and unverified App Store links stay out of the hub.
- Update the source status and public catalog first. The hub's presentation order lives in `PRIORITY`. The generated Korean HTML works without JavaScript.
- Earlier icons use existing launcher and store assets from couple `public/icons/icon-192.png`, mirror `mipmap-xxxhdpi/ic_launcher.png`, MORI-CAM `store-assets/play-2026-11-26-necut/icon-mori-necut-512.png`, Training_App `assets/icon.png`, USED_WEB Android `store_icon.png`. No private project data are included.
- The SNS hub is branded only 만드는 몽상가, without the company logo/name or company-home link. Compact mobile spacing retains 44px action targets. Footer cross-links the three existing creator channels.

## Current presentation

- The source for order and operational status is Career_Management's
  `career_system/career_dossier/source/CAREER_SOURCE_MASTER.json`, `personal_projects`.
  The catalog derives `operationalStatus` and order from it, without a separate
  priority/classification registry. USED PICK has separate web and Android
  entries in the catalog.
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
| 월급도둑 | Approved December 19 sample pay screen from Clock In / Out, `delivery/ko631-01.png`. The hub uses the original clock icon from `clockinout-launch/assets/icon.png`. Keep actual pay, work history and locations private. |
| 클로 갤러리 | December 20 gameplay capture from the public itch.io HTML5 build. The hub thumbnail shows the rabbit from the public cover. |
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
- [월급도둑 / Clock In / Out](https://allrightsoftware.com/?app=salary-clock)
  records clock-in and clock-out times and shows earnings in real time.
  It opens [Google Play](https://play.google.com/store/apps/details?id=com.allrightsoft.clockinout).
- [클로 갤러리 / Claw Gallery](https://allrightsoftware.com/?app=doll-toss)
  keeps its existing product ID. Players use a 3D claw to collect plush toys
  and arrange them in a display case. The public game runs in the browser
  on [itch.io](https://tndud2505-ops.itch.io/claw-gallery). No Toss or other
  store release is claimed.
- Jira Obsidian, K Stock, COTEEPET and EMOTOWN remain in the discontinued
  group without catalog actions. Legacy support URLs are listed below.
- 대화 분석 is labelled as a developing app and keeps its existing TXT-import link. It explores conversation evidence;
  it does not diagnose feelings or relationships.

## Preview and recovery

Run from the root of the worktree being reviewed.

```powershell
python -m http.server 4198 --bind 127.0.0.1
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

The sitemap includes the homepage and the creator hub at `/links/`. Catalog query parameters select products on the same canonical homepage. Search and Open Graph descriptions cover active products only.

Canonical homepage: `https://allrightsoftware.com/`. Google Search Console's
existing domain property and homepage indexing were confirmed November 11;
the sitemap was submitted successfully with one discovered page. Naver ownership
verification, sitemap registration and homepage collection request completed
November 11. Registration does not guarantee ranking or immediate recrawling.
Keep the issued Naver token and public proof files in future releases.

## Downloads and support

Edit the deployed HTML in the product directory on main. GitHub Pages serves /<product>/ at https://allrightsoftware.com/. Use /support/ for the product directory.

| Directory | Files to edit |
| --- | --- |
| train-gallery, yeobaek-memo | index.html, support.html, privacy.html |
| mori-cam | index.html, support.html, privacy.html, qr-privacy.html |
| woori-journey | index.html, privacy.html, privacy-locale.js. Leave account deletion on the live application. |
| jira-obsidian | index.html, docs.html, support.html, terms.html, privacy.html, security.html. Keep noindex and the legacy Issues channel. |

Check updated links on mobile after Pages publishes. Keep existing external URLs reachable for older app versions. A site push alone does not change Play or Marketplace settings.

Publish authorized public APKs here under unique product-version tags. Keep previews marked as prereleases. Update the product link in support/index.html to the verified versioned asset. Never use a repository-wide latest link across products.

Share [downloads and support](https://allrightsoftware.com/support/) for current public APKs. The individual product directories contain the support and privacy pages. Keep Play, account deletion, app-ads.txt and profile URLs intact.

For private Yeobaek Memo builds, update the version and GitHub sign-in link in the same hub to point to the verified private release asset. Keep the APK in the private project. Never publish a signed storage URL.

Jira integration is discontinued. Preserve [support](https://allrightsoftware.com/jira-obsidian/support.html), [terms](https://allrightsoftware.com/jira-obsidian/terms.html), [privacy](https://allrightsoftware.com/jira-obsidian/privacy.html), [security](https://allrightsoftware.com/jira-obsidian/security.html), [docs](https://allrightsoftware.com/jira-obsidian/docs.html) and [Issues](https://github.com/tndud2505-ops/AllrightSoft/issues) for existing users.
