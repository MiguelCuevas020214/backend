
    class BaseRepository {
    constructor(model) {
        this.model = model;
        this.primaryKey =
        model.primaryKeyAttribute ||
        (model.primaryKeys ? Object.keys(model.primaryKeys)[0] : null) ||
        'id';
    }

    async findAll() {
        return this.model.findAll();
    }

    async findById(id) {
        return this.model.findByPk(id);
    }

    async create(data) {
        return this.model.create(data);
    }

    async update(id, data) {
    const [updated] = await this.model.update(data, {
      where: { [this.primaryKey]: id } 
    });

    if (!updated) throw new Error('Not found');
    return this.model.findByPk(id);
}

    async delete(id) {
        const deleted = await this.model.destroy({
        where: { [this.model.primaryKeyAttribute]: id }
        });
        if (!deleted) throw new Error('Not found');
        return true;
    }
    }

    module.exports = BaseRepository;