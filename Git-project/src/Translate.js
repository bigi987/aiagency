import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        about: 'About',
        services: 'Services',
        team: 'Team',
        contact: 'Contact',
        reviews: 'Reviews',
        login: 'Login', 
        register: 'Register',
        contactUs: 'Contact Us',
      },
      auth: {
        registerTitle: 'Registration',
        registerSubtitle: 'Create an account to get started.',
        loginSubtitle: 'Welcome back! Sign in to your account.',
        username: 'Username',
        usernamePlaceholder: 'Enter your username',
        email: 'Email',
        password: 'Create password',
        passwordPlaceholder: 'Enter your password',
        confirmPassword: 'Confirm password',
        submit: 'Register',
        googleBtn: 'Sign in with Google',
        noAccount: "Don't have an account? Register",
        backToHome: '← Back to home',
      },
      hero: {
        title1: 'Build for people',
        title2: 'Powered by technology',
        subtitle: 'We combine creativity, technology and strategy to create digital solutions that move businesses forward.',
        getStarted: 'Get Started',
        exploreServices: 'Explore Services',
        card1: 'Team work that make you proud',
        card2: 'Trusted by 10k+ people',
        card3: 'Your credibility in right hands',
      },
      about: {
        title: 'How can We Help?',
        subtitle: 'From strategy to execution, we provide comprehensive solutions to drive your business forward.',
        learnMore: 'Learn more',
        items: {
          advertisingTitle: 'Advertising',
          advertisingDesc: 'We turn bold ideas into powerful digital solutions that connect, engage.',
          strategyTitle: 'Strategy',
          strategyDesc: 'We build solid foundations to help your brand grow and scale effectively.',
          devTitle: 'Development',
          devDesc: 'We create fast, modern, and reliable applications tailored to your needs.',
          designTitle: 'Design',
          designDesc: 'We craft intuitive UI/UX interfaces that users fall in love with.',
        },
      },
      services: {
        title: 'Our Latest Work',
        subtitle: 'Browse our portfolio of innovative digital projects that showcase creativity, performance, and results.',
        items: {
          mobileTitle: 'Mobile app marketing',
          mobileDesc: "We create mobile app marketing strategies that drive downloads, engagement, and revenue for your app.",
          dashboardTitle: 'Dashboard management',
          dashboardDesc: "We create dashboard management solutions that help you track and analyze your app's performance.",
          fitnessTitle: 'Fitness app promotion',
          fitnessDesc: 'We create fitness app promotion strategies that drive downloads, engagement, and revenue for your app.',
        },
      },
      team: {
        title: 'Meet the Team',
        subtitle: 'A passionate team of digital experts dedicated to your brand’s success and technological innovation.',
      },
      contact: {
        title: 'Reach out to Us',
        subtitle: 'Ready to grow your brand? Let’s connect and build something exceptional together.',
        nameLabel: 'Your name',
        namePlaceholder: 'Enter your name',
        emailLabel: 'Email id',
        emailPlaceholder: 'Enter your email',
        messageLabel: 'Message',
        messagePlaceholder: 'Enter your message',
        submit: 'Submit Message',
      },
      comments: {
        title: 'What Our Clients Say',
        subtitle: 'Honest feedback from people and companies we have partnered with.',
        reviews: {
          1: {
            role: 'Founder',
            text: 'The team took the time to understand our goals and turned them into a clear, polished digital experience. Communication was thoughtful from start to finish.',
          },
          2: {
            role: 'Marketing Director',
            text: 'We needed a website that felt more like our brand. The process was collaborative, and the final result is easy for our team to manage.',
          },
          3: {
            role: 'Co-founder',
            text: 'From the first conversation, the team brought practical ideas and a strong sense of design. They made a complicated project feel straightforward.',
          },
          4: {
            role: 'Product Lead',
            text: 'The new experience feels considered and works smoothly across devices. We appreciated the clear updates and attention to the small details.',
          },
          5: {
            role: 'Lead',
            text: 'The new experience feels considered and works smoothly across devices. We appreciated the clear updates and attention to the small details.',
          },
        },
      },
      footer: {
        rights: 'All rights reserved.',
        backToTop: 'Back to top ↑',
      },
    },
  },
  ru: {
    translation: {
      nav: {
        home: 'Главная',
        about: 'О нас',
        services: 'Услуги',
        team: 'Команда',
        contact: 'Контакты',
        reviews: 'Отзывы',
        login: 'Вход',
        register: 'Регистрация',
        contactUs: 'Связаться',
      },
      auth: {
        registerTitle: 'Регистрация',
        registerSubtitle: 'Создайте аккаунт, чтобы начать.',
        loginSubtitle: 'С возвращением! Войдите в свой аккаунт.',
        username: 'Имя пользователя',
        usernamePlaceholder: 'Введите имя пользователя',
        email: 'Электронная почта',
        password: 'Придумайте пароль',
        passwordPlaceholder: 'Введите пароль',
        confirmPassword: 'Подтвердите пароль',
        submit: 'Зарегистрироваться',
        googleBtn: 'Вход через аккаунт Google',
        noAccount: 'Нет аккаунта? Зарегистрироваться',
        backToHome: '← На главную',
      },
      hero: {
        title1: 'Создано для людей',
        title2: 'На базе технологий',
        subtitle: 'Мы объединяем креатив, технологии и стратегию для создания цифровых решений, которые двигают бизнес вперёд.',
        getStarted: 'Начать',
        exploreServices: 'Наши услуги',
        card1: 'Командная работа, которой можно гордиться',
        card2: 'Нам доверяют более 10 тыс. человек',
        card3: 'Ваша репутация в надёжных руках',
      },
      about: {
        title: 'Чем мы можем помочь?',
        subtitle: 'От стратегии до реализации — мы предлагаем комплексные решения для развития вашего бизнеса.',
        learnMore: 'Подробнее',
        items: {
          advertisingTitle: 'Реклама',
          advertisingDesc: 'Мы превращаем смелые идеи в эффективные цифровые решения, которые вовлекают аудиторию.',
          strategyTitle: 'Стратегия',
          strategyDesc: 'Мы закладываем прочный фундамент для роста и масштабирования вашего бренда.',
          devTitle: 'Разработка',
          devDesc: 'Мы создаём быстрые, современные и надёжные приложения под ваши задачи.',
          designTitle: 'Дизайн',
          designDesc: 'Мы проектируем интуитивно понятные UI/UX-интерфейсы, которые нравятся пользователям.',
        },
      },
      services: {
        title: 'Наши последние проекты',
        subtitle: 'Ознакомьтесь с нашим портфолио инновационных цифровых проектов.',
        items: {
          mobileTitle: 'Маркетинг мобильных приложений',
          mobileDesc: 'Мы создаём стратегии продвижения приложений, которые увеличивают загрузки, вовлечённость и доход.',
          dashboardTitle: 'Управление дашбордами',
          dashboardDesc: 'Мы разрабатываем решения для аналитики и отслеживания показателей вашего приложения.',
          fitnessTitle: 'Продвижение фитнес-приложения',
          fitnessDesc: 'Мы создаём стратегии продвижения фитнес-приложений для роста загрузок и вовлечённости.',
        },
      },
      team: {
        title: 'Наша команда',
        subtitle: 'Команда цифровых экспертов, увлечённых успехом вашего бренда и технологическими инновациями.',
      },
      contact: {
        title: 'Свяжитесь с нами',
        subtitle: 'Готовы развивать свой бренд? Давайте создадим что-то выдающееся вместе.',
        nameLabel: 'Ваше имя',
        namePlaceholder: 'Введите ваше имя',
        emailLabel: 'Электронная почта',
        emailPlaceholder: 'Введите ваш email',
        messageLabel: 'Сообщение',
        messagePlaceholder: 'Введите ваше сообщение',
        submit: 'Отправить сообщение',
      },
      comments: {
        title: 'Отзывы наших клиентов',
        subtitle: 'Честные отзывы людей и компаний, с которыми мы работали.',
        reviews: {
          1: {
            role: 'Основатель',
            text: 'Команда уделила время пониманию наших целей и превратила их в чёткий, продуманный цифровой продукт. Общение было внимательным от начала до конца.',
          },
          2: {
            role: 'Директор по маркетингу',
            text: 'Нам нужен был сайт, который лучше отражает наш бренд. Процесс был совместным, а итоговым результатом нашей команде легко управлять.',
          },
          3: {
            role: 'Сооснователь',
            text: 'С первого разговора команда принесла практичные идеи и отличное чувство дизайна. Они сделали сложный проект простым и понятным.',
          },
          4: {
            role: 'Руководитель продукта',
            text: 'Новый интерфейс ощущается продуманным и плавно работает на всех устройствах. Мы оценили чёткие обновления и внимание к деталям.',
          },
          5: {
            role: 'Руководитель',
            text: 'Новый интерфейс ощущается продуманным и плавно работает на всех устройствах. Мы оценили чёткие обновления и внимание к деталям.',
          },
        },
      },
      footer: {
        rights: 'Все права защищены.',
        backToTop: 'Наверх ↑',
      },
    },
  },
  ro: {
    translation: {
      nav: {
        home: 'Acasă',
        about: 'Despre noi',
        services: 'Servicii',
        team: 'Echipă',
        contact: 'Contacte',
        reviews: 'Recenzii',
        login: 'Autentificare',
        register: 'Înregistrare',
        contactUs: 'Contactează-ne',
      },
      auth: {
        registerTitle: 'Înregistrare',
        registerSubtitle: 'Creează un cont pentru a începe.',
        loginSubtitle: 'Bine ai revenit! Conectează-te la contul tău.',
        username: 'Nume utilizator',
        usernamePlaceholder: 'Introdu numele de utilizator',
        email: 'Email',
        password: 'Creează parola',
        passwordPlaceholder: 'Introdu parola',
        confirmPassword: 'Confirmă parola',
        submit: 'Înregistrează-te',
        googleBtn: 'Continuă cu Google',
        noAccount: 'Nu ai cont? Înregistrează-te',
        backToHome: '← Înapoi acasă',
      },
      hero: {
        title1: 'Creat pentru oameni',
        title2: 'Propulsat de tehnologie',
        subtitle: 'Combinăm creativitatea, tehnologia și strategia pentru a crea soluții digitale care duc afacerile înainte.',
        getStarted: 'Începe',
        exploreServices: 'Explorează serviciile',
        card1: 'Muncă în echipă de care să fii mândru',
        card2: 'De încredere pentru peste 10k+ oameni',
        card3: 'Credibilitatea ta pe mâini bune',
      },
      about: {
        title: 'Cum te putem ajuta?',
        subtitle: 'De la strategie la execuție, oferim soluții complete pentru a-ți dezvolta afacerea.',
        learnMore: 'Află mai multe',
        items: {
          advertisingTitle: 'Publicitate',
          advertisingDesc: 'Transformăm ideile îndrăznețe în soluții digitale puternice care conectează și implică.',
          strategyTitle: 'Strategie',
          strategyDesc: 'Construim baze solide pentru a ajuta brandul tău să crească și să se extindă eficient.',
          devTitle: 'Dezvoltare',
          devDesc: 'Creăm aplicații rapide, moderne și fiabile, adaptate nevoilor tale.',
          designTitle: 'Design',
          designDesc: 'Creăm interfețe UI/UX intuitive pe care utilizatorii le adoră.',
        },
      },
      services: {
        title: 'Ultimele noastre lucrări',
        subtitle: 'Explorează portofoliul nostru de proiecte digitale inovatoare.',
        items: {
          mobileTitle: 'Marketing pentru aplicații mobile',
          mobileDesc: 'Creăm strategii de marketing pentru aplicații mobile care cresc descărcările și veniturile.',
          dashboardTitle: 'Gestionare dashboard',
          dashboardDesc: 'Creăm soluții de management care te ajută să urmărești și să analizezi performanța aplicației.',
          fitnessTitle: 'Promovare aplicație fitness',
          fitnessDesc: 'Creăm strategii de promovare pentru aplicații de fitness care cresc implicarea și veniturile.',
        },
      },
      team: {
        title: 'Cunoaște echipa',
        subtitle: 'O echipă pasionată de experți digitali dedicați succesului brandului tău.',
      },
      contact: {
        title: 'Contactează-ne',
        subtitle: 'Gata să îți crești brandul? Hai să construim ceva excepțional împreună.',
        nameLabel: 'Numele tău',
        namePlaceholder: 'Introdu numele tău',
        emailLabel: 'Email',
        emailPlaceholder: 'Introdu email-ul tău',
        messageLabel: 'Mesaj',
        messagePlaceholder: 'Introdu mesajul tău',
        submit: 'Trimite mesajul',
      },
      comments: {
        title: 'Ce spun clienții noștri',
        subtitle: 'Feedback sincer de la oamenii și companiile cu care am colaborat.',
        reviews: {
          1: {
            role: 'Fondator',
            text: 'Echipa și-a făcut timp să ne înțeleagă obiectivele și le-a transformat într-o experiență digitală clară și rafinată. Comunicarea a fost atentă de la început până la sfârșit.',
          },
          2: {
            role: 'Director de marketing',
            text: 'Aveam nevoie de un site care să reflecte mai bine brandul nostru. Procesul a fost colaborativ, iar rezultatul final este ușor de gestionat pentru echipa noastră.',
          },
          3: {
            role: 'Cofondator',
            text: 'Încă de la prima conversație, echipa a adus idei practice și un simț puternic al designului. Au făcut ca un proiect complicat să pară simplu.',
          },
          4: {
            role: 'Product Lead',
            text: 'Noua experiență este bine gândită și funcționează fluid pe toate dispozitivele. Am apreciat actualizările clare și atenția la micile detalii.',
          },
          5: {
            role: 'Lead',
            text: 'Noua experiență este bine gândită și funcționează fluid pe toate dispozitivele. Am apreciat actualizările clare și atenția la micile detalii.',
          },
        },
      },
      footer: {
        rights: 'Toate drepturile rezervate.',
        backToTop: 'Înapoi sus ↑',
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React уже экранирует строки
    },
  });

export default i18n;