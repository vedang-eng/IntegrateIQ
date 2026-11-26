const ErrorHandler = (err, req, res, next) => {

    // Log complete error details in the server console
    console.error("========== ERROR OCCURRED ==========");
    console.error("Message:", err.message);
    console.error("Stack Trace:", err.stack);
    console.error("====================================");

    if (err.name === "ZodError") {

        return res.status(400).json({
            success: false,
            message: "Validation failed.",
            errors: err.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            }))
        });
    }

    let statusCode = err.statusCode || 500

    res.status(statusCode).send({
        success: false,
        message: err.message,
        errors: err.errors || []
    })


}

module.exports = ErrorHandler