const provider = require('./data-provider.js');
const galleries = provider.galleries;

// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
    return { message : msg };
};

// return all galleries
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req, resp) => {
        resp.json(galleries);
    });
};

// return all galleries in the requested country
const handleCountry = (app) => {
    app.get('/api/galleries/:country', (req, resp) => {

        // change country to lower case
        const country = req.params.country.toLowerCase();
        const matches = galleries.filter(g =>
            g.GalleryCountry.toLowerCase() === country);
        
        // return matches
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            // if none show message
            resp.json(jsonMessage(`No galleries found in ${country}`));
        }
    });
};

module.exports = {
    handleAllGalleries,
    handleCountry
};