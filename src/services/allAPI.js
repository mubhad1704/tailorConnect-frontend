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

// 4. get all customer
export const getAllCustomerAPI = async (reqHeader)=>{
  return await commonAPI("GET",`${serverURL}/api/all-customers`,{},reqHeader)
}

// 5. get single customer
export const singleUserAPI = async (id, reqHeader)=>{
  return await commonAPI("GET",`${serverURL}/api/single-user/${id}`,{},reqHeader)
}
// 6. get all users
export const allUserAPI = async (reqHeader)=>{
  return await commonAPI("GET",`${serverURL}/api/all-users`,{},reqHeader)
}
// 7. approve user
export const approveUserAPI = async (id, reqHeader)=>{
  return await commonAPI("PUT",`${serverURL}/api/approve-user/${id}`,{},reqHeader)
}
// 8. suspend user
export const suspendUserAPI = async (id, reqHeader)=>{
  return await commonAPI("PUT",`${serverURL}/api/suspend-user/${id}`,{},reqHeader)
}
// 9. get all tailors
export const allTailorsAPI = async ()=>{
  return await commonAPI("GET",`${serverURL}/api/all-tailors`,{},{})
}
// 10. get all shops
export const allShopsAPI = async ()=>{
  return await commonAPI("GET",`${serverURL}/api/all-shops`,{},{})
}

// 11. get all shops
export const updateUserProfile = async (reqBody, reqHeader)=>{
  return await commonAPI("PUT",`${serverURL}/api/customer/profile`,reqBody,reqHeader)
}

