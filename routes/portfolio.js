const express = require("express");
const router = express.Router();
const datosEmpresa = require("../data/datosEmpresa");

// 1. Página principal: Hero (JohnDoe) + About Us + Services + Team (Haircut)
router.get("/", (req, res) => {
  res.render("home", {
    tituloPagina: "LDBack S.L.",
    empresa: datosEmpresa,
    esHome: true
  });
});

// 2. Página dedicada de Servicios (Estilo service.html de Haircut)
router.get("/servicios", (req, res) => {
  res.render("servicios", {
    tituloPagina: "Servicios | LDBack S.L.",
    empresa: datosEmpresa,
    esServicios: true
  });
});

// 3. Página de Proyectos -> NebriTinder (Dentro del desplegable Pages/Projects)
router.get("/proyectos/nebritinder", (req, res) => {
  res.render("proyectos", {
    tituloPagina: "NebriTinder | Proyectos - LDBack S.L.",
    empresa: datosEmpresa,
    esProyectos: true
  });
});

// 3B. Páginas individuales para Combate RPG, Solitario y Trivial Halloween
router.get("/proyectos/:slug", (req, res) => {
  const proyectoEncontrado = datosEmpresa.otrosProyectos.find(p => p.slug === req.params.slug);

  if (!proyectoEncontrado) {
    return res.redirect("/proyectos/nebritinder");
  }

  res.render("proyectos-detalle", {
    tituloPagina: `${proyectoEncontrado.nombre} | Proyectos - LDBack S.L.`,
    empresa: datosEmpresa,
    proyecto: proyectoEncontrado,
    esProyectos: true
  });
});

// 4. Perfil individual de cada miembro (Estilo About Us de Haircut)
router.get("/equipo/:slug", (req, res) => {
  const miembro = datosEmpresa.equipo.find(m => m.slug === req.params.slug);

  if (!miembro) {
    return res.redirect("/");
  }

  res.render("perfil", {
    tituloPagina: `${miembro.nombre} | LDBack S.L.`,
    empresa: datosEmpresa,
    miembro: miembro
  });
});

module.exports = router;