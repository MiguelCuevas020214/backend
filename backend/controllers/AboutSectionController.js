
const BaseController = require('./BaseController');
const BaseCrudService = require('../services/BaseCrudService');
const BaseRepository = require('../repositories/BaseRepository');
const { AboutSection } = require('../models');

class AboutSectionController extends BaseController {
  constructor() {
    const repository = new BaseRepository(AboutSection);
    const service = new BaseCrudService(repository);
    super(service); 
  }
}

module.exports = new AboutSectionController();