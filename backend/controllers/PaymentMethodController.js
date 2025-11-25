
const BaseController = require('./BaseController');
const BaseCrudService = require('../services/BaseCrudService');
const BaseRepository = require('../repositories/BaseRepository');
const { PaymentMethod } = require('../models');


class PaymentMethodController extends BaseController {
  constructor() {
    const repositories = new BaseRepository(PaymentMethod);
    const service = new BaseCrudService(repositories);
    super(service);
  }

}

module.exports = new PaymentMethodController();
