// Вставь сюда прямую ссылку на EXE из GitHub Releases.
const DOWNLOAD_URL = "https://github.com/zoiillc/solvix-app/releases/download/v1/Solvix.exe";

const translations = {
  "Нужна ещё Ollama":"You also need Ollama",
  "Загрузка началась. Чтобы программа заработала, необходимо также установить Ollama.":"Your download has started. To make the app work, you also need to install Ollama.",
  "Перейти на сайт Ollama ↗":"Go to the Ollama website ↗",
  "У меня уже есть":"I already have it",
  "Отказаться":"Decline",
  "Скачать с GitHub ↗":"Download from GitHub ↗",
  "Ответ готов":"Answer ready",
  "Документ":"Document",
  "Заметки":"Notes",
  "Изображение":"Image",
  "Здесь будет опубликован официальный установщик приложения. Пока он не опубликован, кнопка загрузки неактивна.":"The official app installer will be published here. Until then, the download button is inactive.",
  "Здесь можно скачать официальный установщик приложения.":"Download the official app installer here.",
  "Установщик распространяется через GitHub Releases.":"The installer is distributed through GitHub Releases.",
  "Доступен для загрузки":"Available for download",
  "Доступно":"Available",
  "Открыть меню":"Open menu",
  "Скриншот приложения Solvix":"Screenshot of the Solvix app",
  "Интерфейс приложения Solvix с фиолетовой темой":"Solvix app interface with a purple theme",
  "Иконка Solvix":"Solvix icon",
  "Иконка приложения Solvix":"Solvix app icon",
  "Главная":"Home", "Возможности":"Features", "Требования":"Requirements", "Помощь":"Help", "Скачать":"Download",
  "Настольный ИИ-помощник":"Desktop AI assistant", "Технологии,":"Technology", "которые работают":"that works", "на тебя.":"for you.",
  "Solvix объединяет общение с ИИ, голосовые функции и полезные инструменты в одном приложении для Windows.":"Solvix brings AI chat, voice features and useful tools together in one Windows app.",
  "Скачать Solvix":"Download Solvix", "Изучить возможности":"Explore features", "Локальные модели через Ollama":"Local models via Ollama", "Windows":"Windows",
  "ЛОКАЛЬНЫЕ МОДЕЛИ":"LOCAL MODELS", "ГОЛОСОВОЕ УПРАВЛЕНИЕ":"VOICE CONTROL", "РАБОТА С ФАЙЛАМИ":"FILE HANDLING", "ИНСТРУМЕНТЫ":"TOOLS",
  "Знакомство с Solvix":"Discover Solvix", "Один инструмент.":"One tool.", "Много возможностей.":"Many possibilities.", "Не перегруженный набор программ, а единое пространство для повседневных задач.":"Not a cluttered collection of apps, but one workspace for everyday tasks.",
  "Общайся с ИИ":"Chat with AI", "Диалоги с моделями, работающими локально через Ollama.":"Chat with models running locally through Ollama.", "Голосовой режим":"Voice mode", "Распознавание речи и озвучивание ответов.":"Speech recognition and spoken replies.", "Работа с файлами":"Work with files", "Добавляй документы и материалы в диалог.":"Add documents and materials to your conversations.",
  "Создан для твоего компьютера":"Made for your computer", "Твои данные.":"Your data.", "Твой выбор.":"Your choice.", "Solvix использует локальную Ollama для общения с языковыми моделями. Интернет нужен для отдельных функций, например веб-поиска.":"Solvix uses local Ollama to chat with language models. An internet connection is needed for some features, such as web search.", "Как это работает":"How it works",
  "Начни знакомство":"Get started", "Попробуй Solvix.":"Try Solvix.", "Установщик будет доступен после публикации проверенной сборки.":"The installer will be available after a verified build is published.", "Страница загрузки":"Download page", "Твой ИИ. Твои инструменты.":"Your AI. Your tools.", "Независимый проект":"Independent project",
  "Возможности Solvix":"Solvix features", "Инструменты для":"Tools for", "твоих задач.":"your tasks.", "Всё нужное для работы с ИИ собрано в одном настольном приложении.":"Everything you need to work with AI is gathered in one desktop app.",
  "Диалоги":"Chats", "Общение с локальными моделями":"Chat with local models", "Solvix подключается к Ollama и позволяет общаться с установленными языковыми моделями. История диалогов сохраняется локально.":"Solvix connects to Ollama and lets you chat with installed language models. Conversation history is stored locally.", "Отдельные диалоги и история чатов":"Separate conversations and chat history", "Работа с моделями, доступными в Ollama":"Works with models available in Ollama", "Локальное подключение к API Ollama":"Local connection to the Ollama API",
  "Голос":"Voice", "Говори, а не печатай":"Speak instead of typing", "В приложении предусмотрены распознавание речи и озвучивание ответов. Для работы потребуются микрофон и необходимые голосовые компоненты.":"The app includes speech recognition and spoken responses. A microphone and the required voice components are needed.", "Голосовой ввод":"Voice input", "Озвучивание ответов":"Spoken responses", "Загрузка дополнительных моделей при необходимости":"Download additional models when needed",
  "Материалы":"Materials", "Файлы под рукой":"Files at hand", "Добавляй поддерживаемые документы и изображения в работу с помощником. Доступные форматы зависят от установленных библиотек и выбранной модели.":"Add supported documents and images to your work with the assistant. Available formats depend on installed libraries and the selected model.", "Поддержка PDF и текстовых материалов":"PDF and text support", "Передача файлов в диалог":"Attach files to a conversation", "Инструменты чтения и сохранения файлов":"File reading and saving tools",
  "Дополнительные инструменты":"Additional tools", "Больше способов помочь":"More ways to help", "В приложении предусмотрены калькулятор, веб-поиск и некоторые действия с компьютером. Функции, влияющие на систему или файлы, требуют особого внимания к разрешениям.":"The app includes a calculator, web search and some computer actions. Features that affect the system or files require careful permission management.", "Калькулятор и веб-поиск":"Calculator and web search", "Работа с экраном и мышью":"Screen and mouse actions", "Настройки разрешений и доступа":"Permission and access settings",
  "Следующий шаг":"Next step", "Проверь требования.":"Check the requirements.", "Узнай, что понадобится для запуска Solvix.":"Find out what you need to run Solvix.", "Системные требования →":"System requirements →",
  "Подготовка к установке":"Installation preparation", "Всё, что нужно":"Everything you need", "для запуска.":"to get started.", "Перед установкой проверь программные компоненты и подготовь модель для Ollama.":"Before installing, check the software components and prepare a model for Ollama.", "Операционная система":"Operating system", "Solvix подготовлен как настольное приложение для Windows. Точная совместимость будет указана для опубликованной версии установщика.":"Solvix is designed as a desktop app for Windows. Exact compatibility will be listed with the published installer.", "Windows · сборка будет уточнена":"Windows · build details to be confirmed", "Обязательный компонент":"Required component", "Приложение использует локальный API Ollama для общения с языковыми моделями. Установи Ollama и загрузи хотя бы одну совместимую модель.":"The app uses the local Ollama API to communicate with language models. Install Ollama and download at least one compatible model.", "Официальный сайт Ollama ↗":"Official Ollama website ↗", "Дополнительно":"Additional", "Оборудование и компоненты":"Hardware and components", "Нагрузка зависит от выбранной модели: крупные модели могут требовать больше оперативной памяти и ресурсов видеокарты.":"Resource usage depends on the selected model: larger models may need more RAM and GPU resources.", "Микрофон для голосового ввода":"A microphone for voice input", "Интернет для веб-поиска и загрузки компонентов":"Internet for web search and component downloads", "Свободное место для Ollama и моделей":"Free disk space for Ollama and models", "Перед первым запуском":"Before the first launch", "Короткий чек-лист":"Quick checklist", "Установи Ollama.":"Install Ollama.", "Загрузи совместимую модель.":"Download a compatible model.", "Запусти Ollama.":"Start Ollama.", "Открой Solvix и проверь подключение.":"Open Solvix and check the connection.", "Точные минимальные характеристики будут добавлены после тестирования финальной сборки.":"Exact minimum requirements will be added after the final build is tested.", "Нужна помощь? →":"Need help? →", "Всё готово?":"All set?", "Перейди к загрузке.":"Go to downloads.", "Установщик появится после публикации.":"The installer will appear after publication.", "Скачать Solvix →":"Download Solvix →", "Настоящий интерфейс Solvix":"Real Solvix interface", "Скриншот приложения":"App screenshot", "Знакомство с Solvix":"Discover Solvix", "Один инструмент.":"One tool.", "Много возможностей.":"Many possibilities.", "Не перегруженный набор программ, а единое пространство для повседневных задач.":"Not a cluttered collection of apps, but one workspace for everyday tasks.", "01 / ОБЩЕНИЕ":"01 / CHAT", "Привет, Solvix!":"Hello, Solvix!", "Чем могу помочь?":"How can I help?", "Общайся с ИИ":"Chat with AI", "Диалоги с моделями, работающими локально через Ollama.":"Chat with models running locally through Ollama.", "02 / ГОЛОС":"02 / VOICE", "03 / ФАЙЛЫ":"03 / FILES", "Создан для твоего компьютера":"Made for your computer", "Начни знакомство":"Get started",
  "Центр загрузки":"Download center", "Solvix":"Solvix", "для Windows.":"for Windows.", "Здесь будет опубликован официальный установщик приложения. Пока ссылка не добавлена, кнопка загрузки отключена.":"The official app installer will be published here. The download button is disabled until a link is added.", "Установщик ещё не опубликован":"Installer not published yet", "Скоро":"Coming soon", "Скачать файл":"Download file", "Публикуй установщик через GitHub Releases и вставляй прямую ссылку в настройку":"Publish the installer through GitHub Releases and paste the direct link into", "Системные требования →":"System requirements →", "Помощь и ответы →":"Help and answers →",
  "Центр помощи":"Help center", "Есть вопросы?":"Have questions?", "Разберёмся.":"Let's figure it out.", "Короткие ответы на вопросы о запуске, подключении и возможностях Solvix.":"Quick answers about setup, connections and Solvix features.", "Темы":"Topics", "Начало работы":"Getting started", "Ollama и модели":"Ollama and models", "Безопасность":"Security", "Загрузка":"Downloads", "01 / Начало работы":"01 / Getting started", "Первый запуск":"First launch", "Что такое Solvix?":"What is Solvix?", "Solvix — настольный ИИ-помощник. Он объединяет чат с локальными моделями, голосовые функции и дополнительные инструменты.":"Solvix is a desktop AI assistant. It combines chat with local models, voice features and additional tools.", "На какой системе работает приложение?":"Which operating system does the app support?", "Текущая целевая платформа — Windows. Точные поддерживаемые версии будут указаны вместе с опубликованным установщиком.":"The current target platform is Windows. Exact supported versions will be listed with the published installer.", "02 / Ollama и модели":"02 / Ollama and models", "Подключение ИИ":"Connecting AI", "Зачем нужна Ollama?":"Why is Ollama needed?", "Solvix использует локальный API Ollama для отправки запросов выбранной языковой модели.":"Solvix uses the local Ollama API to send prompts to the selected language model.", "Почему помощник не отвечает?":"Why isn't the assistant responding?", "Проверь, что Ollama запущена, модель установлена, а локальный API доступен. Затем перезапусти приложение и повтори запрос.":"Make sure Ollama is running, a model is installed and the local API is available. Then restart the app and try again.", "Нужен ли интернет?":"Is internet required?", "Для локального чата с уже загруженной моделью интернет обычно не нужен. Веб-поиск и загрузка дополнительных компонентов требуют подключения.":"Internet is usually not needed for local chat with an already downloaded model. Web search and additional downloads require a connection.", "03 / Безопасность":"03 / Security", "Доступ и данные":"Access and data", "Все данные остаются на компьютере?":"Does all data stay on my computer?", "История чатов и часть настроек хранятся локально. При использовании веб-поиска или других сетевых функций соответствующие данные могут отправляться внешним сервисам.":"Chat history and some settings are stored locally. When using web search or other network features, relevant data may be sent to external services.", "Может ли приложение управлять компьютером?":"Can the app control my computer?", "В коде предусмотрены инструменты для некоторых действий с файлами, экраном и вводом. Перед использованием таких функций проверь разрешения и не запускай непроверенные команды.":"The code includes tools for some file, screen and input actions. Check permissions before using these features and do not run unverified commands.", "04 / Загрузка":"04 / Downloads", "Получение приложения":"Getting the app", "Где скачать установщик?":"Where can I download the installer?", "Официальная ссылка появится на странице загрузки после публикации и проверки установщика.":"The official link will appear on the download page after the installer is published and checked.", "Как проверить файл перед запуском?":"How do I check the file before running it?", "Скачивай сборку только из официального релиза проекта. Сверяй опубликованную контрольную сумму, если она предоставлена, и проверяй файл антивирусом.":"Download builds only from the project's official release. Check the published checksum if one is provided, and scan the file with antivirus software.", "Не нашёл ответ?":"Didn't find an answer?", "Вернись к возможностям.":"Explore the features.", "Посмотри, что умеет приложение.":"See what the app can do.", "Возможности →":"Features →"
};

