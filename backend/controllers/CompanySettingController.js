
const BaseController = require('./BaseController');
const BaseCrudService = require('../services/BaseCrudService');
const BaseRepository = require('../repositories/BaseRepository');
const { CompanySetting } = require('../models');

class CompanySettingController extends BaseController {
  constructor() {
    const repositories = new BaseRepository(CompanySetting);
    const service = new BaseCrudService(repositories);
    super(service);
    }

}

module.exports = new CompanySettingController();
