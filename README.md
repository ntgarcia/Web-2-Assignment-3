# Web 2 Assignment 3

Read-only API that returns data of:
- Paintings
- Artists
- Galleries

**API:** https://web2a3.onrender.com/api/paintings

---

### Built with:

- **Node.js** - JS runtime
- **Express** - routing
- **Render.com** - hosting

---

## Project Structure

```
├── server.js                 # creates the Express app, sets up the routes, starts the server
├── scripts/
│   ├── data-provider.js      # reads the three JSON data files
│   ├── painting-router.js    # /api/paintings and /api/painting/... routes
│   ├── artist-router.js      # /api/artists/... routes
│   └── gallery-router.js     # /api/galleries/... routes
└── data/
    ├── paintings-nested.json
    ├── artists.json
    └── galleries.json
```

## API Endpoints

| Route | Description |
|---|---|
| `/api/paintings` | All paintings |
| `/api/painting/:id` | The painting with the given painting id |
| `/api/painting/gallery/:id` | Paintings in the gallery with the given gallery id |
| `/api/painting/artist/:id` | Paintings by the artist with the given artist id |
| `/api/painting/year/:min/:max` | Paintings whose `yearOfWork` is between `min` and `max` |
| `/api/painting/title/:text` | Paintings whose title contains `text` (case insensitive) |
| `/api/artists` | All artists |
| `/api/artists/:country` | Artists from the given country (case insensitive) |
| `/api/artists/year/:country/:min/:max` | Artists from the given country born between `min` and `max` (case insensitive) |
| `/api/galleries` | All galleries |
| `/api/galleries/:country` | Galleries in the given country (case insensitive) |

## Links

- [/api/paintings](https://web2a3.onrender.com/api/paintings)
- [/api/painting/433](https://web2a3.onrender.com/api/painting/433)
- [/api/painting/sdfds](https://web2a3.onrender.com/api/painting/sdfds)
- [/api/painting/43374534856](https://web2a3.onrender.com/api/painting/43374534856)
- [/api/painting/gallery/7](https://web2a3.onrender.com/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://web2a3.onrender.com/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://web2a3.onrender.com/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://web2a3.onrender.com/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://web2a3.onrender.com/api/painting/year/1850/1900)
- [/api/painting/year/1900/1850](https://web2a3.onrender.com/api/painting/year/1900/1850)
- [/api/painting/year/2200/2400](https://web2a3.onrender.com/api/painting/year/2200/2400)
- [/api/painting/title/self](https://web2a3.onrender.com/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://web2a3.onrender.com/api/painting/title/dfjkghdfkgh)
- [/api/artists](https://web2a3.onrender.com/api/artists)
- [/api/artists/Netherlands](https://web2a3.onrender.com/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://web2a3.onrender.com/api/artists/sdfjjsdf)
- [/api/artists/year/France/1800/1900](https://web2a3.onrender.com/api/artists/year/France/1800/1900)
- [/api/artists/year/dsfdskj/1800/1900](https://web2a3.onrender.com/api/artists/year/dsfdskj/1800/1900)
- [/api/artists/year/France/1900/1700](https://web2a3.onrender.com/api/artists/year/France/1900/1700)
- [/api/galleries](https://web2a3.onrender.com/api/galleries)
- [/api/galleries/france](https://web2a3.onrender.com/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://web2a3.onrender.com/api/galleries/kcvhvxchbkcj)