const german = {
  "Нужна ещё Ollama":"Du brauchst noch Ollama",
  "Загрузка началась. Чтобы программа заработала, необходимо также установить Ollama.":"Der Download läuft. Damit das Programm funktioniert, musst du auch Ollama installieren.",
  "Перейти на сайт Ollama ↗":"Zur Ollama-Website ↗",
  "У меня уже есть":"Ich habe es schon",
  "Отказаться":"Ablehnen",
  "Скачать с GitHub ↗":"Von GitHub herunterladen ↗",
  "01 / Начало работы":"01 / Erste Schritte",
  "01 / ОБЩЕНИЕ":"01 / CHAT",
  "02 / Ollama и модели":"02 / Ollama und Modelle",
  "02 / ГОЛОС":"02 / SPRACHE",
  "03 / Безопасность":"03 / Sicherheit",
  "03 / ФАЙЛЫ":"03 / DATEIEN",
  "04 / Загрузка":"04 / Downloads",
  "Solvix использует локальный API Ollama для отправки запросов выбранной языковой модели.":"Solvix sendet Anfragen über die lokale Ollama-API an das ausgewählte Sprachmodell.",
  "Solvix подготовлен как настольное приложение для Windows. Точная совместимость будет указана для опубликованной версии установщика.":"Solvix ist als Desktop-Anwendung für Windows ausgelegt. Die genaue Kompatibilität wird mit dem veröffentlichten Installer angegeben.",
  "Solvix — настольный ИИ-помощник. Он объединяет чат с локальными моделями, голосовые функции и дополнительные инструменты.":"Solvix ist ein KI-Desktop-Assistent. Er vereint Chat mit lokalen Modellen, Sprachfunktionen und weitere Werkzeuge.",
  "Windows · сборка будет уточнена":"Windows · Version wird noch bekannt gegeben",
  "В коде предусмотрены инструменты для некоторых действий с файлами, экраном и вводом. Перед использованием таких функций проверь разрешения и не запускай непроверенные команды.":"Der Code enthält Werkzeuge für einige Aktionen mit Dateien, Bildschirm und Eingabe. Prüfe vor der Nutzung die Berechtigungen und führe keine ungeprüften Befehle aus.",
  "Вернись к возможностям.":"Zurück zu den Funktionen.",
  "Возможности →":"Funktionen →",
  "Все данные остаются на компьютере?":"Bleiben alle Daten auf dem Computer?",
  "Всё готово?":"Alles bereit?",
  "Где скачать установщик?":"Wo kann ich den Installer herunterladen?",
  "Для локального чата с уже загруженной моделью интернет обычно не нужен. Веб-поиск и загрузка дополнительных компонентов требуют подключения.":"Für den lokalen Chat mit einem bereits geladenen Modell ist meist kein Internet nötig. Websuche und zusätzliche Downloads benötigen eine Verbindung.",
  "Доступ и данные":"Zugriff und Daten",
  "Интернет для веб-поиска и загрузки компонентов":"Internet für Websuche und Komponenten-Downloads",
  "История чатов и часть настроек хранятся локально. При использовании веб-поиска или других сетевых функций соответствующие данные могут отправляться внешним сервисам.":"Chatverlauf und ein Teil der Einstellungen werden lokal gespeichert. Bei Websuche oder anderen Netzwerkfunktionen können entsprechende Daten an externe Dienste gesendet werden.",
  "Как проверить файл перед запуском?":"Wie prüfe ich die Datei vor dem Start?",
  "Микрофон для голосового ввода":"Mikrofon für die Spracheingabe",
  "Может ли приложение управлять компьютером?":"Kann die App den Computer steuern?",
  "На какой системе работает приложение?":"Auf welchem System läuft die App?",
  "Нагрузка зависит от выбранной модели: крупные модели могут требовать больше оперативной памяти и ресурсов видеокарты.":"Die Auslastung hängt vom Modell ab: Große Modelle können mehr Arbeitsspeicher und Grafikleistung benötigen.",
  "Настоящий интерфейс Solvix":"Echte Solvix-Oberfläche",
  "Нужен ли интернет?":"Ist Internet erforderlich?",
  "Нужна помощь? →":"Brauchst du Hilfe? →",
  "Официальная ссылка появится на странице загрузки после публикации и проверки установщика.":"Der offizielle Link erscheint auf der Downloadseite, sobald der Installer veröffentlicht und geprüft ist.",
  "Официальный сайт Ollama ↗":"Offizielle Ollama-Website ↗",
  "Перейди к загрузке.":"Weiter zum Download.",
  "Получение приложения":"Die App erhalten",
  "Почему помощник не отвечает?":"Warum antwortet der Assistent nicht?",
  "Привет, Solvix!":"Hallo, Solvix!",
  "Приложение использует локальный API Ollama для общения с языковыми моделями. Установи Ollama и загрузи хотя бы одну совместимую модель.":"Die App kommuniziert über die lokale Ollama-API mit Sprachmodellen. Installiere Ollama und lade mindestens ein kompatibles Modell herunter.",
  "Проверь требования.":"Prüfe die Anforderungen.",
  "Проверь, что Ollama запущена, модель установлена, а локальный API доступен. Затем перезапусти приложение и повтори запрос.":"Prüfe, ob Ollama läuft, ein Modell installiert und die lokale API erreichbar ist. Starte dann die App neu und versuche es erneut.",
  "Свободное место для Ollama и моделей":"Freier Speicherplatz für Ollama und Modelle",
  "Скачать Solvix →":"Solvix herunterladen →",
  "Скачивай сборку только из официального релиза проекта. Сверяй опубликованную контрольную сумму, если она предоставлена, и проверяй файл антивирусом.":"Lade die App nur aus dem offiziellen Release des Projekts herunter. Vergleiche die Prüfsumme, falls angegeben, und prüfe die Datei mit einem Virenscanner.",
  "Скриншот приложения":"Screenshot der App",
  "Следующий шаг":"Nächster Schritt",
  "Текущая целевая платформа — Windows. Точные поддерживаемые версии будут указаны вместе с опубликованным установщиком.":"Die Zielplattform ist derzeit Windows. Die unterstützten Versionen werden mit dem Installer angegeben.",
  "Точные минимальные характеристики будут добавлены после тестирования финальной сборки.":"Die genauen Mindestanforderungen folgen nach dem Test der finalen Version.",
  "Узнай, что понадобится для запуска Solvix.":"Erfahre, was du zum Starten von Solvix brauchst.",
  "Установщик появится после публикации.":"Der Installer erscheint nach der Veröffentlichung.",
  "Чем могу помочь?":"Wie kann ich helfen?",
  "Ответ готов":"Antwort fertig",
  "Документ":"Dokument",
  "Заметки":"Notizen",
  "Изображение":"Bild",
  "Здесь будет опубликован официальный установщик приложения. Пока он не опубликован, кнопка загрузки неактивна.":"Hier wird der offizielle Installer veröffentlicht. Bis dahin ist die Download-Schaltfläche deaktiviert.",
  "Здесь можно скачать официальный установщик приложения.":"Hier kannst du den offiziellen Installer herunterladen.",
  "Установщик распространяется через GitHub Releases.":"Der Installer wird über GitHub Releases bereitgestellt.",
  "Доступен для загрузки":"Zum Download verfügbar",
  "Доступно":"Verfügbar",
  "Открыть меню":"Menü öffnen",
  "Скриншот приложения Solvix":"Screenshot der Solvix-App",
  "Интерфейс приложения Solvix с фиолетовой темой":"Solvix-Oberfläche mit violettem Design",
  "Иконка Solvix":"Solvix-Symbol",
  "Иконка приложения Solvix":"Solvix-App-Symbol",
"Главная":"Startseite","Возможности":"Funktionen","Требования":"Systemanforderungen","Помощь":"Hilfe","Скачать":"Download",
"Настольный ИИ-помощник":"KI-Desktop-Assistent","Технологии,":"Technologie,","которые работают":"die für dich","на тебя.":"arbeitet.",
"Solvix объединяет общение с ИИ, голосовые функции и полезные инструменты в одном приложении для Windows.":"Solvix vereint KI-Chat, Sprachfunktionen und nützliche Werkzeuge in einer Windows-Anwendung.",
"Скачать Solvix":"Solvix herunterladen","Изучить возможности":"Funktionen entdecken","Локальные модели через Ollama":"Lokale Modelle mit Ollama","ЛОКАЛЬНЫЕ МОДЕЛИ":"LOKALE MODELLE","ГОЛОСОВОЕ УПРАВЛЕНИЕ":"SPRACHSTEUERUNG","РАБОТА С ФАЙЛАМИ":"DATEIEN VERWALTEN","ИНСТРУМЕНТЫ":"WERKZEUGE",
"Знакомство с Solvix":"Solvix kennenlernen","Один инструмент.":"Ein Werkzeug.","Много возможностей.":"Viele Möglichkeiten.","Не перегруженный набор программ, а единое пространство для повседневных задач.":"Keine überladene Programmsammlung, sondern ein gemeinsamer Arbeitsbereich für den Alltag.",
"Общайся с ИИ":"Mit KI chatten","Диалоги с моделями, работающими локально через Ollama.":"Chats mit Modellen, die lokal über Ollama laufen.","Голосовой режим":"Sprachmodus","Распознавание речи и озвучивание ответов.":"Spracherkennung und vorgelesene Antworten.","Работа с файлами":"Mit Dateien arbeiten","Добавляй документы и материалы в диалог.":"Füge Dokumente und Materialien zum Chat hinzu.",
"Создан для твоего компьютера":"Für deinen Computer entwickelt","Твои данные.":"Deine Daten.","Твой выбор.":"Deine Entscheidung.","Solvix использует локальную Ollama для общения с языковыми моделями. Интернет нужен для отдельных функций, например веб-поиска.":"Solvix verwendet Ollama lokal für die Kommunikation mit Sprachmodellen. Für einzelne Funktionen wie die Websuche ist eine Internetverbindung erforderlich.","Как это работает":"So funktioniert es",
"Начни знакомство":"Erste Schritte","Попробуй Solvix.":"Probiere Solvix aus.","Установщик будет доступен после публикации проверенной сборки.":"Der Installer wird nach Veröffentlichung einer geprüften Version verfügbar sein.","Страница загрузки":"Downloadseite","Твой ИИ. Твои инструменты.":"Deine KI. Deine Werkzeuge.","Независимый проект":"Unabhängiges Projekt",
"Возможности Solvix":"Solvix-Funktionen","Инструменты для":"Werkzeuge für","твоих задач.":"deine Aufgaben.","Всё нужное для работы с ИИ собрано в одном настольном приложении.":"Alles für die Arbeit mit KI in einer Desktop-Anwendung.",
"Диалоги":"Chats","Общение с локальными моделями":"Mit lokalen Modellen chatten","Solvix подключается к Ollama и позволяет общаться с установленными языковыми моделями. История диалогов сохраняется локально.":"Solvix verbindet sich mit Ollama und ermöglicht Chats mit installierten Sprachmodellen. Der Chatverlauf wird lokal gespeichert.","Отдельные диалоги и история чатов":"Separate Chats und Chatverlauf","Работа с моделями, доступными в Ollama":"Arbeiten mit verfügbaren Ollama-Modellen","Локальное подключение к API Ollama":"Lokale Verbindung zur Ollama-API",
"Голос":"Sprache","Говори, а не печатай":"Sprich statt zu tippen","В приложении предусмотрены распознавание речи и озвучивание ответов. Для работы потребуются микрофон и необходимые голосовые компоненты.":"Die App bietet Spracherkennung und Sprachausgabe. Dafür werden ein Mikrofon und die erforderlichen Sprachkomponenten benötigt.","Голосовой ввод":"Spracheingabe","Озвучивание ответов":"Antworten vorlesen","Загрузка дополнительных моделей при необходимости":"Bei Bedarf zusätzliche Modelle herunterladen",
"Материалы":"Dateien","Файлы под рукой":"Dateien griffbereit","Добавляй поддерживаемые документы и изображения в работу с помощником. Доступные форматы зависят от установленных библиотек и выбранной модели.":"Verwende unterstützte Dokumente und Bilder mit dem Assistenten. Die verfügbaren Formate hängen von installierten Bibliotheken und dem ausgewählten Modell ab.","Поддержка PDF и текстовых материалов":"Unterstützung für PDF und Text","Передача файлов в диалог":"Dateien an den Chat anhängen","Инструменты чтения и сохранения файлов":"Werkzeuge zum Lesen und Speichern von Dateien",
"Дополнительные инструменты":"Weitere Werkzeuge","Больше способов помочь":"Mehr Möglichkeiten","В приложении предусмотрены калькулятор, веб-поиск и некоторые действия с компьютером. Функции, влияющие на систему или файлы, требуют особого внимания к разрешениям.":"Die App bietet einen Rechner, Websuche und einige Computeraktionen. Funktionen, die System oder Dateien betreffen, erfordern besondere Aufmerksamkeit bei den Berechtigungen.","Калькулятор и веб-поиск":"Rechner und Websuche","Работа с экраном и мышью":"Bildschirm- und Maussteuerung","Настройки разрешений и доступа":"Berechtigungs- und Zugriffseinstellungen",
"Подготовка к установке":"Installationsvorbereitung","Всё, что нужно":"Alles, was du brauchst","для запуска.":"zum Starten.","Перед установкой проверь программные компоненты и подготовь модель для Ollama.":"Prüfe vor der Installation die Softwarekomponenten und bereite ein Modell für Ollama vor.","Операционная система":"Betriebssystem","Обязательный компонент":"Erforderliche Komponente","Дополнительно":"Zusätzlich","Оборудование и компоненты":"Hardware und Komponenten","Перед первым запуском":"Vor dem ersten Start","Короткий чек-лист":"Kurze Checkliste","Установи Ollama.":"Installiere Ollama.","Загрузи совместимую модель.":"Lade ein kompatibles Modell herunter.","Запусти Ollama.":"Starte Ollama.","Открой Solvix и проверь подключение.":"Öffne Solvix und prüfe die Verbindung.",
"Центр загрузки":"Download-Center","для Windows.":"für Windows.","Здесь будет опубликован официальный установщик приложения. Пока ссылка не добавлена, кнопка загрузки отключена.":"Hier wird der offizielle Installer veröffentlicht. Bis ein Link hinzugefügt wurde, bleibt die Download-Schaltfläche deaktiviert.","Установщик ещё не опубликован":"Installer noch nicht veröffentlicht","Скоро":"Demnächst","Скачать файл":"Datei herunterladen","Помощь и ответы →":"Hilfe und Antworten →","Системные требования →":"Systemanforderungen →",
"Центр помощи":"Hilfe-Center","Есть вопросы?":"Noch Fragen?","Разберёмся.":"Wir helfen weiter.","Короткие ответы на вопросы о запуске, подключении и возможностях Solvix.":"Kurze Antworten zu Start, Verbindung und Funktionen von Solvix.","Темы":"Themen","Начало работы":"Erste Schritte","Ollama и модели":"Ollama und Modelle","Безопасность":"Sicherheit","Загрузка":"Downloads","Первый запуск":"Erster Start","Что такое Solvix?":"Was ist Solvix?","Зачем нужна Ollama?":"Wozu wird Ollama benötigt?","Подключение ИИ":"KI-Verbindung","Не нашёл ответ?":"Keine Antwort gefunden?","Посмотри, что умеет приложение.":"Entdecke die Funktionen der App."
};

