// services/AuthService.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AuthService {
  constructor(userRepository) {
    this.userRepo = userRepository;
    this.saltRounds = 10;
    
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET debe estar definido en variables de entorno');
    }
    this.jwtSecret = process.env.JWT_SECRET;
  }

  // Método mejorado para limpiar datos sensibles del usuario
  sanitizeUser(user) {
    // Convertir objeto de Sequelize a objeto plano
    const plainUser = user.toJSON ? user.toJSON() : user;
    
    // Eliminar campos sensibles
    const { 
      passwordHash, 
      createdAt, 
      updatedAt, 
      _previousDataValues,
      _changed,
      _options,
      uniqno,
      isNewRecord,
      dataValues,
      ...safeUser 
    } = plainUser;
    
    return safeUser;
  }

  async register({ name, email, password, role = 'user' }) {
    if (!name || !email || !password) {
      throw new Error('Nombre, email y contraseña son requeridos');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Formato de email inválido');
    }

    if (password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }

    const existingUser = await this.userRepo.findByEmail(email);
    if (existingUser) {
      throw new Error('El email ya está registrado');
    }

    const passwordHash = await bcrypt.hash(password, this.saltRounds);

    const user = await this.userRepo.create({
      name,
      email,
      passwordHash,
      role
    });

    const token = jwt.sign(
      { userId: user.userId, email: user.email, role: user.role },
      this.jwtSecret,
      { expiresIn: '7d' }
    );

    return { 
      user: this.sanitizeUser(user), 
      token 
    };
  }

  async login({ email, password }) {
    if (!email || !password) {
      throw new Error('Email y contraseña son requeridos');
    }

    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new Error('Credenciales inválidas');
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      throw new Error('Credenciales inválidas');
    }

    if (!user.active) {
      throw new Error('Cuenta desactivada. Contacta al administrador');
    }

    const token = jwt.sign(
      { userId: user.userId, email: user.email, role: user.role },
      this.jwtSecret,
      { expiresIn: '7d' }
    );

    return { 
      user: this.sanitizeUser(user), 
      token 
    };
  }

  async getProfile(userId) {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new Error('Usuario no encontrado');
    }
    return this.sanitizeUser(user);
  }
}

module.exports = AuthService;