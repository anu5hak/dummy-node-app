const express = require("express");
const app = express();
const routers= require('./routers/route');


app.use(express.json());
app.use('/',routers);

app.listen(3000, () => {
  console.log("server at 3000");
});