// Ссылка активируется только после указания прямого HTTPS-адреса GitHub Releases.
const downloadButton = document.getElementById('downloadButton');
if (downloadButton && /^https:\/\/(github\.com|objects\.githubusercontent\.com)\//i.test(DOWNLOAD_URL)) {
  downloadButton.disabled = false;
  const ollamaDialog = document.createElement('dialog');
  ollamaDialog.className = 'ollama-dialog';
  ollamaDialog.innerHTML = '<h2>Нужна ещё Ollama</h2><p>Загрузка началась. Чтобы программа заработала, необходимо также установить Ollama.</p><form method="dialog"><a class="button button-primary" href="https://ollama.com/download" target="_blank" rel="noopener noreferrer">Перейти на сайт Ollama ↗</a><button class="button button-outline">У меня уже есть</button><button class="ollama-decline">Отказаться</button></form>';
  document.body.appendChild(ollamaDialog);
  ollamaDialog.querySelector('a').addEventListener('click', () => ollamaDialog.close());
  downloadButton.addEventListener('click', () => {
    window.location.href = DOWNLOAD_URL;
    ollamaDialog.showModal?.();
  });
  const setText = (selector, text) => { const el = document.querySelector(selector); if (el) el.textContent = text; };
  setText('#fileStatus', 'Доступен для загрузки');
  setText('#statusPill', 'Доступно');
  setText('.download-copy > p', 'Здесь можно скачать официальный установщик приложения.');
  document.getElementById('statusPill')?.classList.add('status-ready');
}

