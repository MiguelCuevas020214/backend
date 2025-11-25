    // repositories/UserRepository.js
    class UserRepository {
    constructor(UserModel) {
        this.User = UserModel;
    }

    async findByEmail(email) {
        return this.User.findOne({ where: { email } });
    }

    async findById(id) {
        return this.User.findByPk(id);
    }

    async create(userData) {
        return this.User.create(userData);
    }

    async update(id, data) {
        const [updated] = await this.User.update(data, {
        where: { userId: id }
        });
        if (!updated) throw new Error('Usuario no encontrado');
        return this.User.findByPk(id);
    }

    async delete(id) {
        const deleted = await this.User.destroy({ where: { userId: id } });
        if (!deleted) throw new Error('Usuario no encontrado');
        return true;
    }
    async findAll() {
    return this.User.findAll({
      attributes: { exclude: ['passwordHash'] }
    });
  }
  
    }


    module.exports = UserRepository;