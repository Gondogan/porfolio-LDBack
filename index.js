const express = require("express");
const exphbs = require("express-handlebars");
const path = require("path");

const app = express();
const PORT = 3000;

app.engine("handlebars", exphbs.engine({
  defaultLayout: "main",
  layoutsDir: path.join(__dirname, "views/layouts")
}));
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

// Archivos estáticos (CSS, JS, lib de Haircut + imágenes)
app.use(express.static(path.join(__dirname, "public")));

// Rutas
const portfolioRoutes = require("./routes/portfolio");
app.use("/", portfolioRoutes);

app.listen(PORT, () => {
  console.log(`Servidor de LDBack S.L. corriendo en http://localhost:${PORT}`);
});
