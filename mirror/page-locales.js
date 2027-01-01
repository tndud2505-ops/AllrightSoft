/* Localized product-owned pages. Never translates user content or camera data. */
(function () {
  var data = JSON.parse(document.getElementById('localeData').textContent);
  var select = document.getElementById('pageLanguage');
  var key = 'mirroru.locale.v1';
  function match(tag) {
    var value = String(tag || '').replace(/_/g, '-').toLowerCase();
    if (/^ko(?:-|$)/.test(value)) return 'ko-KR';
    if (/^pt(?:-|$)/.test(value)) return 'pt-BR';
    if (/^ja(?:-|$)/.test(value)) return 'ja-JP';
    if (/^hi(?:-|$)/.test(value)) return 'hi-IN';
    if (/^de(?:-|$)/.test(value)) return 'de-DE';
    if (/^en(?:-|$)/.test(value)) return value === 'en-in' ? 'en-IN' : 'en-US';
    return null;
  }
  function resolve(choice) {
    var selected = match(choice);
    if (selected) return selected;
    var tags = (navigator.languages || []).concat(navigator.language || '');
    for (var i = 0; i < tags.length; i++) { var locale = match(tags[i]); if (locale) return locale; }
    return 'en-US';
  }
  var choice = 'system';
  try { var saved = localStorage.getItem(key) || localStorage.getItem('allrightsoft-language-v1'); if (saved === 'system' || data[saved]) choice = saved; } catch (_) {}
  var url = new URL(location.href);
  if (match(url.searchParams.get('lang'))) choice = match(url.searchParams.get('lang'));
  function render() {
    var locale = resolve(choice), content = data[locale];
    document.documentElement.lang = locale;
    document.title = content.title;
    document.querySelector('meta[name="description"]').content = content.sections[0][1];
    document.getElementById('backLink').textContent = document.body.dataset.page === 'privacy' ? content.back : 'Google Play';
    document.getElementById('backLink').href = document.body.dataset.page === 'privacy' ? './index.html?lang=' + locale : 'https://play.google.com/store/apps/details?id=kr.suyong.mirrorfocus&hl=' + locale;
    document.getElementById('languageLabel').textContent = content.language;
    select.options[0].textContent = content.system;
    select.value = choice;
    document.getElementById('pageTitle').textContent = content.title;
    document.getElementById('pageUpdated').textContent = document.body.dataset.page === 'privacy' ? content.updated : '';
    var area = document.getElementById('pageContent'); area.textContent = '';
    content.sections.forEach(function (section) {
      var element = document.createElement('section'), heading = document.createElement('h2'), paragraph = document.createElement('p');
      heading.textContent = section[0]; paragraph.textContent = section[1]; element.append(heading, paragraph); area.append(element);
    });
    var policyNames = {'ko-KR':'개인정보처리방침','en-US':'Privacy policy','en-IN':'Privacy policy','pt-BR':'Política de privacidade','ja-JP':'プライバシーポリシー','hi-IN':'गोपनीयता नीति','de-DE':'Datenschutzerklärung'};
    var policy = document.getElementById('policyLink'); policy.textContent = policyNames[locale]; policy.href = './privacy.html?lang=' + locale; policy.hidden = document.body.dataset.page === 'privacy';
    document.getElementById('playLink').href = 'https://play.google.com/store/apps/details?id=kr.suyong.mirrorfocus&hl=' + locale;
    var refs = document.getElementById('externalPolicies'); refs.textContent = '';
    if (document.body.dataset.page === 'privacy') {
      [['Google', 'https://policies.google.com/technologies/partner-sites?hl=' + locale], ['GitHub', 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement']].forEach(function (link) { var a = document.createElement('a'); a.textContent = ' · ' + link[0]; a.href = link[1]; refs.append(a); });
    }
  }
  select.addEventListener('change', function () { choice = select.value; try { localStorage.setItem(key, choice); } catch (_) {} if (choice === 'system') url.searchParams.delete('lang'); else url.searchParams.set('lang', choice); history.replaceState(null, '', url); render(); });
  render();
}());
