const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const mainRoutes = require("./routes/mainRoutes");

app.use(express.static("src/public"));

app.use("/", mainRoutes);

app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
});