const express = require('express');
const router = express.Router();
const multerMiddleware = require('../middleware/multer.middleware');
const recepieController = require('../controllers/recepie.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/create-recipe',authMiddleware,multerMiddleware.single('image'),recepieController.createRecepie);
router.get('/getAll-recipes',authMiddleware,recepieController.getAllRecepies);
router.get('/get-recipes',authMiddleware,recepieController.getUserRecepies);
router.get('/get-recipe/:id',authMiddleware,recepieController.getSingleRecepie);
router.patch('/update-recipe/:id',authMiddleware,multerMiddleware.single('image'),recepieController.updateUserRecepie);
router.delete('/delete-recipe/:id',authMiddleware,recepieController.deleteUserRecepies);

module.exports = router;