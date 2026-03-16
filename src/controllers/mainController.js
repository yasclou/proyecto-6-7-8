const { registrarVisita } = require("../services/logService");

const home = (req, res) => {
    registrarVisita("/");
    res.send("<h1>Servidor funcionando 🚀</h1>");
};

const status = (req, res) => {
    registrarVisita("/status");

    res.json({
        status: "success",
        message: "Servidor activo",
        data: null
    });
};

module.exports = {
    home,
    status
};