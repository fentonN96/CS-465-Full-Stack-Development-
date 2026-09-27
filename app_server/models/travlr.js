// Inputting Mongoose (have schemas and models).
// Its a tool that lets Node.js talk to MongoDB.
const mongoose = require('mongoose');

// Make a new Schema, and this will define the shape of the MongoDB documents.
// Note: tells MongoDB what fields each 'Trip" must have.
const tripSchema = new mongoose.Schema({

    // must be text (string) or number (Date)
    // must exist (required: true)
    // indexed for faster searching (index: true)
    code: { type: String, required: true, index: true },
    name: { type: String, required: true, index: true },
    length: { type: String, required: true },
    start: { type: Date, required: true },
    resort: { type: String, required: true }, 
    perPerson: { type: String, required: true }, 
    image: { type: String, required: true }, 
    description: {type: String, required: true }
});

// Here the schema will be converted into a Model. 
// the model is what the controllers will use to: find trips, create trips, etc. 
const Trip = mongoose.model('trips', tripSchema);
// Next, export the model (so other files can use it).
// Reason being is that this will let the controllers and seed script to access the Trip model. 
module.exports = Trip; 

// API Integration to trip schema with validation