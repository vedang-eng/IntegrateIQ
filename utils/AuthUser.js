const ApiError = require('../utils/ApiError');
const UtilConstant = require('../utils/UtilConstants');
const { verifyToken } = require('../utils/JtwToken');

const authUser = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization;
        console.log("Auth ")
        if (!authorization || !authorization.startsWith('Bearer ')) {
            throw new ApiError(401, UtilConstant.USER_AUTH_TOKEN_REQUIRED)
        }

        // extracting token from the header 
        //after aplit we are getting this array
        //         [
        //   'Bearer',
        //   'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjkzN2VkNzVjLTVjYjYtNGQ4ZS1hNjg3LTNhMGE4OTQwNTI3OCIsImVtYWlsIjoidW5pcXVlLnVzZXIudGVzdC4xMjM1NUBleGFtcGxlLmNvbSIsImlhdCI6MTc5NDgzOTYyNywiZXhwIjoxNzk0OTI2MDI3fQ.x1ZsYILIQ03QcPld5kHRh-WlBSeefIMLYbwKpUjXnz8'
        // ]
        const token = authorization.split(' ')[1];
        console.log(token);
        const tokenAuthetication = verifyToken(token);

        req.user = {
            id: tokenAuthetication.id,
            email: tokenAuthetication.email
        }
        next()

    } catch (error) {
        if (['TokenExpiredError', 'JsonWebTokenError', 'NotBeforeError'].includes(error.name)) {
            return next(new ApiError(401, UtilConstant.USER_UNAUTHTICATED));
        }
        next(error);
    }
}

module.exports = authUser;