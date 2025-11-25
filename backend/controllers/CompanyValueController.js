
const BaseController = require('./BaseController');
const BaseCrudService = require('../services/BaseCrudService');
const BaseRepository = require('../repositories/BaseRepository');
const { CompanyValue } = require('../models');

class CompanyValueController extends BaseController {
  constructor() {
    const repositories = new BaseRepository(CompanyValue);
    const service = new BaseCrudService (repositories);
    super(service);
  }

}

module.exports = new CompanyValueController();
