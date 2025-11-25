const BaseController = require('./BaseController');
const UserService = require('../services/UserService');
const UserRepository = require('../repositories/UserRepository');
const { User } = require('../models');

class UserController extends BaseController {
  constructor() {
    const repo = new UserRepository(User);
    const service = new UserService(repo);
    super(service); 
  }


  async getAll(req, res) {
    try {
      const users = await this.service.getAll();
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
  
  async create(req, res) {
    try {
      const safeUser = await this.service.create(req.body);
      res.status(201).json(safeUser);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async update(req, res) {
    try {
      const safeUser = await this.service.update(req.params.id, req.body);
      res.json(safeUser);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async delete(req, res) {
    try {
      await this.service.delete(req.params.id);
      res.json({ message: 'Usuario eliminado exitosamente' });
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }

}

module.exports = new UserController();