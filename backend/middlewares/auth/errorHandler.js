
    const errorHandler = (err, req, res, next) => {
    if (err.message === 'Not found') {
        return res.status(404).json({ message: err.message });
    }
    res.status(500).json({ message: 'Error interno', error: err.message });
    };

    module.exports = errorHandler;