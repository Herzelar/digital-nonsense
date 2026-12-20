(() => {
  'use strict';
  const DATA = window.SITE_DATA || {experiments:[],prompts:[],tools:[],notes:[]};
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
  const STORE_KEY = 'digitalPlaygroundSavedV1';
  let saved = loadSaved();
  let toastTimer;

  function loadSaved(){try{return JSON.parse(localStorage.getItem(STORE_KEY)||'[]')}catch{return []}}
  function saveSaved(){localStorage.setItem(STORE_KEY,JSON.stringify(saved));updateSavedCount()}
  function updateSavedCount(){savedCount.textContent=String(saved.length)}
  function route(){return (location.hash.replace(/^#\/?/, '')||'').split('/').filter(Boolean)}
  function go(path){location.hash='/' + path.replace(/^\//,'')}
  function esc(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2300)}
  function isSaved(type,id){return saved.some(x=>x.type===type&&x.id===id)}
  function toggleSaved(type,id){const exists=isSaved(type,id);saved=exists?saved.filter(x=>!(x.type===type&&x.id===id)):[...saved,{type,id}];saveSaved();render();showToast(exists?'Удалено из избранного':'Добавлено в избранное')}
  async function copyText(value){try{await navigator.clipboard.writeText(value);showToast('Скопировано в буфер обмена')}catch{const area=document.createElement('textarea');area.value=value;document.body.appendChild(area);area.select();try{document.execCommand('copy');showToast('Скопировано в буфер обмена')}catch{showToast('Не удалось скопировать автоматически')}area.remove()}}
  function loadToolNote(id){
    try{
      const notes=JSON.parse(localStorage.getItem(TOOL_NOTES_STORE_KEY)||'{}');
      const note=notes&&typeof notes==='object'?notes[id]:null;
      return note&&typeof note==='object'?{status:String(note.status||'Не тестировал'),text:String(note.text||''),updatedAt:String(note.updatedAt||'')}:{status:'Не тестировал',text:'',updatedAt:''};
    }catch{return {status:'Не тестировал',text:'',updatedAt:''}}
  }
  function saveToolNote(id,status,text){
    try{
      const notes=JSON.parse(localStorage.getItem(TOOL_NOTES_STORE_KEY)||'{}')||{};
      notes[id]={status,text,updatedAt:new Date().toISOString()};
      localStorage.setItem(TOOL_NOTES_STORE_KEY,JSON.stringify(notes));
      showToast('Заметка сохранена в этом браузере');
      const stamp=document.querySelector('[data-tool-note-stamp]');
      if(stamp)stamp.textContent='Сохранено: '+new Date(notes[id].updatedAt).toLocaleString('ru-RU');
    }catch{showToast('Браузер не разрешил сохранить заметку')}
  }
  function activeNav(key){document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===key))}
  function closeMenu(){nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Открыть меню')}
  function pageFrame(kicker,title,description,content){return `<section class="page"><div class="page-heading"><span class="eyebrow">${esc(kicker)}</span><h1>${title}</h1><p>${description}</p></div>${content}</section>`}
  function saveButton(type,id){const on=isSaved(type,id);return `<button class="save-button ${on?'saved':''}" data-save-type="${type}" data-save-id="${esc(id)}" aria-label="${on?'Убрать из':'Добавить в'} избранное" title="${on?'Убрать из':'Добавить в'} избранное">${on?'♥':'♡'}</button>`}
  function experimentCard(x){
    const categoryClass=({'Генераторы':'generator','Сайты':'website','Веб-приложения':'app','Игры':'game','Видео и изображения':'media','Другие':'other'})[x.category]||'other';
    const statusClass=({'Готов':'ready','В разработке':'progress','Архив':'archived'})[x.status]||'other';
    const tools=Array.isArray(x.tools)?x.tools:[];
    const toolChips=tools.slice(0,3).map(tool=>`<span class="project-tool">${esc(tool)}</span>`).join('');
    const extraTools=tools.length>3?`<span class="project-tool project-tool-more">+${tools.length-3}</span>`:'';
    return `<article class="card project-card">
      <div class="project-visual project-visual--${categoryClass}" aria-label="Превью проекта ${esc(x.title)}">
        <div class="project-visual-grid" aria-hidden="true"></div>
        <div class="project-visual-orbit project-visual-orbit-a" aria-hidden="true"></div>
        <div class="project-visual-orbit project-visual-orbit-b" aria-hidden="true"></div>
        <div class="project-visual-top"><span class="project-index"><i></i> EXPERIMENT / ${esc(x.number)}</span><span class="project-status project-status--${statusClass}">${esc(x.status)}</span></div>
        ${saveButton('experiments',x.id).replace('save-button','save-button project-save')}
        <div class="project-visual-art"><span class="project-art-halo"></span><span class="project-art-icon">${esc(x.icon||'✳')}</span><span class="project-art-label project-art-label-left">IDEA</span><span class="project-art-label project-art-label-right">AI / LAB</span></div>
        <div class="project-visual-bottom"><span>DIGITAL PLAYGROUND</span><span>№ ${esc(x.number)}</span></div>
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
  function promptCard(x){
    const body=String(x.body||'');
    const placeholders=[...new Set([...body.matchAll(/\[([^\]]+)\]/g)].map(match=>match[1].trim()).filter(Boolean))];
    const wordCount=body.trim()?body.trim().split(/\s+/).length:0;
    const promptIndex=String(Math.max(0,DATA.prompts.findIndex(item=>item.id===x.id)+1)).padStart(2,'0');
    const promptId=`prompt-body-${String(x.id).replace(/[^a-zA-Z0-9_-]/g,'-')}`;
    const placeholderMarkup=placeholders.length?`<div class="prompt-variables"><span class="prompt-variables-label">Поля для замены</span><div class="prompt-variable-list">${placeholders.map(value=>`<span class="prompt-variable">${esc(value)}</span>`).join('')}</div></div>`:'';
    return `<article class="card prompt-card prompt-card-v2">
      <div class="prompt-card-head">
        <div class="prompt-card-labels"><span class="tag">${esc(x.category)}</span><span class="prompt-model"><i aria-hidden="true"></i>${esc(x.model||'Универсальный')}</span></div>
        ${saveButton('prompts',x.id)}
      </div>
      <div class="prompt-card-content">
        <div class="prompt-card-overline"><span>PROMPT / ${promptIndex}</span><span>${wordCount} ${pluralRu(wordCount,'слово','слова','слов')}</span></div>
        <h3>${esc(x.title)}</h3>
        <p class="prompt-description">${esc(x.description)}</p>
        <div class="prompt-text-wrap">
          <div class="prompt-text-heading"><span class="prompt-code-dot"></span><span>ТЕКСТ ЗАПРОСА</span><span class="prompt-code-lang">${esc(x.model||'AI')}</span></div>
          <div class="prompt-text" id="${esc(promptId)}">${esc(body)}</div>
          ${placeholderMarkup}
        </div>
        <div class="prompt-card-bottom">
          <button class="prompt-expand" type="button" data-toggle-prompt aria-expanded="false" aria-controls="${esc(promptId)}"><span>Показать промпт</span><span class="prompt-expand-icon" aria-hidden="true">⌄</span></button>
          <button class="small-button primary prompt-copy" type="button" data-copy-prompt="${esc(x.id)}"><span aria-hidden="true">⧉</span> Скопировать</button>
        </div>
      </div>
    </article>`
  }
  function toolCard(x){
    const kind=({'Универсальные помощники':'assistant','Разработка сайтов':'builder','Генерация изображений':'image','Генерация видео':'video','Музыка и звук':'audio'})[x.category]||'other';
    const host=(()=>{try{return new URL(x.url).hostname.replace(/^www\./,'')}catch{return x.url||''}})();
    const tasks=Array.isArray(x.tasks)?x.tasks:[];
    const taskMarkup=tasks.slice(0,4).map(task=>`<span class="tool-task">${esc(task)}</span>`).join('');
    const index=String(Math.max(0,DATA.tools.findIndex(item=>item.id===x.id)+1)).padStart(2,'0');
    return `<article class="card tool-card tool-card-v2 tool-card--${kind}">
      <div class="tool-card-visual">
        <div class="tool-card-grid" aria-hidden="true"></div>
        <div class="tool-card-orbit tool-card-orbit-a" aria-hidden="true"></div>
        <div class="tool-card-orbit tool-card-orbit-b" aria-hidden="true"></div>
        <div class="tool-card-visual-top"><span class="tool-card-index"><i></i> TOOL / ${index}</span><span class="tool-card-visual-label">${esc(x.badge||'DIGITAL TOOLKIT')}</span></div>
        ${saveButton('tools',x.id).replace('save-button','save-button tool-save')}
        <div class="tool-brand-mark"><span>${esc(x.icon||String(x.name||'?').slice(0,1))}</span></div>
        <div class="tool-card-visual-bottom"><span>${esc(host)}</span><span>READY TO EXPLORE ↗</span></div>
      </div>
      <div class="tool-card-content">
        <div class="tool-card-meta"><span class="tag">${esc(x.category)}</span><span class="tool-use-label">${esc(x.label||'В каталоге')}</span></div>
        <h3>${esc(x.name)}</h3>
        <p class="tool-description">${esc(x.description)}</p>
        ${x.focus?`<div class="tool-focus"><span class="tool-focus-dot"></span><span>${esc(x.focus)}</span></div>`:''}
        ${taskMarkup?`<div class="tool-tasks"><span class="tool-tasks-label">ПОДХОДИТ ДЛЯ</span><div class="tool-task-list">${taskMarkup}</div></div>`:''}
        <div class="tool-card-actions"><a class="tool-details-button" href="#/tool/${esc(x.id)}">Подробнее <span aria-hidden="true">→</span></a><a class="tool-visit-button" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><span>Открыть сервис</span><span aria-hidden="true">↗</span></a></div>
      </div>
    </article>`
  }
  function noteCard(x){return `<article class="card"><div class="card-visual"><span class="visual-index">FIELD NOTES</span><span class="visual-symbol">✎</span><span class="visual-type">${esc(x.category)}</span></div><div class="card-body"><div class="card-topline"><span class="tag">${esc(x.category)}</span><span class="card-meta">${esc(x.readTime)}</span></div><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><div class="card-footer"><span class="card-meta">${formatDate(x.date)}</span><a class="card-action" href="#/notes/${esc(x.id)}">Читать ↗</a></div></div></article>`}
  function formatDate(date){if(!date)return 'Без даты';const d=new Date(date+'T12:00:00');return d.toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'})}
  function emptyState(icon,title,desc){return `<div class="empty-state"><div class="empty-icon">${icon}</div><h3>${title}</h3><p>${desc}</p></div>`}
  function pluralRu(value, one, few, many){const n=Math.abs(value)%100;const last=n%10;if(n>10&&n<20)return many;if(last>1&&last<5)return few;if(last===1)return one;return many}
  function home(){
    activeNav('home');
    const featured=DATA.experiments.slice(0,3);
    const prompts=DATA.prompts.slice(0,3);
    const primary=DATA.experiments.find(x=>x.featured)||DATA.experiments[0];
    const projectTitle=primary?esc(primary.title):'Первый цифровой эксперимент';
    const projectDescription=primary?esc(primary.description):'Небольшие идеи, которые превращаются в работающие проекты.';
    const projectNumber=primary?esc(primary.number):'001';
    const projectCategory=primary?esc(primary.category):'Эксперимент';
    const projectHref=primary?`#/experiment/${esc(primary.id)}`:'#/experiments';
    const projectIcon=primary?esc(primary.icon||'✳'):'✳';
    const projectStatus=primary?esc(primary.status):'Скоро';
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
            <span class="hero-proof-icon">✳</span>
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
              <span class="window-path">digital-playground / lab</span>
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
        <div class="metric-item"><span class="metric-value">${String(DATA.experiments.length).padStart(2,'0')}</span><span class="metric-copy"><strong>${pluralRu(DATA.experiments.length,'эксперимент','эксперимента','экспериментов')}</strong><small>в каталоге проектов</small></span></div>
        <div class="metric-divider"></div>
        <div class="metric-item"><span class="metric-value">${String(DATA.prompts.length).padStart(2,'0')}</span><span class="metric-copy"><strong>${pluralRu(DATA.prompts.length,'промпт','промпта','промптов')}</strong><small>для новых идей</small></span></div>
        <div class="metric-divider"></div>
        <div class="metric-item"><span class="metric-value">${String(DATA.tools.length).padStart(2,'0')}</span><span class="metric-copy"><strong>${pluralRu(DATA.tools.length,'инструмент','инструмента','инструментов')}</strong><small>в рабочем арсенале</small></span></div>
        <div class="metric-note"><span class="metric-spark">✳</span> Каталог постепенно растёт</div>
      </section>

      <section class="section home-section">
        <div class="section-heading"><div><span class="eyebrow">Сначала попробуем</span><h2>Эксперименты из лаборатории</h2><p>Небольшие цифровые проекты, созданные ради практики, интереса и иногда просто ради веселья.</p></div><a class="text-link" href="#/experiments">Все эксперименты <span aria-hidden="true">↗</span></a></div>
        <div class="grid">${featured.length?featured.map(experimentCard).join(''):emptyState('🧪','Пока пусто','Скоро здесь появятся первые эксперименты.')}</div>
      </section>

      <section class="section home-section">
        <div class="section-heading"><div><span class="eyebrow">Можно забрать с собой</span><h2>Промпты для дела</h2><p>Шаблоны запросов, которые помогают начать работу и не смотреть на пустой экран.</p></div><a class="text-link" href="#/prompts">Вся библиотека <span aria-hidden="true">↗</span></a></div>
        <div class="grid">${prompts.map(promptCard).join('')}</div>
      </section>

      <section class="section home-section">
        <div class="section-heading"><div><span class="eyebrow">Что в арсенале</span><h2>Инструменты для экспериментов</h2><p>Сервисы, которые помогают придумывать, создавать и проверять цифровые проекты.</p></div><a class="text-link" href="#/tools">Весь каталог <span aria-hidden="true">↗</span></a></div>
        <div class="grid">${DATA.tools.slice(0,3).map(toolCard).join('')}</div>
      </section>

      <section class="section home-section">
        <div class="section-heading"><div><span class="eyebrow">Заметки из лаборатории</span><h2>Что узнали по пути</h2><p>Истории создания, инструкции и выводы из реальных экспериментов.</p></div><a class="text-link" href="#/notes">Все заметки <span aria-hidden="true">↗</span></a></div>
        <div class="grid">${DATA.notes.slice(0,3).map(noteCard).join('')}</div>
      </section>

      <section class="feature-strip feature-strip-v2"><div class="feature-icon">✳</div><div class="feature-copy"><span class="feature-kicker">ЕСТЬ ИДЕЯ?</span><h2>Давай проверим её вместе.</h2><p>Подписывайся на Telegram: там появляются новые эксперименты, закулисье разработки и идеи, которые ещё только ждут своего часа.</p></div><a class="button button-small" href="https://t.me/digital_nonsense" target="_blank" rel="noopener noreferrer">Перейти в канал <span aria-hidden="true">↗</span></a></section>
    </section>`
  }
  const TOOL_TASK_PRESETS = [
    {id:'website',icon:'⌘',title:'Создать сайт или приложение',description:'Лендинг, веб-сервис, прототип',ids:['bolt','google-ai-studio'],keywords:['создание сайтов','создание сайта','прототипирование','веб-приложения','ai-приложений','разработка сайтов','создание веб']},
    {id:'code',icon:'{ }',title:'Написать или проверить код',description:'Программирование и поиск ошибок',ids:['chatgpt','claude','deepseek','qwen','gemini','google-ai-studio','bolt'],keywords:['программирование','работа с кодом','код','отладка','поиск и исправление','логические задачи','разработка']},
    {id:'video',icon:'▶',title:'Сгенерировать видео',description:'Ролики, анимация, сцены',ids:['kling-ai','grok','qwen'],keywords:['генерация видео','видеороликов','text-to-video','image-to-video','анимация персонажей','создание видео']},
    {id:'images',icon:'▧',title:'Создать изображение',description:'Иллюстрации и визуальные идеи',ids:['chatgpt','gemini','kling-ai','grok','qwen'],keywords:['генерация изображений','работа с изображениями','создание изображений','изображения','image-to-image']},
    {id:'audio',icon:'♫',title:'Озвучить текст или создать аудио',description:'Голоса, дубляж, звуковое сопровождение',ids:['elevenlabs'],keywords:['озвучка','генерация аудио','работа с аудио','голоса для видео','дубляж','музыка и звук','voice']},
    {id:'research',icon:'⌕',title:'Исследовать и проанализировать',description:'Поиск, документы, сложные вопросы',ids:['chatgpt','claude','gemini','deepseek','grok','qwen'],keywords:['анализ информации','анализ документов','исследования','deep research','поиск информации','поиск в интернете','работа с документами','research']},
    {id:'ideas',icon:'✦',title:'Придумать идею или написать текст',description:'Идеи, сценарии, тексты и контент',ids:['chatgpt','claude','gemini','deepseek','grok','qwen'],keywords:['генерация идей','работа с текстами','генерация текстов','подготовка тз','написание текстов','создание контента','контент']}
  ];

  function normalizeToolText(value){return String(value||'').toLocaleLowerCase('ru-RU').replace(/ё/g,'е').trim()}
  function toolMatchesTask(tool,preset){
    if(preset.ids.includes(tool.id))return true;
    const searchable=normalizeToolText([tool.name,tool.category,tool.description,tool.focus,tool.badge,...(Array.isArray(tool.tasks)?tool.tasks:[])].join(' '));
    return preset.keywords.some(keyword=>searchable.includes(normalizeToolText(keyword)));
  }
  function toolTaskFinder(){
    return `<section class="tool-task-finder" aria-labelledby="tool-task-finder-title">
      <div class="tool-task-finder-heading">
        <div><span class="tool-task-finder-overline">БЫСТРЫЙ ПОДБОР</span><h2 id="tool-task-finder-title">Что хочешь сделать?</h2><p>Выбери задачу — покажем инструменты, которые могут помочь.</p></div>
        <span class="tool-task-finder-mark" aria-hidden="true">✳</span>
      </div>
      <div class="tool-task-finder-grid" id="tool-task-grid">
        ${TOOL_TASK_PRESETS.map(task=>`<button class="tool-task-option" type="button" data-task-preset="${task.id}" aria-pressed="false"><span class="tool-task-option-icon" aria-hidden="true">${task.icon}</span><span class="tool-task-option-copy"><strong>${esc(task.title)}</strong><small>${esc(task.description)}</small></span><span class="tool-task-option-arrow" aria-hidden="true">↗</span></button>`).join('')}
      </div>
      <div class="tool-task-finder-footer"><span id="tool-task-finder-status" role="status" aria-live="polite">Выбери задачу — покажем подходящие сервисы.</span><button class="tool-task-reset" id="tool-task-finder-reset" type="button" disabled>Сбросить выбор</button></div>
    </section>`
  }

  function catalogPage(type){const configs={experiments:{key:'experiments',kicker:'01 / Практика',title:'Эксперименты',desc:'Сайты, генераторы, мини-приложения и другие проекты. Здесь идеи превращаются в работающие штуки.',items:DATA.experiments,cats:['Все','Сайты','Веб-приложения','Генераторы','Игры','Видео и изображения','Другие'],render:experimentCard,search:'Найти эксперимент…'},prompts:{key:'prompts',kicker:'02 / В помощь',title:'Библиотека промптов',desc:'Проверенные заготовки для работы с ИИ. Найди подходящий запрос, замени подсказки в квадратных скобках и адаптируй его под свою задачу.',items:DATA.prompts,cats:['Все','Создание сайтов','Разработка','Изображения','Видео','Тексты','Анализ'],render:promptCard,search:'Найти промпт…',intro:`<div class="prompt-guide"><div class="prompt-guide-icon">✳</div><div class="prompt-guide-copy"><strong>Как пользоваться библиотекой</strong><span>Открой карточку, прочитай запрос и замени текст в <b>[квадратных скобках]</b> на свои данные. Кнопка копирования забирает весь промпт целиком.</span></div><div class="prompt-guide-mark">COPY <span>→</span> ADAPT <span>→</span> CREATE</div></div>`},tools:{key:'tools',kicker:'03 / Арсенал',title:'ИИ-инструменты',desc:'Сервисы, которые помогают придумывать, создавать и проверять цифровые проекты. Здесь собраны инструменты, которые мы используем и постепенно тестируем в лаборатории.',items:DATA.tools,cats:['Все',...Array.from(new Set(DATA.tools.map(x=>x.category).filter(Boolean)))],render:toolCard,search:'Найти инструмент…',intro:`<div class="tool-catalog-intro"><div class="tool-catalog-intro-copy"><span class="tool-catalog-overline">DIGITAL PLAYGROUND / TOOLKIT</span><h2>Не коллекционируем сервисы — ищем полезные инструменты.</h2><p>В каталоге — нейросети и платформы, которые помогают превращать идеи в реальные цифровые проекты. Добавляем новые сервисы по мере знакомства и экспериментов.</p></div><div class="tool-catalog-stat"><strong>${String(DATA.tools.length).padStart(2,'0')}</strong><span>инструмента<br>в каталоге</span><i>✳</i></div></div>${toolTaskFinder()}`},notes:{key:'notes',kicker:'04 / Заметки из лаборатории',title:'Заметки и разборы',desc:'Истории создания, инструкции, наблюдения и практические выводы из цифровых экспериментов.',items:DATA.notes,cats:['Все','История создания','Инструкции','Разборы','Личный опыт'],render:noteCard,search:'Найти заметку…'}};
    const c=configs[type];activeNav(c.key);const cards=c.items.map(c.render).join('');return pageFrame(c.kicker,c.title,c.desc,`${c.intro||''}<div class="catalog-toolbar"><label class="search-wrap"><span class="search-icon">⌕</span><input id="catalog-search" type="search" placeholder="${c.search}" autocomplete="off" aria-label="Поиск"></label><div class="filter-list" id="catalog-filters">${c.cats.map((x,i)=>`<button class="filter-chip ${i===0?'active':''}" data-filter="${esc(x)}">${esc(x)}</button>`).join('')}</div></div><div class="results-line"><span id="results-count">Найдено: ${c.items.length}</span><span>${type==='prompts'?'Поиск работает и по тексту запросов':'Каталог обновляется'}</span></div><div class="grid" id="catalog-grid">${cards||emptyState('✳','Здесь пока тихо','Новые материалы скоро появятся.')}</div>`)}
  function renderExperimentDetail(id){activeNav('experiments');const x=DATA.experiments.find(y=>y.id===id);if(!x)return notFound();return pageFrame(`ЭКСПЕРИМЕНТ № ${x.number}`,esc(x.title),esc(x.description),`<div class="article-layout"><article class="article-card"><div class="card-topline"><span class="tag">${esc(x.category)}</span><span class="status">● ${esc(x.status)}</span></div><h2>Что это за эксперимент?</h2><p>${esc(x.details)}</p><h3>Инструменты</h3><p>${x.tools.map(t=>`<span class="tag">${esc(t)}</span>`).join(' ')}</p><div class="hero-actions"><a class="button" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Открыть проект ↗</a><button class="button button-outline" data-save-type="experiments" data-save-id="${esc(x.id)}">${isSaved('experiments',x.id)?'♥ В избранном':'♡ В избранное'}</button></div></article><aside class="article-aside"><h3>Карточка проекта</h3><p><strong>Номер:</strong> ${esc(x.number)}</p><p><strong>Категория:</strong> ${esc(x.category)}</p><p><strong>Дата:</strong> ${formatDate(x.date)}</p><p><strong>Статус:</strong> ${esc(x.status)}</p><a class="text-link" href="#/experiments">← Все эксперименты</a></aside></div>`)}
  function relatedToolPrompts(tool){
    const toolName=String(tool.name||'').toLocaleLowerCase('ru-RU');
    const aliases={
      'google ai studio':['gemini','google ai studio','разработка','создание сайтов'],
      'google gemini':['gemini','google'],
      'kling ai':['kling','видео','генерация видео'],
      'deepseek':['deepseek','программирование','разработка','анализ'],
      'grok':['grok','исследования','анализ'],
      'qwen':['qwen','программирование','изображения','видео'],
      'elevenlabs':['elevenlabs','озвучка','голос','аудио'],
      'claude':['claude','анализ','разработка','тексты'],
      'chatgpt':['chatgpt','тексты','разработка','анализ'],
      'bolt':['bolt','создание сайтов','разработка']
    };
    const terms=[toolName,...(aliases[toolName]||[]),...(Array.isArray(tool.tasks)?tool.tasks:[]),tool.category||''].map(v=>String(v).toLocaleLowerCase('ru-RU')).filter(v=>v.length>2);
    const stop=new Set(['для','или','как','что','это','при','над','под','работа','создание','генерация','инструмент','помощник','универсальные','сайтов']);
    const scored=DATA.prompts.map(prompt=>{
      const haystack=[prompt.title,prompt.description,prompt.category,prompt.model,prompt.body].join(' ').toLocaleLowerCase('ru-RU');
      let score=0;
      terms.forEach(term=>{if(haystack.includes(term))score+=term===toolName?8:2});
      if(prompt.model&&prompt.model.toLocaleLowerCase('ru-RU').includes(toolName))score+=10;
      return {prompt,score};
    }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score);
    return scored.slice(0,2).map(item=>item.prompt);
  }
  function renderToolDetail(id){
    activeNav('tools');
    const x=DATA.tools.find(item=>item.id===id);
    if(!x)return notFound();
    const info=TOOL_DETAILS[id]||{};
    const host=(()=>{try{return new URL(x.url).hostname.replace(/^www\./,'')}catch{return x.url||''}})();
    const tasks=Array.isArray(x.tasks)?x.tasks:[];
    const capabilities=tasks.length?tasks:[x.category||'Работа с ИИ','Создание и обработка контента','Помощь в цифровых задачах'];
    const related=relatedToolPrompts(x);
    const relatedTools=DATA.tools.filter(item=>item.id!==x.id&&item.category===x.category).slice(0,3);
    const savedNote=loadToolNote(id);
    const stamp=savedNote.updatedAt?`Последнее сохранение: ${esc(new Date(savedNote.updatedAt).toLocaleString('ru-RU'))}`:'Пока нет сохранённых заметок';
    const list=(items,kind)=>`<ul class="tool-insight-list ${kind||''}">${(items||[]).map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`;
    const relatedMarkup=related.length?`<section class="tool-detail-section"><div class="tool-detail-section-heading"><span class="eyebrow">ИЗ БИБЛИОТЕКИ</span><h2>Промпты, которые стоит попробовать</h2><p>Подходящие запросы из общей библиотеки. Их можно адаптировать под выбранный сервис.</p></div><div class="grid tool-detail-prompts">${related.map(promptCard).join('')}</div><a class="text-link" href="#/prompts">Вся библиотека промптов ↗</a></section>`:`<section class="tool-detail-section tool-detail-empty"><span class="eyebrow">ИЗ БИБЛИОТЕКИ</span><h2>Общие промпты для старта</h2><p>В библиотеке пока нет запроса, явно связанного с ${esc(x.name)}. Ниже есть отдельный промпт, подготовленный именно для этого сервиса.</p><a class="button button-outline" href="#/prompts">Открыть библиотеку ↗</a></section>`;
    const relatedToolsMarkup=relatedTools.length?`<section class="tool-detail-section"><div class="tool-detail-section-heading"><span class="eyebrow">ПОХОЖИЕ ИНСТРУМЕНТЫ</span><h2>Другие сервисы этой категории</h2></div><div class="grid">${relatedTools.map(toolCard).join('')}</div></section>`:'';
    const examples=(info.examples||[]).map((item,index)=>`<article class="tool-example-card"><span class="tool-example-index">ПРИМЕР / ${String(index+1).padStart(2,'0')}</span><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></article>`).join('');
    const extraSource=info.extraSourceUrl?`<a href="${esc(info.extraSourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(info.extraSourceLabel||'Дополнительная справка')} ↗</a>`:'';
    return pageFrame(`ИИ-ИНСТРУМЕНТ / ${esc(x.badge||'TOOLKIT')}`,esc(x.name),esc(x.description),`
      <div class="tool-detail-hero">
        <div class="tool-detail-brand tool-card--${({'Универсальные помощники':'assistant','Разработка сайтов':'builder','Генерация изображений':'image','Генерация видео':'video','Музыка и звук':'audio'})[x.category]||'other'}"><span>${esc(x.icon||String(x.name||'?').slice(0,1))}</span></div>
        <div class="tool-detail-main"><div class="tool-detail-meta"><span class="tag">${esc(x.category||'ИИ-инструмент')}</span><span class="tool-use-label">${esc(x.label||'В каталоге')}</span></div><p>${esc(x.focus||x.description)}</p><div class="tool-detail-actions"><a class="button" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Перейти на сайт сервиса ↗</a><button class="button button-outline" data-save-type="tools" data-save-id="${esc(x.id)}">${isSaved('tools',x.id)?'♥ В избранном':'♡ В избранное'}</button></div></div>
      </div>
      <div class="tool-detail-layout">
        <article class="article-card tool-detail-article">
          <section class="tool-detail-section"><span class="eyebrow">ВОЗМОЖНОСТИ</span><h2>Что умеет ${esc(x.name)}</h2><p>${esc(x.description)}</p><div class="tool-capability-grid">${capabilities.map((task,index)=>`<div class="tool-capability"><span class="tool-capability-number">${String(index+1).padStart(2,'0')}</span><strong>${esc(task)}</strong></div>`).join('')}</div></section>
          <section class="tool-detail-section"><span class="eyebrow">ЧЕСТНЫЙ РАЗБОР</span><h2>Сильные стороны и ограничения</h2><div class="tool-strength-grid"><div class="tool-strength-card tool-strength-card--plus"><div class="tool-strength-heading"><span>＋</span><strong>Что получается хорошо</strong></div>${list(info.strengths,'tool-insight-list--plus')}</div><div class="tool-strength-card tool-strength-card--limits"><div class="tool-strength-heading"><span>!</span><strong>Что важно учитывать</strong></div>${list(info.limits,'tool-insight-list--limits')}</div></div></section>
          <section class="tool-detail-section"><div class="tool-free-access"><div class="tool-free-access-copy"><span class="eyebrow">БЕСПЛАТНЫЙ ДОСТУП</span><h2>${esc(info.freeTitle||'Условия зависят от плана')}</h2><p>${esc(info.freeText||'Проверь актуальные условия на официальном сайте сервиса.')}</p><small>Сведения сверены 20 декабря 2026 года. Тарифы, квоты и доступность функций могут измениться.</small></div><div class="tool-free-access-links"><a class="button button-outline" href="${esc(info.sourceUrl||x.url)}" target="_blank" rel="noopener noreferrer">${esc(info.sourceLabel||'Официальные условия')} ↗</a>${extraSource}</div></div></section>
          <section class="tool-detail-section"><span class="eyebrow">ПРАКТИКА</span><h2>Примеры задач</h2><p>Конкретные сценарии, с которых удобно начать знакомство с сервисом.</p><div class="tool-example-grid">${examples}</div></section>
          <section class="tool-detail-section"><div class="tool-special-prompt-heading"><div><span class="eyebrow">ГОТОВЫЙ ЗАПРОС</span><h2>Промпт для ${esc(x.name)}</h2><p>${esc(info.promptHint||'Подставь свои данные в квадратные скобки и отправь запрос в сервис.')}</p></div><button class="button button-outline tool-prompt-copy" type="button" data-copy-tool-prompt="${esc(x.id)}">⧉ Скопировать</button></div><pre class="tool-special-prompt">${esc(info.prompt||'Опиши задачу, желаемый результат и ограничения. Попроси сервис сначала уточнить неизвестные детали.')}</pre></section>
          <section class="tool-detail-section"><span class="eyebrow">МОЯ ЛАБОРАТОРИЯ</span><h2>Твой опыт и заметки</h2><p>Запиши, что получилось, какие ограничения встретились и стоит ли возвращаться к этому инструменту. Запись хранится только в этом браузере на этом устройстве.</p><div class="tool-lab-note" data-tool-lab-note="${esc(x.id)}"><div class="tool-note-fields"><label class="tool-note-status-label" for="tool-note-status">Статус знакомства<select id="tool-note-status" data-tool-note-status><option ${savedNote.status==='Не тестировал'?'selected':''}>Не тестировал</option><option ${savedNote.status==='Тестирую'?'selected':''}>Тестирую</option><option ${savedNote.status==='Использую регулярно'?'selected':''}>Использую регулярно</option><option ${savedNote.status==='Не подошёл'?'selected':''}>Не подошёл</option></select></label><label class="tool-note-text-label" for="tool-note-text">Моя заметка<textarea id="tool-note-text" data-tool-note-text rows="5" maxlength="1600" placeholder="Например: хорошо справился с раскадровкой, но пришлось вручную исправить...">${esc(savedNote.text)}</textarea></label></div><div class="tool-note-footer"><span data-tool-note-stamp>${stamp}</span><button class="button" type="button" data-save-tool-note="${esc(x.id)}">Сохранить заметку</button></div></div></section>
          <section class="tool-detail-section"><span class="eyebrow">БЫСТРЫЙ СТАРТ</span><h2>Как начать работу</h2><ol class="tool-start-list"><li><strong>Открой сервис.</strong><span>Перейди на официальный сайт по кнопке выше и выбери доступный режим работы.</span></li><li><strong>Сформулируй задачу.</strong><span>Опиши желаемый результат, добавь контекст и необходимые исходные материалы.</span></li><li><strong>Уточни результат.</strong><span>Попроси сервис внести правки, сравни варианты и проверь итог перед использованием.</span></li></ol></section>
          <div class="tool-detail-bottom-cta"><div><strong>Готов попробовать ${esc(x.name)}?</strong><span>Открой сервис и проверь его на собственной задаче.</span></div><a class="button" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Запустить ↗</a></div>
        </article>
        <aside class="article-aside tool-detail-aside"><div class="tool-aside-mark">${esc(x.icon||'✳')}</div><h3>${esc(x.name)}</h3><p><strong>Категория:</strong><br>${esc(x.category||'Не указана')}</p><p><strong>Официальный сайт:</strong><br><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(host)} ↗</a></p><p><strong>В каталоге:</strong><br>${String(DATA.tools.findIndex(item=>item.id===x.id)+1).padStart(2,'0')} / ${String(DATA.tools.length).padStart(2,'0')}</p><p><strong>Справка обновлена:</strong><br>20.12.2026</p><a class="text-link" href="#/tools">← Все ИИ-инструменты</a></aside>
      </div>
      ${relatedMarkup}
      ${relatedToolsMarkup}
    `);
  }
  function bindToolDetail(id){
    const saveButton=app.querySelector('[data-save-tool-note]');
    if(!saveButton)return;
    saveButton.addEventListener('click',()=>{
      const status=app.querySelector('[data-tool-note-status]');
      const text=app.querySelector('[data-tool-note-text]');
      saveToolNote(id,status?status.value:'Не тестировал',text?text.value.trim():'');
    });
  }
  function renderNote(id){activeNav('notes');const x=DATA.notes.find(y=>y.id===id);if(!x)return notFound();const body=x.body.map(b=>b.type==='h'?`<h3>${esc(b.text)}</h3>`:`<p>${esc(b.text)}</p>`).join('');return pageFrame('ЗАМЕТКИ / ИСТОРИЯ СОЗДАНИЯ',esc(x.title),esc(x.description),`<div class="article-layout"><article class="article-card"><div class="note-meta"><span>${formatDate(x.date)}</span><span>${esc(x.readTime)}</span><span>${esc(x.category)}</span></div>${body}<a class="button" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Открыть эксперимент ↗</a></article><aside class="article-aside"><h3>Из лаборатории</h3><p>Здесь собираются истории о том, как идеи превращаются в реальные цифровые проекты.</p><a class="text-link" href="#/notes">← Все заметки</a></aside></div>`)}
  function savedPage(){activeNav('');const groups=[['experiments','Эксперименты',DATA.experiments,experimentCard],['prompts','Промпты',DATA.prompts,promptCard],['tools','Инструменты',DATA.tools,toolCard]];let html='';groups.forEach(([type,label,items,render])=>{const matches=items.filter(x=>isSaved(type,x.id));if(matches.length)html+=`<section class="section"><div class="section-heading"><div><span class="eyebrow">ИЗБРАННОЕ</span><h2>${label}</h2></div></div><div class="grid">${matches.map(render).join('')}</div></section>`});return pageFrame('ВАША КОЛЛЕКЦИЯ','Избранное','Сохраняй проекты и промпты, к которым хочется вернуться.',html||emptyState('♡','Пока ничего не сохранено','Нажимай на сердечко в карточках, чтобы собрать свою коллекцию.'))}
  function about(){activeNav('');return pageFrame('О ПРОЕКТЕ','Цифровое баловство — лаборатория цифровых экспериментов.','Здесь мы проверяем, что можно создать с помощью искусственного интеллекта. Делаем сайты, веб-приложения, изображения, видео и другие цифровые проекты.',`<div class="about-grid"><section class="about-panel"><h2>Не просто читаем — пробуем.</h2><p>«Цифровое баловство» — авторская площадка для экспериментов с нейросетями и цифровыми инструментами. Здесь появляются реальные разработки, полезные находки, промпты и истории о том, что получилось, а что пришлось переделывать.</p><p>Главная идея простая: интересную задумку можно попробовать воплотить, даже если раньше ты не занимался разработкой профессионально.</p><a class="button" href="https://t.me/digital_nonsense" target="_blank" rel="noopener noreferrer">Зайти в Telegram ↗</a></section><section class="about-panel"><h2>Принципы лаборатории</h2><div class="principle-list"><div class="principle"><div class="principle-icon">🧪</div><div><strong>Экспериментируем</strong><span>Проверяем идеи на практике, а не только обсуждаем их.</span></div></div><div class="principle"><div class="principle-icon">🛠️</div><div><strong>Показываем процесс</strong><span>Рассказываем об инструментах, решениях и ошибках.</span></div></div><div class="principle"><div class="principle-icon">🧠</div><div><strong>Делимся находками</strong><span>Собираем полезные промпты и сервисы в одном месте.</span></div></div><div class="principle"><div class="principle-icon">✳</div><div><strong>Не боимся странных идей</strong><span>Иногда самый интересный результат начинается с абсурда.</span></div></div></div></section></div>`)}
  function notFound(){activeNav('');return pageFrame('404 / НЕ НАШЛИ','Кажется, эта идея потерялась.','Такой страницы пока нет. Возможно, она ещё только ждёт своего эксперимента.',`<a class="button" href="#/">Вернуться на главную ↗</a>`)}
  function render(){closeMenu();updateSavedCount();const r=route();if(!r.length){app.innerHTML=home();return}if(r[0]==='experiments'&&r.length===1){app.innerHTML=catalogPage('experiments');bindCatalog('experiments');return}if(r[0]==='prompts'){app.innerHTML=catalogPage('prompts');bindCatalog('prompts');return}if(r[0]==='tools'){app.innerHTML=catalogPage('tools');bindCatalog('tools');return}if(r[0]==='tool'&&r[1]){app.innerHTML=renderToolDetail(r[1]);bindToolDetail(r[1]);return}if(r[0]==='notes'&&r.length===1){app.innerHTML=catalogPage('notes');bindCatalog('notes');return}if(r[0]==='notes'&&r[1]){app.innerHTML=renderNote(r[1]);return}if(r[0]==='experiment'&&r[1]){app.innerHTML=renderExperimentDetail(r[1]);return}if(r[0]==='saved'){app.innerHTML=savedPage();return}if(r[0]==='about'){app.innerHTML=about();return}app.innerHTML=notFound()}
  function bindCatalog(type){
    const cfg={experiments:{items:DATA.experiments,render:experimentCard,field:x=>`${x.title} ${x.description} ${x.category} ${(x.tools||[]).join(' ')}`,category:x=>x.category},prompts:{items:DATA.prompts,render:promptCard,field:x=>`${x.title} ${x.description} ${x.body} ${x.category}`,category:x=>x.category},tools:{items:DATA.tools,render:toolCard,field:x=>`${x.name} ${x.description} ${x.category} ${x.focus||''} ${(x.tasks||[]).join(' ')} ${(x.badge||'')}`,category:x=>x.category},notes:{items:DATA.notes,render:noteCard,field:x=>`${x.title} ${x.description} ${x.category}`,category:x=>x.category}}[type];
    let filter='Все';
    let selectedTask=null;
    const input=document.getElementById('catalog-search');
    const grid=document.getElementById('catalog-grid');
    const count=document.getElementById('results-count');
    const taskStatus=document.getElementById('tool-task-finder-status');
    const taskReset=document.getElementById('tool-task-finder-reset');
    const taskGrid=document.getElementById('tool-task-grid');
    function update(){
      const term=input.value.trim().toLowerCase();
      const preset=selectedTask?TOOL_TASK_PRESETS.find(task=>task.id===selectedTask):null;
      const matches=cfg.items.filter(x=>(filter==='Все'||cfg.category(x)===filter)&&cfg.field(x).toLowerCase().includes(term)&&(!preset||toolMatchesTask(x,preset)));
      if(matches.length){grid.innerHTML=matches.map(cfg.render).join('')}
      else if(preset){grid.innerHTML=emptyState('✳','Пока не нашли подходящие инструменты','Сбрось выбор задачи или измени поисковый запрос и категорию.')}
      else{grid.innerHTML=emptyState('⌕','Ничего не найдено','Попробуй изменить запрос или выбрать другую категорию.')}
      count.textContent=`Найдено: ${matches.length}`;
      if(taskStatus){
        taskStatus.textContent=preset?`Подборка для задачи «${preset.title}»: ${matches.length} ${pluralRu(matches.length,'инструмент','инструмента','инструментов')}. Поиск и категории тоже учитываются.`:'Выбери задачу — покажем подходящие сервисы.';
        taskReset.disabled=!preset;
        taskGrid.querySelectorAll('[data-task-preset]').forEach(button=>{
          const active=button.dataset.taskPreset===selectedTask;
          button.classList.toggle('is-active',active);
          button.setAttribute('aria-pressed',String(active));
        });
      }
    }
    input.addEventListener('input',update);
    document.getElementById('catalog-filters').addEventListener('click',e=>{
      const btn=e.target.closest('[data-filter]');
      if(!btn)return;
      filter=btn.dataset.filter;
      document.querySelectorAll('#catalog-filters [data-filter]').forEach(b=>b.classList.toggle('active',b===btn));
      update();
    });
    if(taskGrid){
      taskGrid.addEventListener('click',e=>{
        const button=e.target.closest('[data-task-preset]');
        if(!button)return;
        selectedTask=selectedTask===button.dataset.taskPreset?null:button.dataset.taskPreset;
        update();
      });
    }
    if(taskReset)taskReset.addEventListener('click',()=>{selectedTask=null;update()});
  }
  document.addEventListener('click',e=>{
    const expand=e.target.closest('[data-toggle-prompt]');
    if(expand){const card=expand.closest('.prompt-card');if(!card)return;const isExpanded=card.classList.toggle('is-expanded');expand.setAttribute('aria-expanded',String(isExpanded));expand.querySelector('span:first-child').textContent=isExpanded?'Свернуть':'Показать промпт';return}
    const save=e.target.closest('[data-save-type]');
    if(save){e.preventDefault();toggleSaved(save.dataset.saveType,save.dataset.saveId);return}
    const copy=e.target.closest('[data-copy-prompt]');
    if(copy){const item=DATA.prompts.find(x=>x.id===copy.dataset.copyPrompt);if(item)copyText(item.body);return}
    const toolCopy=e.target.closest('[data-copy-tool-prompt]');
    if(toolCopy){const item=TOOL_DETAILS[toolCopy.dataset.copyToolPrompt];if(item&&item.prompt)copyText(item.prompt);return}
  });
  menuToggle.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню')});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});window.addEventListener('hashchange',()=>{render();window.scrollTo({top:0,behavior:'smooth'})});
  updateSavedCount();render();
})();
