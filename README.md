<div align="center">

  <img src="public/img/logo-ldback-dark.png" alt="LDBack S.L. Logo" width="120" />

  <h1>LDBack S.L. - Porfolio Corporativo</h1>

  <p>
    <strong>Diseño, código y privacidad por diseño en cada proyecto web.</strong>
  </p>

  <!-- Badges Corporativos -->
  <p>
    <img src="https://img.shields.io/badge/Proyecto-Porfolio-7C3AED?style=for-the-badge" alt="Proyecto Porfolio" />
    <img src="https://img.shields.io/badge/Enfoque-Desarrollo_Web-191C24?style=for-the-badge" alt="Enfoque Desarrollo Web" />
    <img src="https://img.shields.io/badge/Arquitectura-Full_Stack_MVC-6D28D9?style=for-the-badge" alt="Arquitectura" />
  </p>

  <p>
    <a href="#stack-tecnológico">Stack Tecnológico</a> •
    <a href="#estructura-del-proyecto">Arquitectura</a> •
    <a href="#escaparate-de-proyectos">Proyectos</a> •
    <a href="#equipo-fundador">Equipo</a> •
    <a href="#instalación-y-despliegue-local">Instalación</a>
  </p>

</div>

---

## Sobre LDBack S.L.

**LDBack S.L.** es el portfolio corporativo de nuestro estudio de desarrollo web nacido en el ciclo formativo de **Desarrollo de Aplicaciones Web (DAW)**. 

Construido sobre una arquitectura **MVC modular** en servidor, el sitio presenta nuestros servicios de ingeniería web, los perfiles técnicos del equipo y nuestro catálogo de aplicaciones —encabezado por nuestro producto insignia (**NebriTinder**) junto a vistas dinámicas individualizadas para cada proyecto secundario—, combinando una estética oscura con identidad corporativa morada (`#7C3AED`), animaciones fluidas y renderizado dinámico de plantillas.

---

## Stack Tecnológico

### Backend & Motor de Plantillas
![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Handlebars](https://img.shields.io/badge/Handlebars.js-f0772b?style=for-the-badge&logo=handlebarsdotjs&logoColor=white)

### Frontend & UI/UX
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

### Herramientas & Control de Versiones
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Nodemon](https://img.shields.io/badge/Nodemon-76D04B?style=for-the-badge&logo=nodemon&logoColor=white)

---

## Estructura del Proyecto

El proyecto sigue una separación limpia entre datos, controladores de rutas, vistas modulares y recursos estáticos:

```text
porfolio-LDBack/
├── 📁 data/
│   └── datosEmpresa.js             # Fuente única de datos (servicios, equipo, proyectos y fondos)
├── 📁 public/
│   ├── 📁 css/                     # Hojas de estilo (Bootstrap + custom.css corporativo)
│   ├── 📁 img/                     # Logotipos, avatares, fondos dinámicos (bg-*.jpeg) e iconos
│   ├── 📁 js/                      # Scripts de interacción y animaciones en cliente
│   └── 📁 lib/                     # Librerías externas (WOW.js, OwlCarousel, Animate.css)
├── 📁 routes/
│   └── portfolio.js                # Controladores y rutas parametrizadas (/equipo/:slug, /proyectos/:slug)
├── 📁 views/
│   ├── 📁 layouts/                 # Plantilla maestra (main.handlebars)
│   ├── 📁 partials/                # Componentes reutilizables (navbar, footer, etc.)
│   ├── index.handlebars            # Página de inicio (Hero, About, Services, Team)
│   ├── perfil.handlebars           # Vista dinámica de perfil individual (/equipo/:slug)
│   ├── servicios.handlebars        # Catálogo detallado de servicios
│   ├── proyectos.handlebars        # Landing dedicada al proyecto estrella (NebriTinder)
│   └── proyecto-detalle.handlebars # Vista dinámica individual para cada proyecto secundario
├── index.js                        # Punto de entrada y configuración del servidor Express
├── package.json                    # Dependencias y scripts de ejecución
└── README.md                       # Documentación del proyecto