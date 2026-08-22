const jwt = require("jsonwebtoken");
const key = "Piyush@123dev$"

function setUser( user) {
  return jwt.sign({
    _id:user._id,
    email:user.email,
  },key);
}
function getUser(token) {
   if (!token) {
        console.warn('No token provided.');
        return null;
    }

    try {
        return jwt.verify(token, key);
    } catch (error) {
        console.error('JWT Verification Error:', error.message);
        return null;
    }
}

module.exports = {
  setUser,
  getUser,
};
