import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        about: "About",
        services: "Services",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        contact: "Contact",
        cta: "Let's Work Together"
      },
      hero: {
        badge: "Available for Freelance & Collaboration",
        tagline: "I Build Digital Experiences That Turn Ideas Into Reality.",
        subtitle: "I design and build modern digital experiences, scalable web applications, mobile products, and intuitive user interfaces that transform ideas into powerful digital solutions.",
        primaryCta: "View My Work",
        secondaryCta: "Let's Work Together"
      },
      about: {
        title: "About Me",
        subtitle: "Bridging creativity and technical engineering",
        p1: "I am AZIZ AABBOUR, a passionate developer and digital product creator combining technology, design, and business strategy to craft exceptional software products.",
        stat1: "Projects Completed",
        stat2: "Technologies Mastered",
        stat3: "Years Experience",
        stat4: "Happy Clients"
      },
      contact: {
        title: "Let's Build Something Great Together.",
        subtitle: "Have an idea or a digital product in mind? Let's turn your vision into a modern experience.",
        name: "Name",
        email: "Email",
        projectType: "Project Type",
        budget: "Budget",
        message: "Message",
        submit: "Start a Project"
      }
    }
  },
  fr: {
    translation: {
      nav: {
        home: "Accueil",
        about: "À propos",
        services: "Services",
        skills: "Compétences",
        projects: "Projets",
        experience: "Parcours",
        contact: "Contact",
        cta: "Travaillons Ensemble"
      },
      hero: {
        badge: "Disponible pour Freelance & Collaborations",
        tagline: "Je crée des expériences numériques qui concrétisent vos idées.",
        subtitle: "Je conçois et développe des applications web évolutives, des produits mobiles et des interfaces utilisateur intuitives.",
        primaryCta: "Voir Mes Projets",
        secondaryCta: "Me Contacter"
      },
      about: {
        title: "À Propos",
        subtitle: "Allier créativité et ingénierie technique",
        p1: "Je suis AZIZ AABBOUR, un développeur passionné et créateur de produits numériques combinant technologie, design et vision business.",
        stat1: "Projets Réalisés",
        stat2: "Technologies",
        stat3: "Années d'Expérience",
        stat4: "Clients Satisfaits"
      },
      contact: {
        title: "Construisons Quelque Chose d'Exceptionnel.",
        subtitle: "Vous avez une idée ou un projet en tête ? Donnons vie à votre vision.",
        name: "Nom",
        email: "Email",
        projectType: "Type de Projet",
        budget: "Budget",
        message: "Message",
        submit: "Lancer le Projet"
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: "الرئيسية",
        about: "عني",
        services: "الخدمات",
        skills: "المهارات",
        projects: "المشاريع",
        experience: "الخبرة",
        contact: "تواصل معي",
        cta: "لنعمل معاً"
      },
      hero: {
        badge: "متاح للعمل الحر والتعاون",
        tagline: "أبني تجارب رقمية تحول الأفكار إلى واقع ملموس.",
        subtitle: "أصمم وأطور تطبيقات ويب وتطبيقات هواتف ذكية وواجهات مستخدم مبتكرة تلبي تطلعاتك.",
        primaryCta: "استعرض أعمالي",
        secondaryCta: "تواصل معي"
      },
      about: {
        title: "من أنا",
        subtitle: "الجمع بين الإبداع والهندسة التقنية",
        p1: "أنا عزيز عبور، مطور ومبتكر منتجات رقمية أجمع بين التكنولوجيا، التصميم، والرؤية الاستراتيجية.",
        stat1: "مشروع مكتمل",
        stat2: "تقنية متقنة",
        stat3: "سنوات خبرة",
        stat4: "عميل سعيد"
      },
      contact: {
        title: "لنمتلك رؤية مشتركة ونبني شيئاً رائعاً.",
        subtitle: "لديك فكرة أو مشروع رقمي؟ دعنا نحول رؤيتك إلى تجربة عصرية.",
        name: "الاسم",
        email: "البريد الإلكتروني",
        projectType: "نوع المشروع",
        budget: "الميزانية",
        message: "الرسالة",
        submit: "ابدأ مشروعك"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
