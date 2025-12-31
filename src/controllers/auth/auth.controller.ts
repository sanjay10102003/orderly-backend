import { Request, Response } from "express";
import httpStatus from "http-status";
import tokenService from "../../services/token.service";
import handleError from "../../utils/error-handler";

export class AuthController {
  constructor() {}

  /**
   *
   * @param req
   * @param res
   */
  login = async (req: any, res: Response) => {
    try {
      const token = await tokenService.generateAuthTokens({
        user_id: req?.user?.id,
      });

      res.status(httpStatus.OK).send(token);
    } catch (error: any) {
      handleError(error, res);
    }
  };
}
