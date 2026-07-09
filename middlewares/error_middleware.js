const errorMiddleware = (err, req, res, next) => {

    console.error(err);

    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
            success: false,
            message: "File size exceeds 10 MB."
        });
    }

    if (err.message === "Only CSV files are allowed.") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    return res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });

};

export default errorMiddleware;