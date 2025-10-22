import './index.css';

const app = document.getElementById('root');

app.innerHTML = `
  <!-- Cookie Consent Modal -->
  <div id="cookieConsent" class="hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-brand-gold shadow-2xl z-50 p-6 md:p-8">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="text-sm text-brand-dark flex-1">
        <p>Мы используем файлы cookie для улучшения работы сайта. Продолжая использовать сайт, вы соглашаетесь с нашей <a href="#" class="text-brand-gold hover:text-brand-orange underline">Политикой конфиденциальности</a>.</p>
      </div>
      <button id="acceptCookies" class="bg-brand-gold text-white px-8 py-3 rounded-lg hover:bg-brand-orange transition-colors whitespace-nowrap font-medium">
        Принять
      </button>
    </div>
  </div>

  <!-- Back to Top Button -->
  <button id="backToTop" class="hidden fixed bottom-8 right-8 bg-brand-gold text-white p-4 rounded-full shadow-lg hover:bg-brand-orange transition-all z-40">
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
    </svg>
  </button>

  <!-- Header Navigation -->
  <header id="header" class="fixed top-0 left-0 right-0 bg-white shadow-md z-40 transition-all">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
            <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="3"/>
              <path d="M12 11c-4 0-7 2-7 6h14c0-4-3-6-7-6z"/>
            </svg>
          </div>
          <span class="font-oswald text-2xl text-brand-dark">Яблоко Ньютона</span>
        </div>

        <nav class="hidden lg:flex space-x-8">
          <a href="#about" class="text-brand-dark hover:text-brand-gold transition-colors">О школе</a>
          <a href="#for-whom" class="text-brand-dark hover:text-brand-gold transition-colors">Для кого</a>
          <a href="#services" class="text-brand-dark hover:text-brand-gold transition-colors">Услуги</a>
          <a href="#reviews" class="text-brand-dark hover:text-brand-gold transition-colors">Отзывы</a>
          <a href="#prices" class="text-brand-dark hover:text-brand-gold transition-colors">Цены</a>
          <a href="#faq" class="text-brand-dark hover:text-brand-gold transition-colors">FAQ</a>
        </nav>

        <button id="mobileMenuBtn" class="lg:hidden text-brand-dark">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div id="mobileMenu" class="hidden lg:hidden bg-white border-t border-gray-200">
      <nav class="px-4 py-4 space-y-3">
        <a href="#about" class="block py-2 text-brand-dark hover:text-brand-gold transition-colors">О школе</a>
        <a href="#for-whom" class="block py-2 text-brand-dark hover:text-brand-gold transition-colors">Для кого</a>
        <a href="#services" class="block py-2 text-brand-dark hover:text-brand-gold transition-colors">Услуги</a>
        <a href="#reviews" class="block py-2 text-brand-dark hover:text-brand-gold transition-colors">Отзывы</a>
        <a href="#prices" class="block py-2 text-brand-dark hover:text-brand-gold transition-colors">Цены</a>
        <a href="#faq" class="block py-2 text-brand-dark hover:text-brand-gold transition-colors">FAQ</a>
      </nav>
    </div>
  </header>

  <!-- Hero Section -->
  <section id="hero" class="pt-32 pb-20 bg-gradient-to-br from-brand-beige to-white bg-chess-pattern relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-4xl mx-auto">
        <h1 class="text-5xl md:text-7xl font-oswald font-extralight text-brand-dark mb-6 leading-tight">
          «Яблоко Ньютона»: <br/>Психология через шахматы
        </h1>
        <p class="text-xl md:text-2xl text-brand-dark mb-4 leading-relaxed">
          Здесь растим не только сильных игроков, но и гармоничных, уверенных в себе людей
        </p>
        <p class="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
          Бутиковая онлайн-школа шахмат для семей, где ценят внимание, заботу и развитие без давления, а не "гонку за кубками".
        </p>
        <button class="bg-brand-orange text-white px-10 py-4 rounded-lg text-lg font-medium hover:bg-brand-gold transition-colors shadow-lg">
          Записаться на бесплатное занятие
        </button>
        <p class="text-sm text-gray-600 mt-4">Без обязательств</p>
        <div class="mt-8 bg-white/60 backdrop-blur-sm p-4 rounded-lg inline-block">
          <p class="text-sm text-brand-dark">
            💡 Хотите играть с ребёнком или сами? Форматы для взрослых найдёте ниже
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 2: Not for ratings -->
  <section id="about" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-16">
        Не для рейтингов — для настоящей жизни
      </h2>
      <p class="text-xl text-center text-gray-700 mb-16 max-w-3xl mx-auto leading-relaxed">
        Главное — не баллы и медали, а рост интереса, самостоятельности и уверенности ученика.
      </p>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="bg-gradient-to-br from-brand-beige/30 to-white p-8 rounded-2xl border border-brand-gold/20 hover:shadow-xl transition-shadow">
          <div class="w-14 h-14 bg-brand-gold rounded-full flex items-center justify-center mb-6">
            <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Шахматы через психологию</h3>
          <p class="text-gray-700 leading-relaxed">
            На уроках ребёнок не только учится стратегии и логике, но и постепенно осваивает, как справляться с эмоциями, спокойнее относиться к ошибкам, проявлять себя — в игре и в жизни.
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/30 to-white p-8 rounded-2xl border border-brand-gold/20 hover:shadow-xl transition-shadow">
          <div class="w-14 h-14 bg-brand-gold rounded-full flex items-center justify-center mb-6">
            <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Только индивидуальные занятия</h3>
          <p class="text-gray-700 leading-relaxed">
            Нет групповых уроков и "потока". Все занятия проходят тет‑а‑тет с наставником. Учебный маршрут строится вокруг интересов, потребностей и характера именно вашего ребёнка.
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/30 to-white p-8 rounded-2xl border border-brand-gold/20 hover:shadow-xl transition-shadow">
          <div class="w-14 h-14 bg-brand-gold rounded-full flex items-center justify-center mb-6">
            <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Максимум внимания и доверия</h3>
          <p class="text-gray-700 leading-relaxed">
            Мы всегда на связи с семьёй и поддерживаем тёплый контакт с каждым учеником. Наставник понимает интересы, сильные стороны и возможные трудности ребёнка — и помогает справиться вовремя.
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/30 to-white p-8 rounded-2xl border border-brand-gold/20 hover:shadow-xl transition-shadow">
          <div class="w-14 h-14 bg-brand-gold rounded-full flex items-center justify-center mb-6">
            <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Атмосфера принятия</h3>
          <p class="text-gray-700 leading-relaxed">
            Никогда не сравниваем детей друг с другом, не требуем результата любой ценой. Важно вырастить веру в себя, радость открытия и желание учиться — не только побеждать.
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/30 to-white p-8 rounded-2xl border border-brand-gold/20 hover:shadow-xl transition-shadow">
          <div class="w-14 h-14 bg-brand-gold rounded-full flex items-center justify-center mb-6">
            <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Родители — в команде</h3>
          <p class="text-gray-700 leading-relaxed">
            Держим связь, делимся не только успехами, но и сложностями. Родители видят и понимают, как идёт обучение, могут влиять на формат и цели занятий.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 3: FAQ Video -->
  <section class="py-20 bg-brand-beige/20 bg-knight-pattern relative">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-5xl font-oswald font-extralight text-brand-dark text-center mb-12">
        Ответы на самые частые вопросы родителей об онлайн-обучении
      </h2>
      <div class="bg-white p-8 rounded-2xl shadow-lg">
        <div class="aspect-video bg-gray-200 rounded-xl flex items-center justify-center mb-6">
          <svg class="w-20 h-20 text-brand-gold" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
        <p class="text-center text-gray-700 text-lg">
          «Что развивают шахматы у моего ребёнка?»: 10 историй родителей
        </p>
      </div>
    </div>
  </section>

  <!-- Section 4: For Whom -->
  <section id="for-whom" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-8">
        Для кого наша школа шахмат
      </h2>
      <p class="text-xl text-center text-gray-700 mb-16">Посмотрите, возможно, вы узнаете себя:</p>

      <div class="space-y-6">
        <div class="bg-gradient-to-r from-white to-brand-beige/20 p-8 rounded-2xl border-l-4 border-brand-gold hover:shadow-lg transition-shadow">
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Для стеснительных или "особенных" детей</h3>
          <p class="text-gray-700 leading-relaxed italic">
            "Наша дочь довольно замкнутый ребенок, часто стесняется вопросов. В школе не делят детей на 'удобных' и 'сложных', к каждому есть подход. Соне нравятся спокойствие и дружеская атмосфера — теперь идёт на уроки с интересом."
          </p>
        </div>

        <div class="bg-gradient-to-r from-white to-brand-beige/20 p-8 rounded-2xl border-l-4 border-brand-gold hover:shadow-lg transition-shadow">
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Для очень активных детей</h3>
          <p class="text-gray-700 leading-relaxed italic mb-4">
            "У сына синдром дефицита внимания, и в этой школе педагоги терпеливы и внимательны. Не торопят, всегда объяснят по-разному, если что-то не понятно."
          </p>
          <a href="#" class="text-brand-gold hover:text-brand-orange underline text-sm">Как ребёнку с СДВГ могут помочь шахматы →</a>
        </div>

        <div class="bg-gradient-to-r from-white to-brand-beige/20 p-8 rounded-2xl border-l-4 border-brand-gold hover:shadow-lg transition-shadow">
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Для семей, где несколько детей</h3>
          <p class="text-gray-700 leading-relaxed italic">
            "У нас двое, и в 'Яблоке Ньютона' каждому нашли формат под интересы и характер. Нет сравнения между братьями, у каждого свой педагог — это огромная редкость!"
          </p>
        </div>

        <div class="bg-gradient-to-r from-white to-brand-beige/20 p-8 rounded-2xl border-l-4 border-brand-gold hover:shadow-lg transition-shadow">
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Для тех, кто часто переезжает или живёт за границей</h3>
          <p class="text-gray-700 leading-relaxed italic">
            "Переехали в другую страну — сын не выпал из процесса, все занятия онлайн. Приятно, что связь с коллективом не теряется, а нам всегда рассказывают, как идут дела."
          </p>
        </div>

        <div class="bg-gradient-to-r from-white to-brand-beige/20 p-8 rounded-2xl border-l-4 border-brand-gold hover:shadow-lg transition-shadow">
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Для дошкольников и младших школьников</h3>
          <p class="text-gray-700 leading-relaxed italic mb-4">
            "Паша начал заниматься в 6 лет — это его первый успех и большой шаг к самостоятельности. Стал сам хотеть решать задачки, меньше переживает из-за ошибок и учится доводить начатое до конца."
          </p>
          <a href="#" class="text-brand-gold hover:text-brand-orange underline text-sm">«А точно ли дошкольнику полезны шахматы?» →</a>
        </div>

        <div class="bg-gradient-to-r from-white to-brand-beige/20 p-8 rounded-2xl border-l-4 border-brand-gold hover:shadow-lg transition-shadow">
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Для семей, где любят шахматы, но важно не пережать</h3>
          <p class="text-gray-700 leading-relaxed italic">
            "Я с детства любил шахматы, но не хотел навязывать их ребенку. Здесь к интересу относятся бережно, не заставляют, а поддерживают увлечение. Благодаря этому Артем сам стал проявлять инициативу."
          </p>
        </div>

        <div class="bg-gradient-to-r from-white to-brand-beige/20 p-8 rounded-2xl border-l-4 border-brand-gold hover:shadow-lg transition-shadow">
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Для юных спортсменов</h3>
          <p class="text-gray-700 leading-relaxed italic">
            "Сын играет в футбол и заметил, что уроки шахмат помогли ему быстрее принимать решения на поле. А шахматные тренировки всегда можно подстроить под спортивный график."
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 5: Trust -->
  <section class="py-20 bg-gradient-to-br from-brand-purple/5 to-brand-beige/20 bg-pieces-pattern relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-16">
        Почему нам доверяют
      </h2>
      <p class="text-xl text-center text-gray-700 mb-12">О нас — в нескольких фактах:</p>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <div class="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
          <div class="text-5xl font-oswald text-brand-gold mb-4">9</div>
          <h3 class="text-xl font-oswald text-brand-dark mb-2">стран мира</h3>
          <p class="text-gray-700">Наши ученики подключаются из России, Европы, Азии, Америки — у нас настоящее международное сообщество.</p>
        </div>

        <div class="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
          <div class="text-5xl font-oswald text-brand-gold mb-4">130+</div>
          <h3 class="text-xl font-oswald text-brand-dark mb-2">учеников от 5 до 15 лет</h3>
          <p class="text-gray-700">В школе занимаются дети разных возрастов и с любыми интересами — каждому у нас удобно.</p>
        </div>

        <div class="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
          <div class="text-5xl font-oswald text-brand-gold mb-4">8</div>
          <h3 class="text-xl font-oswald text-brand-dark mb-2">опытных наставников</h3>
          <p class="text-gray-700">В команде только опытные взрослые — мастера FIDE, педагоги, психологи.</p>
        </div>

        <div class="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
          <div class="text-5xl font-oswald text-brand-gold mb-4">6</div>
          <h3 class="text-xl font-oswald text-brand-dark mb-2">книг у основателя школы</h3>
          <p class="text-gray-700">Методика построена на опыте Антонины Тер-Степонянц — автора книг и статей о детских шахматах.</p>
        </div>

        <div class="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow md:col-span-2 lg:col-span-1">
          <div class="text-5xl font-oswald text-brand-gold mb-4">40%</div>
          <h3 class="text-xl font-oswald text-brand-dark mb-2">семей пришли по рекомендации</h3>
          <p class="text-gray-700">Это для нас главный показатель доверия и результата.</p>
        </div>
      </div>

      <div class="text-center">
        <p class="text-xl text-gray-700 mb-6">Готовы познакомиться поближе?</p>
        <p class="text-gray-700 mb-8 max-w-2xl mx-auto">
          Приглашаем на пробное занятие — без всяких обязательств, просто чтобы познакомиться с нашей школой и увидеть, как обучают шахматам онлайн.
        </p>
        <button class="bg-brand-orange text-white px-10 py-4 rounded-lg text-lg font-medium hover:bg-brand-gold transition-colors shadow-lg">
          Записаться на пробное занятие
        </button>
      </div>
    </div>
  </section>

  <!-- Section 6: Our Principles -->
  <section class="py-20 bg-white">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-16">
        Наши принципы
      </h2>

      <div class="space-y-6">
        <div class="flex gap-4 items-start p-6 bg-gradient-to-r from-brand-beige/20 to-transparent rounded-xl">
          <div class="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span class="text-white font-bold">✓</span>
          </div>
          <div>
            <h3 class="text-xl font-oswald text-brand-dark mb-2">У каждого свой маршрут</h3>
            <p class="text-gray-700">программа и темп подбираются индивидуально, с учётом интересов семьи.</p>
          </div>
        </div>

        <div class="flex gap-4 items-start p-6 bg-gradient-to-r from-brand-beige/20 to-transparent rounded-xl">
          <div class="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span class="text-white font-bold">✓</span>
          </div>
          <div>
            <h3 class="text-xl font-oswald text-brand-dark mb-2">Ошибаться — нормально</h3>
            <p class="text-gray-700">ошибки не критикуют, а поддерживают и вместе разбирают.</p>
          </div>
        </div>

        <div class="flex gap-4 items-start p-6 bg-gradient-to-r from-brand-beige/20 to-transparent rounded-xl">
          <div class="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span class="text-white font-bold">✓</span>
          </div>
          <div>
            <h3 class="text-xl font-oswald text-brand-dark mb-2">Открытость с родителями</h3>
            <p class="text-gray-700">всегда честная связь и совместный поиск решений.</p>
          </div>
        </div>

        <div class="flex gap-4 items-start p-6 bg-gradient-to-r from-brand-beige/20 to-transparent rounded-xl">
          <div class="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span class="text-white font-bold">✓</span>
          </div>
          <div>
            <h3 class="text-xl font-oswald text-brand-dark mb-2">Главное — учиться думать</h3>
            <p class="text-gray-700">ценим рассуждения, самостоятельность и радость, а не только результаты.</p>
          </div>
        </div>

        <div class="flex gap-4 items-start p-6 bg-gradient-to-r from-brand-beige/20 to-transparent rounded-xl">
          <div class="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span class="text-white font-bold">✓</span>
          </div>
          <div>
            <h3 class="text-xl font-oswald text-brand-dark mb-2">Замечаем маленькие успехи</h3>
            <p class="text-gray-700">поддерживаем прогресс, даже если он не сразу заметен.</p>
          </div>
        </div>

        <div class="flex gap-4 items-start p-6 bg-gradient-to-r from-brand-beige/20 to-transparent rounded-xl">
          <div class="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span class="text-white font-bold">✓</span>
          </div>
          <div>
            <h3 class="text-xl font-oswald text-brand-dark mb-2">Учимся вместе</h3>
            <p class="text-gray-700">наставники растут с детьми — обсуждают сложные ситуации внутри команды.</p>
          </div>
        </div>
      </div>

      <div class="mt-12 text-center">
        <p class="text-xl text-gray-700 mb-6">
          Мы — не просто шахматная школа. Мы — пространство для развития личности, где важен каждый.
        </p>
        <a href="#" class="text-brand-gold hover:text-brand-orange underline text-lg">
          Почему семьи выбрали и остаются с нами годами →
        </a>
      </div>
    </div>
  </section>

  <!-- Section 7: Not in Top Rankings -->
  <section class="py-20 bg-brand-purple/10 bg-chess-pattern relative">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-4xl md:text-5xl font-oswald font-extralight text-brand-dark mb-8">
        Почему мы не в топовых рейтингах
      </h2>
      <p class="text-lg text-gray-700 leading-relaxed mb-6">
        Топовые рейтинги шахматных школ — это про количество, а у нас в приоритете качество: искреннее внимание и личное общение с каждой семьёй.
      </p>
      <p class="text-lg text-gray-700 leading-relaxed mb-6">
        Мы осознанно остаёмся небольшой школой, где нет случайных учеников и анонимности — отсюда наш "вне рейтинговый" подход.
      </p>
      <p class="text-xl font-oswald text-brand-gold">
        Быть оригиналом — наш осознанный выбор.
      </p>
      <div class="mt-8">
        <a href="#" class="text-brand-gold hover:text-brand-orange underline">
          «Думала, шахматы будут ему полезны!», или Как эта игра изменила моего ребёнка →
        </a>
      </div>
    </div>
  </section>

  <!-- Section 8: Founder Story -->
  <section class="py-20 bg-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-16">
        История основателя школы
      </h2>

      <div class="flex flex-col md:flex-row gap-12 items-center">
        <div class="md:w-1/3">
          <div class="w-64 h-64 bg-gradient-to-br from-brand-gold to-brand-orange rounded-full mx-auto flex items-center justify-center">
            <svg class="w-32 h-32 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
        </div>
        <div class="md:w-2/3">
          <h3 class="text-3xl font-oswald text-brand-dark mb-4">Антонина Тер-Степонянц</h3>
          <p class="text-gray-700 leading-relaxed mb-6">
            Руководитель школы, мастер FIDE, дипломированный педагог, спортивный психолог и человек, который знает, как объяснить ход конём даже коту.
          </p>
          <p class="text-gray-700 leading-relaxed mb-6">
            Автор книги "Мой ребёнок — шахматист" и тучи статей. Находит общий язык с любыми детьми, особенно с теми, кто не сидит на месте, витает в облаках или просто считает шахматы скучными (пока).
          </p>
          <a href="#" class="inline-block bg-brand-gold text-white px-8 py-3 rounded-lg hover:bg-brand-orange transition-colors">
            Узнать больше об основателях школы
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 9: Services -->
  <section id="services" class="py-20 bg-gradient-to-br from-brand-beige/30 to-white bg-knight-pattern relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-16">
        Наши услуги
      </h2>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8" id="prices">
        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-brand-gold">
          <div class="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mb-6">
            <svg class="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Индивидуальные занятия для детей</h3>
          <p class="text-gray-700 leading-relaxed mb-6">
            Занятия один на один — подберём наставника для новичка, увлечённого "профи", или совсем непоседы.
          </p>
          <a href="#" class="text-brand-gold hover:text-brand-orange underline">Подробнее →</a>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-brand-gold">
          <div class="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mb-6">
            <svg class="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Спарринг-занятия</h3>
          <p class="text-gray-700 leading-relaxed mb-6">
            Тренировочные партии и отработка навыков со сверстниками — только для наших учеников.
          </p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-brand-gold">
          <div class="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mb-6">
            <svg class="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Онлайн-платформа NA-chess</h3>
          <p class="text-gray-700 leading-relaxed mb-6">
            Задания, анализ партий, учёт результатов, чат с тренером. Бесплатно для всех учеников.
          </p>
          <a href="#" class="text-brand-gold hover:text-brand-orange underline">Что такое NA-chess и кому она нужна →</a>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-brand-gold">
          <div class="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mb-6">
            <svg class="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Школьные турниры</h3>
          <p class="text-gray-700 leading-relaxed mb-6">
            Регулярные бесплатные турниры для своих. Дружеская атмосфера, новые ходы, настоящие эмоции.
          </p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-brand-gold">
          <div class="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mb-6">
            <svg class="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Консультации для родителей</h3>
          <p class="text-gray-700 leading-relaxed mb-6">
            Любые вопросы про мотивацию, учебные трудности, шахматы "дома" или что делать, если ребёнок вдруг решил бросить. Индивидуально и по-человечески.
          </p>
          <a href="#" class="text-brand-gold hover:text-brand-orange underline">Консультация для родителей шахматистов →</a>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-brand-gold">
          <div class="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mb-6">
            <svg class="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-oswald text-brand-dark mb-4">Для взрослых</h3>
          <p class="text-gray-700 leading-relaxed mb-6">
            Если хочется потренироваться самому, поднять рейтинг или получить совет — тоже поможем.
          </p>
          <a href="#" class="text-brand-gold hover:text-brand-orange underline">Нескучные шахматы для взрослых →</a>
        </div>
      </div>

      <div class="text-center mt-12">
        <a href="#" class="text-brand-gold hover:text-brand-orange underline text-lg">
          Вот страница где все-все наши услуги →
        </a>
      </div>
    </div>
  </section>

  <!-- Section 10: Student Victories -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-16">
        Маленькие и большие победы наших учеников
      </h2>

      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Первые медали и кубки</h4>
          <p class="text-gray-700 text-sm italic">
            "За время занятий сын выполнил второй юношеский разряд, выиграл первый кубок и несколько медалей. Индивидуальный подход помог ему поверить в себя и получать удовольствие от побед."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Передать свой опыт</h4>
          <p class="text-gray-700 text-sm italic">
            "Сын начал объяснять приёмы брату. Был замкнутым, а теперь стал командным игроком."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Шахматы для гиперактивных</h4>
          <p class="text-gray-700 text-sm italic">
            "У Саши СДВГ, и мы думали, что усидчивость — не про него. А сейчас он спокойно занимается часами, ходит на турниры и получает радость от игры."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Поддержка других</h4>
          <p class="text-gray-700 text-sm italic">
            "После проигрыша дочка первой подошла утешать соперницу. Для меня это стало главным достижением."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Возвращение после выгорания</h4>
          <p class="text-gray-700 text-sm italic">
            "Георгий после перерыва снова увлёкся шахматами, сам выбрал турниры и в последний раз завоевал кубок."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Победа над страхом</h4>
          <p class="text-gray-700 text-sm italic">
            "Сын раньше боялся играть на публике, а теперь сам доходит до конца турнира — стал спокойнее и увереннее."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Путь к разряду</h4>
          <p class="text-gray-700 text-sm italic">
            "Оля выполнила разряд и гордится собой. Победила неуверенность и достигла результата — это важный шаг."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Осознанная радость учиться</h4>
          <p class="text-gray-700 text-sm italic">
            "Теперь не гонимся за результатом — ребёнок сам говорит: 'Мне просто нравится играть!' Это настроение для нас дороже всех грамот."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Первые победы над взрослыми</h4>
          <p class="text-gray-700 text-sm italic">
            "Дочка стала обыгрывать не только сверстников, но и родителей."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Шахматы для всей семьи</h4>
          <p class="text-gray-700 text-sm italic">
            "Сначала занимался только сын, но вскоре к занятиям присоединились и брат, и папа."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Конструктивное отношение к проигрышам</h4>
          <p class="text-gray-700 text-sm italic">
            "После поражения просит разобрать партию, а не расстраивается."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Самостоятельность и привычка к труду</h4>
          <p class="text-gray-700 text-sm italic">
            "Научился доводить занятия до конца и самостоятельно тренироваться онлайн."
          </p>
        </div>

        <div class="bg-gradient-to-br from-brand-beige/20 to-white p-6 rounded-xl border-l-4 border-brand-gold md:col-span-2">
          <h4 class="font-oswald text-lg text-brand-dark mb-2">Преодолели страх к онлайн-обучению</h4>
          <p class="text-gray-700 text-sm italic">
            "Сначала были сомнения насчёт формата, но теперь онлайн-уроки нравятся даже больше, чем очные."
          </p>
        </div>
      </div>

      <div class="mt-12 text-center">
        <p class="text-xl text-gray-700 mb-6">
          Какие задачи хотите с помощью шахмат решить вы? Расскажете?
        </p>
        <a href="#" class="text-brand-gold hover:text-brand-orange underline text-lg">
          Еще больше наших кейсов здесь →
        </a>
      </div>
    </div>
  </section>

  <!-- Section 11: Parent Reviews -->
  <section id="reviews" class="py-20 bg-gradient-to-br from-brand-purple/5 to-brand-beige/20 bg-pieces-pattern relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-16">
        Отзывы родителей
      </h2>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h4 class="font-oswald text-xl text-brand-dark mb-3">Принятие и индивидуальный подход</h4>
          <p class="text-gray-700 mb-4 italic leading-relaxed">
            "Мы долго искали, кто сможет с пониманием отнестись к особенностям сына. Здесь его приняли, не сравнивали с другими — и он сам стал спокойнее, появился интерес."
          </p>
          <p class="text-sm text-brand-gold">— Ольга, мама Ильи</p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h4 class="font-oswald text-xl text-brand-dark mb-3">Настоящий интерес к занятиям</h4>
          <p class="text-gray-700 mb-4 italic leading-relaxed">
            "Думала, не усидит ни минуты… Но сын ждёт каждый урок! Теперь рисует партии и сам просит новые задачки."
          </p>
          <p class="text-sm text-brand-gold">— Екатерина, мама Вовы</p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h4 class="font-oswald text-xl text-brand-dark mb-3">Шахматы + спорт = уверенность</h4>
          <p class="text-gray-700 mb-4 italic leading-relaxed">
            "Шахматы научили сына думать наперёд, держать эмоции под контролем. На футбольных тренировках и за доской он стал увереннее и спокойнее реагировать на ошибки. Спасибо за такой опыт!"
          </p>
          <p class="text-sm text-brand-gold">— Мария, мама Игоря</p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h4 class="font-oswald text-xl text-brand-dark mb-3">Сочетание с другими хобби</h4>
          <p class="text-gray-700 mb-4 italic leading-relaxed">
            "Для нас главное — чтобы ребёнку было интересно учиться новому. Шахматы помогают сосредотачиваться даже после тенниса или баскетбола, справляться с волнением на соревнованиях и легко совмещать все занятия."
          </p>
          <p class="text-sm text-brand-gold">— Ольга, мама Никиты</p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h4 class="font-oswald text-xl text-brand-dark mb-3">Навыки для жизни</h4>
          <p class="text-gray-700 mb-4 italic leading-relaxed">
            "Я хотела не просто научить играть, а мыслить, анализировать, работать в группе. Дочка стала спокойнее, увереннее, начала защищать свою точку зрения и в обычной жизни."
          </p>
          <p class="text-sm text-brand-gold">— Елена, мама Лизы</p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h4 class="font-oswald text-xl text-brand-dark mb-3">Единая семья и традиции</h4>
          <p class="text-gray-700 mb-4 italic leading-relaxed">
            "Дома — свои турниры и тренировки. Дети стали дружнее, учатся помогать друг другу."
          </p>
          <p class="text-sm text-brand-gold">— папа Кости и Ромы</p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h4 class="font-oswald text-xl text-brand-dark mb-3">Шахматы для не-соревновательных детей</h4>
          <p class="text-gray-700 mb-4 italic leading-relaxed">
            "Дочь раньше не любила соревнования, но у вас почувствовала себя своей, стала смелее и теперь командует братьями за доской."
          </p>
          <p class="text-sm text-brand-gold">— Мария, мама Сони</p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h4 class="font-oswald text-xl text-brand-dark mb-3">Среда для "новеньких" и онлайн-друзья</h4>
          <p class="text-gray-700 mb-4 italic leading-relaxed">
            "После переезда ребёнок долго не мог привыкнуть. Благодаря школе у него появилась своя компания — даже онлайн общаются между занятиями. Теперь у него настоящая 'маленькая родина'."
          </p>
          <p class="text-sm text-brand-gold">— мама Давида</p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h4 class="font-oswald text-xl text-brand-dark mb-3">Зрелое отношение к поражениям</h4>
          <p class="text-gray-700 mb-4 italic leading-relaxed">
            "Боялись, что сын тяжело будет переживать проигрыши. Теперь он спокойно относится к ошибкам — радуется даже тогда, когда не занял призовое место. Для нас это главное!"
          </p>
          <p class="text-sm text-brand-gold">— Светлана, мама Пети</p>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <h4 class="font-oswald text-xl text-brand-dark mb-3">Связь поколений и семейные традиции</h4>
          <p class="text-gray-700 mb-4 italic leading-relaxed">
            "У нас династия: с дедушкиных времён в семье шахматы — традиция. Думал, что в современности этим не заинтересуешь… Но тренеры умеют 'вкусно' рассказать о классике, подарить азарт и подружить поколения!"
          </p>
          <p class="text-sm text-brand-gold">— Андрей, папа Коленьки</p>
        </div>
      </div>

      <div class="mt-12 text-center">
        <p class="text-xl text-gray-700 mb-6">
          Отзывы о занятиях шахматами онлайн в необычной школе «Яблоко Ньютона»
        </p>
        <button class="bg-brand-orange text-white px-10 py-4 rounded-lg text-lg font-medium hover:bg-brand-gold transition-colors shadow-lg">
          Не верите на слово? Попробуйте сами бесплатно!
        </button>
      </div>
    </div>
  </section>

  <!-- Section 12: How We Work -->
  <section class="py-20 bg-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-16">
        4 простых шага: как мы работаем
      </h2>

      <div class="grid md:grid-cols-2 gap-8">
        <div class="relative">
          <div class="absolute -left-4 top-0 w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center text-white text-2xl font-oswald">
            1
          </div>
          <div class="ml-16 bg-gradient-to-r from-brand-beige/30 to-white p-8 rounded-xl border-l-4 border-brand-gold">
            <h3 class="text-2xl font-oswald text-brand-dark mb-4">Знакомство без обязательств</h3>
            <p class="text-gray-700 leading-relaxed">
              Первое занятие — бесплатно: знакомство, тренировка, ответы на любые вопросы. После этого вы сами решаете, продолжать ли. Бояться техники не нужно — мы всё вместе подключим и объясним за 5 минут, даже если вы никогда не пробовали онлайн!
            </p>
          </div>
        </div>

        <div class="relative">
          <div class="absolute -left-4 top-0 w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center text-white text-2xl font-oswald">
            2
          </div>
          <div class="ml-16 bg-gradient-to-r from-brand-beige/30 to-white p-8 rounded-xl border-l-4 border-brand-gold">
            <h3 class="text-2xl font-oswald text-brand-dark mb-4">Индивидуальный маршрут и поддержка</h3>
            <p class="text-gray-700 leading-relaxed">
              Подбираем программу именно для вашего ребёнка, с учётом возраста, характера, расписания и целей. Регулярно сообщаем, как идут успехи.
            </p>
          </div>
        </div>

        <div class="relative">
          <div class="absolute -left-4 top-0 w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center text-white text-2xl font-oswald">
            3
          </div>
          <div class="ml-16 bg-gradient-to-r from-brand-beige/30 to-white p-8 rounded-xl border-l-4 border-brand-gold">
            <h3 class="text-2xl font-oswald text-brand-dark mb-4">Честная оплата и гибкие условия</h3>
            <p class="text-gray-700 leading-relaxed">
              Пробное — бесплатно. Дальше — только если всё устроило. Оплата - постфактум и никаких скрытых платежей. Хотите сменить наставника или расписание? Без проблем.
            </p>
          </div>
        </div>

        <div class="relative">
          <div class="absolute -left-4 top-0 w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center text-white text-2xl font-oswald">
            4
          </div>
          <div class="ml-16 bg-gradient-to-r from-brand-beige/30 to-white p-8 rounded-xl border-l-4 border-brand-gold">
            <h3 class="text-2xl font-oswald text-brand-dark mb-4">Тёплое сообщество</h3>
            <p class="text-gray-700 leading-relaxed">
              Ребёнок находит друзей онлайн и офлайн, а родители — поддержку и полезные советы в нашем клубе.
            </p>
          </div>
        </div>
      </div>

      <div class="mt-12 text-center">
        <button class="bg-brand-orange text-white px-10 py-4 rounded-lg text-lg font-medium hover:bg-brand-gold transition-colors shadow-lg">
          Записаться на пробное занятие
        </button>
      </div>
    </div>
  </section>

  <!-- Section 13: Mentors -->
  <section class="py-20 bg-gradient-to-br from-brand-beige/20 to-white bg-chess-pattern relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-16">
        Родители о наставниках
      </h2>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div class="w-24 h-24 bg-gradient-to-br from-brand-gold to-brand-orange rounded-full mx-auto mb-6 flex items-center justify-center">
            <span class="text-white text-3xl font-oswald">АБ</span>
          </div>
          <h3 class="text-xl font-oswald text-brand-dark text-center mb-2">Антонина Борисовна</h3>
          <p class="text-center text-sm text-gray-600 mb-4">Мастер FIDE, педагог, спортивный психолог, наставник-универсал</p>
          <div class="space-y-3">
            <p class="text-gray-700 text-sm italic">
              "Играть или попасть на уроки с вами — это всегда бодрит! Антонина заряжает энергией на каждой встрече. С ней интересно: каждый раз что‑то новое, а дисциплина с мягкостью."
            </p>
            <p class="text-gray-700 text-sm italic">
              "Занятия проходят доброжелательно — ребёнок уверен в поддержке и не боится задавать вопросы."
            </p>
          </div>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div class="w-24 h-24 bg-gradient-to-br from-brand-gold to-brand-orange rounded-full mx-auto mb-6 flex items-center justify-center">
            <span class="text-white text-3xl font-oswald">ЯЛ</span>
          </div>
          <h3 class="text-xl font-oswald text-brand-dark text-center mb-2">Яна Леонидовна</h3>
          <p class="text-center text-sm text-gray-600 mb-4">Мастер FIDE, педагог, прекрасна в обучении малышей</p>
          <div class="space-y-3">
            <p class="text-gray-700 text-sm italic">
              "С Яной дочка полюбила шахматы — теперь сама рассказывает дома о партиях. Яна очень терпелива и понятно объясняет — ребёнок сам спрашивает о следующем занятии."
            </p>
            <p class="text-gray-700 text-sm italic">
              "Ноутбук ассоциируется только с любимой Яной и шахматами — сын с нетерпением ждёт уроков!"
            </p>
          </div>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div class="w-24 h-24 bg-gradient-to-br from-brand-gold to-brand-orange rounded-full mx-auto mb-6 flex items-center justify-center">
            <span class="text-white text-3xl font-oswald">ОВ</span>
          </div>
          <h3 class="text-xl font-oswald text-brand-dark text-center mb-2">Ольга Вячеславовна</h3>
          <p class="text-center text-sm text-gray-600 mb-4">Мастер спорта РФ, психолог, тактично обучает стесняшек</p>
          <div class="space-y-3">
            <p class="text-gray-700 text-sm italic">
              "Чуткий, спокойный подход — дочка сразу решила заниматься только с Ольгой."
            </p>
            <p class="text-gray-700 text-sm italic">
              "Видит успехи, всегда поддержит и похвалит — сыну важно её одобрение."
            </p>
          </div>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div class="w-24 h-24 bg-gradient-to-br from-brand-gold to-brand-orange rounded-full mx-auto mb-6 flex items-center justify-center">
            <span class="text-white text-3xl font-oswald">АЕ</span>
          </div>
          <h3 class="text-xl font-oswald text-brand-dark text-center mb-2">Александр Евгеньевич</h3>
          <p class="text-center text-sm text-gray-600 mb-4">КМС, судья, педагог, особо ценим шахматистами-мальчишками</p>
          <div class="space-y-3">
            <p class="text-gray-700 text-sm italic">
              "Сразу нашёл общий язык с ребёнком — занятия динамичные, без сухой строгости."
            </p>
            <p class="text-gray-700 text-sm italic">
              "Не только шахматы, но и море мотивации: всегда готов помочь и обсудить любой вопрос."
            </p>
          </div>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div class="w-24 h-24 bg-gradient-to-br from-brand-gold to-brand-orange rounded-full mx-auto mb-6 flex items-center justify-center">
            <span class="text-white text-3xl font-oswald">ТА</span>
          </div>
          <h3 class="text-xl font-oswald text-brand-dark text-center mb-2">Татьяна Алексеевна</h3>
          <p class="text-center text-sm text-gray-600 mb-4">I разряд, судья, педагог, наставник-универсал</p>
          <div class="space-y-3">
            <p class="text-gray-700 text-sm italic">
              "Всегда терпеливо объяснит ещё раз, если не понятно — очень поддерживает."
            </p>
            <p class="text-gray-700 text-sm italic">
              "Можно не бояться ошибок: Татьяна всегда подскажет, как сделать лучше."
            </p>
          </div>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-lg">
          <div class="w-24 h-24 bg-gradient-to-br from-brand-gold to-brand-orange rounded-full mx-auto mb-6 flex items-center justify-center">
            <span class="text-white text-3xl font-oswald">КВ</span>
          </div>
          <h3 class="text-xl font-oswald text-brand-dark text-center mb-2">Кирилл Вячеславович</h3>
          <p class="text-center text-sm text-gray-600 mb-4">КМС РФ, судья, педагог, ведет уровень "профи"</p>
          <div class="space-y-3">
            <p class="text-gray-700 text-sm italic">
              "Строгий, но спокойный — стал для сына настоящим примером."
            </p>
            <p class="text-gray-700 text-sm italic">
              "Никогда не торопит, обязательно поддержит, хвалит за старания."
            </p>
          </div>
        </div>
      </div>

      <p class="text-center text-gray-600 italic">
        По этическим и организационным причинам мы бережём команду и не размещаем фото и фамилии в открытом доступе. Ваш ребёнок и вы всегда можете познакомиться с наставником лично.
      </p>
    </div>
  </section>

  <!-- Section 14: Registration Form -->
  <section id="registration" class="py-20 bg-gradient-to-br from-brand-gold/10 to-brand-orange/10 bg-knight-pattern relative">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-8">
        Записаться на первое занятие
      </h2>
      <p class="text-center text-gray-700 mb-4 leading-relaxed">
        Первое занятие проведёт лично руководитель школы. Антонина Борисовна познакомится с вашим ребёнком, посмотрит, как он играет, и подберёт для него подходящего наставника.
      </p>
      <p class="text-center text-gray-700 mb-12">
        Готовы попробовать? Заполните короткую форму — мы свяжемся с вами и договоримся об онлайн-встрече.
      </p>

      <form class="bg-white p-8 md:p-12 rounded-2xl shadow-xl">
        <div class="space-y-6">
          <div>
            <label class="block text-brand-dark mb-2 font-medium">Ваше имя *</label>
            <input type="text" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all" />
          </div>

          <div>
            <label class="block text-brand-dark mb-2 font-medium">Имя ребёнка *</label>
            <input type="text" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all" />
          </div>

          <div>
            <label class="block text-brand-dark mb-2 font-medium">Возраст ребёнка *</label>
            <input type="number" required min="5" max="15" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all" />
          </div>

          <div>
            <label class="block text-brand-dark mb-2 font-medium">Телефон *</label>
            <input type="tel" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all" placeholder="+7 (___) ___-__-__" />
          </div>

          <div>
            <label class="block text-brand-dark mb-2 font-medium">Email</label>
            <input type="email" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all" />
          </div>

          <div>
            <label class="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" required class="mt-1 w-5 h-5 text-brand-gold border-gray-300 rounded focus:ring-2 focus:ring-brand-gold" />
              <span class="text-sm text-gray-700">
                Я согласен(на) с <a href="#" class="text-brand-gold underline">политикой конфиденциальности</a> и <a href="#" class="text-brand-gold underline">условиями обработки персональных данных</a> *
              </span>
            </label>
          </div>

          <button type="submit" class="w-full bg-brand-orange text-white py-4 rounded-lg text-lg font-medium hover:bg-brand-gold transition-colors shadow-lg">
            Отправить заявку
          </button>
        </div>
      </form>

      <div class="mt-8 bg-white/60 backdrop-blur-sm p-6 rounded-xl text-center">
        <p class="text-sm text-gray-700 mb-3">
          💡 Если вы живёте за границей, пожалуйста, укажите номер с WhatsApp или Telegram для связи.
        </p>
        <p class="text-brand-dark font-medium">
          Кроме того, каждому родителю, заполнившему заявку в этом месяце, мы подарим нашу книгу "Мой ребёнок - шахматист".
        </p>
        <p class="text-sm text-gray-600 mt-2">
          Эта небольшая книга сэкономит вам миллион нервных клеток и поможет вырастить не просто сильного шахматиста, но и счастливого ребёнка (с юмором и без жертв).
        </p>
      </div>

      <div class="mt-8 text-center">
        <a href="#" class="text-brand-gold hover:text-brand-orange underline">
          «Что шахматы дают моему ребёнку?»: 8 отзывов родителей о том, зачем они отдали детей учиться играть и что в итоге получили →
        </a>
      </div>
    </div>
  </section>

  <!-- Section 15: FAQ -->
  <section id="faq" class="py-20 bg-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark text-center mb-16">
        Ваши вопросы - наши ответы
      </h2>

      <div class="space-y-4">
        <div class="faq-item border border-gray-200 rounded-xl overflow-hidden">
          <button class="faq-question w-full text-left p-6 bg-white hover:bg-brand-beige/10 transition-colors flex justify-between items-center">
            <span class="font-oswald text-lg text-brand-dark pr-4">Почему вы не обучаете детей младше 5 лет</span>
            <svg class="w-6 h-6 text-brand-gold flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="faq-answer hidden p-6 pt-0 bg-brand-beige/5">
            <p class="text-gray-700 leading-relaxed">
              Потому что в этом возрасте они ещё не готовы понять суть шахмат — можно выучить ходы, но настоящее понимание игры приходит позже. Оптимально начинать занятия с 5–6 лет, когда ребёнок уже достигает необходимого уровня развития для продуктивного обучения.
            </p>
          </div>
        </div>

        <div class="faq-item border border-gray-200 rounded-xl overflow-hidden">
          <button class="faq-question w-full text-left p-6 bg-white hover:bg-brand-beige/10 transition-colors flex justify-between items-center">
            <span class="font-oswald text-lg text-brand-dark pr-4">Почему в школе не больше 280 детей одновременно?</span>
            <svg class="w-6 h-6 text-brand-gold flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="faq-answer hidden p-6 pt-0 bg-brand-beige/5">
            <p class="text-gray-700 leading-relaxed">
              Чтобы каждому ученику уделить достаточно внимания. Мы не гонимся за количеством — важен результат.
            </p>
          </div>
        </div>

        <div class="faq-item border border-gray-200 rounded-xl overflow-hidden">
          <button class="faq-question w-full text-left p-6 bg-white hover:bg-brand-beige/10 transition-colors flex justify-between items-center">
            <span class="font-oswald text-lg text-brand-dark pr-4">Переживаю, что не справлюсь с техническими моментами — что делать?</span>
            <svg class="w-6 h-6 text-brand-gold flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="faq-answer hidden p-6 pt-0 bg-brand-beige/5">
            <p class="text-gray-700 leading-relaxed">
              Мы помогаем подключиться, всё покажем и расскажем — даже если вы с техникой "на вы".
            </p>
          </div>
        </div>

        <div class="faq-item border border-gray-200 rounded-xl overflow-hidden">
          <button class="faq-question w-full text-left p-6 bg-white hover:bg-brand-beige/10 transition-colors flex justify-between items-center">
            <span class="font-oswald text-lg text-brand-dark pr-4">Ребёнок раньше не работал на компьютере — это проблема?</span>
            <svg class="w-6 h-6 text-brand-gold flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="faq-answer hidden p-6 pt-0 bg-brand-beige/5">
            <p class="text-gray-700 leading-relaxed">
              Нет! Шахматы — отличный способ освоить компьютер в спокойной атмосфере. Поможем, научим, поддержим.
            </p>
          </div>
        </div>

        <div class="faq-item border border-gray-200 rounded-xl overflow-hidden">
          <button class="faq-question w-full text-left p-6 bg-white hover:bg-brand-beige/10 transition-colors flex justify-between items-center">
            <span class="font-oswald text-lg text-brand-dark pr-4">Хочу тренера-гроссмейстера!</span>
            <svg class="w-6 h-6 text-brand-gold flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="faq-answer hidden p-6 pt-0 bg-brand-beige/5">
            <p class="text-gray-700 leading-relaxed">
              Для детей начального и среднего уровня главное — педагогика и психология, не титул. У нас — только тренеры, которые действительно любят учить.
            </p>
          </div>
        </div>

        <div class="faq-item border border-gray-200 rounded-xl overflow-hidden">
          <button class="faq-question w-full text-left p-6 bg-white hover:bg-brand-beige/10 transition-colors flex justify-between items-center">
            <span class="font-oswald text-lg text-brand-dark pr-4">Мне обязательно присутствовать на занятиях или можно заняться своими делами?</span>
            <svg class="w-6 h-6 text-brand-gold flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="faq-answer hidden p-6 pt-0 bg-brand-beige/5">
            <p class="text-gray-700 leading-relaxed">
              Присутствие родителей не требуется! Если захотите — добро пожаловать, но большинство детей отлично занимаются самостоятельно.
            </p>
          </div>
        </div>

        <div class="faq-item border border-gray-200 rounded-xl overflow-hidden">
          <button class="faq-question w-full text-left p-6 bg-white hover:bg-brand-beige/10 transition-colors flex justify-between items-center">
            <span class="font-oswald text-lg text-brand-dark pr-4">А вы только с детьми работаете? Взрослым можно?</span>
            <svg class="w-6 h-6 text-brand-gold flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div class="faq-answer hidden p-6 pt-0 bg-brand-beige/5">
            <p class="text-gray-700 leading-relaxed mb-3">
              Работаем и со взрослыми — если есть желание учиться, всегда найдём подходящий формат.
            </p>
            <a href="#" class="text-brand-gold hover:text-brand-orange underline">Нескучные шахматы для взрослых →</a>
          </div>
        </div>
      </div>

      <div class="mt-12 bg-brand-beige/20 p-8 rounded-2xl text-center">
        <p class="text-xl text-brand-dark mb-4">Остались вопросы? Задавайте, ответим быстро</p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="#" class="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow">
            <span>ВКонтакте</span>
          </a>
          <a href="#" class="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow">
            <span>Telegram</span>
          </a>
          <a href="#" class="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow">
            <span>WhatsApp</span>
          </a>
          <a href="tel:+" class="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow">
            <span>Телефон</span>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 16: Blog -->
  <section class="py-20 bg-gradient-to-br from-brand-purple/5 to-brand-beige/20 bg-pieces-pattern relative">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-4xl md:text-6xl font-oswald font-extralight text-brand-dark mb-8">
        Блог для думающих родителей
      </h2>
      <p class="text-lg text-gray-700 leading-relaxed mb-8 max-w-3xl mx-auto">
        Перед тем как выбрать нашу школу, многие родители знакомятся с нашими публикациями — в СМИ, соцсетях и блоге. Это помогает понять, совпадают ли наши подходы и взгляды — к нам приходят по-настоящему "свои". Смотрите и подписывайтесь!
      </p>
      <a href="#" class="inline-block bg-brand-gold text-white px-10 py-4 rounded-lg text-lg font-medium hover:bg-brand-orange transition-colors shadow-lg">
        Перейти в группу ВКонтакте
      </a>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-brand-dark text-white py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="3"/>
                <path d="M12 11c-4 0-7 2-7 6h14c0-4-3-6-7-6z"/>
              </svg>
            </div>
            <span class="font-oswald text-xl">Яблоко Ньютона</span>
          </div>
          <p class="text-gray-400 text-sm">
            Бутиковая онлайн-школа шахмат для семей, где ценят внимание, заботу и развитие
          </p>
        </div>

        <div>
          <h4 class="font-oswald text-lg mb-4">Документы</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="#" class="text-gray-400 hover:text-brand-gold transition-colors">Политика конфиденциальности</a></li>
            <li><a href="#" class="text-gray-400 hover:text-brand-gold transition-colors">Публичная оферта</a></li>
            <li><a href="#" class="text-gray-400 hover:text-brand-gold transition-colors">Авторские права</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-oswald text-lg mb-4">Социальные сети</h4>
          <div class="flex gap-4">
            <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-gold transition-colors">
              <span class="text-sm">VK</span>
            </a>
            <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-gold transition-colors">
              <span class="text-sm">TG</span>
            </a>
            <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-gold transition-colors">
              <span class="text-sm">WA</span>
            </a>
          </div>
        </div>
      </div>

      <div class="border-t border-white/10 pt-8 text-center text-sm text-gray-400">
        <p>&copy; ${new Date().getFullYear()} Яблоко Ньютона. Все права защищены.</p>
      </div>
    </div>
  </footer>
`;

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const cookieConsent = document.getElementById('cookieConsent');
const acceptCookies = document.getElementById('acceptCookies');
const backToTop = document.getElementById('backToTop');
const header = document.getElementById('header');

