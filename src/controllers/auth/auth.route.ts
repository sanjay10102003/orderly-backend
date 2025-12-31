import { Router } from "express";
import { AuthController } from "./auth.controller";
import passportMiddleware from "../../middleware/passport.middleware";

export class AuthRoute {
  public router: Router;
  public authController: AuthController = new AuthController();

  constructor() {
    this.router = Router();
    this.route();
  }

  route() {
    // Login
    this.router.post(
      "/login",
      passportMiddleware.userAuthenticated,
      this.authController.login
    );
  }
}
