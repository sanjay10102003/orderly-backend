import { Router } from "express";
import httpStatus from "http-status";
import { AuthRoute } from '../controllers/auth/auth.route';

export class Routes {
  public router: Router;

  constructor() {
    this.router = Router();
    this.route();
  }

  route() {
    // Health Check
    this.router.get("/health-check", (req: any, res: any) => {
      res.status(httpStatus.OK).send({ messsage: "Server is up & running." });
    });

            this.router.use('/auth', new AuthRoute().router);

  }
}
