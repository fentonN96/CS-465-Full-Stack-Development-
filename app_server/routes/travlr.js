// router for trips page 
const express = require('express') // bring express to this file for routing tools
const router = express.Router(); //  specific tool for router (to build a page)
const travlrController = require('../controllers/travlr'); // loads controller file

// heart of MVC
// actual route to response, URL path (/travlr), and function to run it. 
// visual: user visits /travlr, it will run the displayTripsPage controller.
router.get('/travlr', travlrController.displayTripsPage);

// activate route by making it available
// it will send the router back to the main page app so it can be used. 
module.exports = router; 