const validaadm = (req, res, next) => {
  try {
    const usuario = JSON.parse(req.headers['user']);

    if (usuario.cargo.toLowerCase() === "AQdministrador") {
      next();
    } else {
      res.status(401).json({ msg: "Usuário sem permissão" }).end();
    }
  } catch (error) {
    res.status(400).json({ msg: "Cabeçalho de usuário inválido" }).end();
  }
};

const validaatendente = (req, res, next) => {
  try {
    const usuario = JSON.parse(req.headers['user']);

    if (
      usuario.cargo.toLowerCase() === "Atendente" ||
      usuario.cargo.toLowerCase() === "Administrador"
    ) {
      next();
    } else {
      res.status(401).json({ msg: "Usuário sem permissão" }).end();
    }
  } catch (error) {
    res.status(400).json({ msg: "Cabeçalho de usuário inválido" }).end();
  }
};

module.exports = {
  validaadm,
  validaatendente
};