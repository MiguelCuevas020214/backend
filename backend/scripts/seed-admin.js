require('dotenv').config({ path: '../.env' });
const sequelize = require('../config/database');
const AuthService = require('../services/AuthService');
const User = require('../models/User'); // Assuming User model path, will verify if needed

async function seedAdmin() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a DB establecida');

    // Sync database (be careful in production, but needed for seed if tables don't exist)
    // In strict production, tables should exist via migrations.
    // await sequelize.sync(); 

    const authService = new AuthService(User);

    const adminEmail = 'admin@gmail.com';
    const adminPassword = 'AdminPassword123!'; // Change this!
    const adminName = 'Admin User';

    try {
      const existingUser = await User.findOne({ where: { email: adminEmail } });
      if (existingUser) {
        console.log('⚠️ El usuario admin ya existe.');
        process.exit(0);
      }

      await authService.register({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'admin'
      });

      console.log('✅ Usuario admin creado exitosamente.');
      console.log(`📧 Email: ${adminEmail}`);
      console.log(`🔑 Password: ${adminPassword}`);
      console.log('⚠️ POR FAVOR CAMBIA LA CONTRASEÑA INMEDIATAMENTE.');

    } catch (error) {
      console.error('❌ Error al crear usuario admin:', error.message);
    }

  } catch (error) {
    console.error('❌ Error de conexión:', error);
  } finally {
    await sequelize.close();
  }
}

seedAdmin();
