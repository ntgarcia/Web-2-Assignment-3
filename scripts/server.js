// create an express app
const express = require('express');
const app = express();

// set up route handling
const paintingRouter = require('./scripts/painting-router.js');
const artistRouter = require('./scripts/artist-router.js');
const galleryRouter = require('./scripts/gallery-router.js');

paintingRouter.handleAllPaintings(app);
paintingRouter.handleSinglePainting(app);
paintingRouter.handleGallery(app);
paintingRouter.handleArtist(app);
paintingRouter.handleYearRange(app);
paintingRouter.handleTitleSearch(app);

artistRouter.handleAllArtists(app);
artistRouter.handleCountry(app);
artistRouter.handleYearRange(app);

galleryRouter.handleAllGalleries(app);
galleryRouter.handleCountry(app);

// Use express to listen to port
let port = process.env.PORT;
app.listen(port, () => {
    console.log("Server running at port= " + port);
});