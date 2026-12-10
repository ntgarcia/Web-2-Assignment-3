const provider = require('./data-provider.js');
const paintings = provider.paintings;

// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
    return { message : msg };
};

// return all paintings
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => {
        resp.json(paintings);
    });
};

// return just the painting with requested id
const handleSinglePainting = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const id = req.params.id;

        // use == with string
        const matches = paintings.filter(p => p.paintingID == id);

        // return matches
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            // if none show message
            resp.json(jsonMessage(`Painting ${id} not found`));
        }
    });
};

// return all the paintings in the requested gallery
const handleGallery = (app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const id = req.params.id;
        const matches = paintings.filter(p => p.gallery.galleryID == id);
        
        // return matches
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            // if none show message
            resp.json(jsonMessage(`No paintings found for gallery ${id}`));
        }
    });
};

// return all the paintings by the requested artist
const handleArtist = (app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const id = req.params.id;
        const matches = paintings.filter(p => p.artist.artistID == id);

        // return matches
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            // if none show message
            resp.json(jsonMessage(`No paintings found for artist ${id}`));
        }
    });
};

// return all the paintings whose yearOfWork is between min and max
const handleYearRange = (app) => {
    app.get('/api/painting/year/:min/:max', (req, resp) => {

        const min = req.params.min;
        const max = req.params.max;

        const matches = paintings.filter(p =>
            p.yearOfWork >= min && p.yearOfWork <= max);
            
        // return matches
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            // if none show message
            resp.json(jsonMessage(`No paintings found between ${min} and ${max}`));
        }
    });
};

// return all the paintings whose title contains the supplied text
const handleTitleSearch = (app) => {
    app.get('/api/painting/title/:text', (req, resp) => {
        // change user supplied text to lower case
        const text = req.params.text.toLowerCase();
        const matches = paintings.filter(p =>
            p.title.toLowerCase().includes(text));
        // return the matches, or a message if there were none
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found with title containing ${text}`));
        }
    });
};

module.exports = {
    handleAllPaintings,
    handleSinglePainting,
    handleGallery,
    handleArtist,
    handleYearRange,
    handleTitleSearch
};