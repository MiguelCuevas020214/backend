// controllers/BaseController.js
class BaseController {
  constructor(service) {
    this.service = service;
    
    this.getAll = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
  }

  async getAll(req, res) {
    try {
      const records = await this.service.getAll();
      res.json(records);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const record = await this.service.getById(id);
      res.json(record);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }

  async create(req, res) {
    try {
      const record = await this.service.create(req.body);
      res.status(201).json(record);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const record = await this.service.update(id, req.body);
      res.json(record);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      await this.service.delete(id);
      res.json({ message: 'Eliminado exitosamente' });
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }
}

module.exports = BaseController;