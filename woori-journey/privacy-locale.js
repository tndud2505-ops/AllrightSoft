(() => {
  "use strict";

  // Standalone public asset: no app imports, user records, or network requests.
  const storageKey = "woori-journey-ui-language-v1";
  const supported = ["system", "ko-KR", "en-US", "en-IN", "pt-BR", "ja-JP", "hi-IN", "de-DE"];
  const english = {
    pageTitle: "Privacy Policy · Our Journey",
    brand: "Our Journey",
    languageLabel: "Language",
    languageAria: "Privacy policy language",
    systemLanguage: "Device language",
    heading: "Privacy Policy",
    effective: "Effective December 14, 2026 · Operator: 올라잇소프트",
    intro: "Our Journey is a service for keeping diaries and photos together in invite-only spaces for families and couples.",
    collectionHeading: "Information we collect and why",
    accountData: "Account identifiers, display names, sign-in methods, and linked email addresses are used for sign-in, account recovery, and access checks. An email address is not required for Kakao sign-in. Using Quick Start creates a device account identifier.",
    spaceData: "Family-space membership, invitation information, and anniversaries are used to set up the shared space and home screen.",
    diaryData: "The titles, text, dates, place names, photo captions, and daily statuses you enter, the photos and profile photos you select, and file names are used to save, view, and export records. Diary photos are stored as files converted by the app.",
    locationData: "The latitude and longitude you select for a place are optional. If you grant location permission on your device or browser, you can check your current location while choosing a place. The app does not continuously track your location after you close it.",
    searchData: "Record search terms are used to search records, and place search terms are used to search places. Connection information, such as IP addresses, may be sent to service providers during server connections and security processing.",
    storageHeading: "Storage and shared access",
    storageData: "Accounts and records are processed through Supabase authentication, databases, and private storage. App screens are served through Cloudflare. Internet transmissions use HTTPS. This is not an end-to-end encrypted service that prevents server operators from reading the content.",
    sharingData: "Members of the same space can view shared records. Editing and deleting records are subject to author permissions. Photos are displayed using temporary URLs after access permissions are checked. The app does not provide a feature for making diaries or photos publicly available to an unrestricted audience.",
    providerData: "Service providers process information to operate the service. We do not sell diaries, photos or places, and we do not send them to advertising services.",
    adsData: "The Android app occasionally shows a Google AdMob full-screen ad after you have saved several entries. Google may process the advertising ID, device and app information, approximate location derived from the IP address, and ad views and clicks to deliver and measure ads and prevent fraud, and, depending on local law and your consent, to personalize ads. You can reset or delete the advertising ID in your device settings, and where consent is required you can change your choice under Ad privacy settings in MY. The web version does not show ads.",
    mapHeading: "Maps and external services",
    mapData: "The map and place picker use OpenFreeMap map tiles and fonts. Map requests include your IP address and the displayed area. If loading fails, OpenStreetMap tiles are used and the app origin is sent. Providers may process connection information such as browser details.",
    mapSearchData: "Place searches pass through Our Journey's server when you run a search. The app searches the public Korean index locally. Overseas searches and Korean fallback searches send the search terms, display language, and service identification to OpenStreetMap's Nominatim. Requests originate from the relay server; connection providers such as Cloudflare may process IP addresses and security metadata. User identifiers, authentication credentials, diary text, photos, and your device's current location are not automatically added. Kakao Local uses the same server route only after free-use eligibility has been confirmed and the integration enabled.",
    mapRetentionData: "To reduce repeated requests, OSM search responses are cached on the server for up to 24 hours, with at most 500 entries. Kakao search responses are displayed only in memory during the lookup and are not permanently saved as new diary locations. Eligible public-data or OSM locations you select, and locations you specify independently, are kept with the diary.",
    kakaoData: "When you connect a Kakao account, authentication takes place through Kakao's sign-in screen. Our Journey does not receive your Kakao password. Each provider's privacy policy also applies to processing by external services.",
    kakaoName: "Kakao",
    retentionHeading: "Retention and deletion",
    retentionData: "Your account and the records you create are retained while you use the service. Records in the trash are kept for recovery and are included in the scope of account deletion requests. When you request account deletion, the operator verifies your identity, deletes the account, the records, photos, and statuses you personally created, and the recovery and invitation information linked to the account, then informs you of the result.",
    retentionLimits: "Records created by other members and copies already downloaded by others are not deleted. Security logs and recovery copies held by storage and service providers may not disappear immediately, depending on their processing methods and retention policies. If separate retention is needed, we will explain what is retained, why, and for how long.",
    deletionHeading: "Request account and data deletion",
    deletionInstructions: ["Select ‘Request account deletion’ in MY in the app, or use the ", " without installing the app. Deletion requests are currently received through the support email address; deletion is not automatic or immediate."],
    deletionPage: "account deletion request page",
    deletionEmail: "Request deletion at tndud2503@gmail.com",
    deletionDetails: "Please provide your sign-in method, the name shown in the app, and your account email address if you have one. We will reply with any additional identity verification steps and the scope of processing. Do not email passwords, recovery codes, actual diary entries, or photos. Export any records you need from the app before deletion.",
    contactHeading: "Contact and policy changes",
    contactData: ["You can request access to, correction of, or deletion of personal information, or ask service questions, by contacting the operator, 올라잇소프트, at ", ". If this policy changes, we will update the effective date and content on this page and announce significant changes in the app as well."],
    returnToApp: "Return to app",
    requestDeletion: "Request account deletion",
  };
  const translations = {
    "en-US": english,
    "en-IN": english,
    "de-DE": {
      pageTitle: "Datenschutzerklärung · Unsere Reise",
      brand: "Unsere Reise",
      languageLabel: "Sprache",
      languageAria: "Sprache der Datenschutzerklärung",
      systemLanguage: "Gerätesprache",
      heading: "Datenschutzerklärung",
      effective: "Gültig ab 14. Dezember 2026 · Betreiber: 올라잇소프트",
      intro: "Unsere Reise ist ein Dienst, mit dem Familien und Paare ihr Tagebuch und ihre Fotos in einem Raum aufbewahren, den man nur mit Einladung betritt.",
      collectionHeading: "Welche Daten wir erheben und wozu",
      accountData: "Kontokennungen, Anzeigenamen, Anmeldeart und verknüpfte E-Mail-Adressen nutzen wir für die Anmeldung, die Kontowiederherstellung und die Zugriffsprüfung. Für die Anmeldung mit Kakao ist keine E-Mail-Adresse nötig. Beim Schnellstart wird eine Kontokennung für das Gerät erstellt.",
      spaceData: "Mitgliedschaften im Familienraum, Einladungen und Jahrestage nutzen wir, um den gemeinsamen Raum und den Startbildschirm einzurichten.",
      diaryData: "Titel, Texte, Daten, Ortsnamen, Bildunterschriften und Tagesstatus, die du eingibst, ausgewählte Fotos und Profilfotos sowie Dateinamen nutzen wir zum Speichern, Anzeigen und Exportieren deiner Einträge. Fotos werden als von der App umgewandelte Dateien gespeichert.",
      locationData: "Breiten- und Längengrad eines Ortes anzugeben ist freiwillig. Wenn du dem Gerät oder Browser die Standortfreigabe erteilst, kannst du beim Auswählen eines Ortes deinen aktuellen Standort sehen. Nach dem Schließen der App wird dein Standort nicht weiter verfolgt.",
      searchData: "Suchbegriffe nutzen wir für die Suche in deinen Einträgen und für die Ortssuche. Verbindungsdaten wie IP-Adressen können bei Serververbindungen und Sicherheitsprüfungen an Dienstanbieter übermittelt werden.",
      storageHeading: "Speicherung und gemeinsamer Zugriff",
      storageData: "Konten und Einträge werden über Authentifizierung, Datenbanken und privaten Speicher von Supabase verarbeitet, die App-Seiten über Cloudflare bereitgestellt. Die Übertragung erfolgt per HTTPS. Es handelt sich nicht um eine Ende-zu-Ende-Verschlüsselung, bei der auch die Serverbetreiber die Inhalte nicht lesen könnten.",
      sharingData: "Mitglieder desselben Raums können geteilte Einträge sehen. Bearbeiten und Löschen richtet sich nach den Rechten der Verfasser. Fotos werden nach einer Zugriffsprüfung über zeitlich begrenzte Adressen angezeigt. Die App bietet keine Funktion, Tagebücher oder Fotos öffentlich zugänglich zu machen.",
      providerData: "Dienstanbieter verarbeiten Daten, um den Dienst zu betreiben. Wir verkaufen keine Tagebücher, Fotos oder Orte und geben sie nicht an Werbedienste weiter.",
      adsData: "Die Android-App zeigt nach einigen gespeicherten Einträgen gelegentlich eine bildschirmfüllende Anzeige von Google AdMob. Google kann dabei die Werbe-ID, Geräte- und App-Informationen, den ungefähren Standort anhand der IP-Adresse sowie Anzeigenaufrufe und -klicks verarbeiten, um Anzeigen auszuliefern, zu messen und Betrug zu verhindern und – je nach Gesetz und Einwilligung – zu personalisieren. Die Werbe-ID kannst du in den Geräteeinstellungen zurücksetzen oder löschen. Wo eine Einwilligung nötig ist, änderst du deine Wahl in MY unter „Datenschutzeinstellungen für Werbung“. Die Webversion zeigt keine Anzeigen.",
      mapHeading: "Karten und externe Dienste",
      mapData: "Karte und Ortsauswahl nutzen Kartenkacheln und Schriften von OpenFreeMap. Kartenanfragen enthalten deine IP-Adresse und den angezeigten Ausschnitt. Wenn das Laden fehlschlägt, werden Kacheln von OpenStreetMap verwendet und die Herkunft der App übermittelt. Anbieter können Verbindungsdaten wie Browserinformationen verarbeiten.",
      mapSearchData: "Wenn du eine Ortssuche startest, läuft sie über den Server von Unsere Reise. Den öffentlichen Ortsindex für Korea durchsucht die App selbst. Suchen im Ausland und Ersatzsuchen in Korea senden Suchbegriff, Anzeigesprache und Dienstkennung an Nominatim von OpenStreetMap. Die Anfragen gehen vom Vermittlungsserver aus; Verbindungsanbieter wie Cloudflare können IP-Adressen und Sicherheitsmetadaten verarbeiten. Nutzerkennungen, Anmeldedaten, Tagebuchtexte, Fotos oder der aktuelle Standort deines Geräts werden nicht automatisch mitgesendet. Kakao Local wird nur dann über denselben Serverweg genutzt, wenn die kostenlose Nutzung bestätigt und die Anbindung aktiviert wurde.",
      mapRetentionData: "Um wiederholte Anfragen zu vermeiden, speichert der Server Antworten der OSM-Suche bis zu 24 Stunden lang, höchstens 500 Einträge. Antworten der Kakao-Suche werden nur während der Suche im Arbeitsspeicher angezeigt und nicht dauerhaft als neue Tagebuchorte gespeichert. Von dir gewählte, zulässige Orte aus öffentlichen Daten oder OSM und selbst festgelegte Positionen werden mit dem Tagebuch gespeichert.",
      kakaoData: "Wenn du ein Kakao-Konto verknüpfst, meldest du dich über den Anmeldebildschirm von Kakao an. Unsere Reise erhält dein Kakao-Passwort nicht. Für die Verarbeitung durch externe Dienste gelten zusätzlich deren Datenschutzerklärungen.",
      kakaoName: "Kakao",
      retentionHeading: "Aufbewahrung und Löschung",
      retentionData: "Dein Konto und deine Einträge werden aufbewahrt, solange du den Dienst nutzt. Einträge im Papierkorb bleiben zur Wiederherstellung erhalten und sind von einem Antrag auf Kontolöschung mit erfasst. Nach einem solchen Antrag prüft der Betreiber deine Identität, löscht das Konto, deine selbst erstellten Einträge, Fotos und Statusangaben sowie die mit dem Konto verknüpften Wiederherstellungs- und Einladungsdaten und informiert dich über das Ergebnis.",
      retentionLimits: "Einträge anderer Mitglieder und Kopien, die andere bereits heruntergeladen haben, werden nicht gelöscht. Sicherheitsprotokolle und Wiederherstellungskopien bei Speicher- und Dienstanbietern verschwinden je nach Verfahren und Aufbewahrungsregeln möglicherweise nicht sofort. Falls eine gesonderte Aufbewahrung nötig ist, erklären wir, was, warum und wie lange.",
      deletionHeading: "Löschung von Konto und Daten beantragen",
      deletionInstructions: ["Wähle in der App unter MY „Kontolöschung beantragen“ oder nutze ohne Installation die ", ". Anträge nehmen wir derzeit per Support-E-Mail entgegen; die Löschung erfolgt nicht automatisch oder sofort."],
      deletionPage: "Seite zur Kontolöschung",
      deletionEmail: "Löschung bei tndud2503@gmail.com beantragen",
      deletionDetails: "Bitte nenne uns deine Anmeldeart, den in der App angezeigten Namen und, falls vorhanden, die E-Mail-Adresse deines Kontos. Wir antworten mit weiteren Schritten zur Identitätsprüfung und dem Umfang der Bearbeitung. Schick keine Passwörter, Wiederherstellungscodes, echten Tagebucheinträge oder Fotos per E-Mail. Exportiere benötigte Einträge vor der Löschung aus der App.",
      contactHeading: "Kontakt und Änderungen",
      contactData: ["Auskunft, Berichtigung oder Löschung personenbezogener Daten und Fragen zum Dienst kannst du beim Betreiber 올라잇소프트 unter ", " anfragen. Ändert sich diese Erklärung, aktualisieren wir Datum und Inhalt auf dieser Seite und weisen in der App auf wichtige Änderungen hin."],
      returnToApp: "Zurück zur App",
      requestDeletion: "Kontolöschung beantragen",
    },
    "pt-BR": {
      pageTitle: "Política de Privacidade · Nossa Jornada",
      brand: "Nossa Jornada",
      languageLabel: "Idioma",
      languageAria: "Idioma da política de privacidade",
      systemLanguage: "Idioma do dispositivo",
      heading: "Política de Privacidade",
      effective: "Vigência: 14 de dezembro de 2026 · Operador: 올라잇소프트",
      intro: "Nossa Jornada é um serviço para guardar diários e fotos em conjunto, em espaços para famílias e casais acessíveis por convite.",
      collectionHeading: "Informações coletadas e suas finalidades",
      accountData: "Identificadores de conta, nomes de exibição, métodos de login e endereços de e-mail vinculados são usados para login, recuperação de conta e verificação de permissões de acesso. O login com Kakao não exige um endereço de e-mail. Ao usar o início rápido, é criado um identificador de conta do dispositivo.",
      spaceData: "A participação no espaço familiar, as informações de convite e as datas comemorativas são usadas para organizar o espaço compartilhado e a tela inicial.",
      diaryData: "Os títulos, textos, datas, nomes de lugares, legendas de fotos e estados do dia que você informa, as fotos e fotos de perfil que seleciona e os nomes de arquivos são usados para salvar, consultar e exportar registros. As fotos do diário são armazenadas como arquivos convertidos pelo aplicativo.",
      locationData: "A latitude e a longitude selecionadas para um lugar são opcionais. Se você conceder permissão de localização no dispositivo ou navegador, poderá consultar sua localização atual ao escolher um lugar. O aplicativo não rastreia sua localização continuamente depois de ser fechado.",
      searchData: "Os termos de busca de registros são usados para pesquisar registros, e os termos de busca de lugares, para pesquisar lugares. Informações de conexão, como o endereço IP, podem ser enviadas aos prestadores de serviço durante a conexão com o servidor e o processamento de segurança.",
      storageHeading: "Armazenamento e acesso compartilhado",
      storageData: "Contas e registros são processados pelos serviços de autenticação, banco de dados e armazenamento privado do Supabase. As telas do aplicativo são fornecidas pela Cloudflare. As transmissões pela internet usam HTTPS. Este não é um serviço com criptografia de ponta a ponta que impeça os operadores do servidor de ler o conteúdo.",
      sharingData: "Membros do mesmo espaço podem visualizar os registros compartilhados. A edição e a exclusão de registros seguem as permissões do autor. As fotos são exibidas por meio de endereços temporários após a verificação das permissões de acesso. O aplicativo não oferece uma função para disponibilizar diários ou fotos publicamente a um público irrestrito.",
      providerData: "Os prestadores de serviço processam informações para operar o serviço. Não vendemos diários, fotos ou lugares e não os enviamos a serviços de publicidade.",
      adsData: "O app Android exibe ocasionalmente um anúncio em tela cheia do Google AdMob depois que você salva alguns registros. O Google pode processar o ID de publicidade, informações do dispositivo e do app, a localização aproximada derivada do endereço IP e as visualizações e cliques em anúncios para exibir e medir anúncios e evitar fraudes e, conforme a legislação local e o seu consentimento, para personalizar anúncios. Você pode redefinir ou excluir o ID de publicidade nas configurações do dispositivo e, onde o consentimento for exigido, alterar sua escolha em Configurações de privacidade de anúncios no MY. A versão web não exibe anúncios.",
      mapHeading: "Mapas e serviços externos",
      mapData: "O mapa e o seletor de lugares usam blocos de mapa e fontes do OpenFreeMap. As solicitações incluem seu endereço IP e a área exibida. Se o carregamento falhar, são usados blocos do OpenStreetMap, com envio da origem do aplicativo. Os provedores podem processar informações de conexão, como dados do navegador.",
      mapSearchData: "As buscas de lugares passam pelo servidor da Nossa Jornada quando você executa uma busca. O aplicativo consulta localmente o índice público coreano. As buscas no exterior e as buscas alternativas na Coreia enviam os termos, o idioma de exibição e a identificação do serviço ao Nominatim do OpenStreetMap. As solicitações partem do servidor intermediário; provedores de conexão como a Cloudflare podem processar endereços IP e metadados de segurança. Identificadores do usuário, credenciais, textos do diário, fotos e a localização atual do dispositivo não são acrescentados automaticamente. O Kakao Local usa a mesma rota pelo servidor somente após a confirmação das condições de uso gratuito e a ativação da integração.",
      mapRetentionData: "Para reduzir solicitações repetidas, as respostas de busca OSM ficam em cache no servidor por até 24 horas, com no máximo 500 entradas. As respostas de busca Kakao são exibidas apenas na memória durante a consulta e não são salvas permanentemente como novos locais do diário. Locais elegíveis de dados públicos ou OSM que você seleciona, e locais que define de forma independente, são mantidos com o diário.",
      kakaoData: "Ao conectar uma conta Kakao, a autenticação ocorre na tela de login do Kakao. Nossa Jornada não recebe sua senha do Kakao. As políticas de privacidade de cada prestador também se aplicam ao processamento realizado pelos serviços externos.",
      kakaoName: "Kakao",
      retentionHeading: "Prazo de armazenamento e exclusão",
      retentionData: "Sua conta e os registros que você cria são mantidos enquanto você usa o serviço. Os registros na lixeira são mantidos para recuperação e estão incluídos no escopo das solicitações de exclusão de conta. Quando você solicita a exclusão da conta, o operador confirma sua identidade, exclui a conta, os registros, fotos e estados criados por você e as informações de recuperação e convite vinculadas à conta, e informa o resultado.",
      retentionLimits: "Os registros criados por outros membros e as cópias já baixadas por outras pessoas não são excluídos. Logs de segurança e cópias de recuperação mantidos pelos serviços de armazenamento e demais prestadores podem não ser eliminados imediatamente, conforme seus métodos de processamento e políticas de retenção. Se for necessário manter informações separadamente, informaremos quais são, o motivo e o prazo.",
      deletionHeading: "Solicitar exclusão de conta e dados",
      deletionInstructions: ["Selecione ‘Solicitar exclusão da conta’ em MY no aplicativo ou acesse a ", " sem instalar o aplicativo. Atualmente, as solicitações de exclusão são recebidas pelo e-mail de suporte; a exclusão não é automática nem imediata."],
      deletionPage: "página de solicitação de exclusão de conta",
      deletionEmail: "Solicitar exclusão pelo e-mail tndud2503@gmail.com",
      deletionDetails: "Informe seu método de login, o nome exibido no aplicativo e o e-mail da conta, se houver. Responderemos com as etapas adicionais necessárias para verificar a identidade e o escopo do processamento. Não envie senhas, códigos de recuperação, textos reais do diário ou fotos por e-mail. Antes da exclusão, exporte pelo aplicativo os registros que deseja guardar.",
      contactHeading: "Contato e alterações na política",
      contactData: ["Para solicitar acesso, correção ou exclusão de informações pessoais ou tirar dúvidas sobre o serviço, entre em contato com o operador, 올라잇소프트, pelo e-mail ", ". Se esta política mudar, atualizaremos a data de vigência e o conteúdo desta página e também informaremos as alterações importantes no aplicativo."],
      returnToApp: "Voltar ao aplicativo",
      requestDeletion: "Solicitar exclusão da conta",
    },
    "ja-JP": {
      pageTitle: "プライバシーポリシー · 私たちの旅日記",
      brand: "私たちの旅日記",
      languageLabel: "言語",
      languageAria: "プライバシーポリシーの言語",
      systemLanguage: "端末の言語",
      heading: "プライバシーポリシー",
      effective: "施行日：2026年12月14日 · 運営者：올라잇소프트",
      intro: "私たちの旅日記は、招待された家族・カップルのためのスペースで、日記や写真を一緒に保管するサービスです。",
      collectionHeading: "収集する情報と利用目的",
      accountData: "アカウント識別子、表示名、ログイン方法、連携したメールアドレスは、ログイン、アカウントの復旧、アクセス権限の確認に使用します。Kakaoログインではメールアドレスを必須としていません。「すぐに始める」を利用すると、端末アカウントの識別子が作成されます。",
      spaceData: "家族スペースのメンバー関係、招待情報、記念日は、共有スペースとホーム画面の構成に使用します。",
      diaryData: "入力したタイトル、本文、日付、場所名、写真の説明、今日の状態、選択した写真とプロフィール写真、ファイル名は、記録の保存、閲覧、エクスポートに使用します。日記の写真は、アプリで変換したファイルを保存します。",
      locationData: "場所に指定する緯度・経度は任意です。端末やブラウザで位置情報の利用を許可すると、場所の選択中に現在地を確認できます。アプリを閉じた後に位置情報を常時追跡することはありません。",
      searchData: "記録の検索語は記録の検索に、場所の検索語は場所の検索に使用します。IPアドレスなどの接続情報は、サーバー接続やセキュリティ処理の過程でサービス提供事業者に送信される場合があります。",
      storageHeading: "保存と共有閲覧",
      storageData: "アカウントと記録は、Supabaseの認証、データベース、非公開ストレージで処理し、アプリ画面はCloudflareから提供します。インターネット上の通信にはHTTPSを使用します。サーバー運営者も内容を知ることができない、エンドツーエンド暗号化サービスではありません。",
      sharingData: "同じスペースに参加しているメンバーは、共有された記録を閲覧できます。記録の編集・削除には作成者の権限が適用されます。写真はアクセス権限の確認後、一時的なURLで表示します。日記や写真を不特定多数に公開する機能は提供していません。",
      providerData: "サービス提供事業者は、サービスの運営のために情報を処理します。日記・写真・場所を販売したり、広告サービスに送信したりすることはありません。",
      adsData: "Androidアプリでは、記録を何回か保存した後に、ときどきGoogle AdMobの全画面広告を表示します。Googleは、広告の配信・測定・不正防止のために、広告ID、端末とアプリの情報、IPアドレスから推定されるおおよその位置、広告の表示・クリックを処理することがあり、地域の法令と同意に応じてパーソナライズ広告に使用することがあります。広告IDは端末の設定でリセットまたは削除でき、同意が必要な地域ではMYの「広告のプライバシー設定」で選択を変更できます。Web版には広告を表示しません。",
      mapHeading: "地図と外部サービス",
      mapData: "地図と場所の選択画面にはOpenFreeMapの地図タイルとフォントを使用します。地図のリクエストにはIPアドレスと表示範囲が含まれます。読み込みに失敗した場合はOpenStreetMapのタイルに切り替え、アプリのオリジンを送信します。提供事業者はブラウザ情報などの接続情報を処理する場合があります。",
      mapSearchData: "場所の検索は、利用者が検索を実行したときに本サービスのサーバーを経由します。韓国の公開索引はアプリ内で検索します。海外検索と韓国内の代替検索では、検索語、表示言語、サービス識別情報をOpenStreetMapのNominatimに送信します。リクエストは中継サーバーから発生し、Cloudflareなどの接続事業者がIPアドレスとセキュリティメタデータを処理する場合があります。利用者の識別子、認証情報、日記本文、写真、端末の現在地を自動で追加することはありません。Kakao Localは無料利用条件を確認して連携を有効にした場合に限り、同じサーバー経路で使用します。",
      mapRetentionData: "重複リクエストを減らすため、OSMの検索応答をサーバーに最大24時間、500件までキャッシュします。Kakaoの検索応答は検索中のメモリ内でのみ表示し、新しい日記の場所として永続保存しません。利用者が選んだ利用条件を満たす公開データ・OSMの位置と、独立して指定した位置は日記とともに保管します。",
      kakaoData: "Kakaoアカウントを連携すると、Kakaoのログイン画面を通じて認証します。私たちの旅日記がKakaoのパスワードを受け取ることはありません。外部サービスによる処理には、各提供事業者のプライバシーポリシーも適用されます。",
      kakaoName: "Kakao",
      retentionHeading: "保管期間と削除",
      retentionData: "アカウントと作成した記録は、サービスの利用中に保管します。ゴミ箱の記録は復元のために保管し、アカウント削除依頼の処理対象に含めます。アカウントの削除を依頼すると、運営者が本人確認を行った後、当該アカウントと本人が作成した記録・写真・状態、およびアカウントに紐づく復旧・招待情報を削除処理し、結果をお知らせします。",
      retentionLimits: "他のメンバーが作成した記録や、他の人がすでにダウンロードしたコピーは削除されません。ストレージやサービス提供事業者のセキュリティログ、復旧用のコピーは、処理方法や保管方針により、直ちに消去されない場合があります。別途保管が必要な場合は、対象、理由、期間をお知らせします。",
      deletionHeading: "アカウント・データの削除依頼",
      deletionInstructions: ["アプリのMYで「アカウントの削除を依頼」を選択するか、アプリをインストールせずに", "を利用できます。現在、削除依頼はサポート用メールアドレスで受け付けており、自動で即時に削除する方式ではありません。"],
      deletionPage: "アカウント削除依頼ページ",
      deletionEmail: "tndud2503@gmail.comに削除を依頼",
      deletionDetails: "ログイン方法、アプリに表示される名前、アカウントのメールアドレスがあればお知らせください。本人確認に必要な追加手続きと処理範囲を返信でご案内します。パスワード、復旧コード、実際の日記や写真はメールで送らないでください。必要な記録は、削除前にアプリからエクスポートしてください。",
      contactHeading: "お問い合わせと変更のお知らせ",
      contactData: ["個人情報の閲覧・訂正・削除の依頼やサービスに関するお問い合わせは、運営者올라잇소프트のメールアドレス ", " で受け付けています。本ポリシーを変更する場合は、このページの施行日と内容を更新し、重要な変更はアプリ内でもお知らせします。"],
      returnToApp: "アプリに戻る",
      requestDeletion: "アカウントの削除を依頼",
    },
    "hi-IN": {
      pageTitle: "गोपनीयता नीति · हमारा सफ़र",
      brand: "हमारा सफ़र",
      languageLabel: "भाषा",
      languageAria: "गोपनीयता नीति की भाषा",
      systemLanguage: "डिवाइस की भाषा",
      heading: "गोपनीयता नीति",
      effective: "लागू होने की तारीख: 14 दिसंबर 2026 · संचालक: 올라잇소프트",
      intro: "हमारा सफ़र परिवारों और जोड़ों के लिए आमंत्रण से जुड़ने वाले साझा स्थानों में डायरी और तस्वीरें साथ सहेजने की सेवा है।",
      collectionHeading: "हम कौन-सी जानकारी लेते हैं और क्यों",
      accountData: "खाते के पहचानकर्ता, दिखाया जाने वाला नाम, साइन-इन का तरीका और जुड़ा हुआ ईमेल पता साइन-इन, खाते की रिकवरी और पहुँच की अनुमति जाँचने के लिए इस्तेमाल होते हैं। Kakao से साइन-इन करने के लिए ईमेल पता अनिवार्य नहीं है। ‘तुरंत शुरू करें’ का उपयोग करने पर डिवाइस खाते का एक पहचानकर्ता बनाया जाता है।",
      spaceData: "परिवार के साझा स्थान की सदस्यता, आमंत्रण की जानकारी और वर्षगाँठ की तारीखें साझा स्थान और होम स्क्रीन को व्यवस्थित करने के लिए इस्तेमाल होती हैं।",
      diaryData: "आपके लिखे शीर्षक, लेख, तारीखें, जगहों के नाम, तस्वीरों के कैप्शन और दिन की स्थिति, चुनी गई तस्वीरें और प्रोफ़ाइल तस्वीरें तथा फ़ाइलों के नाम रिकॉर्ड सहेजने, देखने और निर्यात करने के लिए इस्तेमाल होते हैं। डायरी की तस्वीरें ऐप द्वारा बदली गई फ़ाइलों के रूप में सहेजी जाती हैं।",
      locationData: "किसी जगह के लिए चुने गए अक्षांश और देशांतर देना वैकल्पिक है। डिवाइस या ब्राउज़र में लोकेशन की अनुमति देने पर आप जगह चुनते समय अपनी वर्तमान लोकेशन देख सकते हैं। ऐप बंद होने के बाद आपकी लोकेशन लगातार ट्रैक नहीं की जाती।",
      searchData: "रिकॉर्ड खोजने के शब्द रिकॉर्ड खोजने के लिए और जगह खोजने के शब्द जगह खोजने के लिए इस्तेमाल होते हैं। सर्वर से जुड़ने और सुरक्षा संबंधी प्रक्रिया के दौरान IP पते जैसी कनेक्शन जानकारी सेवा प्रदाताओं को भेजी जा सकती है।",
      storageHeading: "डेटा का भंडारण और साझा पहुँच",
      storageData: "खातों और रिकॉर्ड का प्रबंधन Supabase की प्रमाणीकरण सेवा, डेटाबेस और निजी स्टोरेज के ज़रिए किया जाता है। ऐप की स्क्रीन Cloudflare के ज़रिए दी जाती हैं। इंटरनेट पर डेटा भेजने के लिए HTTPS इस्तेमाल होता है। यह ऐसी एंड-टू-एंड एन्क्रिप्टेड सेवा नहीं है जिसमें सर्वर संचालक भी सामग्री न पढ़ सकें।",
      sharingData: "एक ही साझा स्थान के सदस्य साझा रिकॉर्ड देख सकते हैं। रिकॉर्ड में बदलाव और उन्हें हटाने पर लेखक की अनुमतियाँ लागू होती हैं। पहुँच की अनुमति जाँचने के बाद तस्वीरें अस्थायी URL से दिखाई जाती हैं। ऐप में डायरी या तस्वीरें आम जनता के लिए सार्वजनिक करने की सुविधा नहीं है।",
      providerData: "सेवा प्रदाता सेवा चलाने के लिए जानकारी का प्रबंधन करते हैं। हम डायरी, तस्वीरें या जगहें नहीं बेचते और उन्हें विज्ञापन सेवाओं को नहीं भेजते।",
      adsData: "Android ऐप कुछ प्रविष्टियाँ सहेजने के बाद कभी-कभी Google AdMob का फ़ुल-स्क्रीन विज्ञापन दिखाता है। Google विज्ञापन दिखाने, मापने और धोखाधड़ी रोकने के लिए विज्ञापन ID, डिवाइस और ऐप की जानकारी, IP पते से अनुमानित लगभग स्थान, और विज्ञापन देखे जाने व क्लिक की जानकारी का उपयोग कर सकता है, और स्थानीय कानून व आपकी सहमति के अनुसार विज्ञापनों को व्यक्तिगत बनाने के लिए भी। आप डिवाइस सेटिंग में विज्ञापन ID रीसेट या हटा सकते हैं, और जहाँ सहमति ज़रूरी है वहाँ MY में विज्ञापन गोपनीयता सेटिंग से अपना विकल्प बदल सकते हैं। वेब संस्करण में विज्ञापन नहीं दिखते।",
      mapHeading: "नक्शे और बाहरी सेवाएँ",
      mapData: "नक्शे और जगह चुनने की स्क्रीन में OpenFreeMap की मैप टाइल और फ़ॉन्ट इस्तेमाल होते हैं। नक्शे के अनुरोध में आपका IP पता और दिखाया गया क्षेत्र शामिल होता है। लोड न होने पर OpenStreetMap की टाइल इस्तेमाल होती हैं और ऐप का ओरिजिन भेजा जाता है। प्रदाता ब्राउज़र के विवरण जैसी कनेक्शन जानकारी प्रोसेस कर सकते हैं।",
      mapSearchData: "जब आप जगह खोजते हैं, तो अनुरोध हमारा सफ़र के सर्वर से होकर जाता है। ऐप कोरिया की सार्वजनिक सूची में स्थानीय रूप से खोजता है। विदेशों की खोज और कोरिया की वैकल्पिक खोज के शब्द, प्रदर्शन की भाषा और सेवा की पहचान OpenStreetMap के Nominatim को भेजे जाते हैं। अनुरोध मध्यस्थ सर्वर से भेजे जाते हैं; Cloudflare जैसे कनेक्शन प्रदाता IP पते और सुरक्षा मेटाडेटा प्रोसेस कर सकते हैं। उपयोगकर्ता की पहचान, प्रमाणीकरण जानकारी, डायरी का लेख, तस्वीरें और डिवाइस की वर्तमान लोकेशन अपने आप नहीं जोड़ी जातीं। Kakao Local का इस्तेमाल इसी सर्वर मार्ग से तभी किया जाता है जब मुफ़्त उपयोग की पात्रता की पुष्टि करके इंटीग्रेशन चालू किया गया हो।",
      mapRetentionData: "बार-बार होने वाले अनुरोध कम करने के लिए OSM खोज के उत्तर सर्वर पर अधिकतम 24 घंटे तक कैश किए जाते हैं; अधिकतम 500 प्रविष्टियाँ रखी जाती हैं। Kakao खोज के उत्तर केवल खोज के दौरान मेमोरी में दिखाए जाते हैं और डायरी की नई लोकेशन के रूप में स्थायी रूप से नहीं सहेजे जाते। आपके चुने हुए पात्र सार्वजनिक डेटा या OSM की लोकेशन और स्वतंत्र रूप से तय की गई लोकेशन डायरी के साथ रखी जाती हैं।",
      kakaoData: "Kakao खाता जोड़ने पर प्रमाणीकरण Kakao की साइन-इन स्क्रीन से होता है। हमारा सफ़र आपका Kakao पासवर्ड प्राप्त नहीं करता। बाहरी सेवाओं द्वारा जानकारी के प्रबंधन पर उनके संबंधित प्रदाताओं की गोपनीयता नीतियाँ भी लागू होती हैं।",
      kakaoName: "Kakao",
      retentionHeading: "जानकारी रखने की अवधि और उसे हटाना",
      retentionData: "आपका खाता और आपके बनाए रिकॉर्ड सेवा के उपयोग के दौरान रखे जाते हैं। ट्रैश में मौजूद रिकॉर्ड वापस लाने के लिए रखे जाते हैं और खाते को हटाने के अनुरोध में शामिल होते हैं। खाता हटाने का अनुरोध मिलने पर संचालक आपकी पहचान की पुष्टि करता है, फिर संबंधित खाता, आपके स्वयं बनाए रिकॉर्ड, तस्वीरें और स्थितियाँ तथा खाते से जुड़ी रिकवरी और आमंत्रण की जानकारी हटाता है और आपको परिणाम बताता है।",
      retentionLimits: "अन्य सदस्यों के बनाए रिकॉर्ड और दूसरों द्वारा पहले ही डाउनलोड की गई प्रतियाँ नहीं हटाई जातीं। स्टोरेज और सेवा प्रदाताओं के सुरक्षा लॉग तथा रिकवरी प्रतियाँ उनकी प्रक्रिया और जानकारी रखने की नीतियों के अनुसार तुरंत नहीं हटाई जा सकती हैं। अलग से कुछ जानकारी रखना ज़रूरी होने पर हम बताएँगे कि कौन-सी जानकारी, किस कारण और कितने समय तक रखी जाएगी।",
      deletionHeading: "खाता और डेटा हटाने का अनुरोध",
      deletionInstructions: ["ऐप के MY भाग में ‘खाता हटाने का अनुरोध’ चुनें या ऐप इंस्टॉल किए बिना ", " का उपयोग करें। फ़िलहाल हटाने के अनुरोध सहायता ईमेल पर लिए जाते हैं; डेटा अपने आप या तुरंत नहीं हटाया जाता।"],
      deletionPage: "खाता हटाने के अनुरोध वाले पेज",
      deletionEmail: "tndud2503@gmail.com पर हटाने का अनुरोध भेजें",
      deletionDetails: "कृपया साइन-इन का तरीका, ऐप में दिखने वाला नाम और यदि हो तो खाते का ईमेल पता बताएँ। पहचान की पुष्टि के लिए ज़रूरी अतिरिक्त चरणों और प्रक्रिया में क्या शामिल होगा, इसकी जानकारी हम जवाब में देंगे। पासवर्ड, रिकवरी कोड, असली डायरी के लेख या तस्वीरें ईमेल से न भेजें। जिन रिकॉर्ड की ज़रूरत हो, उन्हें हटाने से पहले ऐप से निर्यात कर लें।",
      contactHeading: "संपर्क और नीति में बदलाव",
      contactData: ["व्यक्तिगत जानकारी देखने, सुधारने या हटाने के अनुरोध और सेवा से जुड़े सवालों के लिए संचालक 올라잇소프트 से इस ईमेल पर संपर्क कर सकते हैं: ", "। नीति बदलने पर हम इस पेज की लागू होने की तारीख और सामग्री अपडेट करेंगे तथा महत्वपूर्ण बदलावों की सूचना ऐप में भी देंगे।"],
      returnToApp: "ऐप पर वापस जाएँ",
      requestDeletion: "खाता हटाने का अनुरोध",
    },
  };

  const select = document.getElementById("privacy-language");
  if (!select) return;

  // Capture only marked source-document text nodes, retaining anchors and hrefs.
  const bindings = Array.from(document.querySelectorAll("[data-privacy-i18n]"), element => {
    const nodes = Array.from(element.childNodes).filter(node => node.nodeType === 3);
    return { key: element.getAttribute("data-privacy-i18n"), nodes, source: nodes.map(node => node.data) };
  });
  const koreanAria = select.getAttribute("aria-label");
  const appLinks = Array.from(document.querySelectorAll('a[href]'), element => ({element, url:new URL(element.getAttribute('href'),window.location.href)}))
    .filter(({url}) => url.origin === "https://dulharu-dev.tndud2503.workers.dev" && ["/", "/account/delete"].includes(url.pathname));
  function supportedLanguage(value) {
    return supported.includes(value) ? value : null;
  }
  function savedLanguage() {
    try { return supportedLanguage(localStorage.getItem(storageKey)); }
    catch { return null; }
  }
  function deviceLocale() {
    const tags = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const tag of tags) {
      const normalized = String(tag || "").toLowerCase().replaceAll("_", "-");
      const languageTag = normalized.split("-")[0];
      if (languageTag === "ko") return "ko-KR";
      if (languageTag === "en") return normalized === "en-in" ? "en-IN" : "en-US";
      if (languageTag === "pt") return "pt-BR";
      if (languageTag === "ja") return "ja-JP";
      if (languageTag === "hi") return "hi-IN";
      if (languageTag === "de") return "de-DE";
    }
    return "en-US";
  }
  let language = supportedLanguage(new URLSearchParams(window.location.search).get("lang")) || savedLanguage() || "system";
  function render() {
    const locale = language === "system" ? deviceLocale() : language;
    const messages = translations[locale];
    for (const { key, nodes, source } of bindings) {
      const text = messages ? messages[key] : source;
      const values = Array.isArray(text) ? text : [text];
      // A mismatched future source keeps its Korean text rather than replacing elements.
      if (values.length !== nodes.length || values.some(value => typeof value !== "string")) continue;
      nodes.forEach((node, index) => { node.data = values[index]; });
    }
    select.setAttribute("aria-label", messages ? messages.languageAria : koreanAria);
    document.documentElement.lang = locale;
    select.value = language;
    for (const {element, url:original} of appLinks) {
      const url = new URL(original.href);
      url.searchParams.set("app_locale",locale);
      element.setAttribute("href",url.href);
    }
  }
  select.addEventListener("change", () => {
    const next = supportedLanguage(select.value);
    if (!next) return;
    language = next;
    // Only an explicit selection writes the app's existing UI-language preference.
    try { localStorage.setItem(storageKey, language); }
    catch { /* The selected language still works when browser storage is blocked. */ }
    // Keep a page opened from the app's language hint consistent on reload.
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang",language);
      window.history.replaceState(null,"",url.href);
    } catch { /* Reading the policy must still work when history is restricted. */ }
    render();
  });
  window.addEventListener("languagechange", () => {
    if (language === "system") render();
  });
  render();
  select.closest("label").hidden = false;
})();
