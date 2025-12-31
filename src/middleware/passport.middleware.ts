"use strict";
import passport from "passport";
const BasicStrategy = require("passport-http").BasicStrategy;

const bcrypt = require("bcrypt");
import { Request } from "express";
import logger from "../utils/logger";
const db = require("../models");

const comparePassword = async (user: any, password: any) => {
  return await bcrypt.compareSync(password, user.password);
};

const compareSystemPassword = async (user: any, password: any) => {
  return await bcrypt.compareSync(password, user.system_pin);
};

/**
 * Validate Username and Password for passport basic authentication
 * @param {String} username
 * @param {String} password
 * @param {Function} done
 * @returns
 */
passport.use(
  new BasicStrategy({ passReqToCallback: true }, async function (
    req: Request,
    email: any,
    password: any,
    done: any
  ) {
    try {
      const user = await (db as any).user.findOne({
        where: {
          email: email,
        },
      });
      if (user) {
        const isPasswordValidated = await comparePassword(user, password);
        if (isPasswordValidated) {
          return done(null, user);
        } else {
          return done(null, false);
        }
      } else {
        const user: any = {
          dataValues: {
            email: email,
            id: null,
          },
        };
        return done(null, false);
      }
    } catch (error: any) {
      logger.error(error.stack);
      const user: any = {
        dataValues: {
          email: email,
          id: null,
        },
      };
      return done(null, false);
    }
  })
);

const userAuthenticated = passport.authenticate("basic", { session: false });

export default {
  userAuthenticated,
  passport,
  comparePassword,
  compareSystemPassword,
};
