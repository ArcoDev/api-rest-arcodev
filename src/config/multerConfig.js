const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const carpetaRaiz = req.headers['carpeta-raiz'] || 'default';
        let uploadPath = path.join(__dirname, '../uploads', carpetaRaiz);

        if (req.headers['sub-carpetas'] === "1") {
            const year = new Date().getFullYear();
            const month = String(new Date().getMonth() + 1).padStart(2, '0');
            uploadPath = path.join(uploadPath, year.toString(), month);
        }

        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }

        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        let nombreArchivo = req.headers['nombre-archivo'] ? req.headers['nombre-archivo'].trim() : null;
        if (!nombreArchivo) {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            nombreArchivo = `${file.fieldname}-${uniqueSuffix}`;
        }
        cb(null, nombreArchivo);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Tipo de archivo no permitido'), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }
}).array('archivos', 10);

module.exports = upload;
