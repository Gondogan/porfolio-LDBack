const datosEmpresa = {
  nombreLinea1: "LDBACK",
  nombreLinea2: "S.L.",
  rolesRotatorios: [
    "DESARROLLO WEB FULL-STACK",
    "SEGURIDAD & PRIVACIDAD",
    "CREADORES DE NEBRITINDER"
  ],
  sobreNosotros: {
    etiqueta: "Sobre Nosotros",
    titulo: "DISEÑO, CÓDIGO Y PRIVACIDAD EN CADA PROYECTO.",
    parrafo1: "En LDBack S.L. somos un equipo de desarrollo web enfocado en construir aplicaciones modernas, rápidas y fáciles de usar, cuidando tanto la experiencia visual como la solidez técnica.",
    parrafo2: "Combinamos desarrollo Frontend y Backend con buenas prácticas de seguridad y protección de datos para dar vida a plataformas reales como nuestro proyecto principal: NebriTinder.",
    dato1Titulo: "DESDE 2025",
    dato1Desc: "Creando soluciones web completas desde 1º de Desarrollo de Aplicaciones Web.",
    dato2Titulo: "100% DE PRIVACIDAD",
    dato2Desc: "Interfaces limpias, código modular y control de datos en cada capa."
  },
  servicios: [
    {
      slug: "desarrollo-web",
      icono: "/img/front.png",
      titulo: "Desarrollo Web",
      descripcion: "Creación de aplicaciones dinámicas con Node.js, Express, Handlebars y arquitectura moderna.",
      detalle: "Desde el diseño de interfaces hasta la lógica de servidor."
    },
    {
      slug: "ciberseguridad-grc",
      icono: "/img/ciberseguridad.png",
      titulo: "Ciberseguridad GRC",
      descripcion: "Auditoría, cumplimiento normativo y protección de datos aplicada al ciclo de vida del software.",
      detalle: "Privacidad por diseño y control de accesos."
    },
    {
      slug: "diseno-ui-ux",
      icono: "/img/diseno-ui.png",
      titulo: "Diseño UI / UX",
      descripcion: "Interfaces intuitivas, adaptables a cualquier dispositivo y centradas en la experiencia de usuario.",
      detalle: "Prototipado y maquetación responsive."
    },
    {
      slug: "apis-backend",
      icono: "/img/back.png",
      titulo: "APIs & Backend",
      descripcion: "Construcción de servicios REST escalables, integración de datos y optimización de rendimiento.",
      detalle: "Servidores rápidos y modulares."
    },
    {
      slug: "despliegue-cloud",
      icono: "/img/nube.png",
      titulo: "Despliegue & Cloud",
      descripcion: "Configuración de servidores Linux, contenedores Docker y puesta en producción continua.",
      detalle: "Alta disponibilidad y mantenimiento."
    },
    {
      slug: "consultoria-digital",
      icono: "/img/consultoria.png",
      titulo: "Consultoría Tech",
      descripcion: "Asesoramiento tecnológico y digitalización de procesos para empresas y startups.",
      detalle: "Soluciones a medida."
    }
  ],
  proyectoPrincipal: {
    nombre: "NebriTinder",
    eslogan: "Conecta con talento universitario sin comprometer tu privacidad",
    descripcion: "NebriTinder es una aplicación web full-stack desarrollada íntegramente por LDBack S.L. Diseñada para conectar perfiles afines dentro del entorno académico y profesional mediante dinámicas innovadoras que protegen la identidad del usuario.",
    github: "https://github.com/pedrorodmar/nebriTinder",
    tecnologias: ["Node.js", "Express", "Express-Handlebars", "JavaScript", "MySQL", "HTML5 & CSS3", "React", "JSON Web Token"],
    funcionalidades: [
      {
        icono: "/img/eye-off.svg",
        titulo: "Conexión a Ciegas",
        descripcion: "Permite iniciar conversaciones basadas puramente en intereses, habilidades y afinidad antes de desvelar fotografías o datos sensibles.",
        etiqueta: "PRIVACIDAD ACTIVA"
      },
      {
        icono: "/img/map-pinned.svg",
        titulo: "Minimapa de Proximidad",
        descripcion: "Sistema de geolocalización controlada que muestra zonas aproximadas sin exponer nunca la ubicación exacta en tiempo real.",
        etiqueta: "GEOLOCALIZACIÓN SEGURA"
      },
      {
        icono: "/img/shield-house.svg",
        titulo: "Arquitectura Blindada",
        descripcion: "Validación estricta de datos, separación de responsabilidades y control de sesiones inspirado en estándares de ciberseguridad.",
        etiqueta: "SEGURIDAD GRC"
      }
    ]
  },
  equipo: [
    {
      slug: "gonzalo",
      nombre: "Gonzalo Moreno",
      rol: "Frontend & UI Developer",
      github: "https://github.com/Gondogan",
      linkedin: "https://www.linkedin.com/in/gonzalo-moreno-mayoral",
      badgeNumero: "2º DAW",
      badgeTexto: "FRONTEND",
      foto: "/img/team-1.jpg",
      fondo: "/img/bg-frontend.jpg",
      etiquetaPerfil: "Perfil Profesional",
      titularPerfil: "DESARROLLO FRONTEND, DISEÑO UI E INTERFACES SEGURAS.",
      bio1: "Desarrollador web enfocado en la creación de interfaces modernas, responsivas y centradas en el usuario, aplicando buenas prácticas de seguridad y protección de datos en el lado del cliente.",
      bio2: "En LDBack S.L. se encarga de la identidad visual y la experiencia de usuario de NebriTinder, desarrollando las vistas dinámicas, el manejo seguro de sesiones y funciones de privacidad como la Conexión a Ciegas.",
      hito1Titulo: "FRONTEND & UI",
      hito1Desc: "Maquetación responsive, componentes interactivos y desarrollo de vistas dinámicas con HTML5, CSS3, JavaScript y React.",
      hito2Titulo: "SEGURIDAD EN CLIENTE",
      hito2Desc: "Validación de datos en formularios, gestión segura de tokens JWT y diseño de flujos orientados a la privacidad.",
      especialidades: [
        {
          icono: "/img/front.png",
          titulo: "Desarrollo Frontend & UI",
          desc: "Creación de interfaces adaptables, estructuración de vistas con Handlebars y desarrollo de componentes en React.",
          etiqueta: "HTML5 · CSS3 · JS · REACT"
        },
        {
          icono: "/img/ciberseguridad.png",
          titulo: "Frontend Seguro & Privacidad",
          desc: "Validación en cliente, protección frente a vulnerabilidades web comunes y control de exposición de datos del usuario.",
          etiqueta: "JWT · VALIDACIÓN · PRIVACIDAD"
        },
        {
          icono: "/img/back.png",
          titulo: "Integración con APIs",
          desc: "Consumo de endpoints REST, renderizado dinámico de datos y conexión fluida entre la interfaz y el servidor.",
          etiqueta: "FETCH · EXPRESS · HANDLEBARS"
        }
      ]
    },
    {
      slug: "dani",
      nombre: "Daniel",
      rol: "Backend Developer",
      github: "https://github.com/daniellargomarulanda-commits",
      linkedin: "https://www.linkedin.com/in/daniel-largo-marulanda-80a66739a/",
      badgeNumero: "2º DAW",
      badgeTexto: "BACKEND",
      foto: "/img/team-2.jpg",
      fondo: "/img/bg-backend.jpg",
      etiquetaPerfil: "Perfil Profesional",
      titularPerfil: "DESARROLLO BACKEND Y LÓGICA DE APLICACIONES WEB.",
      bio1: "Desarrollador web en formación, centrado en la creación de aplicaciones con Node.js y Express, la organización de rutas y la implementación de lógica de negocio.",
      bio2: "En LDBack S.L. participa en NebriTinder, un proyecto de desarrollo web en equipo, trabajando en la comunicación entre el servidor y las vistas, el procesamiento de datos y la lógica de afinidad entre usuarios.",
      hito1Titulo: "BACKEND NODE.JS",
      hito1Desc: "Desarrollo de aplicaciones de servidor, gestión de peticiones HTTP y estructuración de rutas mediante Express.",
      hito2Titulo: "LÓGICA DE APLICACIONES",
      hito2Desc: "Implementación de funcionalidades, procesamiento de información y gestión del comportamiento de la aplicación.",
      especialidades: [
        {
          icono: "/img/back.png",
          titulo: "Backend con Node.js y Express",
          desc: "Desarrollo de aplicaciones de servidor, gestión de peticiones HTTP y estructuración de rutas mediante Express.",
          etiqueta: "NODE.JS · EXPRESS · JAVASCRIPT"
        },
        {
          icono: "/img/rutas.png",
          titulo: "Vistas Dinámicas y Handlebars",
          desc: "Integración de datos del servidor en plantillas Handlebars para generar contenido dinámico y organizar la navegación de la aplicación.",
          etiqueta: "HANDLEBARS · RUTAS · RENDERIZADO"
        },
        {
          icono: "/img/bases.png",
          titulo: "Bases de Datos y Gestión de Información",
          desc: "Diseño y gestión de bases de datos relacionales, creación de consultas SQL y organización de la información para su integración con aplicaciones web.",
          etiqueta: "SQL · BASES DE DATOS · GESTIÓN DE DATOS"
        }
      ]
    },
    {
      slug: "pedro",
      nombre: "Pedro",
      rol: "Backend & API Developer",
      github: "https://github.com/pedrorodmar",
      linkedin: "https://www.linkedin.com/in/pedro-rodr%C3%ADguez-mart%C3%ADnez-g%C3%B3mez-sacrist%C3%A1n/",
      badgeNumero: "2º DAW",
      badgeTexto: "BACKEND",
      foto: "/img/team-3.jpg",
      fondo: "/img/bg-bbdd.jpg",
      etiquetaPerfil: "Perfil Profesional",
      titularPerfil: "ARQUITECTURA BACKEND, APIs Y LÓGICA DE NEGOCIO.",
      bio1: "Desarrollador orientado a la construcción de APIs REST, la integración de bases de datos y el desarrollo de la lógica interna de aplicaciones web.",
      bio2: "En LDBack S.L. es responsable del desarrollo backend de NebriTinder, trabajando en la arquitectura del servidor, la gestión de datos y la comunicación entre las capas de la aplicación.",
      hito1Titulo: "DESARROLLO BACKEND",
      hito1Desc: "Diseño de APIs REST, enrutado, controladores, middlewares y lógica de negocio.",
      hito2Titulo: "INTEGRACIÓN DE DATOS",
      hito2Desc: "Conexión con bases de datos relacionales, modelos ORM y persistencia de datos.",
      especialidades: [
        {
          icono: "/img/servidor.png",
          titulo: "Desarrollo Backend",
          desc: "Desarrollo de APIs REST, gestión de endpoints y estructuración de la lógica del servidor.",
          etiqueta: "NODE.JS · EXPRESS · JWT"
        },
        {
          icono: "/img/bases.png",
          titulo: "Persistencia de Datos",
          desc: "Integración de bases de datos relacionales, modelos ORM y consultas SQL.",
          etiqueta: "MYSQL · SEQUELIZE"
        },
        {
          icono: "/img/versiones.png",
          titulo: "Control de Versiones",
          desc: "Gestión de repositorios colaborativos, ramas e integración de código.",
          etiqueta: "GIT · GITHUB"
        }
      ]
    }
  ]
};

module.exports = datosEmpresa;