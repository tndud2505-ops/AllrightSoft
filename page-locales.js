/* Localized app pages, same approach as mirror/page-locales.js. The HTML keeps the original text and works without JavaScript. */
(function () {
  var data = JSON.parse(document.getElementById('localeData').textContent);
  var root = document.documentElement;
  var key = 'allrightsoft-language-v1';
  var names = {'ko-KR':'한국어','en-US':'English (US)','en-IN':'English (India)','pt-BR':'Português (Brasil)','ja-JP':'日本語','hi-IN':'हिन्दी','de-DE':'Deutsch'};
  var labels = {'ko-KR':['언어','기기 언어'],'en-US':['Language','Device language'],'en-IN':['Language','Device language'],'pt-BR':['Idioma','Idioma do dispositivo'],'ja-JP':['言語','端末の言語'],'hi-IN':['भाषा','डिवाइस की भाषा'],'de-DE':['Sprache','Gerätesprache']};
  function match(tag) {
    var value = String(tag || '').replace(/_/g, '-').toLowerCase(), lang = value.split('-')[0];
    if (value === 'en-in') return 'en-IN';
    return {ko:'ko-KR',en:'en-US',pt:'pt-BR',ja:'ja-JP',hi:'hi-IN',de:'de-DE'}[lang] || null;
  }
  function resolve(choice) {
    if (names[choice]) return choice;
    var tags = (navigator.languages || []).concat(navigator.language || '');
    for (var i = 0; i < tags.length; i++) { var locale = match(tags[i]); if (locale) return locale; }
    return 'en-US';
  }
  function content(locale) { return data[locale === 'en-IN' ? 'en-US' : locale]; }
  var choice = 'system', url = new URL(location.href);
  try { var saved = localStorage.getItem(key); if (names[saved]) choice = saved; } catch (_) {}
  // Existing #ko and #en addresses keep opening that language.
  var requested = match(url.searchParams.get('lang')) || (/^#(ko|en)$/.test(url.hash) ? match(url.hash.slice(1)) : null);
  if (requested) choice = requested;

  // Languages published as their own page.
  var page = content(resolve(choice));
  if (page && page.href) { location.replace(page.href + url.hash); return; }

  var slot = document.querySelector('[data-locale-control]');
  if (!slot) return;
  var texts = Array.from(document.querySelectorAll('[data-i18n]')), marked = Array.from(document.querySelectorAll('[data-i18n-label]'));
  var original = {title: document.title, text: texts.map(function (e) { return e.innerHTML; }), label: marked.map(function (e) { return e.getAttribute('aria-label'); })};
  var meta = document.querySelector('meta[name="description"]');
  if (meta) original.description = meta.content;
  document.querySelectorAll('[data-static]').forEach(function (e) { e.remove(); });

  var label = document.createElement('label'), select = document.createElement('select');
  label.className = 'site-language'; label.append(select);
  ['system'].concat(Object.keys(names)).forEach(function (value) { var option = document.createElement('option'); option.value = value; option.textContent = names[value] || ''; select.append(option); });
  slot.append(label);

  function render() {
    var locale = resolve(choice), messages = content(locale) || {};
    root.lang = locale; root.classList.add('page-locales');
    document.title = messages.title || original.title;
    if (meta) meta.content = messages.description || original.description;
    texts.forEach(function (e, i) { e.innerHTML = messages[e.dataset.i18n] || original.text[i]; });
    marked.forEach(function (e, i) { e.setAttribute('aria-label', messages[e.dataset.i18nLabel] || original.label[i]); });
    select.setAttribute('aria-label', labels[locale][0]);
    select.options[0].textContent = labels[locale][1];
    select.value = choice;
    document.querySelectorAll('a[href]').forEach(function (a) {
      var link = new URL(a.href);
      if (link.hostname === 'play.google.com') { link.searchParams.delete('gl'); link.searchParams.set('hl', locale); }
      else if (link.searchParams.has('hl')) link.searchParams.set('hl', locale);
      else if (link.origin === location.origin && link.pathname !== location.pathname && (choice !== 'system' || link.searchParams.has('lang'))) { if (choice === 'system') link.searchParams.delete('lang'); else link.searchParams.set('lang', choice); }
      else return;
      a.href = link.href;
    });
  }
  select.addEventListener('change', function () {
    choice = select.value;
    try { localStorage.setItem(key, choice); } catch (_) {}
    if (choice === 'system') url.searchParams.delete('lang'); else url.searchParams.set('lang', choice);
    if (/^#(ko|en)$/.test(url.hash)) url.hash = '';
    history.replaceState(null, '', url);
    render();
  });
  render();
}());
