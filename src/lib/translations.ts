export type Locale = 'es' | 'en';

export const translations: Record<Locale, Record<string, string>> = {
  es: {
    // Navigation
    'nav.about': 'Sobre mí',
    'nav.apps': 'Proyectos',
    'nav.social': 'Social',
    'nav.ai': 'IA',
    'nav.skip': 'Saltar al contenido',
    'social.title': 'Divulgación',
    'social.subtitle': 'IA, agentes y noticias tech en 30 segundos. Sígueme donde publico los vídeos.',
    'social.follow': 'Seguir',
    'availability.label': 'Disponible para nuevos proyectos',
    'apps.title': 'Proyectos',
    'apps.subtitle': 'Productos en producción, herramientas internas, apps propias y otros trabajos: todo en un solo sitio.',
    'apps.production': 'En producción',
    'apps.internal': 'Interna',
    'apps.own': 'App propia',
    'apps.academic': 'Académico',
    'apps.viewCase': 'Ver caso',
    'apps.viewProject': 'Ver proyecto',
    'apps.visit': 'Visitar',
    'nav.experience': 'Experiencia',
    'nav.skills': 'Habilidades',
    'nav.education': 'Educación',
    'nav.portfolio': 'Portafolio',
    'nav.contact': 'Contacto',
    'nav.resume': 'Currículum',
    'nav.downloadResume': 'Descargar CV',

    // Profile Header
    'profile.viewResume': 'Ver CV',

    // Experience
    'experience.title': 'Experiencia Profesional',
    'experience.subtitle': 'Mi trayectoria profesional',
    'experience.present': 'Actualidad',

    // Skills
    'skills.title': 'Habilidades y Experiencia',
    'skills.subtitle': 'Tecnologías y herramientas con las que trabajo',
    'skills.proficiency': 'Nivel:',
    'skills.expert': 'Experto (90%+)',
    'skills.advanced': 'Avanzado (75%+)',
    'skills.intermediate': 'Intermedio (60%+)',

    // Education
    'education.title': 'Educación',
    'education.subtitle': 'Formación académica y cualificaciones',
    'education.in': 'en',

    // Certifications
    'certifications.title': 'Certificaciones',
    'certifications.subtitle': 'Certificaciones profesionales y credenciales',
    'certifications.issued': 'Emitida',
    'certifications.expires': 'Caduca',
    'certifications.viewCredential': 'Ver Credencial',
    'certifications.viewAll': 'Ver todas las certificaciones',
    'certifications.showLess': 'Ver menos',
    'certifications.featured': 'Destacada',

    // Languages
    'languages.title': 'Idiomas',

    // Portfolio
    'portfolio.title': 'Mi Portafolio',
    'portfolio.subtitle': 'Explora mis proyectos y trabajos',
    'portfolio.featured': 'Destacado',
    'portfolio.viewDetails': 'Ver detalles',
    'portfolio.featuredProjects': 'Proyectos Destacados',
    'portfolio.featuredSubtitle': 'Una selección de mi trabajo reciente',
    'portfolio.viewAll': 'Ver todos los proyectos',
    'portfolio.noProjects': 'No se encontraron proyectos en esta categoría.',
    'portfolio.backToPortfolio': 'Volver al Portafolio',
    'portfolio.keyHighlights': 'Aspectos Destacados',
    'portfolio.technologiesUsed': 'Tecnologías Utilizadas',
    'portfolio.role': 'Rol',
    'portfolio.duration': 'Duración',
    'portfolio.category': 'Categoría',
    'portfolio.viewLiveSite': 'Ver Sitio en Vivo',
    'portfolio.viewSource': 'Ver Código Fuente',
    'portfolio.projectNotFound': 'Proyecto No Encontrado',
    'portfolio.viewCaseStudy': 'Ver caso de estudio',
    'portfolio.architecture': 'Arquitectura',
    'portfolio.codeFromProject': 'Código del proyecto',
    'portfolio.proprietaryCode': 'Código propietario',
    'portfolio.architectureDiagramNote': 'Diagrama de la arquitectura real del proyecto, de arriba a abajo.',
    'portfolio.filter.all': 'Todos',
    'portfolio.filter.mobile': 'App móvil',
    'portfolio.filter.iot': 'IoT',
    'portfolio.filter.personal': 'Proyecto personal',

    // Impact bar
    'impact.years': '7+ años',
    'impact.yearsLabel': 'de experiencia mobile',
    'impact.swiftui': '6 años',
    'impact.swiftuiLabel': 'SwiftUI · Combine · Concurrency',
    'impact.users': 'Millones',
    'impact.usersLabel': 'de usuarios activos',
    'impact.stability': '>95%',
    'impact.stabilityLabel': 'estabilidad actual de la app',
    'impact.deploy': '−30%',
    'impact.deployLabel': 'tiempos de despliegue',

    // Case study
    'casestudy.context': 'Contexto',
    'casestudy.challenge': 'El reto',
    'casestudy.architecture': 'Arquitectura',
    'casestudy.pipeline': 'Pipeline de CI/CD',
    'casestudy.results': 'Resultados',
    'casestudy.improvement': 'Mejora',
    'casestudy.stabilityImprovement': 'Mejora de estabilidad',
    'casestudy.deployImprovement': 'Reducción de despliegues',

    // Contact
    'contact.title': 'Contacto',
    'contact.subtitle': 'Hablemos de tu próximo proyecto',
    'contact.contactInfo': 'Información de Contacto',
    'contact.connectWith': 'Conecta conmigo',
    'contact.sendMessage': 'Enviar un Mensaje',
    'contact.name': 'Nombre',
    'contact.email': 'Correo electrónico',
    'contact.phone': 'Teléfono',
    'contact.subject': 'Asunto',
    'contact.message': 'Mensaje',
    'contact.send': 'Enviar Mensaje',
    'contact.sending': 'Enviando...',
    'contact.messageSent': '¡Mensaje Enviado!',
    'contact.thankYou': 'Gracias por contactarme. Te responderé pronto.',
    'contact.sendAnother': 'Enviar Otro Mensaje',
    'contact.error': 'Error al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.',
    'contact.location': 'Ubicación',
    'contact.availability': 'Disponibilidad',
    'contact.availabilityValue': 'Abierto a oportunidades',
    'contact.bookMeeting': 'Agendar reunión',
    'contact.bookMeetingDescription': 'Reserva una videollamada de 30 minutos por Google Meet.',
    'support.title': 'Valora mi trabajo',
    'support.description': 'Si mis proyectos o vídeos te han ayudado, puedes apoyarme con una donación. ¡Gracias!',
    'support.paypal': 'Donar con PayPal',
    'support.coffee': 'Invítame a un café',
    'contact.namePlaceholder': 'Tu nombre',
    'contact.emailPlaceholder': 'tu@email.com',
    'contact.subjectPlaceholder': '¿De qué trata?',
    'contact.messagePlaceholder': 'Tu mensaje...',
    'contact.validation.name': 'El nombre debe tener al menos 2 caracteres',
    'contact.validation.email': 'Por favor, introduce un correo válido',
    'contact.validation.subject': 'El asunto debe tener al menos 5 caracteres',
    'contact.validation.message': 'El mensaje debe tener al menos 10 caracteres',

    // Footer
    'footer.quickLinks': 'Enlaces Rápidos',
    'footer.connect': 'Conectar',
    'footer.allRightsReserved': 'Todos los derechos reservados.',
    'footer.builtWith': 'Hecho con',
    'footer.usingNext': 'usando Next.js',
    'footer.home': 'Inicio',
    'footer.printVersion': 'Versión para Imprimir',

    // Print
    'print.summary': 'Resumen',
    'print.experience': 'Experiencia',
    'print.skills': 'Habilidades',
    'print.education': 'Educación',
    'print.certifications': 'Certificaciones',
    'print.languages': 'Idiomas',
    'print.friendlyVersion': 'Versión para imprimir del currículum',

    // Language toggle
    'lang.switch': 'EN',

    // Employment types
    'employment.full-time': 'Tiempo completo',
    'employment.part-time': 'Medio tiempo',
    'employment.contract': 'Contrato',
    'employment.freelance': 'Freelance',

    // Skill categories
    'category.Móvil': 'Móvil',
    'category.Lenguajes': 'Lenguajes',
    'category.Testing y Calidad': 'Testing y Calidad',
    'category.Backend': 'Backend',
    'category.IA / LLM': 'IA / LLM',
    'category.IA (proyectos propios)': 'IA (proyectos propios)',
    'category.Cloud': 'Cloud',
    'category.DevOps': 'DevOps',

    // Misc
    'education.gpa': 'Promedio',
    'skills.yearsSuffix': 'a',
  },
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.apps': 'Projects',
    'nav.social': 'Social',
    'nav.ai': 'AI',
    'nav.skip': 'Skip to content',
    'social.title': 'Content & outreach',
    'social.subtitle': 'AI, agents and tech news in 30 seconds. Follow me where I publish the videos.',
    'social.follow': 'Follow',
    'availability.label': 'Available for new projects',
    'apps.title': 'Projects',
    'apps.subtitle': 'Production products, internal tools, my own apps and other work, all in one place.',
    'apps.production': 'In production',
    'apps.internal': 'Internal',
    'apps.own': 'Own app',
    'apps.academic': 'Academic',
    'apps.viewCase': 'View case study',
    'apps.viewProject': 'View project',
    'apps.visit': 'Visit',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.education': 'Education',
    'nav.portfolio': 'Portfolio',
    'nav.contact': 'Contact',
    'nav.resume': 'Resume',
    'nav.downloadResume': 'Download Resume',

    // Profile Header
    'profile.viewResume': 'View Resume',

    // Experience
    'experience.title': 'Work Experience',
    'experience.subtitle': 'My professional journey',
    'experience.present': 'Present',

    // Skills
    'skills.title': 'Skills & Expertise',
    'skills.subtitle': 'Technologies and tools I work with',
    'skills.proficiency': 'Proficiency:',
    'skills.expert': 'Expert (90%+)',
    'skills.advanced': 'Advanced (75%+)',
    'skills.intermediate': 'Intermediate (60%+)',

    // Education
    'education.title': 'Education',
    'education.subtitle': 'Academic background and qualifications',
    'education.in': 'in',

    // Certifications
    'certifications.title': 'Certifications',
    'certifications.subtitle': 'Professional certifications and credentials',
    'certifications.issued': 'Issued',
    'certifications.expires': 'Expires',
    'certifications.viewCredential': 'View Credential',
    'certifications.viewAll': 'View all certifications',
    'certifications.showLess': 'Show less',
    'certifications.featured': 'Featured',

    // Languages
    'languages.title': 'Languages',

    // Portfolio
    'portfolio.title': 'My Portfolio',
    'portfolio.subtitle': 'Explore my projects and work',
    'portfolio.featured': 'Featured',
    'portfolio.viewDetails': 'View Details',
    'portfolio.featuredProjects': 'Featured Projects',
    'portfolio.featuredSubtitle': 'A selection of my recent work',
    'portfolio.viewAll': 'View All Projects',
    'portfolio.noProjects': 'No projects found in this category.',
    'portfolio.backToPortfolio': 'Back to Portfolio',
    'portfolio.keyHighlights': 'Key Highlights',
    'portfolio.technologiesUsed': 'Technologies Used',
    'portfolio.role': 'Role',
    'portfolio.duration': 'Duration',
    'portfolio.category': 'Category',
    'portfolio.viewLiveSite': 'View Live Site',
    'portfolio.viewSource': 'View Source',
    'portfolio.projectNotFound': 'Project Not Found',
    'portfolio.viewCaseStudy': 'Read the case study',
    'portfolio.architecture': 'Architecture',
    'portfolio.codeFromProject': 'Code from the project',
    'portfolio.proprietaryCode': 'Proprietary code',
    'portfolio.architectureDiagramNote': 'Diagram of the project’s real architecture, top to bottom.',
    'portfolio.filter.all': 'All',
    'portfolio.filter.mobile': 'Mobile App',
    'portfolio.filter.iot': 'IoT',
    'portfolio.filter.personal': 'Personal Project',

    // Impact bar
    'impact.years': '7+ years',
    'impact.yearsLabel': 'of mobile experience',
    'impact.swiftui': '6 years',
    'impact.swiftuiLabel': 'SwiftUI · Combine · Concurrency',
    'impact.users': 'Millions',
    'impact.usersLabel': 'of active users',
    'impact.stability': '>95%',
    'impact.stabilityLabel': 'current app stability',
    'impact.deploy': '−30%',
    'impact.deployLabel': 'deployment times',

    // Case study
    'casestudy.context': 'Context',
    'casestudy.challenge': 'The challenge',
    'casestudy.architecture': 'Architecture',
    'casestudy.pipeline': 'CI/CD pipeline',
    'casestudy.results': 'Results',
    'casestudy.improvement': 'Improvement',
    'casestudy.stabilityImprovement': 'Stability improvement',
    'casestudy.deployImprovement': 'Deployment time reduction',

    // Contact
    'contact.title': 'Get In Touch',
    'contact.subtitle': "Let's discuss your next project",
    'contact.contactInfo': 'Contact Information',
    'contact.connectWith': 'Connect with me',
    'contact.sendMessage': 'Send a Message',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    'contact.send': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.messageSent': 'Message Sent!',
    'contact.thankYou': "Thank you for reaching out. I'll get back to you soon.",
    'contact.sendAnother': 'Send Another Message',
    'contact.error': 'Failed to send message. Please try again later.',
    'contact.location': 'Location',
    'contact.availability': 'Availability',
    'contact.availabilityValue': 'Open to opportunities',
    'contact.bookMeeting': 'Book a meeting',
    'contact.bookMeetingDescription': 'Book a 30-minute Google Meet video call.',
    'support.title': 'Support my work',
    'support.description': 'If my projects or videos have helped you, you can support me with a donation. Thank you!',
    'support.paypal': 'Donate with PayPal',
    'support.coffee': 'Buy me a coffee',
    'contact.namePlaceholder': 'Your name',
    'contact.emailPlaceholder': 'your@email.com',
    'contact.subjectPlaceholder': 'What is this about?',
    'contact.messagePlaceholder': 'Your message...',
    'contact.validation.name': 'Name must be at least 2 characters',
    'contact.validation.email': 'Please enter a valid email',
    'contact.validation.subject': 'Subject must be at least 5 characters',
    'contact.validation.message': 'Message must be at least 10 characters',

    // Footer
    'footer.quickLinks': 'Quick Links',
    'footer.connect': 'Connect',
    'footer.allRightsReserved': 'All rights reserved.',
    'footer.builtWith': 'Built with',
    'footer.usingNext': 'using Next.js',
    'footer.home': 'Home',
    'footer.printVersion': 'Print Version',

    // Print
    'print.summary': 'Summary',
    'print.experience': 'Experience',
    'print.skills': 'Skills',
    'print.education': 'Education',
    'print.certifications': 'Certifications',
    'print.languages': 'Languages',
    'print.friendlyVersion': 'Print-friendly resume version',

    // Language toggle
    'lang.switch': 'ES',

    // Employment types
    'employment.full-time': 'Full-time',
    'employment.part-time': 'Part-time',
    'employment.contract': 'Contract',
    'employment.freelance': 'Freelance',

    // Skill categories
    'category.Móvil': 'Mobile',
    'category.Lenguajes': 'Languages',
    'category.Testing y Calidad': 'Testing and Quality',
    'category.Backend': 'Backend',
    'category.Cloud': 'Cloud',
    'category.DevOps': 'DevOps',
    'category.IA / LLM': 'AI / LLM',
    'category.IA (proyectos propios)': 'AI (personal projects)',

    // Misc
    'education.gpa': 'GPA',
    'skills.yearsSuffix': 'y',
  },
};

export function t(key: string, locale: Locale): string {
  return translations[locale][key] ?? key;
}
