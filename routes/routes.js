const express = require('express');
const router = express.Router();
const uploadImageMiddleware = require('../middleware/uploadFormArrayMiddleware');

const usersController = require('../controllers/authController');
const bannerController = require('../controllers/BanneruploadImageController');
const galleryController = require('../controllers/GalleryuploadImageController');
const sendUserDataController = require('../controllers/sendUserDataForController');
const contactAndNotificationController = require('../controllers/Contact&NotificationController');

const auth = require('../middleware/verifyAuthentication');

// public routes
router.post('/login', usersController.login);
router.post('/register', usersController.register);

// upload Images
router.post('/bannerUpload', auth, uploadImageMiddleware, bannerController.uploadImage);
router.delete("/banner/:id", auth, bannerController.deleteImage);

router.post('/galleryUpload', auth, uploadImageMiddleware, galleryController.uploadImage);
router.delete("/gallery/:id", auth, galleryController.deleteImage);

// get Images
router.get('/getBannerImages',  sendUserDataController.getAllBannerImages);
router.get('/getGalleryImages',  sendUserDataController.getAllGalleryImages);

// notification routes
router.post('/notificationCreate', auth, contactAndNotificationController.createNotification);
router.get('/getNotifications', auth, contactAndNotificationController.getAllNotifications);
router.delete('/notification/:id', auth, contactAndNotificationController.deleteNotification);

// contact routes
router.post('/contactCreate', auth, contactAndNotificationController.createContact);
router.get('/getContacts', auth, contactAndNotificationController.getAllContacts);
router.delete('/contact/:id', auth, contactAndNotificationController.deleteContact);

module.exports = router;