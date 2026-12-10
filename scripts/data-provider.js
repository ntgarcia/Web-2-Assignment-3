// load json files
const path = require('path');
const fs = require('fs');

// paintings
const paintingsPath = path.join(__dirname, '../data', 'paintings-nested.json');
const paintingsData = fs.readFileSync(paintingsPath, 'utf8');
const paintings = JSON.parse(paintingsData);

// artists
const artistsPath = path.join(__dirname, '../data', 'artists.json');
const artistsData = fs.readFileSync(artistsPath, 'utf8');
const artists = JSON.parse(artistsData);

// galleries
const galleriesPath = path.join(__dirname, '../data', 'galleries.json');
const galleriesData = fs.readFileSync(galleriesPath, 'utf8');
const galleries = JSON.parse(galleriesData);

module.exports = {
    paintings: paintings,
    artists: artists,
    galleries: galleries
};