// Use to connect website to MongoDB, but now we need API connect to MongDB. 
require('dotenv').config(); // allows Express to read JWT_SECRET from the .env file
require('./app_api/models/db'); // Instead of app_server, input app_api.

// These core dependencies import Node.js and Express modules your app needs. 
var createError = require('http-errors');    // genearate error objects like 404 not found.
var express = require('express');            // main web framework.
var path = require('path');                  // creates safe file paths (views, static files).
var cookieParser = require('cookie-parser'); // lets Express be able to read cookies sent by the browser.
var logger = require('morgan');              // logs HTTP requests (helps with debugging).
var hbs = require('hbs');                    // loads the Handlebars mdodule (register partials).

// Wire in our authentication module
var passport = require('passport');
require('./app_api/config/passport');

// Here this will load route files from app_server instead of default routes folder.
// this let's Express know its there by the imports of route modules.
// Matters because route tell Express 'user is visiting URL, run this controller.'
var indexRouter = require('./app_server/routes/index');
var usersRouter = require('./app_server/routes/users');

// Added the apiRouter so that the API routes can be loaded. 
const apiRouter = require('./app_api/routes/index');

// Creates the Express app object.
// All (routes, middlware, views) will attach to this object.
var app = express();

// view engine setup
// This will tell Express where the Handlers views live.
// Since controllers are using 'res.render('travlr, {title: 'Avaiable Trips' }); , 
// makes it work due to Express knows where the .hbs files are and to use Handlebars.
app.set('views', path.join(__dirname, 'app_server', 'views'));
// Switch from jade to hbs(handlebars)
app.set('view engine', 'hbs')
// Tells Express to look at partials file for reusable handlebar templates (partial registration)
// only if seeing {{>header }} or {{>footer }}
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'))

// Standard Express middleware
// basically code that runs 'before' the routes.
app.use(logger('dev'));  // logs all request to the console.
app.use(express.json()); // allows Epxress to be able to read JSON bodies (APIs).
app.use(express.urlencoded({ extended: false })); // Express can read form submissions.
app.use(cookieParser()); // reads cookies they are sent by the browser.
app.use(express.static(path.join(__dirname, 'public'))); // Serves static files (CSS, images).
app.use(passport.initialize());  //activiates it in Express.

//Enable CORS
app.use('/api', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  next();

});

// Register routes which are the heart of MVC routing.
// Lets the URL paths be able to connect to route files.
app.use('/', indexRouter);  // homepage
app.use('/users', usersRouter); // users page
// Mounts the API router; tells Express that any route starting with /api should use the API router. 
// NOTE: now the API endpoints are live: /api/trips and /api/trips/:tripCode .
app.use('/api', apiRouter); 

// Catch unauthorized error and create 401
app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    res
      .status(401)
      .json({ "message": err.name + ": " + err.message });
  }
});

//if none of the routes matches the requests, 404 error is created. Prevents crashes with bad URLs.
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler (keep it stable and user-friendly).
app.use(function(err, req, res, next) { 
  // set locals, only providing error in development.
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page.
  res.status(err.status || 500);
  res.render('error');
});
// Makes app available to the server file (otherwise server will not start).
module.exports = app;
