console.log('API routes file loaded');

const express = require('express') // Loads Express so that routes can be created (API endpoints has to be defined when using Express).
const router = express.Router();   // Will create a router object so it can hold all API routes 
                                   // (keeps it separate so that each routes has their own file).
const jwt = require('jsonwebtoken'); // Enable JSON Web Tokens

// Loads the controller fuctions (from app_api/trips.js when we made a trips controller).   
// Note: Refactors by connecting the route layer to the controller layer (MVC).                      
const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Method to authenticate our JWT
function authenticateJWT(req, res, next) {
    // console.log('In Middleware');

    const authHeader = req.headers['authorization'];
    // console.log('Auth Header: ' + authHeader);

    if(authHeader == null)
    {
        console.log('Auth Header Required but NOT PRESENT!');
        return res.sendStatus(401);
    }

    let headers = authHeader.split(' ');
    if(headers.length < 1)
    {
        console.log('Not enough tokens in Auth Header: ' +
headers.length);
        return res.sendStatus(501);
    }

    const token = authHeader.split(' ')[1];
    // console.log('Token: ' + token);

    if(token == null)
    {
        console.log('Null Bearer Token');
        return res.sendStatus(401);
    }
    // console.log(process.env.JWT_SECRET);

    // console.log(jwt.decode(token));
    const verified = jwt.verify(token, process.env.JWT_SECRET, (err,
verified) => {
        if(err)
        {
            return res.sendStatus(401).json('Token Validation Error!');
        }
        req.auth = verified; // Set the auth paramto the decoded object
    });
    next(); // We need to continue or this will hang forever
}

// Define route for POST: /api/register for registering a new user.
router
  .route('/register')
  .post(authController.register);

// Define route for POST: /api/login for authenticating an existing user.
router
  .route('/login')
  .post(authController.login);

// Defines route for GET: /api/trips for returning ALL trips (JSON data).
router.get('/trips', tripsController.tripsList);
// defines route for POST: /api/trips for adding a new Trip. 
router.post('/trips', authenticateJWT, tripsController.tripsAddTrip);
// Defines route for GET: /api/trips/:tripCode for returning ONE trip (JSON data).
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// Defines route for PUT: /api/trips/:tripCode to update one Trip.
router.put('/trips/:tripCode', authenticateJWT, tripsController.tripsUpdateTrip);


router.get('/ping', (req, res) => {
  res.json({ message: 'api is alive' });
});

// Router is now available to app.js so Express can use it. 
module.exports = router;