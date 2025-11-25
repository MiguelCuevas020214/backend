
    const authorizeRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
        return res.status(401).json({ message: 'No autenticado' });
        }
        if (!roles.includes(req.user.role)) {
        return res.status(403).json({
            message: 'No tienes permisos para acceder a este recurso'
        });
        }
        next();
    };
    };

    const authorizeAdmin = authorizeRole('admin');

    const authorizeResource = (getResourceOwnerId) => {
    return async (req, res, next) => {
        if (!req.user) return res.status(401).json({ message: 'No autenticado' });

        const resourceOwnerId = await getResourceOwnerId(req);
        if (req.user.userId !== resourceOwnerId && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Acceso denegado' });
        }
        next();
    };
    };

    module.exports = { authorizeRole, authorizeAdmin, authorizeResource };