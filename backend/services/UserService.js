    const bcrypt = require('bcrypt');

    class UserService {
    constructor(userRepository) {
        this.repo = userRepository;
        this.saltRounds = 10;
    }

    async create(data) {
        const { name, email, password, role = 'user', bio, imageUrl, linkedin, order, active = true } = data;

        // Validaciones básicas
        if (!name || !email || !password) {
        throw new Error('Nombre, email y contraseña son requeridos');
        }

        // Normalizar email
        const emailLower = String(email).toLowerCase().trim();

        // Requerir dominio @gmail.com
        if (!emailLower.endsWith('@gmail.com')) {
        throw new Error('Solo se permiten registros con correos @gmail.com');
        }

        // Formato de email
        const emailRegex = /^[^\s@]+@gmail\.com$/;
        if (!emailRegex.test(emailLower)) {
        throw new Error('Formato de correo inválido');
        }

        // Validar contraseña (mínimo 6 caracteres y al menos un número)
        if (String(password).length < 6) {
        throw new Error('La contraseña debe tener al menos 6 caracteres');
        }
        if (!/\d/.test(String(password))) {
        throw new Error('La contraseña debe contener al menos un número');
        }

        const existing = await this.repo.findByEmail(emailLower);
        if (existing) {
        throw new Error('Email ya registrado');
        }

        const passwordHash = await bcrypt.hash(password, this.saltRounds);

        const user = await this.repo.create({
        name,
        email: emailLower,
        passwordHash,
        role,
        bio,
        imageUrl,
        linkedin,
        order,
        active: active === 'true' || active === true || true
        });

        const { passwordHash: _, ...safeUser } = user.toJSON();
        return safeUser;
    }

    async update(id, data) {
        const user = await this.repo.findById(id);
        if (!user) throw new Error('Usuario no encontrado');

        const updateData = { ...data };

        // Si actualizan email, normalizar y validar dominio/formato
        if (updateData.email) {
        const emailLower = String(updateData.email).toLowerCase().trim();
        if (!emailLower.endsWith('@gmail.com')) {
            throw new Error('Solo se permiten correos @gmail.com');
        }
        const emailRegex = /^[^\s@]+@gmail\.com$/;
        if (!emailRegex.test(emailLower)) {
            throw new Error('Formato de correo inválido');
        }
        // Verificar duplicado (si cambia a otro email)
        const existing = await this.repo.findByEmail(emailLower);
        if (existing && existing.userId !== user.userId) {
            throw new Error('Email ya registrado por otro usuario');
        }
        updateData.email = emailLower;
        }

        // Si actualizan contraseña, validar política antes de hashear
        if (updateData.password) {
        if (String(updateData.password).length < 6) {
            throw new Error('La contraseña debe tener al menos 6 caracteres');
        }
        if (!/\d/.test(String(updateData.password))) {
            throw new Error('La contraseña debe contener al menos un número');
        }
        updateData.passwordHash = await bcrypt.hash(updateData.password, this.saltRounds);
        delete updateData.password;
        }

        if (updateData.active !== undefined) {
        updateData.active = updateData.active === 'true' || updateData.active === true;
        }

        const updatedUser = await this.repo.update(id, updateData);
        const { passwordHash: _, ...safeUser } = updatedUser.toJSON();
        return safeUser;
    }

    async delete(id) {
        const user = await this.repo.findById(id);
        if (!user) throw new Error('Usuario no encontrado');
        return this.repo.delete(id);
    }
    async getAll() {
    const users = await this.repo.findAll();

        return users.map(user => {
        const userJson = user.toJSON();
        delete userJson.passwordHash;
        return userJson;
        });
    }
    }

    module.exports = UserService;