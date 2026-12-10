const provider = require('./data-provider.js');
const artists = provider.artists;

// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
    return { message : msg };
};

// return all artists
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });
};

// return all artists from requested country
const handleCountry = (app) => {
    app.get('/api/artists/:country', (req, resp) => {
        
        // change country to lower case
        const country = req.params.country.toLowerCase();
        const matches = artists.filter(a =>
            a.Nationality.toLowerCase() === country);

        // return matches
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            // if none show message
            resp.json(jsonMessage(`No artists found from ${country}`));
        }
    });
};

// return all artists from requested country born between minmax
const handleYearRange = (app) => {
    app.get('/api/artists/year/:country/:min/:max', (req, resp) => {

        const country = req.params.country.toLowerCase();
        const min = req.params.min;
        const max = req.params.max;

        const matches = artists.filter(a =>
            a.Nationality.toLowerCase() === country &&
            a.YearOfBirth >= min &&
            a.YearOfBirth <= max);

        // return matches
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            // if none show message
            resp.json(jsonMessage(`No artists from ${country} born between ${min} and ${max}`));
        }
    });
};

module.exports = {
    handleAllArtists,
    handleCountry,
    handleYearRange
};