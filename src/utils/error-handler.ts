import logger from './logger';
import httpStatus from 'http-status';
import { Response } from "express";

const handleError = (error: any, res?: Response,resCode = httpStatus.BAD_REQUEST) => {
    logger.error(error.stack);
    if (res) {
        res.status(httpStatus.BAD_REQUEST).send({ "message": (error?.errors && error?.errors[0]?.message) ? error?.errors[0]?.message : error.message, "stack_trace": error.stack });
    }
}

export default handleError;