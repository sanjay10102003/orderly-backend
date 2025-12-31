import db from "../models";

const jwt = require("jsonwebtoken");
const moment = require("moment");
import enumConstant from "../constants/enum";
import config from "../config/config";
import { v4 as uuidv4 } from "uuid";

/**
 * Generate JWT token
 * @param {number} id id of user
 * @param {Moment} expires token expires datetime as moment obejct
 * @param {string} type token type
 * @param {string} [secret] secret key encrypt JWT Token
 * @returns {string} JWT token
 */
const generateToken = (
  data: any,
  expires: { unix: () => any },
  type: any,
  secret = config.jwt.secret
) => {
  const payload = {
    userInfo: data,
    iat: moment().unix(),
    expiresIn: expires.unix(),
    type,
  };
  return jwt.sign(payload, secret);
};

/**
 * Verify token and return token doc (or throw an error if it is not valid)
 * @param {string} token JWT Token
 * @param {string} type token type
 * @returns {Promise<Token>}
 */
const verifyToken = async (token: any, type: any) => {
  const payload = jwt.verify(token, config.jwt.secret);
  console.log(payload);
};

const generateAuthTokens = async (data: any) => {
  try {
    const accessTokenExpires = moment().add(
      config.jwt.accessExpirationDays,
      "days"
    );
    const accessToken = generateToken(
      data,
      accessTokenExpires,
      enumConstant.TokenTypes.ACCESS
    );

    const refreshTokenExpires = moment().add(
      config.jwt.refreshExpirationDays,
      "days"
    );
    const refreshToken = generateToken(
      data,
      refreshTokenExpires,
      enumConstant.TokenTypes.REFRESH
    );

    return {
      access: {
        token: accessToken,
        expires: accessTokenExpires.toDate(),
      },
      refresh: {
        token: refreshToken,
        expires: refreshTokenExpires.toDate(),
      },
    };
  } catch (error) {
    throw error;
  }
};

export default {
  verifyToken,
  generateAuthTokens,
};
