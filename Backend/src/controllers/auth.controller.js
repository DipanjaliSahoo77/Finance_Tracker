import { registerUser, loginUser } from "../services/auth.service.js";
import { success, failure } from "../utils/response.js";

export const register = async (req, res) => {
  try {
    const data=req.body
    await registerUser(req.body.email, req.body.password);
    success(res, "User registered");
  } catch (e) {
    console.log(e)
    failure(res, e);
  }
};

export const login = async (req, res) => {
  try {
    const token = await loginUser(req.body.email, req.body.password);
    success(res, "Login success", { token });
  } catch (e) {
    failure(res, e, 401);
  }
};
