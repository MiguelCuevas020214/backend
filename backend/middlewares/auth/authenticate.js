
const JWTService = require('./jwt');

let jwtService;

const setJWTService = (service) => {
  jwtService = service;
};

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token no proporcionado' });
  }

  try {
    const user = await (jwtService || new JWTService()).verify(token);
    req.user = user;
    next();
  } catch (error) {
    console.log('ERROR JWT:', error.message); 
    return res.status(403).json({ message: 'Token inválido o expirado' });
  }
};

module.exports = { authenticateToken, setJWTService };