// Ссылка на страницу релиза: берётся из DOWNLOAD_URL, поэтому вставлять её второй раз не нужно.
const githubLink = document.getElementById('githubLink');
if (githubLink) {
  const repo = DOWNLOAD_URL.match(/^https:\/\/github\.com\/[^/]+\/[^/]+/i);
  if (repo) githubLink.href = `${repo[0]}/releases/latest`;
  else githubLink.setAttribute('aria-disabled', 'true');
}

const originalNodes = new Map();
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let textNode;
while ((textNode = walker.nextNode())) originalNodes.set(textNode, textNode.nodeValue);
const originalAttrs = [];
document.querySelectorAll('[alt], [aria-label]').forEach(el => ['alt','aria-label'].forEach(name => { if (el.hasAttribute(name)) originalAttrs.push([el, name, el.getAttribute(name)]); }));
const titleOriginal = document.title;
function translate(lang) {
  for (const [node, raw] of originalNodes) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const dict = lang === 'ru' ? null : lang === 'de' ? german : translations;
    const translated = dict && (dict[trimmed] || (lang === 'de' ? translations[trimmed] : null));
    node.nodeValue = translated ? raw.replace(trimmed, translated) : raw;
  }
  document.documentElement.lang = lang;
  const titles = {
    ru: titleOriginal,
    en: {'Solvix — ИИ-помощник':'Solvix — AI assistant','Возможности — Solvix':'Features — Solvix','Системные требования — Solvix':'System requirements — Solvix','Скачать Solvix — загрузка':'Download Solvix','Помощь и FAQ — Solvix':'Help & FAQ — Solvix'},
    de: {'Solvix — ИИ-помощник':'Solvix — KI-Assistent','Возможности — Solvix':'Funktionen — Solvix','Системные требования — Solvix':'Systemanforderungen — Solvix','Скачать Solvix — загрузка':'Solvix herunterladen','Помощь и FAQ — Solvix':'Hilfe & FAQ — Solvix'}
  };
  document.title = lang === 'ru' ? titleOriginal : (titles[lang][titleOriginal] || titleOriginal);
  const themeOptions = document.querySelectorAll('#siteTheme option');
  const themeLabels = {ru:['Стандартная','Тёмная','Светлая'],en:['Standard','Dark','Light'],de:['Standard','Dunkel','Hell']}[lang];
  themeOptions.forEach((option, i) => { if (themeLabels[i]) option.textContent = themeLabels[i]; });
  const themeMenuLabels = {standard:themeLabels[0],dark:themeLabels[1],light:themeLabels[2]};
  document.querySelectorAll('.theme-select .pref-menu button').forEach(button => { button.textContent = themeMenuLabels[button.dataset.value] || button.textContent; });
  const attrDict = lang === 'ru' ? {} : lang === 'de' ? german : translations;
  originalAttrs.forEach(([el, name, raw]) => el.setAttribute(name, attrDict[raw] || raw));
}
function setTheme(theme) {
  document.body.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'light' ? '#f4f0fb' : theme === 'standard' ? '#21153a' : '#090a0f';
}
function addPreferences() {
  const header = document.querySelector('.site-header');
  if (!header || header.querySelector('.site-preferences')) return;
  const wrap = document.createElement('div');
  wrap.className = 'site-preferences';
  wrap.innerHTML = `
    <div class="custom-pref" data-custom-pref="language">
      <select class="sr-only" id="siteLanguage" aria-label="Language"><option value="ru">RU</option><option value="en">EN</option><option value="de">DE</option></select>
      <button class="pref-trigger" type="button" aria-haspopup="listbox" aria-expanded="false">RU <span class="chevron" aria-hidden="true"></span></button>
      <div class="pref-menu" role="listbox" aria-label="Language"><button type="button" data-value="ru">RU</button><button type="button" data-value="en">EN</button><button type="button" data-value="de">DE</button></div>
    </div>
    <div class="custom-pref theme-select" data-custom-pref="theme">
      <select class="sr-only" id="siteTheme" aria-label="Theme"><option value="standard">Standard</option><option value="dark">Dark</option><option value="light">Light</option></select>
      <button class="pref-trigger" type="button" aria-haspopup="listbox" aria-expanded="false">Standard <span class="chevron" aria-hidden="true"></span></button>
      <div class="pref-menu" role="listbox" aria-label="Theme"><button type="button" data-value="standard">Standard</button><button type="button" data-value="dark">Dark</button><button type="button" data-value="light">Light</button></div>
    </div>`;
  const cta = header.querySelector('.header-cta');
  header.insertBefore(wrap, cta);
}
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const menuButton = document.querySelector('.menu-toggle'), nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => { const opened = nav.classList.toggle('nav-open'); menuButton.setAttribute('aria-expanded', String(opened)); document.body.classList.toggle('menu-open', opened); });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('nav-open'); menuButton.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); }));
}
addPreferences();
const langSelect = document.getElementById('siteLanguage');
const themeSelect = document.getElementById('siteTheme');
const readPref = (key, allowed, fallback) => { try { const v = localStorage.getItem(key); return allowed.includes(v) ? v : fallback; } catch { return fallback; } };
const savePref = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const savedLang = readPref('solvix-language', ['ru','en','de'], 'ru');
const savedTheme = readPref('solvix-theme', ['standard','dark','light'], 'standard');
if (langSelect) { langSelect.value = savedLang; translate(savedLang); langSelect.addEventListener('change', () => { savePref('solvix-language', langSelect.value); translate(langSelect.value); }); }
if (themeSelect) { themeSelect.value = savedTheme; setTheme(savedTheme); themeSelect.addEventListener('change', () => { savePref('solvix-theme', themeSelect.value); setTheme(themeSelect.value); }); }

