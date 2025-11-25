    // services/BaseCrudService.js
    class BaseCrudService {
    constructor(repository) {
        this.repository = repository;
    }

    async getAll() {
        return this.repository.findAll();
    }

    async getById(id) {
        const record = await this.repository.findById(id);
        if (!record) throw new Error('Registro no encontrado');
        return record;
    }

    async create(data) {
        return this.repository.create(data);
    }

    async update(id, data) {
        return this.repository.update(id, data);
    }

    async delete(id) {
        return this.repository.delete(id);
    }
    }

    module.exports = BaseCrudService;