const express = require("express");
const { handleGenerateNewShortURL,handleRedirectsOfShortURL} = require("../controllers/url");

const router = express.Router();

router.post("/", handleGenerateNewShortURL);
router.get("/:shortId",handleRedirectsOfShortURL);

module.exports=router;