mobileMenuBtn?.addEventListener('click', () => {
  mobileMenu?.classList.toggle('hidden');
});

const mobileMenuLinks = mobileMenu?.querySelectorAll('a');
mobileMenuLinks?.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu?.classList.add('hidden');
  });
});

if (!localStorage.getItem('cookiesAccepted')) {
  cookieConsent?.classList.remove('hidden');
}

acceptCookies?.addEventListener('click', () => {
  localStorage.setItem('cookiesAccepted', 'true');
  cookieConsent?.classList.add('hidden');
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop?.classList.remove('hidden');
  } else {
    backToTop?.classList.add('hidden');
  }

  if (window.scrollY > 50) {
    header?.classList.add('shadow-lg');
  } else {
    header?.classList.remove('shadow-lg');
  }
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  const icon = question?.querySelector('svg');

  question?.addEventListener('click', () => {
    const isOpen = !answer?.classList.contains('hidden');

    document.querySelectorAll('.faq-answer').forEach(a => a.classList.add('hidden'));
    document.querySelectorAll('.faq-question svg').forEach(i => i.classList.remove('rotate-180'));

    if (!isOpen) {
      answer?.classList.remove('hidden');
      icon?.classList.add('rotate-180');
    }
  });
});

const form = document.querySelector('form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');
  form.reset();
});
