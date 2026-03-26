
const successWrapper = (statusCode = 200, message = "Request Succesfull", result = {}) => {
    return {
        success: true,
        statusCode,
        message,
        result,
    }
}


const errorWrapper = (statusCode = 500, message = "Request Failed", err = {}) => {
    return {
        success: false,
        statusCode,
        message,
        error : err,
    }
}

module.exports = {
    successWrapper,
    errorWrapper,
}