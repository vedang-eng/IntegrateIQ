class ApiError extends Error {
    constructor(statuscode, message, error = []) {
        super(statuscode);
        this.success = false
        this.message = message;
        this.error = error;
        this.name = 'ApiError'
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = ApiError