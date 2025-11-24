import express from 'express'

const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.json());
app.use(express.cors());

app.get("/", (req,res) =>{
    res.send(`Hello World`)
})

app.get("/fruit", (req, res) =>{
    res.send(`<ul><li>apples</li><li><grapes/li><li>bananas</li></ul>`)
})

app.listen(port, () =>{
    console.log(`Port used: + ${port}`)
})