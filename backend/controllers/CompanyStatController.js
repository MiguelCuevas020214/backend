
const BaseController = require('./BaseController');
const BaseCrudService = require('../services/BaseCrudService');
const BaseRepository = require('../repositories/BaseRepository');
const { CompanyStat } = require('../models');

class CompanyStatController extends BaseController {
  constructor() {
    const repositories = new BaseRepository(CompanyStat)
    const service = new BaseCrudService(repositories);
    super(service);
  }

}

module.exports = new CompanyStatController();
