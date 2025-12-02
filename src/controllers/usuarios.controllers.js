const db = require("../data/connection");
const jsonwebtoken = require("jsonwebtoken");
const crypto = require("node:crypto");

const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Todos os campos devem ser preenchidos." });
  }

  try {
    const senhaHash = crypto.createHash("md5").update(password).digest("hex");

    const [rows] = await db.query(
      "SELECT * FROM usuarios WHERE email = ? AND senha = ?",
      [username, senhaHash]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Nome ou senha inválidos." });
    }

    const token = jsonwebtoken.sign(
      {
        id: rows[0].id_usuario,
        nome: rows[0].username,
        cargo: rows[0].cargo,
      },
      process.env.SECRET_JWT,
      { expiresIn: "60min" }
    );

    res.status(200).json({ token });
  } catch (error) {
    console.error("Erro durante o login:", error);
    res.status(500).json({ message: "Erro interno no servidor." });
  }
};

const cadastrar = async (req, res) => {
  const { nome, email, senha, cargo } = req.body;

  if (!nome || !email || !senha || !cargo) {
    return res.status(400).json({ message: "Todos os campos devem ser preenchidos." });
  }

  try {
    const senhaHash = crypto.createHash("md5").update(senha).digest("hex");

    const resultado = await db.query("INSERT INTO usuarios (nome, email, senha, cargo) VALUES (?, ?, ?, ?)",
    [nome, email, senhaHash, cargo]);

    const novoUsuario = {
      id: resultado.insertId,
      nome: nome,
      email: email,
      senha: senha,
      cargo: cargo
    };

    res.status(201).json(novoUsuario);
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);
    res.status(500).json({ message: "Erro ao cadastrar usuário." });
  }
};

const listarcadastro = async (req, res) => {
  try {
    const [lista] = await db.query("SELECT * FROM usuarios");
    res.json(lista);
  } catch (error) {
    console.error("Erro ao listar usuários:", error);
    res.status(500).json({ message: "Erro ao listar usuários." });
  }
};

module.exports = {
  login,
  cadastrar,
  listarcadastro,
};