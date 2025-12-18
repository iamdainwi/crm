export class AppError extends Error {
    public readonly statusCode: number;
    public readonly isOperational: boolean;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;

        console.log(Error.captureStackTrace(this, this.constructor));
        Error.captureStackTrace(this, this.constructor);
    }
}