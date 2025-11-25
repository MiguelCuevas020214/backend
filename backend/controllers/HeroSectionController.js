const BaseController = require('./BaseController');
const { HeroSection } = require('../models');
const BaseRepository = require('../repositories/BaseRepository');
const BaseCrudService = require('../services/BaseCrudService');

class HeroSectionController extends BaseController {
  constructor() {
    const repositories = new BaseRepository(HeroSection);
    const service = new BaseCrudService(repositories);
    super(service);
  }

}

module.exports = new HeroSectionController();