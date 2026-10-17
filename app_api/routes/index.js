console.log('API routes file loaded');

const express = require('express') // Loads Express so that routes can be created (API endpoints has to be defined when using Express).
const router = express.Router();   // Will create a router object so it can hold all API routes 
                                   // (keeps it separate so that each routes has their own file).

// Loads the controller fuctions (from app_api/trips.js when we made a trips controller).   
// Note: Refactors by connecting the route layer to the controller layer (MVC).                      
const tripsController = require('../controllers/trips');

// Defines route for GET: /api/trips for returning ALL trips (JSON data).
router.get('/trips', tripsController.tripsList);
// defines route for POST: /api/trips for adding a new Trip. 
router.post('/trips', tripsController.tripsAddTrip);
// Defines route for GET: /api/trips/:tripCode for returning ONE trip (JSON data).
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// Defines route for PUT: /api/trips/:tripCode to update one Trip.
router.put('/trips/:tripCode', tripsController.tripsUpdateTrip);


router.get('/ping', (req, res) => {
  res.json({ message: 'api is alive' });
});

// Router is now available to app.js so Express can use it. 
module.exports = router;