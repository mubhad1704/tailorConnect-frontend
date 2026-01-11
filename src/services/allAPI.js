import commonAPI from "./commonAPI";
import { serverURL } from "./serverURL";

// 1. Register Function
export const registerUserAPI = async (reqBody) => {
  return await commonAPI("POST", `${serverURL}/api/register`, reqBody, {});
};

// 2. Login
export const loginUserAPI = async (reqBody) => {
  return await commonAPI("POST", `${serverURL}/api/login`, reqBody, {});
};

// 3. google login
export const googleLoginAPI = async (reqBody) => {
  return await commonAPI("POST", `${serverURL}/api/google-login`, reqBody, {});
};
