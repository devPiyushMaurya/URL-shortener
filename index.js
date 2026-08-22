const express = require("express");
const urlRoute = require("./routes/url");
const staticRouter = require("./routes/staticRouter");
const userRoute = require("./routes/user");
const cookieParser = require("cookie-parser")
const path = require("path");
const { connectToMongoDB } = require("./connect");
const {restrictToLoggedinUserOnly,checkAuth}=require("./middlewares/auth");

connectToMongoDB("mongodb://127.0.0.1:27017/short-url").then(() =>
  console.log(`mongodb connected`),
);
const app = express();
const PORT = 8001;
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use("/", checkAuth,staticRouter);  
app.use("/url",restrictToLoggedinUserOnly, urlRoute);
app.use("/user", userRoute);
app.get("/url/:shortId", urlRoute);
app.listen(PORT, () => console.log(`Server started at PORT ${PORT}`));
