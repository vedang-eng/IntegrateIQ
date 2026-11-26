const crpto = require('crypto');

// Generates a secure random reset token
const generatePasswordRestToken = () => {
    return crpto.randomBytes(32).toString('hex');
}
//Hash token before storing it to database
// here update is what we need to hash and digest is in which form we required the hased token
const hashToken = (token) => {
    return crpto.createHash('sha256').update(token).digest('hex')
}

module.exports = { generatePasswordRestToken, hashToken }