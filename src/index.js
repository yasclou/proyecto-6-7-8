const express = require("express");// Importa el framework Express
const dotenv = require("dotenv");

dotenv.config();

const app = express();// Inicializa la app
const PORT = process.env.PORT || 3000;// Define el puerto

const mainRoutes = require("./routes/mainRoutes");// Importa rutas

app.use(express.static("src/public"));// Sirve archivos estáticos

app.use("/", mainRoutes);// Usa las rutas

app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
});
