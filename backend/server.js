const express = require("express");
const cors = require("cors");
const scrapeRouter = require("./router");

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));

app.post("/scrape-profile", scrapeRouter);

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
