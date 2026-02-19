const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.get("/", (req, res) => {

  // leer archivo
  const data = fs.readFileSync("data/mensajes.json", "utf-8");

  // convertir a array
  const mensajes = JSON.parse(data);

  // generar HTML
  let html = `
    <h1>Mensajes guardados</h1>
    <a href="/index.html">Ir al formulario</a>
    <ul>
  `;

  mensajes.forEach(m => {
    html += `<li><strong>${m.usuario}</strong>: ${m.mensaje}</li>`;
  });

  html += "</ul>";

  res.send(html);
});



app.post("/nuevo-mensaje", (req, res) => {

  const nuevoMensaje = {
    usuario: req.body.usuario,
    mensaje: req.body.mensaje
  };


  const data = fs.readFileSync("data/mensajes.json", "utf-8");
  const mensajes = JSON.parse(data);

  mensajes.push(nuevoMensaje);

  fs.writeFileSync(
    "data/mensajes.json",
    JSON.stringify(mensajes, null, 2)
  );
  
  res.redirect("/");
});


app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});