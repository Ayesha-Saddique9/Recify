const multer = require('multer');
const storage = multer.memoryStorage();

const storeUploadedFile = multer({
    storage:storage
});

module.exports = storeUploadedFile;