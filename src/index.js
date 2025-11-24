// src/index.js
import express from 'express';
import cors from "cors";
import {randomUUID} from 'node:crypto'

const app = express();
const port = 3000;

app.use(express.static('public'));                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              
app.use(express.json());
app.use(cors())

// This is a module-level global array
// It's declared outside any function, at the "top level" of the module
//Why use module-level globals for in-memory data?
// Persistence during server session: As long as your server is running, 
// data in the array persists. Multiple requests can read and write 
// to the same array.
// Simple and straightforward: No need for complex setup—just declare an 
// array and start using it.
let games = [
        {game: "Monopoly", cost: 25},
        {game: "Tic Tac Toe", cost: 10}
    ]

let makeupSupplies = [
    {item: "Brushes",cost: 8 , tags: ['tool', 'face', 'eyes']},
    {item: "Palette", cost: 25, tags: ['eyes', 'orange', 'rainbow']},
    {item: "Primer", cost: 6, tags: ['face', 'cream', '']},
    {item: "Remover", cost: 5}
]

console.log('Makeup: ', makeupSupplies);
export default makeupSupplies;

app.get('/', (req, res) => {
    res.send("<h1>It's Ty's World!!</h1><p>Enjoy your Life!</p>");
    

// // Single-line string (regular quotes)
// res.send('<h1>Hello Express!</h1><p>Your server is working!</p>');

// // Multi-line string (backticks)
// res.send(`
//   <h1>Hello Express!</h1>
//   <p>Your server is working!</p>
//   <ul>
//     <li>Feature 1</li>
//     <li>Feature 2</li>
//   </ul>
// `);

// // Template literal with variable interpolation
// const name = 'Express';
// res.send(`<h1>Hello ${name}!</h1>`);
});

app.get('/my-dog', (req,res) =>{
    res.json({
        name : "Roxie",
        type: "Jack Russel",
        age: 12
    })
})

app.get('/fav-poke', (req,res) =>{
    res.json({
        "pokemon": "Bulbasaur",
        "height": 0.7,
        "weight": 6.9,
        "attacks": ["Vine Whip", "Seed Bomb", "Solar Beam"],
        "abilities": ["Overgrow", "Chlorophyll"]
    })
})

app.get("/shikimori-one", (req,res) => {
    res.json({
        "id":33811,
        "name":"Teekyuu 8",
        "russian":"Теннис 8",
        "image":{"original":"/system/animes/original/33811.jpg?1711976788",
            "preview":"/system/animes/preview/33811.jpg?1711976788",
            "x96":"/system/animes/x96/33811.jpg?1711976788",
            "x48":"/system/animes/x48/33811.jpg?1711976788"},
        "url":"/animes/33811-teekyuu-8",
        "kind":"tv",
        "score":"6.62",
        "status":"released",
        "episodes":12,
        "episodes_aired":12,
        "aired_on":"2016-10-05",
        "released_on":"2016-12-21"
    })
})

app.get("/city-bikes", (req, res) => {
    res.json({
        "id":"abu-dhabi-careem-bike",
        "name":"Abu Dhabi Careem BIKE",
        "location":{"latitude":24.4866,
            "longitude":54.3728,
            "city":"Abu Dhabi",
            "country":"AE"},
        "href":"/v2/networks/abu-dhabi-careem-bike",
        "company":["Careem"],
        "gbfs_href":"https://dubai.publicbikesystem.net/customer/gbfs/v2/en/gbfs.json"
    })
})

  // Route handlers can access the items array
app.get("/api/games", (req,res)=>{
    res.json(games)
})

app.get("/api/makeup", (req, res) =>{
    res.json(makeupSupplies)
})


app.post("/api/games", (req,res) =>{
    console.log(req.body);

    if (req.body === undefined){
        res.status(400);
        return res.json({
            error: {
                message: "No body in request"
            }
        })
    }

    console.log(req.body.game);
    console.log(req.body.cost);

    const newGame = {
        game: req.body.game,
        cost: req.body.cost
    }

    // Route handlers can modify the items array
    console.log(newGame)
    games.push(newGame)
    
    res.status(201);
    res.json(newGame);
});

app.post("/api/makeup", (req, res) =>{
    console.log(req.body);

    if (req.body === undefined){
        res.status(400)
        return res.json({
            error: {
                message: "No body in request"
            }
        })
    }

    if (req.body.item === undefined){
        res.status(400);
        return res.json({
            error: {
                message: "no item supplied"
            }
        })
    }
    console.log(req.body.item);
    console.log(req.body.cost)

    const newItem = {
        item: req.body.item,
        cost: req.body.cost,
        tags: req.body.tags,
        id: randomUUID()
    }

    console.log("Created: ", newItem);
    makeupSupplies.push(newItem);

    res.status(201);
    res.json(newItem);

    console.log('Post /api/makeup', req.body)

})
//get makeup items by id
app.get("/api/makeup/:id", (req, res) =>{
    const item = makeupSupplies
    .find((entry) => entry.id === req.params.id);
       
      if(!item){
            return res.status(404).json({
                error: 'Item not found'
            })
        }
        res.json(item);

    console.log("Looking for ID: ", req.params.id)
})
//delete  makeup by id
//delete route
app.delete("api/makeup/:id", (req, res) =>{
    console.log("Deleting " + req.params.id)

    //Find the item to check it it exists
    const item = makeupSupplies
    .find((entry) => entry.id === req.params.id);

    //If not found return 404
    if (!item){
        return res.status(404).json({
            error: 'Item not found'
        })
    }
    //Todo: Delete the item from storage array
    // Use filter to create a new array without the deleted item
    // The filter pattern keeps all items where id does NOT match
    makeupSupplies = makeupSupplies.filter((entry) => entry.id !== req.params.id);

    //Return success response
    res.status(200)
    .json({
        message: 'Item deleted successfully'
    });
})

app.get("/happy-birthday", (req, res) =>{
    res.json({
        name: "Otis",
        age: 33,
        greeting: "Enjoy Your Birthday!"
    })
})

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
})
