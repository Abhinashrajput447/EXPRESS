const express = require("express");  //it is a fnx

const app = express();

// console.dir(app);

let port = 8080; //8080

app.listen(port, () => {
    console.log(`app is listening on port ${port}`);
});

// app.use((req, res) => {
//     // console.log(req);
//     console.log("request received");

//     res.send({
//         name:"Apple", 
//         color:"red",
//     });

//     // let code = "<h1>Fruits</h1> <ul><li>Aplle</li><li>Mango</li></ul>";
//     // res.send(code)
// });

// <-------------Routs ------------------->

app.get("/", (req, res) => {
    res.send(`Hello i am root`)
});

app.get("/apple", (req, res) => {
    res.send(`app is connected apple path`)
});

app.get("/orange", (req, res) => {
    res.send(`app is connected orange path`);
});


// app.post("/", (req, res) => {
//     res.status(404).send("you sent a request to root");
// });


//<----------------Path parameter---------------->
// app.get("/:username/:id", (req, res) => {
//     // console.log(req.params);
//     let {username, id} = req.params;    
//     res.send(`welcome to the page of @${username}.`);

// });


//<----------------Path parameter For html---------------->

// app.get("/:username/:id", (req, res) => {
//     let {username, id} = req.params;
//     let htmlStr = `<h1>welcome to the page of @${username}</h1>`;
//     res.send(htmlStr);
// });


//<--------------Query String (req.querry)---------------->

app.get("/search", (req, res) => {
    let {q} = req.query;

    if(!q) {
        res.send("No search querry");
    }
    let htmlStr = `<h1>welcome to the page of @${q}</h1>`;
    
    res.send(`These are the result for: ${htmlStr}`);
});