// Custom animated preference menus (avoid the browser's unstyled native dropdown).
function syncPreferenceMenus() {
  document.querySelectorAll('.custom-pref').forEach(box => {
    const select = box.querySelector('select'), trigger = box.querySelector('.pref-trigger');
    if (!select || !trigger) return;
    const option = select.options[select.selectedIndex];
    trigger.innerHTML = `${option ? option.textContent : select.value} <span class="chevron" aria-hidden="true"></span>`;
    box.querySelectorAll('.pref-menu button').forEach(item => {
      item.classList.toggle('selected', item.dataset.value === select.value);
      item.setAttribute('aria-selected', String(item.dataset.value === select.value));
    });
  });
}
document.querySelectorAll('.custom-pref').forEach(box => {
  const select = box.querySelector('select'), trigger = box.querySelector('.pref-trigger'), menu = box.querySelector('.pref-menu');
  trigger.addEventListener('click', () => {
    const open = box.classList.toggle('is-open');
    trigger.setAttribute('aria-expanded', String(open));
    document.querySelectorAll('.custom-pref').forEach(other => { if (other !== box) { other.classList.remove('is-open'); other.querySelector('.pref-trigger').setAttribute('aria-expanded','false'); } });
  });
  menu.addEventListener('click', e => {
    const option = e.target.closest('button[data-value]'); if (!option) return;
    select.value = option.dataset.value; select.dispatchEvent(new Event('change', {bubbles:true}));
    box.classList.remove('is-open'); trigger.setAttribute('aria-expanded','false'); syncPreferenceMenus();
  });
});
document.addEventListener('click', e => { if (!e.target.closest('.custom-pref')) document.querySelectorAll('.custom-pref').forEach(box => { box.classList.remove('is-open'); box.querySelector('.pref-trigger').setAttribute('aria-expanded','false'); }); });
if (langSelect) langSelect.addEventListener('change', syncPreferenceMenus);
if (themeSelect) themeSelect.addEventListener('change', syncPreferenceMenus);
syncPreferenceMenus();

