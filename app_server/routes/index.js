// connects route to Controller to View
// setup router
const express = require('express'); // load Express library for tools
const router = express.Router(); // mini router tool specifically (for homepage routes)
const mainController = require('../controllers/main'); //input controller file for homepage

// user visits homepage(root URL), run the homePAge function inside the main controller. 
router.get('/', mainController.homePage);

// router will be available (for rest of app and app.js will use it.)
module.exports = router;
