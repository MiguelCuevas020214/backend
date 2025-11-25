// middlewares/auth/jwt.js
const jwt = require('jsonwebtoken');

class JWTService {
  constructor(secret = process.env.JWT_SECRET || 'yPAt2VnH9K4mZxL3jQ7wFs6uRcE8dG5T') {
    this.secret = secret;
  }

  verify(token) {
    return new Promise((resolve, reject) => {
      jwt.verify(token, this.secret, (err, decoded) => {
        if (err) reject(err);
        else resolve(decoded);
      });
    });
  }

  sign(payload, options = { expiresIn: '7d' }) {
    return jwt.sign(payload, this.secret, options);
  }
}

module.exports = JWTService;