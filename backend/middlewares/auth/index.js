// middlewares/auth/index.js
const { authenticateToken, setJWTService } = require('./authenticate');
const { authorizeRole, authorizeAdmin, authorizeResource } = require('./authorize');
const JWTService = require('./jwt');

const jwtService = new JWTService();
setJWTService(jwtService);

module.exports = {
  authenticateToken,
  authorizeRole,
  authorizeAdmin,
  authorizeResource,
  jwtService
};