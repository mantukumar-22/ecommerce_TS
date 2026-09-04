
class ErrorHandler extends Error {
    constructor(public message : string, public statusCode : Number){
        super(message);
        this.statusCode = statusCode;
    }
}

export default ErrorHandler