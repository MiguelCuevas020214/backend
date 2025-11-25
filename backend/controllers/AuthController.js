// controllers/AuthController.js
const AuthService = require('../services/AuthService');
const UserRepository = require('../repositories/UserRepository');
const { User } = require('../models');

class AuthController {
  constructor() {
    const userRepo = new UserRepository(User);
    this.authService = new AuthService(userRepo);

    this.register = this.register.bind(this);
    this.login = this.login.bind(this);
    this.getProfile = this.getProfile.bind(this);
  }

  // Validar que el email sea de Gmail
  validateGmailEmail(email) {
    if (!email) {
      throw new Error('El email es requerido');
    }
    
    const emailLower = email.toLowerCase().trim();
    if (!emailLower.endsWith('@gmail.com')) {
      throw new Error('Solo se permiten registros con correos @gmail.com');
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@gmail\.com$/;
    if (!emailRegex.test(emailLower)) {
      throw new Error('Formato de email inválido');
    }
    
    return emailLower;
  }

  // Validar que la contraseña tenga al menos un número
  validatePassword(password) {
    if (!password) {
      throw new Error('La contraseña es requerida');
    }
    
    if (password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }
    
    // Verificar que contenga al menos un número
    const hasNumber = /\d/.test(password);
    if (!hasNumber) {
      throw new Error('La contraseña debe contener al menos un número');
    }
    
    return password;
  }

  async register(req, res) {
    try {
      const { email, password, ...restData } = req.body;
      
      // Validar email de Gmail
      const validEmail = this.validateGmailEmail(email);
      
      // Validar contraseña con número
      const validPassword = this.validatePassword(password);
      
      // Registrar con datos validados
      const result = await this.authService.register({
        email: validEmail,
        password: validPassword,
        ...restData
      });
      
      res.status(201).json({
        message: 'Usuario registrado exitosamente',
        token: result.token,
        user: result.user
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async login(req, res) {
    try {
      const result = await this.authService.login(req.body);
      res.json({
        message: 'Login exitoso',
        token: result.token,
        user: result.user
      });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  }

  async getProfile(req, res) {
    try {
      const user = await this.authService.getProfile(req.user.userId);
      res.json(user);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }
}

module.exports = new AuthController();