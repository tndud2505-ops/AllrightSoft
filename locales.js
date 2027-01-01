/* Public product copy only. Locale preferences never change product availability. */
(function () {
  'use strict';
  const locales = ['ko-KR', 'en-US', 'en-IN', 'pt-BR', 'ja-JP', 'hi-IN', 'de-DE'];
  const names = ['한국어', 'English (US)', 'English (India)', 'Português (Brasil)', '日本語', 'हिन्दी', 'Deutsch'];
  const translations = {
  "↓ 개인용 APK": ["↓ Private APK", "↓ APK privado", "↓ 個人用 APK", "↓ निजी APK", "↓ Privates APK"],
  "저장소 접근 권한이 있는 GitHub 계정으로 로그인하세요.": [
    "Sign in with a GitHub account that has access to the repository.",
    "Entre com uma conta do GitHub que tenha acesso ao repositório.",
    "リポジトリにアクセスできる GitHub アカウントでログインしてください。",
    "उस GitHub खाते से साइन इन करें जिसे रिपॉज़िटरी का ऐक्सेस है।",
    "Melde dich mit einem GitHub-Konto an, das Zugriff auf das Repository hat."
  ],
  "Jira Obsidian 지원 문서": ["Jira Obsidian support", "Suporte do Jira Obsidian", "Jira Obsidian サポート", "Jira Obsidian सहायता", "Support für Jira Obsidian"],
  "다운로드 및 고객지원": [
    "Downloads and support",
    "Downloads e suporte",
    "ダウンロードとサポート",
    "डाउनलोड और सहायता",
    "Downloads und Support"
  ],
  "고객지원": [
    "Support",
    "Suporte",
    "サポート",
    "सहायता",
    "Support"
  ],
  "개인정보처리방침": [
    "Privacy policy",
    "Política de privacidade",
    "プライバシーポリシー",
    "गोपनीयता नीति",
    "Datenschutzerklärung"
  ],
  "계정 삭제 안내": [
    "Account deletion",
    "Excluir conta",
    "アカウント削除",
    "खाता हटाएँ",
    "Kontolöschung"
  ],
  "여백 메모": [
    "Yeobaek Memo",
    "Yeobaek Memo",
    "余白メモ",
    "Yeobaek Memo",
    "Yeobaek Memo"
  ],
  "Google Play에서 설치한 앱은 Play에서 업데이트하세요. 트레인갤러리 85는 Test 81과 별도로 설치됩니다. 기존 기록을 보려면 Test 81을 유지하세요.": ["Update apps installed from Google Play through Play. Train Gallery 85 installs separately from Test 81. Keep Test 81 to access your existing records.", "Atualize pelo Google Play os apps instalados por lá. O Train Gallery 85 é instalado separadamente do Test 81. Mantenha o Test 81 para acessar seus registros anteriores.", "Google Play からインストールしたアプリは Google Play で更新してください。Train Gallery 85 は Test 81 とは別にインストールされます。以前の記録を見るには Test 81 を残してください。", "Google Play से इंस्टॉल किए गए ऐप वहीं से अपडेट करें। Train Gallery 85 और Test 81 अलग-अलग इंस्टॉल होते हैं। पुराने रिकॉर्ड देखने के लिए Test 81 को फ़ोन पर रखें।", "Aktualisiere über Google Play installierte Apps dort. Train Gallery 85 wird getrennt von Test 81 installiert. Behalte Test 81, um deine bisherigen Einträge zu sehen."],
  "일상에 손이 가는 앱을 만듭니다.": ["We make apps for everyday life.", "Criamos apps para o dia a dia.", "毎日使いたくなるアプリを作ります。", "हम रोज़मर्रा के लिए ऐप बनाते हैं।", "Wir machen Apps für den Alltag."],
  "서비스 상태": ["Service status", "Status do serviço", "サービス状況", "सेवा की स्थिति", "Dienststatus"],
  "앱·웹 서비스·게임 선택": [
    "Choose an app, web service or game",
    "Escolha um app, serviço web ou jogo",
    "アプリ・ウェブサービス・ゲームを選択",
    "ऐप, वेब सेवा या गेम चुनें",
    "App, Webdienst oder Spiel auswählen"
  ],
  "열어보기": ["Open", "Abrir", "開く", "खोलें", "Öffnen"],
  "트레인갤러리": [
    "Train Gallery",
    "Train Gallery",
    "Train Gallery",
    "Train Gallery",
    "Train Gallery"
  ],
  "우리여정": [
    "Our Journey",
    "Nossa Jornada",
    "私たちの旅日記",
    "हमारा सफ़र",
    "Unsere Reise"
  ],
  "MORI CAM": [
    "MORI CAM",
    "MORI CAM",
    "モリカム",
    "मोरी कैम",
    "MORI CAM"
  ],
  "미러루": [
    "Mirroru",
    "Mirroru",
    "ミラール",
    "मिररू",
    "Mirroru"
  ],
  "USED PICK 앱": [
    "USED PICK app",
    "App USED PICK",
    "USED PICKアプリ",
    "USED PICK ऐप",
    "USED PICK App"
  ],
  "대화 분석": [
    "Conversation Analysis",
    "Análise de conversas",
    "会話分析",
    "बातचीत का विश्लेषण",
    "Gesprächsanalyse"
  ],
  "언어": [
    "Language",
    "Idioma",
    "言語",
    "भाषा",
    "Sprache"
  ],
  "기기 언어": [
    "Device language",
    "Idioma do dispositivo",
    "端末の言語",
    "डिवाइस की भाषा",
    "Gerätesprache"
  ],
  "제품으로 건너뛰기": [
    "Skip to products",
    "Ir para os produtos",
    "製品へスキップ",
    "उत्पादों पर जाएँ",
    "Zu den Produkten springen"
  ],
  "서비스 목록": [
    "Product list",
    "Lista de produtos",
    "サービス一覧",
    "उत्पाद सूची",
    "Produktliste"
  ],
  "서비스 선택": [
    "Choose a product",
    "Escolha um produto",
    "サービスを選択",
    "उत्पाद चुनें",
    "Produkt auswählen"
  ],
  "서비스 중": [
    "Available",
    "Disponível",
    "提供中",
    "उपलब्ध",
    "Verfügbar"
  ],
  "서비스 중지": [
    "Discontinued",
    "Encerrado",
    "提供終了",
    "बंद",
    "Eingestellt"
  ],
  "서비스 예정": [
    "In development",
    "Em desenvolvimento",
    "開発中",
    "विकास में",
    "In Entwicklung"
  ],
  "서비스로 가기": [
    "Open product",
    "Abrir produto",
    "サービスを開く",
    "उत्पाद खोलें",
    "Produkt öffnen"
  ],
  "서비스 링크 없음": [
    "No service link",
    "Sem link de serviço",
    "サービスリンクなし",
    "सेवा का लिंक नहीं है",
    "Kein Link zum Dienst"
  ],
  "새 창": [
    "New window",
    "Nova janela",
    "新しいウィンドウ",
    "नई विंडो",
    "Neues Fenster"
  ],
  "선택됨": [
    "selected",
    "selecionado",
    "を選択しました",
    "चुना गया",
    "ausgewählt"
  ],
  "제품 화면 크게 보기": [
    "Enlarge product image",
    "Ampliar imagem do produto",
    "製品画像を拡大",
    "उत्पाद की तस्वीर बड़ी करें",
    "Produktbild vergrößern"
  ],
  "제품 소개 이미지": [
    "Product illustration",
    "Imagem de apresentação",
    "製品紹介画像",
    "उत्पाद की परिचय तस्वीर",
    "Produktabbildung"
  ],
  "화면 확대": [
    "Enlarge image",
    "Ampliar imagem",
    "画像を拡大",
    "तस्वीर बड़ी करें",
    "Bild vergrößern"
  ],
  "이미지 닫기": [
    "Close image",
    "Fechar imagem",
    "画像を閉じる",
    "तस्वीर बंद करें",
    "Bild schließen"
  ],
  "문의": [
    "Contact",
    "Contato",
    "お問い合わせ",
    "संपर्क",
    "Kontakt"
  ],
  "Android 앱": [
    "Android app",
    "App Android",
    "Androidアプリ",
    "Android ऐप",
    "Android-App"
  ],
  "웹 서비스": [
    "Web service",
    "Serviço web",
    "ウェブサービス",
    "वेब सेवा",
    "Webdienst"
  ],
  "웹 · Android 앱": [
    "Web · Android app",
    "Web · App Android",
    "ウェブ・Androidアプリ",
    "वेब · Android ऐप",
    "Web · Android-App"
  ],
  "Jira 앱": [
    "Jira app",
    "App Jira",
    "Jiraアプリ",
    "Jira ऐप",
    "Jira-App"
  ],
  "웹 카탈로그": [
    "Web catalog",
    "Catálogo web",
    "ウェブカタログ",
    "वेब कैटलॉग",
    "Webkatalog"
  ],
  "웹 갤러리": [
    "Web gallery",
    "Galeria web",
    "ウェブギャラリー",
    "वेब गैलरी",
    "Webgalerie"
  ],
  "웹 실습 도구": [
    "Web learning tool",
    "Ferramenta de prática web",
    "ウェブ実習ツール",
    "वेब अभ्यास टूल",
    "Web-Lernwerkzeug"
  ],
  "앱": [
    "App",
    "App",
    "アプリ",
    "ऐप",
    "App"
  ],
  "검토용 화면": [
    "Preview",
    "Prévia",
    "プレビュー",
    "पूर्वावलोकन",
    "Vorschau"
  ],
  "개발 중": [
    "In development",
    "Em desenvolvimento",
    "開発中",
    "विकास में",
    "In Entwicklung"
  ],
  "Google Play에서 정식 출시된 Android 앱입니다.": [
    "An Android app available on Google Play.",
    "App Android publicado no Google Play.",
    "Google Playで公開されているAndroidアプリです。",
    "Google Play पर उपलब्ध Android ऐप।",
    "Eine bei Google Play veröffentlichte Android-App."
  ],
  "대한민국 Google Play에서 정식 출시된 Android 앱입니다.": [
    "An Android app published on Google Play in South Korea.",
    "App Android publicado no Google Play na Coreia do Sul.",
    "韓国のGoogle Playで公開されているAndroidアプリです。",
    "दक्षिण कोरिया के Google Play पर प्रकाशित Android ऐप।",
    "Eine bei Google Play in Südkorea veröffentlichte Android-App."
  ],
  "개발 중 · 감정이나 관계를 확정하는 진단 도구는 아닙니다.": [
    "In development · It does not diagnose emotions or relationships.",
    "Em desenvolvimento · Não diagnostica emoções ou relacionamentos.",
    "開発中・感情や関係を断定する診断ツールではありません。",
    "विकास में · भावनाओं या रिश्तों का निदान करने का उपकरण नहीं है।",
    "In Entwicklung · Kein Werkzeug zur Diagnose von Gefühlen oder Beziehungen."
  ],
  "운동 영상을 달력에 기록하고, 자막과 스티커를 넣어 브이로그를 만들 수 있어요.": [
    "Record workout videos on a calendar and make vlogs with captions and stickers.",
    "Registre vídeos de treino no calendário e crie vlogs com legendas e figurinhas.",
    "運動動画をカレンダーに記録し、字幕やステッカーを付けてVlogを作れます。",
    "कसरत के वीडियो कैलेंडर में दर्ज करें और कैप्शन व स्टिकर के साथ व्लॉग बनाएँ।",
    "Halte Trainingsvideos im Kalender fest und erstelle Vlogs mit Untertiteln und Stickern."
  ],
  "여러 중고 거래 사이트의 PC 부품 시세와 견적을 한곳에서 비교해요.": [
    "Compare used PC component listings, asking prices and estimates from Korean resale sites in one place.",
    "Compare anúncios, preços pedidos e orçamentos de peças de PC usadas em sites coreanos, em um só lugar.",
    "韓国の中古取引サイトにあるPCパーツの出品価格や見積もりをまとめて比較できます。",
    "कोरियाई सेकंड हैंड साइटों की PC पार्ट्स लिस्टिंग, माँगी गई कीमतें और अनुमान एक जगह तुलना करें।",
    "Vergleiche Angebote, Preise und Kostenschätzungen für gebrauchte PC-Teile von koreanischen Secondhand-Seiten an einem Ort."
  ],
  "중고 PC 부품 매물과 가격을 휴대폰에서 비교해요.": [
    "Compare used PC component listings and asking prices from Korean resale sites on your phone.",
    "Compare no celular anúncios e preços pedidos de peças de PC usadas em sites coreanos.",
    "韓国の中古PCパーツの出品と価格をスマートフォンで比較できます。",
    "फ़ोन पर कोरियाई साइटों के पुराने PC पार्ट्स की लिस्टिंग और माँगी गई कीमतें तुलना करें।",
    "Vergleiche auf dem Smartphone Angebote und Preise für gebrauchte PC-Teile von koreanischen Seiten."
  ],
  "가족과 연인의 사진, 이야기, 방문 장소를 달력과 지도에 기록해요.": [
    "Keep family and couple photos, stories and visited places in a calendar and memory map.",
    "Guarde fotos, histórias e lugares visitados com a família ou a pessoa amada em um calendário e mapa de memórias.",
    "家族やパートナーとの写真、物語、訪れた場所をカレンダーと思い出マップに記録できます。",
    "परिवार और साथी की फ़ोटो, कहानियाँ और घूमी हुई जगहें कैलेंडर व यादों के नक्शे में सहेजें।",
    "Halte Fotos, Geschichten und besuchte Orte mit Familie oder Partner im Kalender und auf einer Erinnerungskarte fest."
  ],
  "컬러·필름 효과로 사진을 찍고 네컷 사진을 만들어요.": [
    "Take photos with color and film effects and make four-shot photo strips.",
    "Tire fotos com efeitos de cor e filme e crie tirinhas de quatro fotos.",
    "カラーやフィルムの効果で撮影し、4コマ写真を作れます。",
    "रंग और फ़िल्म इफ़ेक्ट से फ़ोटो लें और चार फ़ोटो की स्ट्रिप बनाएँ।",
    "Fotografiere mit Farb- und Filmeffekten und erstelle Fotostreifen mit vier Bildern."
  ],
  "눈과 눈썹 등 얼굴 부위를 확대하고 양쪽을 비교할 수 있는 거울 앱이에요.": [
    "A mirror app that enlarges eyes, eyebrows and other facial areas so you can compare both sides.",
    "Um app de espelho para ampliar olhos, sobrancelhas e outras áreas do rosto e comparar os dois lados.",
    "目や眉など顔の部位を拡大し、左右を比較できるミラーアプリです。",
    "आँखों, भौहों और चेहरे के अन्य हिस्सों को बड़ा करके दोनों तरफ तुलना करने वाला मिरर ऐप।",
    "Eine Spiegel-App, die Augen, Augenbrauen und andere Gesichtsbereiche vergrößert und beide Seiten vergleicht."
  ],
  "국내 주식을 종목·테마로 찾고, 차트와 보조지표로 비교해 보세요.": [
    "A discontinued service for exploring Korean stocks by company or theme and comparing charts and indicators.",
    "Serviço encerrado para explorar ações coreanas por empresa ou tema e comparar gráficos e indicadores.",
    "韓国株を銘柄やテーマで探し、チャートや指標を比較する提供終了サービスです。",
    "कोरियाई शेयरों को कंपनी या थीम से खोजने और चार्ट व संकेतक तुलना करने वाली बंद सेवा।",
    "Ein eingestellter Dienst zum Suchen koreanischer Aktien nach Unternehmen oder Thema und zum Vergleichen von Charts und Indikatoren."
  ],
  "Epic·Task·Subtask를 트리와 맵으로 펼쳐 보고, 업무 사이의 연결 관계를 살펴보세요. 선택한 이슈의 설명과 댓글을 확인하고 Jira 원문으로 바로 이동할 수 있습니다.": [
    "A discontinued Jira app for viewing Epic, Task and Subtask relationships in a tree or map, reading issue details and comments, and opening the original issue.",
    "App Jira encerrado que mostrava relações entre Epic, Task e Subtask em árvore ou mapa, com detalhes, comentários e acesso à issue original.",
    "Epic・Task・Subtaskの関係をツリーやマップで表示し、説明やコメントを確認して元の課題を開く、提供終了のJiraアプリです。",
    "Epic, Task और Subtask के संबंध ट्री या मैप में देखने, विवरण और टिप्पणियाँ पढ़ने तथा मूल Jira इश्यू खोलने वाला बंद ऐप।",
    "Eine eingestellte Jira-App, die Beziehungen zwischen Epic, Task und Subtask als Baum oder Karte zeigte, mit Details, Kommentaren und Link zum Originalvorgang."
  ],
  "작업 화면의 Codex Pet 캐릭터를 검색하고, 동작을 미리 확인해 패키지를 내려받던 웹 카탈로그입니다.": [
    "A former web catalog for finding Codex Pet characters, previewing their animations and downloading packages.",
    "Antigo catálogo web para encontrar personagens Codex Pet, visualizar animações e baixar pacotes.",
    "Codex Petのキャラクターを探し、動きを確認してパッケージをダウンロードできたウェブカタログです。",
    "Codex Pet किरदार खोजने, उनका एनीमेशन देखने और पैकेज डाउनलोड करने वाला पुराना वेब कैटलॉग।",
    "Ein früherer Webkatalog, in dem man Codex-Pet-Figuren suchen, ihre Animationen ansehen und Pakete herunterladen konnte."
  ],
  "디자인과 콘텐츠에 쓰는 이모티콘 세트를 둘러보고, 이미지 묶음을 내려받던 웹 갤러리입니다.": [
    "A former web gallery for browsing emoji sets for design and content and downloading image packs.",
    "Antiga galeria web para explorar conjuntos de emojis para design e conteúdo e baixar pacotes de imagens.",
    "デザインやコンテンツ向けの絵文字セットを探し、画像パックをダウンロードできたウェブギャラリーです。",
    "डिज़ाइन और सामग्री के लिए इमोजी सेट देखने और इमेज पैक डाउनलोड करने वाली पुरानी वेब गैलरी।",
    "Eine frühere Webgalerie, in der man Emoji-Sets für Design und Inhalte ansehen und Bildpakete herunterladen konnte."
  ],
  "브라우저에서 C 펌웨어와 MCU·모터 회로의 제어 흐름을 연결하는 웹 실습 도구입니다. 핀과 레지스터, H-Bridge의 신호 경로를 따라가는 임베디드 제어 환경입니다.": [
    "A web learning tool that connects C firmware with MCU and motor circuit control, letting you explore pins, registers and H-bridge signal paths.",
    "Ferramenta de prática web que conecta firmware C ao controle de MCU e circuitos de motor, com pinos, registradores e sinais da ponte H.",
    "CファームウェアとMCU・モーター回路の制御をつなぎ、ピン、レジスター、Hブリッジの信号経路を学ぶウェブ実習ツールです。",
    "C फ़र्मवेयर को MCU और मोटर सर्किट कंट्रोल से जोड़कर पिन, रजिस्टर और H-bridge के सिग्नल पथ समझने वाला वेब अभ्यास टूल।",
    "Ein Web-Lernwerkzeug, das C-Firmware mit der Steuerung von MCU- und Motorschaltungen verbindet und Pins, Register und Signalwege der H-Brücke nachvollziehbar macht."
  ],
  "카카오톡에서 내보낸 TXT의 통계와 표현, 이야기의 연결을 살펴보는 앱입니다. 분석 결과와 원문 근거를 연결하는 흐름을 개발하고 있습니다.": [
    "An app in development for exploring statistics, expressions and narrative connections in KakaoTalk TXT exports, with results linked to the original text.",
    "App em desenvolvimento para explorar estatísticas, expressões e conexões narrativas de arquivos TXT do KakaoTalk, ligando os resultados ao texto original.",
    "KakaoTalkから書き出したTXTの統計、表現、話のつながりを調べ、結果と原文を結び付ける開発中のアプリです。",
    "KakaoTalk से निकली TXT फ़ाइलों के आँकड़े, अभिव्यक्तियाँ और बातचीत के संबंध समझकर परिणाम मूल पाठ से जोड़ने वाला विकसित हो रहा ऐप।",
    "Eine App in Entwicklung, die Statistiken, Ausdrücke und Zusammenhänge in exportierten KakaoTalk-TXT-Dateien zeigt und Ergebnisse mit dem Originaltext verknüpft."
  ],
  "월급도둑": [
    "Salary Clock",
    "Relógio Salarial",
    "給料時計",
    "Salary Clock",
    "Gehaltsuhr"
  ],
  "클로 갤러리": [
    "Claw Gallery",
    "Claw Gallery",
    "Claw Gallery",
    "Claw Gallery",
    "Claw Gallery"
  ],
  "웹 게임": [
    "Browser game",
    "Jogo de navegador",
    "ブラウザゲーム",
    "ब्राउज़र गेम",
    "Browserspiel"
  ],
  "itch.io에서 플레이": [
    "Play on itch.io",
    "Jogar no itch.io",
    "itch.ioで遊ぶ",
    "itch.io पर खेलें",
    "Auf itch.io spielen"
  ],
  "출퇴근 시간을 기록하고 오늘 번 급여를 실시간으로 확인해요.": [
    "Clock in, clock out and track your earnings in real time.",
    "Registre a entrada e a saída e veja em tempo real quanto ganhou hoje.",
    "出退勤時刻を記録し、今日の稼ぎをリアルタイムで確認できます。",
    "काम शुरू और खत्म करने का समय दर्ज करें और आज की कमाई रियल टाइम में देखें।",
    "Erfasse Arbeitsbeginn und Arbeitsende und sieh in Echtzeit, was du heute verdient hast."
  ],
  "3D 집게로 인형을 뽑고, 모은 인형을 진열장에 원하는 대로 배치해요.": [
    "Use a 3D claw to pick up plush toys and arrange them in your display case.",
    "Use a garra 3D para pegar bichinhos de pelúcia e arrume sua coleção na vitrine.",
    "3Dクレーンでぬいぐるみをつかみ、集めたぬいぐるみを好きなように棚に飾れます。",
    "3D पंजे से मुलायम खिलौने उठाएँ और उन्हें अपनी पसंद से शोकेस में सजाएँ।",
    "Greife Plüschtiere mit einer 3D-Klaue und arrangiere deine Sammlung in der Vitrine."
  ],
  "글·사진·손글씨와 스티커를 한 장에 모으고 기기에 저장하는 디지털 공책이에요.": [
    "A digital notebook stored on your device for writing, photos, handwriting and stickers.",
    "Um caderno digital salvo no aparelho para textos, fotos, escrita à mão e adesivos.",
    "文字・写真・手書き・ステッカーを1ページにまとめて端末に保存できるデジタルノートです。",
    "टेक्स्ट, फोटो, हस्तलेखन और स्टिकर को एक पेज पर सहेजने वाली डिजिटल नोटबुक।",
    "Ein digitales Notizbuch für Texte, Fotos, Handschrift und Sticker, gespeichert auf deinem Gerät."
  ],
  "여백 메모 줄공책에 작은 메모지를 배치하고 형광펜과 손글씨로 강조한 예시 화면": [
    "Sample ruled notebook page in Yeobaek Memo with a compact sticky note and handwritten highlights",
    "Exemplo de página pautada no Yeobaek Memo com nota adesiva compacta e destaques à mão",
    "余白メモの罫線ノートに小さな付箋と手書きハイライトを配置した表示例",
    "Yeobaek Memo में छोटे स्टिकी नोट और हस्तलिखित हाइलाइट वाला उदाहरण पेज",
    "Beispiel einer linierten Seite in Yeobaek Memo mit kleinem Notizzettel, Textmarker und Handschrift"
  ],
  "여백 메모의 할 일·일상·일정 스티커 선택 화면": [
    "Sticker and template picker for tasks, daily logs and schedules in Yeobaek Memo",
    "Seleção de adesivos e modelos para tarefas, rotina e agenda no Yeobaek Memo",
    "余白メモのタスク・日常・予定ステッカー選択画面",
    "Yeobaek Memo में कार्य, दैनिक और शेड्यूल स्टिकर चयन स्क्रीन",
    "Auswahl von Stickern für Aufgaben, Alltag und Termine in Yeobaek Memo"
  ],
  "월급도둑의 근무 시간과 급여 예시 화면": [
    "Sample hours worked and earnings in Salary Clock",
    "Exemplo de horas trabalhadas e ganhos no Relógio Salarial",
    "給料時計の勤務時間と給与の表示例",
    "Salary Clock में काम के समय और कमाई का उदाहरण",
    "Beispiel für Arbeitszeit und Verdienst in der Gehaltsuhr"
  ],
  "클로 갤러리에서 집게로 봉제인형을 조준하는 화면": [
    "Aiming the claw at plush toys in Claw Gallery",
    "Garra apontada para os bichinhos de pelúcia no Claw Gallery",
    "Claw Galleryでぬいぐるみを狙うクレーン",
    "Claw Gallery में खिलौनों के ऊपर रखा पंजा",
    "Klaue über Plüschtieren in Claw Gallery"
  ],
  "올라잇소프트 AllrightSoft · 앱·웹 서비스·게임": [
    "AllrightSoft · Apps, web services and games",
    "AllrightSoft · Apps, serviços web e jogos",
    "AllrightSoft・アプリ、ウェブサービス、ゲーム",
    "AllrightSoft · ऐप, वेब सेवाएँ और गेम",
    "AllrightSoft · Apps, Webdienste und Spiele"
  ],
  "트레인갤러리, 유즈픽(USED PICK), 우리여정, 모리캠(MORI CAM), 미러루, 월급도둑(Clock In / Out), 클로 갤러리(Claw Gallery), 여백 메모(Yeobaek Memo), 펀치 이펙트(Punch FX), FitRoom의 주요 기능과 화면을 확인하세요.": [
    "Explore Train Gallery, USED PICK, Our Journey, MORI CAM, Mirroru, Salary Clock, Claw Gallery, Yeobaek Memo, Punch FX and FitRoom by AllrightSoft.",
    "Conheça Train Gallery, USED PICK, Nossa Jornada, MORI CAM, Mirroru, Relógio Salarial, Claw Gallery, Yeobaek Memo, Punch FX e FitRoom da AllrightSoft.",
    "AllrightSoftのTrain Gallery、USED PICK、私たちの旅日記、モリカム、ミラール、給料時計、Claw Gallery、余白メモ、Punch FX、FitRoomの機能と画面をご覧ください。",
    "AllrightSoft के Train Gallery, USED PICK, हमारा सफ़र, मोरी कैम, मिररू, Salary Clock, Claw Gallery, Yeobaek Memo, Punch FX और FitRoom देखें।",
    "Entdecke Train Gallery, USED PICK, Unsere Reise, MORI CAM, Mirroru, Gehaltsuhr, Claw Gallery, Yeobaek Memo, Punch FX und FitRoom von AllrightSoft."
  ],
  "여백 메모로 공책과 메모지를 꾸미고, 월급도둑과 클로 갤러리 등 AllrightSoft의 앱과 웹 서비스를 한곳에서 만나보세요.": [
    "Write and decorate notebooks in Yeobaek Memo, and explore Salary Clock, Claw Gallery and more by AllrightSoft.",
    "Escreva e decore cadernos no Yeobaek Memo e conheça Relógio Salarial, Claw Gallery e outros apps da AllrightSoft.",
    "余白メモでノートと付箋を彩り、給料時計やClaw GalleryなどAllrightSoftのアプリとサービスをご覧ください。",
    "Yeobaek Memo में नोटबुक सजाएँ और AllrightSoft के अन्य ऐप व वेब सेवाएँ देखें।",
    "Gestalte Notizbücher in Yeobaek Memo und entdecke Gehaltsuhr, Claw Gallery und weitere Apps und Webdienste von AllrightSoft."
  ],
  "트레인갤러리 운동 기록 화면": [
    "Train Gallery workout calendar",
    "Calendário de treinos do Train Gallery",
    "Train Galleryの運動記録画面",
    "Train Gallery का कसरत कैलेंडर",
    "Trainingskalender von Train Gallery"
  ],
  "만드는 몽상가": [
    "Making Dreamer",
    "Making Dreamer",
    "Making Dreamer",
    "Making Dreamer",
    "Making Dreamer"
  ],
  "만드는 몽상가 · 앱·웹 서비스·게임": [
    "Making Dreamer · Apps, web services and games",
    "Making Dreamer · Apps, serviços web e jogos",
    "Making Dreamer・アプリ、ウェブサービス、ゲーム",
    "Making Dreamer · ऐप, वेब सेवाएँ और गेम",
    "Making Dreamer · Apps, Webdienste und Spiele"
  ],
  "우리여정, 미러루, 여백 메모, 월급도둑, 모리캠, 트레인갤러리, 유즈픽, 펀치 이펙트, FitRoom의 Google Play 링크와 유즈픽·FitRoom 웹, 클로 갤러리 itch.io 게임을 한곳에 모았어요.": [
    "Find Our Journey, Mirroru, Yeobaek Memo, Salary Clock, MORI CAM, Train Gallery, USED PICK, Punch FX and FitRoom on Google Play. Open USED PICK or FitRoom on the web or play Claw Gallery on itch.io.",
    "Encontre Nossa Jornada, Mirroru, Yeobaek Memo, Relógio Salarial, MORI CAM, Train Gallery, USED PICK, Punch FX e FitRoom no Google Play. Acesse o site do USED PICK ou do FitRoom ou jogue Claw Gallery no itch.io.",
    "私たちの旅日記、ミラール、余白メモ、給料時計、モリカム、Train Gallery、USED PICK、Punch FX、FitRoomのGoogle Playリンクと、USED PICKとFitRoomのウェブ版、itch.ioのClaw Galleryをまとめました。",
    "Google Play पर हमारा सफ़र, मिररू, Yeobaek Memo, Salary Clock, मोरी कैम, Train Gallery, USED PICK, Punch FX और FitRoom पाएँ। वेब पर USED PICK या FitRoom खोलें या itch.io पर Claw Gallery खेलें।",
    "Hier findest du Unsere Reise, Mirroru, Yeobaek Memo, Gehaltsuhr, MORI CAM, Train Gallery, USED PICK, Punch FX und FitRoom bei Google Play, USED PICK und FitRoom im Web sowie Claw Gallery auf itch.io."
  ],
  "여백 메모·월급도둑은 Google Play에서, 클로 갤러리는 itch.io에서 만나보세요.": [
    "Get Yeobaek Memo and Salary Clock on Google Play, and play Claw Gallery on itch.io.",
    "Baixe Yeobaek Memo e Relógio Salarial no Google Play e jogue Claw Gallery no itch.io.",
    "余白メモと給料時計はGoogle Playで、Claw Galleryはitch.ioでお楽しみください。",
    "Google Play पर Yeobaek Memo व Salary Clock पाएँ और itch.io पर Claw Gallery खेलें।",
    "Yeobaek Memo und Gehaltsuhr gibt es bei Google Play, Claw Gallery auf itch.io."
  ],
  "직접 만든 앱과 웹 서비스, 게임을 만나보세요.": [
    "Explore my apps, web services and games.",
    "Conheça meus apps, serviços web e jogos.",
    "私が作ったアプリ、ウェブサービス、ゲームをご覧ください。",
    "मेरे बनाए ऐप, वेब सेवाएँ और गेम देखें।",
    "Entdecke meine Apps, Webdienste und Spiele."
  ],
  "현재 운영 중인 앱·웹 서비스·게임": [
    "Available apps, web services and games",
    "Apps, serviços web e jogos disponíveis",
    "提供中のアプリ、ウェブサービス、ゲーム",
    "उपलब्ध ऐप, वेब सेवाएँ और गेम",
    "Verfügbare Apps, Webdienste und Spiele"
  ],
  "웹 바로가기": [
    "Open website",
    "Abrir site",
    "ウェブを開く",
    "वेबसाइट खोलें",
    "Website öffnen"
  ],
  "만드는 몽상가 SNS": [
    "Making Dreamer social accounts",
    "Redes sociais de Making Dreamer",
    "Making DreamerのSNS",
    "Making Dreamer सोशल खाते",
    "Making Dreamer in sozialen Netzwerken"
  ],
  "펀치 이펙트": ["Punch FX", "Punch FX", "Punch FX", "Punch FX", "Punch FX"],
  "혼자 하는 복싱 영상에서 펀치를 찾아 타격 효과와 효과음을 입혀요.": ["Finds the punches in your solo boxing videos and adds hit effects and sounds.", "Encontra os socos nos seus vídeos de boxe solo e adiciona efeitos e sons de impacto.", "一人で練習したボクシング動画からパンチを見つけ、ヒットエフェクトと効果音を付けます。", "अकेले बॉक्सिंग अभ्यास के वीडियो में पंच ढूँढकर हिट इफ़ेक्ट और आवाज़ जोड़ता है।", "Findet die Schläge in deinen Solo-Boxvideos und fügt Treffereffekte und Sounds hinzu."],
  "헬스장·PT 센터의 강사와 회원이 PT 횟수, 출석, 채팅, 식단, 인바디 기록을 함께 써요.": ["Gym and PT coaches and members share session counts, check-ins, chat, meals and body-composition records.", "Instrutores e alunos de academia compartilham sessões, presença, chat, refeições e composição corporal.", "ジムやPTのトレーナーと会員が、残り回数、出席、チャット、食事、体組成の記録を共有します。", "जिम और PT कोच व सदस्य सेशन, हाज़िरी, चैट, भोजन और बॉडी रिकॉर्ड साझा करते हैं।", "Trainer und Mitglieder von Fitnessstudios teilen Trainingskontingent, Anwesenheit, Chat, Mahlzeiten und Körperwerte."],
  "펀치 이펙트에서 펀치에 폭발 효과를 입힌 화면. 인물은 AI로 만든 가상 인물": ["Explosion effect on a punch in Punch FX (AI-generated person)", "Efeito de explosão em um soco no Punch FX (pessoa gerada por IA)", "Punch FXでパンチに爆発エフェクトを付けた画面（人物はAI生成）", "Punch FX में पंच पर विस्फोट इफ़ेक्ट (AI से बना व्यक्ति)", "Explosionseffekt auf einem Schlag in Punch FX (KI-generierte Person)"],
  "펀치 이펙트에서 만화 스타일로 바꾼 화면. 인물은 AI로 만든 가상 인물": ["Comic style in Punch FX (AI-generated person)", "Estilo de quadrinhos no Punch FX (pessoa gerada por IA)", "Punch FXで漫画風にした画面（人物はAI生成）", "Punch FX में कॉमिक स्टाइल (AI से बना व्यक्ति)", "Comic-Stil in Punch FX (KI-generierte Person)"],
  "FitRoom의 부위별 근육·체지방과 인바디 표준 범위 예시 화면": ["Sample muscle, body fat and standard ranges by body part in FitRoom", "Exemplo de músculo, gordura e faixas padrão por parte do corpo no FitRoom", "FitRoomの部位別筋肉・体脂肪と標準範囲のサンプル画面", "FitRoom में शरीर के हिस्सों की मांसपेशी, फ़ैट और मानक सीमा का नमूना", "Beispiel für Muskel- und Fettwerte nach Körperbereich mit Standardbereichen in FitRoom"],
  "FitRoom 강사의 회원 목록 예시 화면": ["Sample member list for a coach in FitRoom", "Exemplo da lista de alunos do instrutor no FitRoom", "FitRoomのトレーナー向け会員一覧のサンプル画面", "FitRoom में कोच की सदस्य सूची का नमूना", "Beispiel der Mitgliederliste für Trainer in FitRoom"],
  "문의 및 기능 제안": [
    "Contact and feature requests",
    "Contato e sugestões",
    "お問い合わせ・機能のご提案",
    "संपर्क और सुविधा सुझाव",
    "Kontakt und Funktionswünsche"
  ],
  "Train Gallery 실제 운동 달력 화면": ["Workout calendar in Train Gallery", "Calendário de treinos no Train Gallery", "Train Galleryの運動カレンダー画面", "Train Gallery का वर्कआउट कैलेंडर", "Trainingskalender in Train Gallery"],
  "Train Gallery 실제 브이로그 타임라인·자막·스티커 편집 화면": ["Vlog timeline, caption and sticker editor in Train Gallery", "Edição de vlog com linha do tempo, legendas e figurinhas no Train Gallery", "Train GalleryのVlogタイムライン・字幕・ステッカー編集画面", "Train Gallery में व्लॉग टाइमलाइन, कैप्शन और स्टिकर एडिटर", "Vlog-Editor mit Zeitleiste, Untertiteln und Stickern in Train Gallery"],
  "USED PICK의 Intel Core i5-12400F 현재 매물·표시 가격 비교 화면": ["Current listings and asking prices for the Intel Core i5-12400F in USED PICK", "Anúncios atuais e preços pedidos do Intel Core i5-12400F no USED PICK", "USED PICKでIntel Core i5-12400Fの現在の出品と表示価格を比較する画面", "USED PICK में Intel Core i5-12400F की मौजूदा लिस्टिंग और माँगी गई कीमतें", "Aktuelle Angebote und Preise für den Intel Core i5-12400F in USED PICK"],
  "USED PICK Android의 픽이 캐릭터와 실제 검색 화면을 사용한 스토어 소개 이미지": ["Store image of USED PICK for Android with the Picky character and the search screen", "Imagem da loja do USED PICK para Android com a personagem Picky e a tela de busca", "キャラクターのPickyと検索画面を使ったUSED PICK Android版のストア紹介画像", "Picky किरदार और खोज स्क्रीन वाली USED PICK Android की स्टोर तस्वीर", "Store-Bild von USED PICK für Android mit der Figur Picky und dem Suchbildschirm"],
  "USED PICK 실제 Android TWA 검색 화면을 사용한 기능 소개 이미지": ["Feature image showing the search screen of USED PICK for Android", "Imagem de recursos com a tela de busca do USED PICK para Android", "USED PICK Android版の検索画面を使った機能紹介画像", "USED PICK Android की खोज स्क्रीन दिखाने वाली तस्वीर", "Funktionsbild mit dem Suchbildschirm von USED PICK für Android"],
  "우리여정 사진 일기와 추억 지도 소개. 합성 샘플 기록을 사용한 홍보 이미지.": ["Photo diary and memory map in Our Journey. Promotional image with made-up sample entries.", "Diário de fotos e mapa de memórias do Nossa Jornada. Imagem promocional com registros fictícios.", "私たちの旅日記の写真日記と思い出マップ。架空のサンプル記録を使った宣伝画像。", "हमारा सफ़र की फ़ोटो डायरी और यादों का नक्शा। बनावटी नमूना रिकॉर्ड वाली प्रचार तस्वीर।", "Fototagebuch und Erinnerungskarte in Unsere Reise. Werbebild mit erfundenen Beispieleinträgen."],
  "MORI CAM 실제 카메라 UI. 레몬과 파란 화병 샘플 미리보기.": ["Camera screen in MORI CAM with a sample preview of lemons and a blue vase", "Tela da câmera do MORI CAM com prévia de exemplo de limões e um vaso azul", "モリカムのカメラ画面。レモンと青い花瓶のサンプルプレビュー", "मोरी कैम की कैमरा स्क्रीन, नींबू और नीले फूलदान का नमूना प्रीव्यू", "Kamerabildschirm von MORI CAM mit Beispielvorschau: Zitronen und blaue Vase"],
  "MORI CAM 실제 네컷 사진 저장·공유 UI. 인물 사진이 아닌 샘플 이미지.": ["Saving and sharing a photo booth strip in MORI CAM, shown with sample images without people", "Salvar e compartilhar uma tira de quatro fotos no MORI CAM, com imagens de exemplo sem pessoas", "モリカムの4コマ写真の保存・共有画面。人物写真ではないサンプル画像", "मोरी कैम में चार फ़ोटो की स्ट्रिप सहेजने और शेयर करने की स्क्रीन, बिना लोगों वाली नमूना तस्वीरें", "Speichern und Teilen eines Fotostreifens in MORI CAM mit Beispielbildern ohne Personen"],
  "미러루 눈썹 위아래 비교 화면을 보여주는 익명 도식": ["Anonymous illustration comparing eyebrows one above the other in Mirroru", "Ilustração anônima comparando as sobrancelhas uma acima da outra no Mirroru", "ミラールで眉を上下に並べて比較する画面の匿名イラスト", "मिररू में भौहों की ऊपर-नीचे तुलना दिखाने वाला बिना पहचान का चित्र", "Anonyme Darstellung: Augenbrauen übereinander vergleichen in Mirroru"],
  "K Stock 실제 LG전자 상세 차트와 이동평균선·거래량·공시일 화면": ["LG Electronics chart in K Stock with moving averages, volume and disclosure dates", "Gráfico da LG Electronics no K Stock com médias móveis, volume e datas de divulgação", "K StockのLG電子の詳細チャート。移動平均線・出来高・開示日の画面", "K Stock में LG Electronics का चार्ट: मूविंग एवरेज, वॉल्यूम और प्रकटीकरण की तारीखें", "Chart von LG Electronics in K Stock mit gleitenden Durchschnitten, Volumen und Meldeterminen"],
  "Jira 예시 프로젝트의 이슈 트리와 관계 맵": ["Issue tree and relationship map of a sample Jira project", "Árvore de issues e mapa de relações de um projeto Jira de exemplo", "Jiraサンプルプロジェクトの課題ツリーと関係マップ", "नमूना Jira प्रोजेक्ट का इश्यू ट्री और संबंध मैप", "Vorgangsbaum und Beziehungskarte eines Jira-Beispielprojekts"],
  "COTEEPET의 캐릭터 검색과 동작 미리보기 카탈로그": ["Character search and animation previews in the COTEEPET catalog", "Busca de personagens e prévia de animações no catálogo COTEEPET", "COTEEPETのキャラクター検索と動きのプレビューカタログ", "COTEEPET कैटलॉग में किरदार खोज और एनीमेशन प्रीव्यू", "Figurensuche und Animationsvorschau im Katalog von COTEEPET"],
  "EMOTOWN의 이모티콘 세트 검색과 갤러리": ["Emoji set search and gallery in EMOTOWN", "Busca e galeria de conjuntos de emojis no EMOTOWN", "EMOTOWNの絵文字セット検索とギャラリー", "EMOTOWN में इमोजी सेट की खोज और गैलरी", "Suche und Galerie für Emoji-Sets in EMOTOWN"],
  "Virtual MCU의 모터 회로와 MCU 핀·레지스터 탐색 화면": ["Motor circuit, MCU pins and registers in Virtual MCU", "Circuito de motor, pinos e registradores da MCU no Virtual MCU", "Virtual MCUのモーター回路とMCUのピン・レジスターを調べる画面", "Virtual MCU में मोटर सर्किट, MCU पिन और रजिस्टर", "Motorschaltung, MCU-Pins und Register in Virtual MCU"],
  "실제 개인 대화 대신 가상 대화로 구성한 통계·대화 연결 예시": ["Example of statistics and linked messages made with a fictional conversation", "Exemplo de estatísticas e conexões feito com uma conversa fictícia", "実際の個人の会話ではなく、架空の会話で作った統計と会話のつながりの例", "असली निजी बातचीत के बजाय काल्पनिक बातचीत से बना आँकड़ों और संबंधों का उदाहरण", "Beispiel für Statistik und Gesprächsverknüpfungen mit einem erfundenen Gespräch"]
};
  const key = 'allrightsoft-language-v1';
  function match(tag) {
    const value = String(tag || '').toLowerCase().replaceAll('_','-');
    const lang = value.split('-')[0];
    if (lang === 'ko') return 'ko-KR';
    if (lang === 'en') return value === 'en-in' ? 'en-IN' : 'en-US';
    if (lang === 'pt') return 'pt-BR';
    if (lang === 'ja') return 'ja-JP';
    if (lang === 'hi') return 'hi-IN';
    if (lang === 'de') return 'de-DE';
    return null;
  }
  let choice = 'system';
  try { const saved = localStorage.getItem(key); if (saved === 'system' || locales.includes(saved)) choice = saved; } catch (_) {}
  const url = new URL(location.href);
  const requested = match(url.searchParams.get('lang'));
  if (requested) choice = requested;
  const locale = choice === 'system' ? (Array.from(navigator.languages?.length ? navigator.languages : [navigator.language]).map(match).find(Boolean) || 'en-US') : choice;
  const index = locale.startsWith('en') ? 0 : locale === 'pt-BR' ? 1 : locale === 'ja-JP' ? 2 : locale === 'hi-IN' ? 3 : 4;
  function t(value) {
    if (!value) return value;
    if (locale === 'ko-KR') return value === 'MORI CAM' ? '모리캠' : value;
    return translations[value]?.[index] || value;
  }
  function storeHref(value) {
    if (!value) return value;
    const link = new URL(value, location.href);
    if (link.origin === 'https://play.google.com' && link.pathname === '/store/apps/details') {
      link.searchParams.delete('gl');
      link.searchParams.set('hl', locale);
    }
    return link.href;
  }
  function product(value) {
    const localized = {...value, name:t(value.name), description:t(value.description), kind:t(value.kind), note:t(value.note), linkLabel:t(value.linkLabel)};
    localized.url = value.url ? storeHref(value.url) : value.url;
    if (value.secondary) localized.secondary = {url:value.secondary.url, label:t(value.secondary.label)};
    return localized;
  }
  window.SiteI18n = Object.freeze({locale,t,product,storeHref});
  document.documentElement.lang = locale;
  document.title = t(document.title);
  for (const node of document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[property="og:image:alt"]')) node.content = t(node.content);
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content',locale.replace('-','_'));
  const walk = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement?.closest('script,style,select,textarea,code')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
  const nodes = []; while(walk.nextNode()) nodes.push(walk.currentNode);
  for(const node of nodes) { const original=node.textContent, value=original.trim(); if(value) node.textContent=original.replace(value,t(value)); }
  for(const node of document.querySelectorAll('[aria-label]')) node.setAttribute('aria-label',t(node.getAttribute('aria-label')));
  for(const anchor of document.querySelectorAll('a[href^="https://play.google.com/store/apps/details"]')) anchor.href=storeHref(anchor.href);
  for(const card of document.querySelectorAll('.service[data-product]')) {
    const name=card.querySelector('h2')?.textContent || '';
    for(const link of card.querySelectorAll('.action')) link.setAttribute('aria-label',name+' '+link.querySelector('span')?.textContent);
  }
  const header=document.querySelector('.header,.hero');
  if(header) {
    const label=document.createElement('label');label.className='site-language';
    const caption=document.createElement('span');caption.className='locale-control-label';caption.textContent=t('언어');
    const select=document.createElement('select');select.setAttribute('aria-label',t('언어'));
    [['system',t('기기 언어')],...locales.map((value,i)=>[value,names[i]])].forEach(([value,name])=>{const option=document.createElement('option');option.value=value;option.textContent=name;select.append(option);});
    select.value=choice;
    select.addEventListener('change',()=>{try{localStorage.setItem(key,select.value);}catch(_){}const nextUrl=new URL(location.href);if(select.value==='system')nextUrl.searchParams.delete('lang');else nextUrl.searchParams.set('lang',select.value);location.replace(nextUrl.href);});
    label.append(caption,select);header.append(label);
  }
}());
