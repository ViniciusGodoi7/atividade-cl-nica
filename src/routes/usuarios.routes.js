const usuarioscontroller = require('../controllers/usuarios.controllers');
const express = require('express');
const usuariosroutes = express.Router();
const validate = require('../middlewares/auth');
const { validaadm } = require('../middlewares/validacargo');

usuariosroutes.post('/login', usuarioscontroller.login);
usuariosroutes.post('/cadastrar', usuarioscontroller.cadastrar);
usuariosroutes.get('/listarcadastros', validate, validaadm,  usuarioscontroller.listarcadastro);

module.exports = usuariosroutes;    