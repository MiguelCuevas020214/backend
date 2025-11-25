
const BaseController = require('./BaseController');
const BaseCrudService = require('../services/BaseCrudService');
const BaseRepository = require('../repositories/BaseRepository');

const {Category}  = require('../models');

class CategoryController extends BaseController {
  constructor() {
    const repository = new BaseRepository(Category);
    const service = new BaseCrudService(repository); 
    super(service);
  }

}

module.exports = new CategoryController();
