const BaseController = require('./BaseController');
const BaseCrudService = require('../services/BaseCrudService');
const BaseRepository = require('../repositories/BaseRepository');
const { Card } = require('../models');

class CardController extends BaseController {
  constructor() {
    const repositories = new BaseRepository(Card);
    const service = new BaseCrudService(repositories);
    super(service);
  }

}

module.exports = new CardController();