(() => {
  'use strict';
  const DATA = window.SITE_DATA || { experiments: [], prompts: [], tools: [], notes: [] };
  // Небольшой набор встроенных SVG-иконок для смысловых акцентов интерфейса.
  // Иконки локальные: не требуют внешней библиотеки или сетевых запросов.
  function uiIcon(name) {
    const icons = {
      flask: '<path d="M9 3h6"/><path d="M10 3v7.2L4.6 19a1.8 1.8 0 0 0 1.5 2.8h11.8a1.8 1.8 0 0 0 1.5-2.8L14 10.2V3"/><path d="M7.5 15h9"/>',
      chart: '<path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 6-7"/><path d="M17 6h4v4"/>',
      lightbulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M8.2 14.5a7 7 0 1 1 7.6 0c-.9.6-1.3 1.5-1.4 2.5h-4.8c-.1-1-.5-1.9-1.4-2.5Z"/>',
      sliders: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/>',
      blocks: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><path d="M17 13v8M13 17h8"/>',
      wand: '<path d="m15 4 5 5"/><path d="m13 6 3-3 5 5-3 3"/><path d="m3 21 10-10"/><path d="m5 3 .7 2.3L8 6l-2.3.7L5 9l-.7-2.3L2 6l2.3-.7L5 3Z"/><path d="m19 14 .6 1.8L21.5 16l-1.9.6L19 18.5l-.6-1.9-1.9-.6 1.9-.2.6-1.8Z"/>',
      book: '<path d="M12 7v14"/><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v18H5.5A2.5 2.5 0 0 0 3 23V5.5Z"/><path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v18h6.5A2.5 2.5 0 0 1 21 23V5.5Z"/>',
      search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>'
    };
    const content = icons[name] || icons.lightbulb;
    return `<svg class="ui-symbol ui-symbol--${name}" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${content}</svg>`;
  }
  // Все материалы, включая библиотеку промптов, загружаются из data.js.
  DATA.prompts = Array.isArray(DATA.prompts) ? DATA.prompts : [];

  const TOOL_DETAILS = {
    "chatgpt": {
      "strengths": [
        "Объединяет диалог, поиск, работу с файлами и данными, создание изображений и другие инструменты в одном интерфейсе.",
        "Удобен для многошаговой работы: от идеи и плана до черновика, критики и финальной правки.",
        "Помогает превращать разрозненные материалы в понятные ТЗ, инструкции, таблицы и планы действий."
      ],
      "limits": [
        "На бесплатном плане отдельные возможности ограничены: загрузка файлов, изображения, голос, глубокое исследование и объём контекста.",
        "Модель может уверенно ошибаться в фактах, расчётах и ссылках — важное нужно проверять.",
        "Доступные модели, инструменты и лимиты меняются в зависимости от тарифа и со временем."
      ],
      "freeTitle": "Free · 0 $",
      "freeText": "Есть бесплатный план для повседневных задач. Текстовые диалоги доступны широко, а загрузка файлов, создание изображений, голос, глубокое исследование и память имеют ограничения. Проверяй текущие лимиты на официальной странице: они могут меняться.",
      "examples": [
        {
          "title": "Собрать сайт из идеи",
          "text": "Превратить заметку о будущем сайте в карту страниц, структуру главной, список функций и план первой версии."
        },
        {
          "title": "Разобрать ошибку",
          "text": "Передать фрагмент кода и сообщение консоли, получить объяснение причины и минимальный патч без переписывания проекта."
        },
        {
          "title": "Подготовить пост",
          "text": "Сделать пост для Telegram, несколько вариантов заголовка и короткий анонс в едином стиле."
        }
      ],
      "prompt": "Ты — мой продуктовый и технический напарник. Помоги превратить следующую идею в реализуемый план.\n\nИдея: [опиши задумку]\nЦелевая аудитория: [кто будет пользоваться]\nОграничения: [сроки, бюджет, технологии или другие условия]\n\nСначала сформулируй цель проекта одним предложением. Затем предложи структуру решения, ключевые пользовательские сценарии, обязательные функции первой версии и то, что можно отложить. Отдельно перечисли риски и неизвестные детали. Не выдумывай факты: помечай предположения. В конце дай пошаговый план запуска и критерии, по которым можно понять, что первая версия готова.",
      "promptHint": "Подходит для проектирования сайта, сервиса или контентного эксперимента перед началом разработки.",
      "sourceLabel": "Планы и ограничения ChatGPT",
      "sourceUrl": "https://chatgpt.com/pricing/"
    },
    "claude": {
      "strengths": [
        "Хорошо подходит для вдумчивой работы с длинными текстами, документами и сложными инструкциями.",
        "Полезен для анализа кода, объяснения архитектуры, поиска проблем и аккуратных правок.",
        "Поддерживает веб-поиск, создание файлов, выполнение кода и Artifacts; набор функций зависит от плана."
      ],
      "limits": [
        "На бесплатном плане действуют лимиты использования по временным окнам и недельному периоду.",
        "Длинные диалоги и большие файлы быстрее расходуют доступный лимит.",
        "Даже подробный разбор не заменяет запуск тестов и проверку результата в реальном проекте."
      ],
      "freeTitle": "Free · 0 $",
      "freeText": "Бесплатный план есть: доступны чат, веб-поиск, создание файлов, запуск кода, подключение инструментов и Artifacts. Использование ограничено по 5-часовым и недельным интервалам; фактический расход зависит от модели и объёма материалов.",
      "examples": [
        {
          "title": "Разобрать большой документ",
          "text": "Загрузить регламент или инструкцию, получить краткое содержание, противоречия, спорные места и список вопросов."
        },
        {
          "title": "Провести ревью проекта",
          "text": "Попросить объяснить структуру файлов, найти дубли и потенциальные ошибки, предложить безопасный план изменений."
        },
        {
          "title": "Подготовить редакционный материал",
          "text": "Собрать фактуру из нескольких материалов, выстроить аргументацию и отредактировать текст без потери смысла."
        }
      ],
      "prompt": "Ты — внимательный технический редактор и ревьюер кода. Изучи приложенные материалы или фрагменты проекта.\n\nЗадача: [что нужно проверить]\nКонтекст проекта: [для чего он нужен]\nЧто нельзя менять: [важные ограничения]\n\nСначала кратко опиши, как ты понял текущую структуру. Затем найди проблемы и раздели их на критичные, важные и косметические. Для каждой проблемы укажи файл или фрагмент, почему это проблема и как исправить с минимальным риском. Не переписывай работающие части и не добавляй зависимости без необходимости. Если информации недостаточно, перечисли точные вопросы. В конце составь порядок проверки после исправлений.",
      "promptHint": "Для спокойного аудита кода, документов и сложных материалов; приложи исходные файлы, если они есть.",
      "sourceLabel": "Планы и лимиты Claude",
      "sourceUrl": "https://claude.com/pricing"
    },
    "bolt": {
      "strengths": [
        "Позволяет собирать веб-страницы и приложения из текстового описания, сразу видеть результат и вносить итеративные правки.",
        "Удобен для быстрых прототипов, интерфейсов, небольших кабинетов и демонстрационных проектов.",
        "В проект можно постепенно добавлять данные, интеграции и серверную логику, не начиная с пустого редактора."
      ],
      "limits": [
        "ИИ расходует токены не только на новые функции, но и на чтение контекста существующего проекта; большой проект обходится дороже.",
        "Бесплатный план ограничивает дневной и месячный объём, публикация может иметь брендинг и ограничения хостинга.",
        "Сгенерированный код нужно проверять: интерфейс может выглядеть готовым, даже если логика или обработка ошибок ещё не завершены."
      ],
      "freeTitle": "Free · 0 $",
      "freeText": "Официальная страница указывает 1 млн токенов в месяц и дневной лимит 300 тыс. токенов. В бесплатном плане есть хостинг, но нет пользовательского домена и снятия брендинга; ограничения хостинга и загрузки файлов тоже важны. Сверяй цифры перед большим проектом.",
      "examples": [
        {
          "title": "Лендинг для идеи",
          "text": "Собрать адаптивную одностраничную презентацию с описанием продукта, преимуществами, FAQ и формой заявки."
        },
        {
          "title": "Мини-панель управления",
          "text": "Сделать дашборд с фильтрами, карточками показателей и таблицей на тестовых данных."
        },
        {
          "title": "Доработать существующий сайт",
          "text": "Попросить добавить поиск или новую секцию, сохранив текущую архитектуру, стили и работающие сценарии."
        }
      ],
      "prompt": "Работай как опытный frontend-разработчик внутри уже существующего проекта. Нужно внести одно конкретное изменение.\n\nПроект: [что это за сайт или приложение]\nИзменение: [что добавить или исправить]\nНе трогать: [функции, файлы и стили, которые должны остаться без изменений]\n\nПеред правками изучи структуру проекта и назови файлы, которые собираешься менять. Сохрани текущий визуальный стиль и адаптивность. Не переписывай проект целиком, не удаляй существующие функции, не добавляй библиотеки без необходимости. После реализации проверь основные пользовательские сценарии и перечисли, что именно было изменено и что мне нужно протестировать вручную.",
      "promptHint": "Лучше всего работает с одной понятной задачей за итерацию. Перед масштабными изменениями сохрани версию проекта.",
      "sourceLabel": "Официальные тарифы Bolt",
      "sourceUrl": "https://bolt.new/pricing"
    },
    "elevenlabs": {
      "strengths": [
        "Создаёт выразительную озвучку текста с выбором голоса, темпа и эмоциональной подачи.",
        "Подходит для озвучки роликов, аудиоверсий постов, дубляжа и прототипов голосовых персонажей.",
        "Кроме синтеза речи, платформа предлагает распознавание речи, звуковые эффекты и инструменты работы с аудио."
      ],
      "limits": [
        "Работа расходует кредиты; длинные тексты и повторные генерации быстро увеличивают расход.",
        "Бесплатный тариф не включает коммерческую лицензию — для коммерческого использования проверь условия платного плана.",
        "Клонировать голос можно только с необходимыми правами и согласием владельца голоса."
      ],
      "freeTitle": "Free · 0 $ · 10 000 кредитов/мес.",
      "freeText": "Бесплатный план включает 10 000 кредитов в месяц и доступ к ряду инструментов, включая Text to Speech, Speech to Text, Sound Effects и Voice Design. Коммерческая лицензия указана среди преимуществ платного Starter, поэтому бесплатную генерацию не стоит использовать в коммерческом проекте без проверки условий.",
      "examples": [
        {
          "title": "Озвучить короткий ролик",
          "text": "Подготовить голосовой текст для вертикального видео, выбрать тембр и получить несколько вариантов подачи."
        },
        {
          "title": "Сделать аудиоверсию поста",
          "text": "Превратить статью или длинный пост в короткий аудиофрагмент с естественными паузами и произношением терминов."
        },
        {
          "title": "Черновик дубляжа",
          "text": "Создать тестовую дорожку на другом языке, чтобы оценить длительность, ритм и звучание до финального монтажа."
        }
      ],
      "prompt": "Подготовь текст для естественной озвучки через Text to Speech.\n\nТема и задача: [что нужно озвучить]\nАудитория: [для кого звучит текст]\nГолос и настроение: [например, спокойный, дружелюбный, энергичный]\nДлительность: [например, 30–45 секунд]\n\nПерепиши текст так, чтобы его было приятно слушать, а не читать глазами. Используй короткие фразы, естественный порядок слов и ясные переходы. Расставь смысловые паузы абзацами. Сложные имена, числа и аббревиатуры выпиши в удобной для произношения форме. Не добавляй пояснений в квадратных скобках, которые синтезатор может прочитать вслух. В конце дай отдельный список слов, произношение которых стоит проверить.",
      "promptHint": "Сначала подготовь текст под слуховое восприятие, затем выбирай голос и генерируй аудио небольшими фрагментами.",
      "sourceLabel": "Тарифы и кредиты ElevenLabs",
      "sourceUrl": "https://elevenlabs.io/pricing"
    },
    "google-ai-studio": {
      "strengths": [
        "Даёт площадку для тестирования моделей Gemini и настройки системных инструкций без сборки полноценного приложения.",
        "Подходит для мультимодальных экспериментов: можно проверять работу с текстом, изображениями и другими поддерживаемыми типами данных.",
        "Помогает перейти от эксперимента к интеграции через Gemini Developer API."
      ],
      "limits": [
        "У моделей и API разные квоты и ограничения; бесплатная квота не означает неограниченный промышленный доступ.",
        "Лимиты могут отличаться для разных моделей и проектов, поэтому проверяй актуальные значения в панели AI Studio.",
        "Это скорее лаборатория и среда разработки, чем готовый универсальный чат для повседневных задач."
      ],
      "freeTitle": "AI Studio · бесплатно в доступных регионах",
      "freeText": "Google указывает, что использование Google AI Studio бесплатно в доступных регионах. Для Gemini API действует отдельный бесплатный уровень с более низкими квотами; дневные лимиты могут различаться по моделям. Перед тестами с большим объёмом проверь текущие лимиты и условия обработки данных.",
      "examples": [
        {
          "title": "Сравнить варианты промпта",
          "text": "Прогнать один набор тестовых запросов через разные модели и посмотреть, где ответы точнее и стабильнее."
        },
        {
          "title": "Проверить разбор изображения",
          "text": "Передать тестовое изображение и проверить, может ли модель извлечь нужные поля или описать сцену в заданной структуре."
        },
        {
          "title": "Подготовить API-прототип",
          "text": "Настроить системную инструкцию и формат ответа, прежде чем подключать модель к своему приложению."
        }
      ],
      "prompt": "Ты — тестировщик промптов для Gemini. Помоги проверить качество инструкции на наборе примеров.\n\nЦель модели: [какую задачу она должна решать]\nСистемная инструкция: [вставь инструкцию]\nТестовые входные данные: [вставь 3–5 примеров]\nОжидаемый формат ответа: [например, JSON с заданными полями]\n\nДля каждого теста оцени точность, полноту, соблюдение формата и устойчивость к неоднозначным данным. Отмечай, где модель додумала отсутствующие сведения. Предложи улучшенную версию системной инструкции и повторный набор граничных тестов. Не включай в примеры реальные пароли, персональные или конфиденциальные данные. Вывод оформи таблицей: тест, результат, проблема, улучшение.",
      "promptHint": "Используй синтетические тестовые данные и проверяй поведение модели на нескольких вариантах входа.",
      "sourceLabel": "Google AI Studio и бесплатный доступ",
      "sourceUrl": "https://cloud.google.com/use-cases/free-ai-tools",
      "extraSourceLabel": "Квоты Gemini API",
      "extraSourceUrl": "https://ai.google.dev/gemini-api/docs/rate-limits"
    },
    "gemini": {
      "strengths": [
        "Универсальный помощник Google для вопросов, текстов, анализа материалов и творческих задач.",
        "Полезен для исследовательских сценариев, работы с изображениями и голосового взаимодействия — доступность зависит от функций аккаунта.",
        "Может быть особенно удобен тем, кто уже пользуется сервисами и экосистемой Google."
      ],
      "limits": [
        "Лимиты и доступ к продвинутым моделям и функциям зависят от региона, аккаунта и подписки Google AI.",
        "Сводки и ответы по документам нужно сверять с оригиналом, особенно если в нём важны точные формулировки.",
        "Gemini в приложении и Google AI Studio — разные продукты и сценарии использования; не путай их условия."
      ],
      "freeTitle": "Free · 0 $ с Google Account",
      "freeText": "Базовый бесплатный доступ есть с аккаунтом Google. В США официальная страница также указывает 15 ГБ облачного хранилища. Повышенные лимиты и дополнительные функции доступны в платных планах Google AI; набор и квоты могут отличаться по стране.",
      "examples": [
        {
          "title": "Сделать исследовательскую сводку",
          "text": "Разобрать тему, собрать ключевые тезисы и составить список материалов, которые стоит проверить отдельно."
        },
        {
          "title": "Разобрать визуальный материал",
          "text": "Попросить описать изображение, сравнить элементы или извлечь видимые данные в структурированный список."
        },
        {
          "title": "Подготовить рабочий документ",
          "text": "Составить план, черновик письма или структуру презентации с последующей редактурой."
        }
      ],
      "prompt": "Проведи исследование по теме и подготовь материал, который можно использовать для принятия решения.\n\nТема: [вопрос]\nДля чего нужен результат: [контекст]\nГлубина: [кратко / подробно]\n\nСначала уточни, какие аспекты темы важны. Затем используй доступный поиск и отдели подтверждённые факты от предположений. Для ключевых утверждений укажи источники и даты. Если источники противоречат друг другу, покажи расхождение, а не выбирай удобную версию. В конце дай краткий вывод, список неизвестных и три следующих шага. Не выдавай устаревшие сведения за актуальные и не придумывай ссылки.",
      "promptHint": "Для актуальных тем проси указывать даты и источники, а спорные выводы перепроверяй по первоисточникам.",
      "sourceLabel": "Планы Google Gemini",
      "sourceUrl": "https://gemini.google/subscriptions/"
    },
    "kling-ai": {
      "strengths": [
        "Создаёт видео по текстовому описанию и оживляет исходные изображения.",
        "Подходит для коротких кинематографичных сцен, движения камеры, анимации персонажей и визуальных концептов.",
        "В продукте развиваются режимы multi-shot, управление движением и генерация аудио вместе с видео."
      ],
      "limits": [
        "Результат зависит от формулировки сцены и исходного изображения; движение, анатомия и мелкие детали могут искажаться.",
        "Расход кредитов зависит от модели, длительности, разрешения и выбранных функций — один ролик может стоить заметно дороже другого.",
        "Бесплатный Basic не включает регулярное ежемесячное начисление кредитов; условия коммерческого использования нужно проверять для своего плана."
      ],
      "freeTitle": "Basic · 0 $ · без ежемесячных кредитов",
      "freeText": "Официальный гид Kling указывает бесплатный Basic-план без ежемесячного начисления кредитов. Возможность попробовать сервис может зависеть от стартовых или промо-кредитов, доступных конкретному аккаунту. Платные планы используют кредиты, а их расход зависит от режима генерации.",
      "examples": [
        {
          "title": "Оживить иллюстрацию",
          "text": "Загрузить изображение персонажа и получить короткий ролик с заданным движением, не меняя общий образ героя."
        },
        {
          "title": "Сделать перебивку для видео",
          "text": "Сгенерировать атмосферный establishing shot — например, городской пейзаж или пролёт камеры над локацией."
        },
        {
          "title": "Проверить рекламную идею",
          "text": "Собрать несколько коротких визуальных концептов продукта, прежде чем переходить к полноценной съёмке."
        }
      ],
      "prompt": "Создай короткий видеокадр по следующему режиссёрскому заданию.\n\nГлавный объект: [персонаж или предмет]\nДействие: [одно ясное действие]\nЛокация и фон: [место, время суток, погода]\nКамера: [крупность плана и движение камеры]\nСвет и настроение: [схема света и эмоция сцены]\nСтиль: [реализм, кино, документальный стиль и т. п.]\nДлительность: [секунды]\n\nСохраняй внешний вид главного объекта на протяжении всего кадра. Движение должно быть физически правдоподобным и непрерывным. Избегай резких смен внешности, лишних конечностей, мерцания, случайных надписей и скачков камеры. Не добавляй монтажные склейки, если они не указаны отдельно.",
      "promptHint": "Лучше описывать один короткий кадр и одно главное действие. Для стабильного персонажа используй референсное изображение, если режим это поддерживает.",
      "sourceLabel": "Кредиты и планы Kling AI",
      "sourceUrl": "https://kling.ai/blog/kling-video-3-0-credit-cost-guide",
      "extraSourceLabel": "Официальный сервис",
      "extraSourceUrl": "https://kling.ai/"
    },
    "deepseek": {
      "strengths": [
        "Полезен для логических задач, пошагового анализа, объяснения сложных тем и программирования.",
        "В официальном приложении есть режимы поиска и глубокого рассуждения, а также работа с загруженными материалами.",
        "Подходит как дополнительное мнение для сравнения решений и поиска слабых мест в аргументации."
      ],
      "limits": [
        "Наличие режимов и доступные лимиты могут меняться при высокой нагрузке и обновлениях сервиса.",
        "При работе с кодом нужно запускать предложенные тесты: логичное объяснение ещё не доказывает, что исправление работает.",
        "Чат-приложение и API — разные сценарии с отдельными условиями использования."
      ],
      "freeTitle": "Приложение · бесплатно",
      "freeText": "DeepSeek позиционирует официальное приложение как бесплатное. В нём заявлены веб-поиск, режим Deep-Think и загрузка файлов. При этом доступность режимов и фактические лимиты могут зависеть от текущей нагрузки и версии приложения.",
      "examples": [
        {
          "title": "Проверить логику решения",
          "text": "Разобрать задачу по шагам, выявить скрытые допущения и сравнить несколько вариантов решения."
        },
        {
          "title": "Найти ошибку в коде",
          "text": "Передать минимальный фрагмент, сообщение об ошибке и ожидаемое поведение, затем получить план диагностики."
        },
        {
          "title": "Понять сложную тему",
          "text": "Попросить объяснение на простом примере, затем усложнить его и проверить понимание контрольными вопросами."
        }
      ],
      "prompt": "Разбери задачу как инженер-аналитик. Не спеши сразу выдавать ответ.\n\nЗадача: [опиши проблему]\nИсходные данные: [факты, код или условия]\nОжидаемый результат: [что должно получиться]\n\nРаздели решение на проверяемые шаги. Для каждого шага укажи, какие данные используешь и какие предположения делаешь. Найди минимум два возможных подхода, сравни их по надёжности и сложности. Затем выбери один и покажи решение. Добавь граничные случаи и тесты, которые могут опровергнуть твой вывод. Если информации недостаточно, не угадывай — задай точный вопрос.",
      "promptHint": "Проси не только ответ, но и проверки, альтернативы и граничные случаи.",
      "sourceLabel": "Официальное приложение DeepSeek",
      "sourceUrl": "https://www.deepseek.com/en/download/",
      "extraSourceLabel": "Описание возможностей приложения",
      "extraSourceUrl": "https://deepseek.com/en/news/deepseek-app/"
    },
    "grok": {
      "strengths": [
        "Силен в сценариях, где важно сопоставить веб-информацию с обсуждениями и публичными постами в X.",
        "Помогает быстро исследовать актуальную тему, собрать позиции участников и сформировать контентные идеи.",
        "В платных планах доступны расширенные модели и функции генерации изображений и видео."
      ],
      "limits": [
        "Бесплатные запросы ограничены; конкретный объём доступа зависит от действующего плана.",
        "Посты в X отражают мнения и реакции, а не подтверждённые факты — проверяй их по первоисточникам.",
        "Генерация изображений и видео, высокие лимиты и дополнительные инструменты могут требовать платного плана."
      ],
      "freeTitle": "Free · 0 $ · ограниченные запросы",
      "freeText": "Бесплатный план есть, но официальный прайс указывает ограниченное число запросов к чату и агенту Grok Build. Доступ к расширенным моделям, генерации изображений и видео, а также более высоким лимитам зависит от платного тарифа.",
      "examples": [
        {
          "title": "Проверить реакцию на тренд",
          "text": "Собрать публичные обсуждения в X, выделить повторяющиеся мнения и отделить их от подтверждённых фактов."
        },
        {
          "title": "Подготовить обзор события",
          "text": "Сопоставить свежие посты с новостными публикациями, сверить даты и составить хронологию."
        },
        {
          "title": "Найти темы для постов",
          "text": "Изучить обсуждения в выбранной нише и превратить частые вопросы аудитории в идеи для контента."
        }
      ],
      "prompt": "Исследуй тему с акцентом на актуальность и обсуждения в X.\n\nТема: [событие, продукт или тренд]\nПериод: [например, последние 7 дней]\nЗачем нужен обзор: [цель]\n\nСопоставь информацию из веб-источников и публичных обсуждений X. Сначала укажи дату публикации каждого важного материала и дату самого события, если они различаются. Раздели подтверждённые сведения, мнения пользователей и неподтверждённые утверждения. Покажи, какие точки зрения повторяются чаще, но не называй это репрезентативным опросом. Приводи ссылки на первоисточники. В конце дай краткий вывод и список того, что ещё нужно проверить.",
      "promptHint": "Полезен для мониторинга обсуждений. Не считай частоту постов доказательством истинности или мнением всех пользователей.",
      "sourceLabel": "Официальные планы Grok",
      "sourceUrl": "https://grok.com/pricing"
    },
    "qwen": {
      "strengths": [
        "Универсальная среда с инструментами для веб-поиска, разработки, Deep Research и мультимедийных задач.",
        "Подходит для текстов, программирования и проверки сложных вопросов; семейство моделей охватывает разные сценарии.",
        "Отдельная API-платформа заявляет совместимость формата запросов с OpenAI API, что удобно для прототипирования интеграций."
      ],
      "limits": [
        "Набор функций и доступ к отдельным режимам могут различаться по региону, версии приложения и текущим квотам.",
        "Веб-поиск и Deep Research всё равно требуют проверки ссылок, дат и полноты первоисточников.",
        "Возможности чат-сервиса и условия API не следует считать одним и тем же бесплатным тарифом."
      ],
      "freeTitle": "Qwen Studio · бесплатно",
      "freeText": "Официальный сайт описывает Qwen как бесплатного помощника и показывает набор инструментов для поиска, разработки, Artifacts, Deep Research, генерации изображений и видео. Конкретные лимиты и доступность отдельных функций могут меняться; API-платформа имеет отдельные условия.",
      "examples": [
        {
          "title": "Сделать обзор темы",
          "text": "Использовать Deep Research для многошагового сбора материалов и получить отчёт с выводами и списком источников."
        },
        {
          "title": "Собрать интерфейс-прототип",
          "text": "Описать простой веб-инструмент и попросить Dev-среду подготовить страницу, которую можно дальше проверить и доработать."
        },
        {
          "title": "Создать визуальную основу",
          "text": "Подготовить несколько вариантов изображения или видео-концепта для дальнейшей редакторской доработки."
        }
      ],
      "prompt": "Ты — исследователь и прототипировщик. Помоги быстро проверить идею и подготовить основу результата.\n\nИдея: [опиши задачу]\nФормат результата: [отчёт / веб-прототип / текст / визуальная концепция]\nДля кого: [аудитория]\nОграничения: [что учитывать]\n\nСначала разбей задачу на этапы и уточни, какие данные нужны. Для исследования используй поиск и показывай ссылки с датами. Для прототипа предложи минимальную структуру и реализуй только ключевой сценарий. Для визуальной задачи задай композицию, стиль и обязательные элементы. Не скрывай ограничения и не выдумывай отсутствующие данные. В конце перечисли, что готово, что нужно проверить и какой следующий шаг даст наибольшую пользу.",
      "promptHint": "У Qwen несколько отдельных режимов — выбирай инструмент под задачу, а не отправляй любой запрос в обычный чат.",
      "sourceLabel": "Официальный сайт Qwen",
      "sourceUrl": "https://qwen.ai/home"
    }
  };
  const TOOL_NOTES_STORE_KEY = 'digitalPlaygroundToolNotesV1';
  const app = document.getElementById('app');
  const toast = document.getElementById('toast');
  const savedCount = document.getElementById('saved-count');
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const nav = document.getElementById('primary-nav');
  const siteHeader = document.querySelector('.site-header');
  const backToTop = document.getElementById('back-to-top');
  const STORE_KEY = 'digitalPlaygroundSavedV1';
  let saved = loadSaved();
  let toastTimer;

  function loadSaved() { try { return JSON.parse(localStorage.getItem(STORE_KEY) || '[]') } catch { return [] } }
  function saveSaved() { localStorage.setItem(STORE_KEY, JSON.stringify(saved)); updateSavedCount() }
  function updateSavedCount() { savedCount.textContent = String(saved.length) }
  function route() { return (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean) }
  function go(path) { location.hash = '/' + path.replace(/^\//, '') }
  function esc(value = '') { return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])) }
  function showToast(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2300) }
  function isSaved(type, id) { return saved.some(x => x.type === type && x.id === id) }
  function toggleSaved(type, id) { const exists = isSaved(type, id); saved = exists ? saved.filter(x => !(x.type === type && x.id === id)) : [...saved, { type, id }]; saveSaved(); render(); showToast(exists ? 'Удалено из избранного' : 'Добавлено в избранное') }
  async function copyText(value) { try { await navigator.clipboard.writeText(value); showToast('Скопировано в буфер обмена') } catch { const area = document.createElement('textarea'); area.value = value; document.body.appendChild(area); area.select(); try { document.execCommand('copy'); showToast('Скопировано в буфер обмена') } catch { showToast('Не удалось скопировать автоматически') } area.remove() } }
  function loadToolNote(id) {
    try {
      const notes = JSON.parse(localStorage.getItem(TOOL_NOTES_STORE_KEY) || '{}');
      const note = notes && typeof notes === 'object' ? notes[id] : null;
      return note && typeof note === 'object' ? { status: String(note.status || 'Не тестировал'), text: String(note.text || ''), updatedAt: String(note.updatedAt || '') } : { status: 'Не тестировал', text: '', updatedAt: '' };
    } catch { return { status: 'Не тестировал', text: '', updatedAt: '' } }
  }
  function saveToolNote(id, status, text) {
    try {
      const notes = JSON.parse(localStorage.getItem(TOOL_NOTES_STORE_KEY) || '{}') || {};
      notes[id] = { status, text, updatedAt: new Date().toISOString() };
      localStorage.setItem(TOOL_NOTES_STORE_KEY, JSON.stringify(notes));
      showToast('Заметка сохранена в этом браузере');
      const stamp = document.querySelector('[data-tool-note-stamp]');
      if (stamp) stamp.textContent = 'Сохранено: ' + new Date(notes[id].updatedAt).toLocaleString('ru-RU');
    } catch { showToast('Браузер не разрешил сохранить заметку') }
  }
  function activeNav(key) { document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === key)) }
  function closeMenu() { nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Открыть меню') }

  // Long-page shortcut and mobile hide-on-down / reveal-on-up navigation.
  let lastScrollY = window.scrollY || 0;
  let scrollUiFrame = 0;
  const mobileNavMedia = window.matchMedia('(max-width: 780px)');
  const reducedMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

  function updateScrollUi() {
    const currentY = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    const documentHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body ? document.body.scrollHeight : 0
    );
    const isLongPage = documentHeight - viewportHeight > Math.min(520, viewportHeight * 0.65);

    if (backToTop) {
      const showBackToTop = isLongPage && currentY > Math.max(320, viewportHeight * 0.35);
      backToTop.classList.toggle('is-visible', showBackToTop);
      backToTop.setAttribute('aria-hidden', String(!showBackToTop));
      backToTop.tabIndex = showBackToTop ? 0 : -1;
    }

    if (siteHeader) {
      if (!mobileNavMedia.matches || currentY <= 72 || nav.classList.contains('open')) {
        siteHeader.classList.remove('is-scroll-hidden');
      } else if (currentY > lastScrollY + 7) {
        siteHeader.classList.add('is-scroll-hidden');
      } else if (currentY < lastScrollY - 7) {
        siteHeader.classList.remove('is-scroll-hidden');
      }
    }
    lastScrollY = currentY;
  }

  function queueScrollUi() {
    if (scrollUiFrame) return;
    scrollUiFrame = window.requestAnimationFrame(() => {
      scrollUiFrame = 0;
      updateScrollUi();
    });
  }

  window.addEventListener('scroll', queueScrollUi, { passive: true });
  window.addEventListener('resize', () => {
    lastScrollY = window.scrollY || 0;
    updateScrollUi();
  }, { passive: true });
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      siteHeader?.classList.remove('is-scroll-hidden');
      if (nav.classList.contains('open')) closeMenu();
      window.scrollTo({ top: 0, behavior: reducedMotionMedia.matches ? 'auto' : 'smooth' });
    });
  }
  const appContentObserver = new MutationObserver(queueScrollUi);
  appContentObserver.observe(app, { childList: true, subtree: true });

  function pageFrame(kicker, title, description, content) { return `<section class="page"><div class="page-heading"><span class="eyebrow">${esc(kicker)}</span><h1>${title}</h1><p>${description}</p></div>${content}</section>` }
  function saveButton(type, id) { const on = isSaved(type, id); return `<button class="save-button ${on ? 'saved' : ''}" data-save-type="${type}" data-save-id="${esc(id)}" aria-label="${on ? 'Убрать из' : 'Добавить в'} избранное" title="${on ? 'Убрать из' : 'Добавить в'} избранное">${on ? '♥' : '♡'}</button>` }
  const EXPERIMENT_COVERS = {
    'mad-ideas': 'assets/experiments/mad-ideas.svg',
    'neon-overdrive': 'assets/experiments/neon-overdrive.svg'
  };
  const NOTE_CATEGORY_ICONS = {
    'История создания': 'assets/notes/history.svg',
    'Инструкции': 'assets/notes/instructions.svg',
    'Разборы': 'assets/notes/reviews.svg',
    'Личный опыт': 'assets/notes/personal.svg'
  };
  const NOTE_CATEGORY_CLASSES = {
    'История создания': 'history',
    'Инструкции': 'instructions',
    'Разборы': 'reviews',
    'Личный опыт': 'personal'
  };
  function experimentCard(x) {
    const categoryClass = ({ 'Генераторы': 'generator', 'Сайты': 'website', 'Веб-приложения': 'app', 'Игры': 'game', 'Видео и изображения': 'media', 'Другие': 'other' })[x.category] || 'other';
    const statusClass = ({ 'Готов': 'ready', 'В разработке': 'progress', 'Архив': 'archived' })[x.status] || 'other';
    const tools = Array.isArray(x.tools) ? x.tools : [];
    const toolChips = tools.slice(0, 3).map(tool => `<span class="project-tool">${esc(tool)}</span>`).join('');
    const extraTools = tools.length > 3 ? `<span class="project-tool project-tool-more">+${tools.length - 3}</span>` : '';
    const cover = x.cover || EXPERIMENT_COVERS[x.id] || '';
    const hasCover = Boolean(cover);
    const coverMarkup = hasCover ? `<img class="project-cover" src="${esc(cover)}" alt="" loading="lazy" decoding="async"> <span class="project-cover-shade" aria-hidden="true"></span>` : '';
    return `<article class="card project-card ${hasCover ? 'project-card--covered' : ''}">
      <div class="project-visual project-visual--${categoryClass}" aria-label="Превью проекта ${esc(x.title)}">
        ${coverMarkup}
        <div class="project-visual-grid" aria-hidden="true"></div>
        ${!hasCover ? `<div class="project-visual-orbit project-visual-orbit-a" aria-hidden="true"></div><div class="project-visual-orbit project-visual-orbit-b" aria-hidden="true"></div>` : ''}
        <div class="project-visual-top"><span class="project-index"><i></i> EXPERIMENT / ${esc(x.number)}</span><span class="project-status project-status--${statusClass}">${esc(x.status)}</span></div>
        ${saveButton('experiments', x.id).replace('save-button', 'save-button project-save')}
        ${!hasCover ? `<div class="project-visual-art"><span class="project-art-halo"></span><span class="project-art-icon">${esc(x.icon || '🧪')}</span><span class="project-art-label project-art-label-left">IDEA</span><span class="project-art-label project-art-label-right">AI / LAB</span></div>` : `<div class="project-cover-stamp"><span>${esc(x.category)}</span><b>DN / ${esc(x.number)}</b></div>`}
        <div class="project-visual-bottom"><span>DIGITAL NONSENSE</span><span>№ ${esc(x.number)}</span></div>
      </div>
      <div class="project-card-content">
        <div class="project-card-meta"><span class="tag">${esc(x.category)}</span><span class="project-date">${formatDate(x.date)}</span></div>
        <h3>${esc(x.title)}</h3>
        <p class="project-description">${esc(x.description)}</p>
        <div class="project-tools">${toolChips}${extraTools}</div>
        <div class="project-card-actions"><a class="project-launch" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><span>Запустить проект</span><span aria-hidden="true">↗</span></a><a class="project-details" href="#/experiment/${esc(x.id)}">Подробнее</a></div>
      </div>
    </article>`;
  }
  function promptCard(x) {
    const body = String(x.body || '');
    const placeholders = [...new Set([...body.matchAll(/\[([^\]]+)\]/g)].map(match => match[1].trim()).filter(Boolean))];
    const wordCount = body.trim() ? body.trim().split(/\s+/).length : 0;
    const promptIndex = String(Math.max(0, DATA.prompts.findIndex(item => item.id === x.id) + 1)).padStart(2, '0');
    const promptId = `prompt-body-${String(x.id).replace(/[^a-zA-Z0-9_-]/g, '-')}`;
    const placeholderMarkup = placeholders.length ? `<div class="prompt-variables"><span class="prompt-variables-label">Поля для замены</span><div class="prompt-variable-list">${placeholders.map(value => `<span class="prompt-variable">${esc(value)}</span>`).join('')}</div></div>` : '';
    const fillMarkup = placeholders.length ? `<div class="prompt-fill-panel" data-prompt-fill-panel hidden><p>Заполни только нужные поля. Пустые поля останутся в исходном виде.</p><div class="prompt-fill-fields">${placeholders.map((value, index) => `<label><span>${esc(value)}</span><input type="text" data-prompt-field="${index}" placeholder="Введи свой вариант…" autocomplete="off"></label>`).join('')}</div><div class="prompt-fill-actions"><button class="small-button primary" type="button" data-copy-filled="${esc(x.id)}">Собрать и скопировать</button></div></div>` : '';
    return `<article class="card prompt-card prompt-card-v2" data-prompt-card="${esc(x.id)}">
      <div class="prompt-card-head">
        <div class="prompt-card-labels"><span class="tag">${esc(x.category)}</span><span class="prompt-model"><i aria-hidden="true"></i>${esc(x.model || 'Универсальный')}</span>${x.level ? `<span class="prompt-level">${esc(x.level)}</span>` : ''}</div>
        ${saveButton('prompts', x.id)}
      </div>
      <div class="prompt-card-content">
        <div class="prompt-card-overline"><span>PROMPT / ${promptIndex}</span><span>${wordCount} ${pluralRu(wordCount, 'слово', 'слова', 'слов')}</span></div>
        <h3>${esc(x.title)}</h3>
        <p class="prompt-description">${esc(x.description)}</p>
        <div class="prompt-text-wrap">
          <div class="prompt-text-heading"><span class="prompt-code-dot"></span><span>ТЕКСТ ЗАПРОСА</span><span class="prompt-code-lang">${esc(x.model || 'AI')}</span></div>
          <div class="prompt-text" id="${esc(promptId)}">${esc(body)}</div>
          ${placeholderMarkup}
          ${fillMarkup}
        </div>
        <div class="prompt-card-bottom">
          <button class="prompt-expand" type="button" data-toggle-prompt aria-expanded="false" aria-controls="${esc(promptId)}"><span>Показать промпт</span><span class="prompt-expand-icon" aria-hidden="true">⌄</span></button>
          ${placeholders.length ? `<button class="small-button prompt-fill-toggle" type="button" data-toggle-fill aria-expanded="false">Заполнить поля</button>` : ''}
          <button class="small-button primary prompt-copy" type="button" data-copy-prompt="${esc(x.id)}"><span aria-hidden="true">⧉</span> Скопировать</button>
        </div>
      </div>
    </article>`
  }
  function toolLogoMarkup(x) {
    const fallback = esc(x.icon || String(x.name || '?').slice(0, 1));
    if (!x.logo) return `<span class="tool-logo-fallback">${fallback}</span>`;
    return `<img class="tool-logo-img" src="./${esc(String(x.logo).replace(/^\.\//, ''))}" alt="" width="88" height="88" loading="eager" decoding="async" draggable="false" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="tool-logo-fallback" hidden aria-hidden="true">${fallback}</span>`;
  }
  function toolCard(x) {
    const kind = ({ 'Универсальные помощники': 'assistant', 'Разработка сайтов': 'builder', 'Генерация изображений': 'image', 'Генерация видео': 'video', 'Музыка и звук': 'audio' })[x.category] || 'other';
    const host = (() => { try { return new URL(x.url).hostname.replace(/^www\./, '') } catch { return x.url || '' } })();
    const tasks = Array.isArray(x.tasks) ? x.tasks : [];
    const taskMarkup = tasks.slice(0, 4).map(task => `<span class="project-tool">${esc(task)}</span>`).join('');
    const index = String(Math.max(0, DATA.tools.findIndex(item => item.id === x.id) + 1)).padStart(2, '0');
    const focusMarkup = x.focus ? `<div class="tool-project-focus"><span class="tool-project-focus-dot"></span><span>${esc(x.focus)}</span></div>` : '';
    return `<article class="card project-card tool-project-card tool-project-card--${kind}">
      <div class="project-visual tool-project-visual tool-project-visual--${kind}">
        <div class="project-visual-grid" aria-hidden="true"></div>
        <div class="tool-project-orbit tool-project-orbit-a" aria-hidden="true"></div>
        <div class="tool-project-orbit tool-project-orbit-b" aria-hidden="true"></div>
        <div class="project-visual-top"><span class="project-index"><i></i> AI TOOL / ${index}</span><span class="project-status tool-project-status">${esc(x.badge || x.category)}</span></div>
        ${saveButton('tools', x.id).replace('save-button', 'save-button project-save tool-project-save')}
        <span class="tool-project-logo-wrap" aria-hidden="true">${toolLogoMarkup(x)}</span>
        <div class="project-visual-bottom"><span>DIGITAL NONSENSE / TOOLKIT</span><span>${esc(host)}</span></div>
      </div>
      <div class="project-card-content tool-project-content">
        <div class="project-card-meta"><span class="tag">${esc(x.category)}</span><span class="project-date">${esc(x.label || 'ИИ-инструмент')}</span></div>
        <h3>${esc(x.name)}</h3>
        <p class="project-description">${esc(x.description)}</p>
        ${focusMarkup}
        ${taskMarkup ? `<div class="project-tools tool-project-tasks">${taskMarkup}</div>` : ''}
        <div class="project-card-actions tool-project-actions"><a class="project-launch" href="#/tool/${esc(x.id)}"><span>Подробнее</span><span aria-hidden="true">→</span></a><a class="tool-project-visit" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><span>Открыть сервис</span><span aria-hidden="true">↗</span></a></div>
      </div>
    </article>`
  }

  function noteCard(x) {
    const categoryClass = NOTE_CATEGORY_CLASSES[x.category] || 'history';
    const categoryIcon = x.categoryIcon || NOTE_CATEGORY_ICONS[x.category] || NOTE_CATEGORY_ICONS['История создания'];
    const noteIndex = String(Math.max(0, DATA.notes.findIndex(item => item.id === x.id) + 1)).padStart(2, '0');
    return `<article class="card project-card note-project-card note-project-card--${categoryClass}">
      <div class="project-visual note-project-visual note-project-visual--${categoryClass}">
        <div class="project-visual-grid" aria-hidden="true"></div>
        <div class="note-project-orbit note-project-orbit-a" aria-hidden="true"></div>
        <div class="note-project-orbit note-project-orbit-b" aria-hidden="true"></div>
        <div class="project-visual-top">
          <span class="project-index"><i></i> ЗАМЕТКА / ${noteIndex}</span>
          <span class="project-status note-project-status">${esc(x.category)}</span>
        </div>
        <span class="note-project-icon-wrap"><img class="note-project-icon" src="${esc(categoryIcon)}" alt="" loading="lazy" decoding="async"></span>
        <div class="project-visual-bottom"><span>DIGITAL NONSENSE / NOTES</span><span>${esc(x.readTime || 'ЧИТАТЬ')}</span></div>
      </div>
      <div class="project-card-content note-project-content">
        <div class="project-card-meta"><span class="tag">${esc(x.category)}</span><span class="project-date">${formatDate(x.date)}</span></div>
        <h3>${esc(x.title)}</h3>
        <p class="project-description">${esc(x.description)}</p>
        <div class="project-card-actions note-project-actions"><a class="project-launch" href="#/notes/${esc(x.id)}"><span>Читать заметку</span><span aria-hidden="true">↗</span></a></div>
      </div>
    </article>`;
  }
  function formatDate(date) { if (!date) return 'Без даты'; const d = new Date(date + 'T12:00:00'); return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) }
  function emptyState(icon, title, desc) { return `<div class="empty-state"><div class="empty-icon">${icon}</div><h3>${title}</h3><p>${desc}</p></div>` }
  function pluralRu(value, one, few, many) { const n = Math.abs(value) % 100; const last = n % 10; if (n > 10 && n < 20) return many; if (last > 1 && last < 5) return few; if (last === 1) return one; return many }
  function newestFirst(items) {
    return [...(Array.isArray(items) ? items : [])].sort((a, b) => {
      const byDate = String(b.date || '').localeCompare(String(a.date || ''));
      if (byDate) return byDate;
      const numberA = Number(String(a.number || '').replace(/\D/g, '')) || 0;
      const numberB = Number(String(b.number || '').replace(/\D/g, '')) || 0;
      return numberB - numberA;
    });
  }
  // Выбирает случайные карточки для главной, не изменяя исходный массив.
  // В пределах вкладки старается не повторять одну и ту же тройку при следующем открытии главной.
  function randomHomeSample(items, storageKey, count = 3) {
    const source = Array.isArray(items) ? items.slice() : [];
    if (!source.length) return [];
    const size = Math.min(count, source.length);
    let previousSignature = '';
    try { previousSignature = window.sessionStorage?.getItem(storageKey) || '' } catch (_error) { }
    const shuffle = () => {
      const copy = source.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };
    let shuffled = [];
    let selected = [];
    let signature = '';
    for (let attempt = 0; attempt < 8; attempt++) {
      shuffled = shuffle();
      selected = shuffled.slice(0, size);
      signature = selected.map(item => String(item.id ?? item.title ?? item.name ?? '')).sort().join('|');
      if (signature !== previousSignature || source.length <= size) break;
    }
    // Защита от крайне маловероятного совпадения после нескольких случайных попыток.
    if (signature === previousSignature && source.length > size) {
      const used = new Set(selected.map(item => String(item.id ?? item.title ?? item.name ?? '')));
      const replacement = shuffled.slice(size).find(item => !used.has(String(item.id ?? item.title ?? item.name ?? '')));
      if (replacement) selected[size - 1] = replacement;
      signature = selected.map(item => String(item.id ?? item.title ?? item.name ?? '')).sort().join('|');
    }
    try { window.sessionStorage?.setItem(storageKey, signature) } catch (_error) { }
    return selected;
  }
  function home() {
    activeNav('home');
    const latestExperiments = newestFirst(DATA.experiments);
    const featured = latestExperiments.slice(0, 3);
    const prompts = randomHomeSample(DATA.prompts, 'dn-home-prompts-v1');
    const tools = randomHomeSample(DATA.tools, 'dn-home-tools-v1');
    const notes = randomHomeSample(DATA.notes, 'dn-home-notes-v1');
    const primary = latestExperiments[0] || null;
    const projectTitle = primary ? esc(primary.title) : 'Первый цифровой эксперимент';
    const projectDescription = primary ? esc(primary.description) : 'Небольшие идеи, которые превращаются в работающие проекты.';
    const projectNumber = primary ? esc(primary.number) : '001';
    const projectCategory = primary ? esc(primary.category) : 'Эксперимент';
    const projectHref = primary ? `#/experiment/${esc(primary.id)}` : '#/experiments';
    const projectIcon = primary ? esc(primary.icon || '🧪') : '🧪';
    const projectStatus = primary ? esc(primary.status) : 'Скоро';
    return `<section class="page home-page">
      <section class="hero hero-v2">
        <div class="hero-copy">
          <div class="hero-kicker-row">
            <span class="eyebrow">Лаборатория цифровых экспериментов</span>
            <span class="hero-live-pill"><i></i> Открыта для идей</span>
          </div>
          <h1>Не просто изучаем ИИ. <span class="gradient-text">Проверяем, что можно с ним натворить.</span></h1>
          <p>Создаём сайты и приложения, генерируем видео и изображения, тестируем инструменты и делимся результатами. Здесь идеи не лежат в заметках — они превращаются в реальные эксперименты.</p>
          <div class="hero-actions">
            <a class="button" href="#/experiments">Исследовать проекты <span aria-hidden="true">↗</span></a>
            <a class="button button-outline" href="https://t.me/digital_nonsense" target="_blank" rel="noopener noreferrer"><span class="telegram-mark" aria-hidden="true">➤</span> Telegram-канал</a>
          </div>
          <div class="hero-proof">
            <span class="hero-proof-icon">${uiIcon('flask')}</span>
            <span><strong>Практика вместо обещаний</strong><small>Показываем не только результат, но и путь к нему.</small></span>
          </div>
        </div>

        <div class="hero-art hero-art-v2" aria-label="Визуализация цифровой лаборатории">
          <div class="hero-grid-glow"></div>
          <div class="hero-orbit hero-orbit-one"></div>
          <div class="hero-orbit hero-orbit-two"></div>
          <div class="hero-float-card hero-float-top"><span class="float-icon float-icon-blue">✦</span><span><strong>Идея найдена</strong><small>Пора проверить её в деле</small></span></div>
          <div class="hero-window">
            <div class="hero-window-bar">
              <span class="window-dots"><i></i><i></i><i></i></span>
              <span class="window-path">digital-nonsense / lab</span>
              <span class="window-live"><i></i> LIVE</span>
            </div>
            <div class="hero-window-content">
              <div class="window-overline"><span>ПОСЛЕДНИЙ ЭКСПЕРИМЕНТ</span><span>№ ${projectNumber}</span></div>
              <div class="window-project-row">
                <div class="window-project-icon">${projectIcon}</div>
                <span class="window-project-status">${projectStatus}</span>
              </div>
              <span class="window-category">${projectCategory}</span>
              <h2>${projectTitle}</h2>
              <p>${projectDescription}</p>
              <a class="window-project-link" href="${projectHref}">Посмотреть, как устроено <span aria-hidden="true">↗</span></a>
            </div>
            <div class="hero-window-footer"><span><i></i> СОЗДАНО ИЗ ЛЮБОПЫТСТВА</span><span>EXPERIMENT / ${projectNumber}</span></div>
          </div>
          <div class="hero-float-card hero-float-bottom"><span class="float-icon float-icon-violet">⌘</span><span><strong>От идеи до прототипа</strong><small>Один эксперимент за раз</small></span><span class="float-arrow">↗</span></div>
        </div>
      </section>

      <section class="hero-metrics" aria-label="Содержимое лаборатории">
        <div class="metric-item"><span class="metric-value">${String(DATA.experiments.length).padStart(2, '0')}</span><span class="metric-copy"><strong>${pluralRu(DATA.experiments.length, 'эксперимент', 'эксперимента', 'экспериментов')}</strong><small>в каталоге проектов</small></span></div>
        <div class="metric-divider"></div>
        <div class="metric-item"><span class="metric-value">${String(DATA.prompts.length).padStart(2, '0')}</span><span class="metric-copy"><strong>${pluralRu(DATA.prompts.length, 'промпт', 'промпта', 'промптов')}</strong><small>для новых идей</small></span></div>
        <div class="metric-divider"></div>
        <div class="metric-item"><span class="metric-value">${String(DATA.tools.length).padStart(2, '0')}</span><span class="metric-copy"><strong>${pluralRu(DATA.tools.length, 'инструмент', 'инструмента', 'инструментов')}</strong><small>в рабочем арсенале</small></span></div>
        <div class="metric-note"><span class="metric-spark">${uiIcon('chart')}</span> Каталог постепенно растёт</div>
      </section>

      <section class="section home-section">
        <div class="section-heading"><div><span class="eyebrow">Сначала попробуем</span><h2>Эксперименты из лаборатории</h2><p>Небольшие цифровые проекты, созданные ради практики, интереса и иногда просто ради веселья.</p></div><a class="text-link" href="#/experiments">Все эксперименты <span aria-hidden="true">↗</span></a></div>
        <div class="grid">${featured.length ? featured.map(experimentCard).join('') : emptyState('🧪', 'Пока пусто', 'Скоро здесь появятся первые эксперименты.')}</div>
      </section>

      <section class="section home-section">
        <div class="section-heading"><div><span class="eyebrow">Можно забрать с собой</span><h2>Промпты для дела</h2><p>Шаблоны запросов, которые помогают начать работу и не смотреть на пустой экран.</p></div><a class="text-link" href="#/prompts">Вся библиотека <span aria-hidden="true">↗</span></a></div>
        <div class="grid">${prompts.map(promptCard).join('')}</div>
      </section>

      <section class="section home-section">
        <div class="section-heading"><div><span class="eyebrow">Что в арсенале</span><h2>Инструменты для экспериментов</h2><p>Сервисы, которые помогают придумывать, создавать и проверять цифровые проекты.</p></div><a class="text-link" href="#/tools">Весь каталог <span aria-hidden="true">↗</span></a></div>
        <div class="grid">${tools.map(toolCard).join('')}</div>
      </section>

      <section class="section home-section">
        <div class="section-heading"><div><span class="eyebrow">Заметки из лаборатории</span><h2>Что узнали по пути</h2><p>Истории создания, инструкции и выводы из реальных экспериментов.</p></div><a class="text-link" href="#/notes">Все заметки <span aria-hidden="true">↗</span></a></div>
        <div class="grid">${notes.map(noteCard).join('')}</div>
      </section>

      <section class="feature-strip feature-strip-v2"><div class="feature-icon">${uiIcon('lightbulb')}</div><div class="feature-copy"><span class="feature-kicker">ЕСТЬ ИДЕЯ?</span><h2>Давай проверим её вместе.</h2><p>Подписывайся на Telegram: там появляются новые эксперименты, закулисье разработки и идеи, которые ещё только ждут своего часа.</p></div><a class="button button-small" href="https://t.me/digital_nonsense" target="_blank" rel="noopener noreferrer">Перейти в канал <span aria-hidden="true">↗</span></a></section>
    </section>`
  }
  const TOOL_TASK_PRESETS = [
    { id: 'website', icon: '⌘', title: 'Создать сайт или приложение', description: 'Лендинг, веб-сервис, прототип', ids: ['bolt', 'google-ai-studio'], keywords: ['создание сайтов', 'создание сайта', 'прототипирование', 'веб-приложения', 'ai-приложений', 'разработка сайтов', 'создание веб'] },
    { id: 'code', icon: '{ }', title: 'Написать или проверить код', description: 'Программирование и поиск ошибок', ids: ['chatgpt', 'claude', 'deepseek', 'qwen', 'gemini', 'google-ai-studio', 'bolt'], keywords: ['программирование', 'работа с кодом', 'код', 'отладка', 'поиск и исправление', 'логические задачи', 'разработка'] },
    { id: 'video', icon: '▶', title: 'Сгенерировать видео', description: 'Ролики, анимация, сцены', ids: ['kling-ai', 'grok', 'qwen'], keywords: ['генерация видео', 'видеороликов', 'text-to-video', 'image-to-video', 'анимация персонажей', 'создание видео'] },
    { id: 'images', icon: '▧', title: 'Создать изображение', description: 'Иллюстрации и визуальные идеи', ids: ['chatgpt', 'gemini', 'kling-ai', 'grok', 'qwen'], keywords: ['генерация изображений', 'работа с изображениями', 'создание изображений', 'изображения', 'image-to-image'] },
    { id: 'audio', icon: '♫', title: 'Озвучить текст или создать аудио', description: 'Голоса, дубляж, звуковое сопровождение', ids: ['elevenlabs'], keywords: ['озвучка', 'генерация аудио', 'работа с аудио', 'голоса для видео', 'дубляж', 'музыка и звук', 'voice'] },
    { id: 'research', icon: '⌕', title: 'Исследовать и проанализировать', description: 'Поиск, документы, сложные вопросы', ids: ['chatgpt', 'claude', 'gemini', 'deepseek', 'grok', 'qwen'], keywords: ['анализ информации', 'анализ документов', 'исследования', 'deep research', 'поиск информации', 'поиск в интернете', 'работа с документами', 'research'] },
    { id: 'ideas', icon: '💡', title: 'Придумать идею или написать текст', description: 'Идеи, сценарии, тексты и контент', ids: ['chatgpt', 'claude', 'gemini', 'deepseek', 'grok', 'qwen'], keywords: ['генерация идей', 'работа с текстами', 'генерация текстов', 'подготовка тз', 'написание текстов', 'создание контента', 'контент'] }
  ];

  function normalizeToolText(value) { return String(value || '').toLocaleLowerCase('ru-RU').replace(/ё/g, 'е').trim() }
  function toolMatchesTask(tool, preset) {
    if (preset.ids.includes(tool.id)) return true;
    const searchable = normalizeToolText([tool.name, tool.category, tool.description, tool.focus, tool.badge, ...(Array.isArray(tool.tasks) ? tool.tasks : [])].join(' '));
    return preset.keywords.some(keyword => searchable.includes(normalizeToolText(keyword)));
  }
  function toolTaskFinder() {
    return `<details class="tool-task-finder" aria-labelledby="tool-task-finder-title">
      <summary class="tool-task-finder-heading">
        <div><span class="tool-task-finder-overline">БЫСТРЫЙ ПОДБОР</span><h2 id="tool-task-finder-title">Что хочешь сделать?</h2></div>
        <span class="tool-task-finder-mark" aria-hidden="true">${uiIcon('sliders')}</span>
      </summary>
      <div class="tool-task-finder-content">
        <p class="tool-task-finder-description">Выбери задачу — покажем инструменты, которые могут помочь.</p>
        <div class="tool-task-finder-grid" id="tool-task-grid">
          ${TOOL_TASK_PRESETS.map(task => `<button class="tool-task-option" type="button" data-task-preset="${task.id}" aria-pressed="false"><span class="tool-task-option-icon" aria-hidden="true">${task.icon}</span><span class="tool-task-option-copy"><strong>${esc(task.title)}</strong><small>${esc(task.description)}</small></span><span class="tool-task-option-arrow" aria-hidden="true">↗</span></button>`).join('')}
        </div>
        <div class="tool-task-finder-footer"><span id="tool-task-finder-status" role="status" aria-live="polite">Выбери задачу — покажем подходящие сервисы.</span><button class="tool-task-reset" id="tool-task-finder-reset" type="button" disabled>Сбросить выбор</button></div>
      </div>
    </details>`
  }

  function promptStudio() {
    return `<details class="prompt-studio" aria-labelledby="prompt-studio-title">
      <summary class="prompt-studio-top">
        <div><span class="prompt-studio-overline">PROMPT LAB / CONSTRUCTOR</span><h2 id="prompt-studio-title">Собери свой промпт</h2></div>
        <div class="prompt-studio-mark" aria-hidden="true">${uiIcon('blocks')}</div>
      </summary>
      <div class="prompt-studio-content">
        <p class="prompt-studio-description">Опиши задачу и добавь контекст — конструктор соберёт аккуратную структуру запроса, которую можно скопировать в любой ИИ-сервис.</p>
        <div class="prompt-builder-fields">
          <label class="prompt-builder-field prompt-builder-field--wide"><span>Что нужно сделать? <i>обязательно</i></span><textarea data-builder-task rows="2" placeholder="Например: придумать сценарий ролика о необычном историческом факте"></textarea></label>
          <label class="prompt-builder-field"><span>Роль ИИ</span><input type="text" data-builder-role placeholder="Например: сценарист и редактор"></label>
          <label class="prompt-builder-field"><span>Формат результата</span><select data-builder-format><option>Структурированный ответ с заголовками</option><option>Краткий список по пунктам</option><option>Таблица с выводами</option><option>Пошаговая инструкция</option><option>Готовый текст без пояснений</option><option>Несколько вариантов на выбор</option></select></label>
          <label class="prompt-builder-field prompt-builder-field--wide"><span>Контекст и исходные данные</span><textarea data-builder-context rows="2" placeholder="Для кого результат, что уже известно, какие материалы есть…"></textarea></label>
          <label class="prompt-builder-field prompt-builder-field--wide"><span>Ограничения и пожелания</span><textarea data-builder-limits rows="2" placeholder="Что нельзя делать, какой тон использовать, чего избегать…"></textarea></label>
        </div>
        <div class="prompt-builder-actions"><button class="button button-small" type="button" data-build-prompt>Собрать промпт <span aria-hidden="true">→</span></button><button class="prompt-builder-reset" type="button" data-reset-builder>Очистить</button><span class="prompt-builder-note">Работает прямо в браузере — запрос никуда не отправляется.</span></div>
        <div class="prompt-builder-result" data-builder-result hidden><div class="prompt-builder-result-head"><strong>Твой готовый промпт</strong><button class="small-button primary" type="button" data-copy-builder>Скопировать</button></div><textarea data-builder-output readonly rows="9" aria-label="Собранный промпт"></textarea></div>
      </div>
    </details>`;
  }
  function promptCatalogIntro() {
    return `<div class="prompt-guide"><div class="prompt-guide-icon">${uiIcon('wand')}</div><div class="prompt-guide-copy"><strong>Не просто копируй — адаптируй под свою задачу</strong><span>В карточках можно раскрыть запрос, заполнить переменные и скопировать готовую версию. А если подходящего шаблона нет — собери свой в конструкторе ниже.</span></div><div class="prompt-guide-mark">FIND <span>→</span> ADAPT <span>→</span> CREATE</div></div>
      <div class="prompt-library-tools"><div><strong>${DATA.prompts.length} готовых шаблонов</strong><span>Подборка для работы, творчества и экспериментов</span></div><button class="small-button" type="button" data-prompt-random>🎲 Случайный промпт</button></div>
      ${promptStudio()}`;
  }
  function catalogPage(type) {
    const configs = { experiments: { key: 'experiments', kicker: '01 / Практика', title: 'Эксперименты', desc: 'Сайты, генераторы, мини-приложения и другие проекты. Здесь идеи превращаются в работающие штуки.', items: DATA.experiments, cats: ['Все', 'Сайты', 'Веб-приложения', 'Генераторы', 'Игры', 'Видео и изображения', 'Другие'], render: experimentCard, search: 'Найти эксперимент…' }, prompts: { key: 'prompts', kicker: '02 / В помощь', title: 'Библиотека промптов', desc: 'Готовые запросы и инструменты, которые помогают быстрее получать от ИИ полезный и предсказуемый результат.', items: DATA.prompts, cats: ['Все', 'Избранное', ...Array.from(new Set(DATA.prompts.map(x => x.category).filter(Boolean)))], render: promptCard, search: 'Найти промпт…', intro: promptCatalogIntro() }, tools: { key: 'tools', kicker: '03 / Арсенал', title: 'ИИ-инструменты', desc: 'Сервисы, которые помогают придумывать, создавать и проверять цифровые проекты. Здесь собраны инструменты, которые мы используем и постепенно тестируем в лаборатории.', items: DATA.tools, cats: ['Все', ...Array.from(new Set(DATA.tools.map(x => x.category).filter(Boolean)))], render: toolCard, search: 'Найти инструмент…', intro: `<div class="tool-catalog-intro"><div class="tool-catalog-intro-copy"><span class="tool-catalog-overline">DIGITAL NONSENSE / TOOLKIT</span><h2>Не коллекционируем сервисы — ищем полезные инструменты.</h2><p>В каталоге — нейросети и платформы, которые помогают превращать идеи в реальные цифровые проекты. Добавляем новые сервисы по мере знакомства и экспериментов.</p></div><div class="tool-catalog-stat"><strong>${String(DATA.tools.length).padStart(2, '0')}</strong><span>инструмента<br>в каталоге</span><i>${uiIcon('chart')}</i></div></div>${toolTaskFinder()}` }, notes: { key: 'notes', kicker: '04 / Заметки из лаборатории', title: 'Заметки и разборы', desc: 'Истории создания, инструкции, наблюдения и практические выводы из цифровых экспериментов.', items: newestFirst(DATA.notes), cats: ['Все', 'История создания', 'Инструкции', 'Разборы', 'Личный опыт'], render: noteCard, search: 'Найти заметку…' } };
    const c = configs[type]; activeNav(c.key); const cards = c.items.map(c.render).join(''); return pageFrame(c.kicker, c.title, c.desc, `${c.intro || ''}<div class="catalog-toolbar"><label class="search-wrap"><span class="search-icon">⌕</span><input id="catalog-search" type="search" placeholder="${c.search}" autocomplete="off" aria-label="Поиск"></label><div class="filter-list" id="catalog-filters">${c.cats.map((x, i) => `<button class="filter-chip ${i === 0 ? 'active' : ''}" data-filter="${esc(x)}">${esc(x)}</button>`).join('')}</div></div><div class="results-line"><span id="results-count">Найдено: ${c.items.length}</span><span>${type === 'prompts' ? 'Ищем по названию, описанию и содержанию' : 'Каталог обновляется'}</span></div><div class="grid" id="catalog-grid">${cards || emptyState(uiIcon('blocks'), 'Здесь пока тихо', 'Новые материалы скоро появятся.')}</div>`)
  }
  function renderExperimentSection(section) {
    if (!section || !section.type) return '';
    const items = Array.isArray(section.items) ? section.items : [];
    if (section.type === 'idea-guide') return `<section class="mad-ideas-guide"><div class="mad-ideas-guide-head"><span class="eyebrow">${esc(section.eyebrow || 'ИДЕЯ И МЕХАНИКА')}</span><h2>${esc(section.title || '')}</h2><p>${esc(section.description || '')}</p></div><div class="mad-ideas-steps">${(Array.isArray(section.steps) ? section.steps : []).map(step => `<div><b>${esc(step.label || '')}</b><p>${esc(step.text || '')}</p></div>`).join('')}</div><div class="mad-ideas-prompt-head"><div><span class="eyebrow">${esc(section.promptLabel || 'ПРОМПТ')}</span><h3>${esc(section.promptTitle || '')}</h3></div><button class="button button-outline" type="button" data-copy-mad-prompt="${esc(section.promptKey || 'master')}">⧉ Скопировать промпт</button></div><pre class="mad-ideas-prompt" data-mad-prompt-text="${esc(section.promptKey || 'master')}">${esc(section.promptText || '')}</pre><div class="mad-ideas-example"><span class="eyebrow">${esc(section.exampleEyebrow || 'ПРИМЕР ВЫХОДА')}</span><h3>${esc(section.exampleTitle || '')}</h3><p>${esc(section.exampleText || '')}</p><p><strong>Почему работает:</strong> ${esc(section.exampleWhy || '')}</p></div></section>`;
    if (section.type === 'hero') return `<div class="neon-project-hero"><div class="neon-project-overline"><span>${esc(section.overline || '')}</span><span>${esc(section.label || '')}</span></div><div class="neon-project-title"><span>${esc(section.titleTop || '')}</span><strong>${esc(section.titleBottom || '')}</strong></div><p>${esc(section.description || '')}</p><div class="neon-project-tags">${(Array.isArray(section.tags) ? section.tags : []).map(tag => `<span>${esc(tag)}</span>`).join('')}</div></div>`;
    if (section.type === 'facts') return `<div class="neon-fact-grid">${items.map(item => `<div><span>${esc(item.label || '')}</span><strong>${esc(item.value || '')}</strong></div>`).join('')}</div>`;
    if (section.type === 'heading') return `<div class="neon-guide-heading${section.tight ? ' neon-guide-heading-tight' : ''}"><span class="eyebrow">${esc(section.eyebrow || '')}</span><h2>${esc(section.title || '')}</h2>${section.description ? `<p>${esc(section.description)}</p>` : ''}</div>`;
    if (section.type === 'features') return `<div class="neon-feature-grid">${items.map(item => `<div class="neon-feature"><span>${esc(item.label || '')}</span><h3>${esc(item.title || '')}</h3><p>${esc(item.text || '')}</p></div>`).join('')}</div>`;
    if (section.type === 'process') return `<div class="neon-process-list">${items.map(item => `<div><b>${esc(item.number || '')}</b><p><strong>${esc(item.title || '')}</strong><span>${esc(item.text || '')}</span></p></div>`).join('')}</div>`;
    if (section.type === 'prompt') return `<div class="neon-prompt-panel${section.secondary ? ' neon-prompt-panel-secondary' : ''}"><div class="neon-prompt-head"><div><span class="eyebrow">${esc(section.label || 'ПРОМПТ')}</span><h3>${esc(section.title || '')}</h3></div><button class="button button-outline" type="button" data-copy-neon-prompt="${esc(section.key || '')}">⧉ Скопировать</button></div><pre class="neon-prompt" data-neon-prompt="${esc(section.key || '')}">${esc(section.text || '')}</pre></div>`;
    if (section.type === 'learning-note') return `<div class="neon-learning-note"><span>${uiIcon('book')}</span><p><strong>${esc(section.title || '')}</strong>${esc(section.text || '')}</p></div>`;
    if (section.type === 'fiction-note') return `<p class="neon-fiction-note">${esc(section.text || '')}</p>`;
    return '';
  }
  function renderExperimentDetail(id) {
    activeNav('experiments');
    const x = DATA.experiments.find(y => y.id === id);
    if (!x) return notFound();
    const customSections = (Array.isArray(x.pageSections) ? x.pageSections : []).map(renderExperimentSection).join('');
    const tools = Array.isArray(x.tools) ? x.tools : [];
    return pageFrame(`ЭКСПЕРИМЕНТ № ${esc(x.number)}`, esc(x.title), esc(x.description), `<div class="article-layout"><article class="article-card"><div class="card-topline"><span class="tag">${esc(x.category)}</span><span class="status">● ${esc(x.status)}</span></div><h2>Что это за эксперимент?</h2><p>${esc(x.details)}</p>${customSections}<h3>Инструменты</h3><p>${tools.map(t => `<span class="tag">${esc(t)}</span>`).join(' ')}</p><div class="hero-actions"><a class="button" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Открыть проект ↗</a><button class="button button-outline" data-save-type="experiments" data-save-id="${esc(x.id)}">${isSaved('experiments', x.id) ? '♥ В избранном' : '♡ В избранное'}</button></div></article><aside class="article-aside"><h3>Карточка проекта</h3><p><strong>Номер:</strong> ${esc(x.number)}</p><p><strong>Категория:</strong> ${esc(x.category)}</p><p><strong>Дата:</strong> ${formatDate(x.date)}</p><p><strong>Статус:</strong> ${esc(x.status)}</p>${x.asideNote ? `<p class="neon-aside-note"><strong>${esc(x.asideNote)}</strong></p>` : ''}<a class="text-link" href="#/experiments">← Все эксперименты</a></aside></div>`);
  }
  function relatedToolPrompts(tool) {
    const toolName = String(tool.name || '').toLocaleLowerCase('ru-RU');
    const aliases = {
      'google ai studio': ['gemini', 'google ai studio', 'разработка', 'создание сайтов'],
      'google gemini': ['gemini', 'google'],
      'kling ai': ['kling', 'видео', 'генерация видео'],
      'deepseek': ['deepseek', 'программирование', 'разработка', 'анализ'],
      'grok': ['grok', 'исследования', 'анализ'],
      'qwen': ['qwen', 'программирование', 'изображения', 'видео'],
      'elevenlabs': ['elevenlabs', 'озвучка', 'голос', 'аудио'],
      'claude': ['claude', 'анализ', 'разработка', 'тексты'],
      'chatgpt': ['chatgpt', 'тексты', 'разработка', 'анализ'],
      'bolt': ['bolt', 'создание сайтов', 'разработка']
    };
    const terms = [toolName, ...(aliases[toolName] || []), ...(Array.isArray(tool.tasks) ? tool.tasks : []), tool.category || ''].map(v => String(v).toLocaleLowerCase('ru-RU')).filter(v => v.length > 2);
    const stop = new Set(['для', 'или', 'как', 'что', 'это', 'при', 'над', 'под', 'работа', 'создание', 'генерация', 'инструмент', 'помощник', 'универсальные', 'сайтов']);
    const scored = DATA.prompts.map(prompt => {
      const haystack = [prompt.title, prompt.description, prompt.category, prompt.model, prompt.body].join(' ').toLocaleLowerCase('ru-RU');
      let score = 0;
      terms.forEach(term => { if (haystack.includes(term)) score += term === toolName ? 8 : 2 });
      if (prompt.model && prompt.model.toLocaleLowerCase('ru-RU').includes(toolName)) score += 10;
      return { prompt, score };
    }).filter(item => item.score > 0).sort((a, b) => b.score - a.score);
    return scored.slice(0, 2).map(item => item.prompt);
  }
  function renderToolDetail(id) {
    activeNav('tools');
    const x = DATA.tools.find(item => item.id === id);
    if (!x) return notFound();
    const info = TOOL_DETAILS[id] || {};
    const host = (() => { try { return new URL(x.url).hostname.replace(/^www\./, '') } catch { return x.url || '' } })();
    const tasks = Array.isArray(x.tasks) ? x.tasks : [];
    const capabilities = tasks.length ? tasks : [x.category || 'Работа с ИИ', 'Создание и обработка контента', 'Помощь в цифровых задачах'];
    const related = relatedToolPrompts(x);
    const relatedTools = DATA.tools.filter(item => item.id !== x.id && item.category === x.category).slice(0, 3);
    const savedNote = loadToolNote(id);
    const stamp = savedNote.updatedAt ? `Последнее сохранение: ${esc(new Date(savedNote.updatedAt).toLocaleString('ru-RU'))}` : 'Пока нет сохранённых заметок';
    const list = (items, kind) => `<ul class="tool-insight-list ${kind || ''}">${(items || []).map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
    const relatedMarkup = related.length ? `<section class="tool-detail-section"><div class="tool-detail-section-heading"><span class="eyebrow">ИЗ БИБЛИОТЕКИ</span><h2>Промпты, которые стоит попробовать</h2><p>Подходящие запросы из общей библиотеки. Их можно адаптировать под выбранный сервис.</p></div><div class="grid tool-detail-prompts">${related.map(promptCard).join('')}</div><a class="text-link" href="#/prompts">Вся библиотека промптов ↗</a></section>` : `<section class="tool-detail-section tool-detail-empty"><span class="eyebrow">ИЗ БИБЛИОТЕКИ</span><h2>Общие промпты для старта</h2><p>В библиотеке пока нет запроса, явно связанного с ${esc(x.name)}. Ниже есть отдельный промпт, подготовленный именно для этого сервиса.</p><a class="button button-outline" href="#/prompts">Открыть библиотеку ↗</a></section>`;
    const relatedToolsMarkup = relatedTools.length ? `<section class="tool-detail-section"><div class="tool-detail-section-heading"><span class="eyebrow">ПОХОЖИЕ ИНСТРУМЕНТЫ</span><h2>Другие сервисы этой категории</h2></div><div class="grid">${relatedTools.map(toolCard).join('')}</div></section>` : '';
    const examples = (info.examples || []).map((item, index) => `<article class="tool-example-card"><span class="tool-example-index">ПРИМЕР / ${String(index + 1).padStart(2, '0')}</span><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></article>`).join('');
    const extraSource = info.extraSourceUrl ? `<a href="${esc(info.extraSourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(info.extraSourceLabel || 'Дополнительная справка')} ↗</a>` : '';
    return pageFrame(`ИИ-ИНСТРУМЕНТ / ${esc(x.badge || 'TOOLKIT')}`, esc(x.name), esc(x.description), `
      <div class="tool-detail-hero">
        <div class="tool-detail-brand tool-card--${({ 'Универсальные помощники': 'assistant', 'Разработка сайтов': 'builder', 'Генерация изображений': 'image', 'Генерация видео': 'video', 'Музыка и звук': 'audio' })[x.category] || 'other'}" aria-hidden="true">${toolLogoMarkup(x)}</div>
        <div class="tool-detail-main"><div class="tool-detail-meta"><span class="tag">${esc(x.category || 'ИИ-инструмент')}</span><span class="tool-use-label">${esc(x.label || 'В каталоге')}</span></div><p>${esc(x.focus || x.description)}</p><div class="tool-detail-actions"><a class="button" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Перейти на сайт сервиса ↗</a><button class="button button-outline" data-save-type="tools" data-save-id="${esc(x.id)}">${isSaved('tools', x.id) ? '♥ В избранном' : '♡ В избранное'}</button></div></div>
      </div>
      <div class="tool-detail-layout">
        <article class="article-card tool-detail-article">
          <section class="tool-detail-section"><span class="eyebrow">ВОЗМОЖНОСТИ</span><h2>Что умеет ${esc(x.name)}</h2><p>${esc(x.description)}</p><div class="tool-capability-grid">${capabilities.map((task, index) => `<div class="tool-capability"><span class="tool-capability-number">${String(index + 1).padStart(2, '0')}</span><strong>${esc(task)}</strong></div>`).join('')}</div></section>
          <section class="tool-detail-section"><span class="eyebrow">ЧЕСТНЫЙ РАЗБОР</span><h2>Сильные стороны и ограничения</h2><div class="tool-strength-grid"><div class="tool-strength-card tool-strength-card--plus"><div class="tool-strength-heading"><span>＋</span><strong>Что получается хорошо</strong></div>${list(info.strengths, 'tool-insight-list--plus')}</div><div class="tool-strength-card tool-strength-card--limits"><div class="tool-strength-heading"><span>!</span><strong>Что важно учитывать</strong></div>${list(info.limits, 'tool-insight-list--limits')}</div></div></section>
          <section class="tool-detail-section"><div class="tool-free-access"><div class="tool-free-access-copy"><span class="eyebrow">БЕСПЛАТНЫЙ ДОСТУП</span><h2>${esc(info.freeTitle || 'Условия зависят от плана')}</h2><p>${esc(info.freeText || 'Проверь актуальные условия на официальном сайте сервиса.')}</p><small>Сведения сверены 20 декабря 2026 года. Тарифы, квоты и доступность функций могут измениться.</small></div><div class="tool-free-access-links"><a class="button button-outline" href="${esc(info.sourceUrl || x.url)}" target="_blank" rel="noopener noreferrer">${esc(info.sourceLabel || 'Официальные условия')} ↗</a>${extraSource}</div></div></section>
          <section class="tool-detail-section"><span class="eyebrow">ПРАКТИКА</span><h2>Примеры задач</h2><p>Конкретные сценарии, с которых удобно начать знакомство с сервисом.</p><div class="tool-example-grid">${examples}</div></section>
          <section class="tool-detail-section"><div class="tool-special-prompt-heading"><div><span class="eyebrow">ГОТОВЫЙ ЗАПРОС</span><h2>Промпт для ${esc(x.name)}</h2><p>${esc(info.promptHint || 'Подставь свои данные в квадратные скобки и отправь запрос в сервис.')}</p></div><button class="button button-outline tool-prompt-copy" type="button" data-copy-tool-prompt="${esc(x.id)}">⧉ Скопировать</button></div><pre class="tool-special-prompt">${esc(info.prompt || 'Опиши задачу, желаемый результат и ограничения. Попроси сервис сначала уточнить неизвестные детали.')}</pre></section>
          <section class="tool-detail-section"><span class="eyebrow">МОЯ ЛАБОРАТОРИЯ</span><h2>Твой опыт и заметки</h2><p>Запиши, что получилось, какие ограничения встретились и стоит ли возвращаться к этому инструменту. Запись хранится только в этом браузере на этом устройстве.</p><div class="tool-lab-note" data-tool-lab-note="${esc(x.id)}"><div class="tool-note-fields"><label class="tool-note-status-label" for="tool-note-status">Статус знакомства<select id="tool-note-status" data-tool-note-status><option ${savedNote.status === 'Не тестировал' ? 'selected' : ''}>Не тестировал</option><option ${savedNote.status === 'Тестирую' ? 'selected' : ''}>Тестирую</option><option ${savedNote.status === 'Использую регулярно' ? 'selected' : ''}>Использую регулярно</option><option ${savedNote.status === 'Не подошёл' ? 'selected' : ''}>Не подошёл</option></select></label><label class="tool-note-text-label" for="tool-note-text">Моя заметка<textarea id="tool-note-text" data-tool-note-text rows="5" maxlength="1600" placeholder="Например: хорошо справился с раскадровкой, но пришлось вручную исправить...">${esc(savedNote.text)}</textarea></label></div><div class="tool-note-footer"><span data-tool-note-stamp>${stamp}</span><button class="button" type="button" data-save-tool-note="${esc(x.id)}">Сохранить заметку</button></div></div></section>
          <section class="tool-detail-section"><span class="eyebrow">БЫСТРЫЙ СТАРТ</span><h2>Как начать работу</h2><ol class="tool-start-list"><li><strong>Открой сервис.</strong><span>Перейди на официальный сайт по кнопке выше и выбери доступный режим работы.</span></li><li><strong>Сформулируй задачу.</strong><span>Опиши желаемый результат, добавь контекст и необходимые исходные материалы.</span></li><li><strong>Уточни результат.</strong><span>Попроси сервис внести правки, сравни варианты и проверь итог перед использованием.</span></li></ol></section>
          <div class="tool-detail-bottom-cta"><div><strong>Готов попробовать ${esc(x.name)}?</strong><span>Открой сервис и проверь его на собственной задаче.</span></div><a class="button" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Запустить ↗</a></div>
        </article>
        <aside class="article-aside tool-detail-aside"><div class="tool-aside-mark" aria-hidden="true">${toolLogoMarkup(x)}</div><h3>${esc(x.name)}</h3><p><strong>Категория:</strong><br>${esc(x.category || 'Не указана')}</p><p><strong>Официальный сайт:</strong><br><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(host)} ↗</a></p><p><strong>В каталоге:</strong><br>${String(DATA.tools.findIndex(item => item.id === x.id) + 1).padStart(2, '0')} / ${String(DATA.tools.length).padStart(2, '0')}</p><p><strong>Справка обновлена:</strong><br>20.12.2026</p><a class="text-link" href="#/tools">← Все ИИ-инструменты</a></aside>
      </div>
      ${relatedMarkup}
      ${relatedToolsMarkup}
    `);
  }
  function bindToolDetail(id) {
    const saveButton = app.querySelector('[data-save-tool-note]');
    if (!saveButton) return;
    saveButton.addEventListener('click', () => {
      const status = app.querySelector('[data-tool-note-status]');
      const text = app.querySelector('[data-tool-note-text]');
      saveToolNote(id, status ? status.value : 'Не тестировал', text ? text.value.trim() : '');
    });
  }
  function renderNoteBodyBlock(block, index) {
    const text = esc(block.text || '');
    const items = Array.isArray(block.items) ? block.items : [];
    if (block.type === 'h') return `<h3>${text}</h3>`;
    if (block.type === 'p') return `<p>${text}</p>`;
    if (block.type === 'ul' || block.type === 'ol') {
      const tag = block.type === 'ol' ? 'ol' : 'ul';
      return `<${tag} class="note-list">${items.map(item => `<li>${esc(item)}</li>`).join('')}</${tag}>`;
    }
    if (block.type === 'checklist') return `<ul class="note-checklist">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
    if (block.type === 'callout') return `<aside class="note-callout"><strong>${esc(block.title || 'Важно')}</strong><p>${text}</p></aside>`;
    if (block.type === 'code') return `<section class="note-code-block" aria-label="${esc(block.label || 'Пример для копирования')}"><div class="note-code-head"><span>${esc(block.label || 'ШАБЛОН')}</span><button class="small-button primary note-copy-button" type="button" data-copy-note-code="${index}" aria-label="Скопировать ${esc(block.label || 'пример')}"><span aria-hidden="true">⧉</span><span>Скопировать</span></button></div><pre tabindex="0"><code>${text}</code></pre></section>`;
    if (block.type === 'links') return `<ul class="note-link-list">${items.map(item => { const url = String(item.url || ''); if (!/^https?:\/\//i.test(url)) return ''; return `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(item.label || url)} ↗</a></li>` }).join('')}</ul>`;
    return '';
  }
  function renderNote(id) {
    activeNav('notes');
    const x = DATA.notes.find(y => y.id === id);
    if (!x) return notFound();
    const body = (Array.isArray(x.body) ? x.body : []).map((block, index) => renderNoteBodyBlock(block, index)).join('');
    const cta = x.cta && x.cta.url ? `<a class="button" href="${esc(x.cta.url)}" target="_blank" rel="noopener noreferrer">${esc(x.cta.label || 'Открыть ссылку ↗')}</a>` : x.url ? `<a class="button" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Открыть эксперимент ↗</a>` : '';
    const kicker = `ЗАМЕТКИ / ${String(x.category || 'ЛАБОРАТОРИЯ').toUpperCase()}`;
    return pageFrame(kicker, esc(x.title), esc(x.description), `<div class="article-layout note-article-layout"><article class="article-card note-article-card"><div class="note-meta"><span>${formatDate(x.date)}</span><span>${esc(x.readTime)}</span><span>${esc(x.category)}</span></div><div class="note-article-body">${body}${cta}</div></article><aside class="article-aside"><h3>Из лаборатории</h3><p>Практические инструкции, разборы и личные выводы из экспериментов с ИИ. Сохраняй то, что пригодится в следующем проекте.</p><a class="text-link" href="#/notes">← Все заметки</a></aside></div>`);
  }
  function savedPage() { activeNav(''); const groups = [['experiments', 'Эксперименты', DATA.experiments, experimentCard], ['prompts', 'Промпты', DATA.prompts, promptCard], ['tools', 'Инструменты', DATA.tools, toolCard]]; let html = ''; groups.forEach(([type, label, items, render]) => { const matches = items.filter(x => isSaved(type, x.id)); if (matches.length) html += `<section class="section"><div class="section-heading"><div><span class="eyebrow">ИЗБРАННОЕ</span><h2>${label}</h2></div></div><div class="grid">${matches.map(render).join('')}</div></section>` }); return pageFrame('ВАША КОЛЛЕКЦИЯ', 'Избранное', 'Сохраняй проекты и промпты, к которым хочется вернуться.', html || emptyState('♡', 'Пока ничего не сохранено', 'Нажимай на сердечко в карточках, чтобы собрать свою коллекцию.')) }
  function about() { activeNav(''); return pageFrame('О ПРОЕКТЕ', 'Цифровое баловство — лаборатория цифровых экспериментов.', 'Здесь мы проверяем, что можно создать с помощью искусственного интеллекта. Делаем сайты, веб-приложения, изображения, видео и другие цифровые проекты.', `<div class="about-grid"><section class="about-panel"><h2>Не просто читаем — пробуем.</h2><p>«Цифровое баловство» — авторская площадка для экспериментов с нейросетями и цифровыми инструментами. Здесь появляются реальные разработки, полезные находки, промпты и истории о том, что получилось, а что пришлось переделывать.</p><p>Главная идея простая: интересную задумку можно попробовать воплотить, даже если раньше ты не занимался разработкой профессионально.</p><a class="button" href="https://t.me/digital_nonsense" target="_blank" rel="noopener noreferrer">Зайти в Telegram ↗</a></section><section class="about-panel"><h2>Принципы лаборатории</h2><div class="principle-list"><div class="principle"><div class="principle-icon">🧪</div><div><strong>Экспериментируем</strong><span>Проверяем идеи на практике, а не только обсуждаем их.</span></div></div><div class="principle"><div class="principle-icon">🛠️</div><div><strong>Показываем процесс</strong><span>Рассказываем об инструментах, решениях и ошибках.</span></div></div><div class="principle"><div class="principle-icon">🧠</div><div><strong>Делимся находками</strong><span>Собираем полезные промпты и сервисы в одном месте.</span></div></div><div class="principle"><div class="principle-icon">${uiIcon('lightbulb')}</div><div><strong>Не боимся странных идей</strong><span>Иногда самый интересный результат начинается с абсурда.</span></div></div></div></section></div>`) }
  function notFound() { activeNav(''); return pageFrame('404 / НЕ НАШЛИ', 'Кажется, эта идея потерялась.', 'Такой страницы пока нет. Возможно, она ещё только ждёт своего эксперимента.', `<a class="button" href="#/">Вернуться на главную ↗</a>`) }
  function render() { closeMenu(); updateSavedCount(); const r = route(); if (!r.length) { app.innerHTML = home(); return } if (r[0] === 'experiments' && r.length === 1) { app.innerHTML = catalogPage('experiments'); bindCatalog('experiments'); return } if (r[0] === 'prompts') { app.innerHTML = catalogPage('prompts'); bindCatalog('prompts'); return } if (r[0] === 'tools') { app.innerHTML = catalogPage('tools'); bindCatalog('tools'); return } if (r[0] === 'tool' && r[1]) { app.innerHTML = renderToolDetail(r[1]); bindToolDetail(r[1]); return } if (r[0] === 'notes' && r.length === 1) { app.innerHTML = catalogPage('notes'); bindCatalog('notes'); return } if (r[0] === 'notes' && r[1]) { app.innerHTML = renderNote(r[1]); return } if (r[0] === 'experiment' && r[1]) { app.innerHTML = renderExperimentDetail(r[1]); return } if (r[0] === 'saved') { app.innerHTML = savedPage(); return } if (r[0] === 'about') { app.innerHTML = about(); return } app.innerHTML = notFound() }
  function bindCatalog(type) {
    const cfg = { experiments: { items: DATA.experiments, render: experimentCard, field: x => `${x.title} ${x.description} ${x.category} ${(x.tools || []).join(' ')}`, category: x => x.category }, prompts: { items: DATA.prompts, render: promptCard, field: x => `${x.title} ${x.description} ${x.body} ${x.category}`, category: x => x.category }, tools: { items: DATA.tools, render: toolCard, field: x => `${x.name} ${x.description} ${x.category} ${x.focus || ''} ${(x.tasks || []).join(' ')} ${(x.badge || '')}`, category: x => x.category }, notes: { items: DATA.notes, render: noteCard, field: x => `${x.title} ${x.description} ${x.category}`, category: x => x.category } }[type];
    let filter = 'Все';
    let selectedTask = null;
    let currentMatches = cfg.items.slice();
    const input = document.getElementById('catalog-search');
    const grid = document.getElementById('catalog-grid');
    const count = document.getElementById('results-count');
    const taskStatus = document.getElementById('tool-task-finder-status');
    const taskReset = document.getElementById('tool-task-finder-reset');
    const taskGrid = document.getElementById('tool-task-grid');
    function update() {
      const term = input.value.trim().toLowerCase();
      const preset = selectedTask ? TOOL_TASK_PRESETS.find(task => task.id === selectedTask) : null;
      const matches = cfg.items.filter(x => (filter === 'Все' || (type === 'prompts' && filter === 'Избранное' ? isSaved('prompts', x.id) : cfg.category(x) === filter)) && cfg.field(x).toLowerCase().includes(term) && (!preset || toolMatchesTask(x, preset)));
      currentMatches = matches;
      if (matches.length) { grid.innerHTML = matches.map(cfg.render).join('') }
      else if (preset) { grid.innerHTML = emptyState(uiIcon('search'), 'Пока не нашли подходящие инструменты', 'Сбрось выбор задачи или измени поисковый запрос и категорию.') }
      else { grid.innerHTML = emptyState('⌕', 'Ничего не найдено', 'Попробуй изменить запрос или выбрать другую категорию.') }
      count.textContent = `Найдено: ${matches.length}`;
      if (taskStatus) {
        taskStatus.textContent = preset ? `Подборка для задачи «${preset.title}»: ${matches.length} ${pluralRu(matches.length, 'инструмент', 'инструмента', 'инструментов')}. Поиск и категории тоже учитываются.` : 'Выбери задачу — покажем подходящие сервисы.';
        taskReset.disabled = !preset;
        taskGrid.querySelectorAll('[data-task-preset]').forEach(button => {
          const active = button.dataset.taskPreset === selectedTask;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-pressed', String(active));
        });
      }
    }
    input.addEventListener('input', update);
    document.getElementById('catalog-filters').addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      filter = btn.dataset.filter;
      document.querySelectorAll('#catalog-filters [data-filter]').forEach(b => b.classList.toggle('active', b === btn));
      update();
    });
    if (taskGrid) {
      taskGrid.addEventListener('click', e => {
        const button = e.target.closest('[data-task-preset]');
        if (!button) return;
        selectedTask = selectedTask === button.dataset.taskPreset ? null : button.dataset.taskPreset;
        update();
      });
    }
    if (taskReset) taskReset.addEventListener('click', () => { selectedTask = null; update() });
    if (type === 'prompts') {
      const randomButton = document.querySelector('[data-prompt-random]');
      if (randomButton) randomButton.addEventListener('click', () => {
        if (!currentMatches.length) { showToast('Сначала измени фильтр или поисковый запрос'); return }
        const item = currentMatches[Math.floor(Math.random() * currentMatches.length)];
        const card = [...grid.querySelectorAll('[data-prompt-card]')].find(node => node.dataset.promptCard === item.id);
        if (!card) return;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.remove('prompt-card-highlight');
        requestAnimationFrame(() => card.classList.add('prompt-card-highlight'));
        const expand = card.querySelector('[data-toggle-prompt]');
        if (expand && !card.classList.contains('is-expanded')) { card.classList.add('is-expanded'); expand.setAttribute('aria-expanded', 'true'); expand.querySelector('span:first-child').textContent = 'Свернуть' }
      });
      const buildButton = document.querySelector('[data-build-prompt]');
      const resetButton = document.querySelector('[data-reset-builder]');
      const result = document.querySelector('[data-builder-result]');
      const output = document.querySelector('[data-builder-output]');
      if (buildButton) buildButton.addEventListener('click', () => {
        const task = document.querySelector('[data-builder-task]')?.value.trim() || '';
        if (!task) { showToast('Сначала напиши, что нужно сделать'); document.querySelector('[data-builder-task]')?.focus(); return }
        const role = document.querySelector('[data-builder-role]')?.value.trim() || 'эксперт в нужной области';
        const format = document.querySelector('[data-builder-format]')?.value || 'Структурированный ответ с заголовками';
        const context = document.querySelector('[data-builder-context]')?.value.trim() || 'Не указан';
        const limits = document.querySelector('[data-builder-limits]')?.value.trim() || 'Не указаны';
        output.value = `Ты — ${role}.\n\nЗАДАЧА\n${task}\n\nКОНТЕКСТ И ИСХОДНЫЕ ДАННЫЕ\n${context}\n\nФОРМАТ РЕЗУЛЬТАТА\n${format}\n\nОГРАНИЧЕНИЯ И ПОЖЕЛАНИЯ\n${limits}\n\nПРАВИЛА РАБОТЫ\nСначала убедись, что правильно понял задачу. Не выдумывай отсутствующие факты и явно отмечай предположения. Если без уточнений высок риск ошибиться, задай конкретные вопросы. Дай результат в указанном формате и в конце кратко перечисли, что требует проверки.`;
        result.hidden = false;
        output.focus();
      });
      if (resetButton) resetButton.addEventListener('click', () => {
        document.querySelectorAll('[data-builder-task],[data-builder-role],[data-builder-context],[data-builder-limits]').forEach(field => field.value = '');
        const format = document.querySelector('[data-builder-format]'); if (format) format.selectedIndex = 0;
        if (result) result.hidden = true;
        if (output) output.value = '';
      });
    }
  }
  document.addEventListener('click', e => {
    const fillToggle = e.target.closest('[data-toggle-fill]');
    if (fillToggle) {
      const card = fillToggle.closest('.prompt-card');
      const panel = card?.querySelector('[data-prompt-fill-panel]');
      if (!panel) return;
      const open = panel.hidden;
      panel.hidden = !open;
      fillToggle.setAttribute('aria-expanded', String(open));
      fillToggle.textContent = open ? 'Скрыть поля' : 'Заполнить поля';
      if (open) panel.querySelector('input')?.focus();
      return;
    }
    const filledCopy = e.target.closest('[data-copy-filled]');
    if (filledCopy) {
      const item = DATA.prompts.find(x => x.id === filledCopy.dataset.copyFilled);
      const card = filledCopy.closest('.prompt-card');
      if (!item || !card) return;
      let result = String(item.body || '');
      const placeholders = [...new Set([...result.matchAll(/\[([^\]]+)\]/g)].map(match => match[1].trim()).filter(Boolean))];
      placeholders.forEach((placeholder, index) => {
        const value = card.querySelector(`[data-prompt-field="${index}"]`)?.value.trim();
        if (value) result = result.split(`[${placeholder}]`).join(value);
      });
      copyText(result);
      return;
    }
    const builderCopy = e.target.closest('[data-copy-builder]');
    if (builderCopy) { const output = document.querySelector('[data-builder-output]'); if (output && output.value.trim()) copyText(output.value); return; }
    const expand = e.target.closest('[data-toggle-prompt]');
    if (expand) { const card = expand.closest('.prompt-card'); if (!card) return; const isExpanded = card.classList.toggle('is-expanded'); expand.setAttribute('aria-expanded', String(isExpanded)); expand.querySelector('span:first-child').textContent = isExpanded ? 'Свернуть' : 'Показать промпт'; return }
    const save = e.target.closest('[data-save-type]');
    if (save) { e.preventDefault(); toggleSaved(save.dataset.saveType, save.dataset.saveId); return }
    const noteCodeCopy = e.target.closest('[data-copy-note-code]');
    if (noteCodeCopy) { const code = noteCodeCopy.closest('.note-code-block')?.querySelector('code'); if (code) copyText(code.textContent || ''); return }
    const copy = e.target.closest('[data-copy-prompt]');
    if (copy) { const item = DATA.prompts.find(x => x.id === copy.dataset.copyPrompt); if (item) copyText(item.body); return }
    const toolCopy = e.target.closest('[data-copy-tool-prompt]');
    if (toolCopy) { const item = TOOL_DETAILS[toolCopy.dataset.copyToolPrompt]; if (item && item.prompt) copyText(item.prompt); return }
    const neonPromptCopy = e.target.closest('[data-copy-neon-prompt]');
    if (neonPromptCopy) { const key = neonPromptCopy.dataset.copyNeonPrompt; const prompt = document.querySelector(`[data-neon-prompt=\"${key}\"]`); if (prompt) copyText(prompt.textContent); return }
    const madPromptCopy = e.target.closest('[data-copy-mad-prompt]');
    if (madPromptCopy) { const key = madPromptCopy.dataset.copyMadPrompt; const prompt = document.querySelector(`[data-mad-prompt-text=\"${key}\"]`); if (prompt) copyText(prompt.textContent); return }
  });
  menuToggle.addEventListener('click', () => { const open = !nav.classList.contains('open'); nav.classList.toggle('open', open); if (open) siteHeader?.classList.remove('is-scroll-hidden'); menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню') });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu() }); window.addEventListener('hashchange', () => { render(); siteHeader?.classList.remove('is-scroll-hidden'); window.scrollTo({ top: 0, behavior: reducedMotionMedia.matches ? 'auto' : 'smooth' }); queueScrollUi() });
  updateSavedCount(); render();
  queueScrollUi();
})();