// Небольшая пружинящая реакция кнопок — как в интерфейсе самого приложения.
let magnetButton = null;
function releaseMagnet() { if (magnetButton) { magnetButton.style.translate = ''; magnetButton = null; } }
window.addEventListener('pointermove', e => {
  const b = e.target.closest('.button, .header-cta');
  if (!b) { releaseMagnet(); return; }
  if (magnetButton && magnetButton !== b) releaseMagnet();
  magnetButton = b;
  const r = b.getBoundingClientRect();
  const dx = (e.clientX - r.left - r.width / 2) / Math.max(r.width / 2, 1);
  const dy = (e.clientY - r.top - r.height / 2) / Math.max(r.height / 2, 1);
  b.style.translate = `${dx * 3}px ${dy * 2}px`;
});
document.documentElement.addEventListener('pointerleave', releaseMagnet);
window.addEventListener('pointerdown', e => {
  const b = e.target.closest('.button, .header-cta');
  if (b && b.animate) b.animate([{scale:'1'},{scale:'1.045',translate:'0 -2px'},{scale:'.985',translate:'0 1px'},{scale:'1',translate:'0 0'}], {duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
});

// Premium motion: entrance reveals, cursor glow, subtle card spotlight and scroll progress.
document.body.classList.add('page-enter');
const revealTargets = document.querySelectorAll('main section, .feature-card, .detail-row, .faq-item, .req-panel, .download-box, .download-art');
revealTargets.forEach((el, i) => { el.classList.add('reveal'); if (el.classList.contains('feature-card')) el.classList.add(`reveal-delay-${(i % 3) + 1}`); });
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
  }), {threshold:0.12, rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el => revealObserver.observe(el));
} else revealTargets.forEach(el => el.classList.add('is-visible'));
let pointerFrame = 0;
window.addEventListener('pointermove', e => {
  if (pointerFrame) return;
  pointerFrame = requestAnimationFrame(() => {
    document.documentElement.style.setProperty('--pointer-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--pointer-y', `${e.clientY}px`);
    const card = e.target.closest('.feature-card');
    if (card) { const r = card.getBoundingClientRect(); card.style.setProperty('--card-x', `${e.clientX-r.left}px`); card.style.setProperty('--card-y', `${e.clientY-r.top}px`); }
    pointerFrame = 0;
  });
}, {passive:true});
const progress = document.createElement('div'); progress.className = 'scroll-progress'; document.body.append(progress);
const updateProgress = () => { const max = document.documentElement.scrollHeight - innerHeight; progress.style.transform = `scaleX(${max > 0 ? scrollY/max : 0})`; };
window.addEventListener('scroll', updateProgress, {passive:true}); updateProgress();

// Subtle 3D response for the real product preview.
const preview = document.querySelector('.real-app-shot');
const previewScene = document.querySelector('.real-product-scene');
if (preview && previewScene && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  previewScene.addEventListener('pointermove', e => {
    const r = previewScene.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    preview.style.animationPlayState = 'paused';
    preview.style.transform = `translateY(-5px) perspective(1100px) rotateY(${x * 3.2}deg) rotateX(${-y * 2.2}deg)`;
  });
  previewScene.addEventListener('pointerleave', () => {
    preview.style.animationPlayState = 'running';
    preview.style.transform = '';
  });
}

// Мобильное меню закрывается по Escape и по нажатию вне него.
function closeMenu() {
  if (!nav || !menuButton) return;
  nav.classList.remove('nav-open'); document.body.classList.remove('menu-open'); menuButton.setAttribute('aria-expanded', 'false');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('click', e => { if (!e.target.closest('.nav, .menu-toggle')) closeMenu(); });
