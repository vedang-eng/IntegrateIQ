const argon = require('argon2');

/**
 * Hashes a plain-text password using Argon2id.
 *
 * @param {string} password - Plain-text password
 * @returns {Promise<string>} Hashed password
 */

const hashPassword = async (textPassword) => {
    return await argon.hash(textPassword, {
        type: argon.argon2id
    })
}

/**
 * Verifies a plain-text password against its hash.
 *
 * @param {string} password - Password entered by the user
 * @param {string} hashedPassword - Password hash from database
 * @returns {Promise<boolean>}
 */

const verifyPassword = async (hashedPassword, textpassword) => {

    return await argon.verify(hashedPassword, textpassword)

}

module.exports = { hashPassword, verifyPassword }