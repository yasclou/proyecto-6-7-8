const fs = require("fs");

const registrarVisita = (ruta) => {
    const fecha = new Date().toLocaleString();

    const log = `${fecha} - Ruta visitada: ${ruta}\n`;

    fs.appendFile("src/logs/log.txt", log, (err) => {
        if (err) console.log("Error al registrar log");
    });
};

module.exports = { registrarVisita };