import { Request, Response } from "express";
import { apiResponse } from "../../Utils/ResponseHandler";
import { auth,  } from "./auth.model";
import { webTokenCreation } from "../../Token/WebToken";

export const signUp = async (req: Request, res: Response) => {
  const { userName, passWord, confirmPassWord } = req.body || {};

  if (!userName) {
    return apiResponse(res, "Username is mandatory", null, false);
  }

  if (!passWord || !confirmPassWord) {
    return apiResponse(res, "Username and Password is mandatory", null, false);
  }

  if (passWord !== confirmPassWord) {
    return apiResponse(
      res,
      "Password and Confirm password is different",
      null,
      false
    );
  }

  const isExistingUser = await auth.findOne({ userName });

  if (isExistingUser) {
    return apiResponse(res, "User is already exist", null, false);
  }

  const newUser = await auth.create({
    userName: userName,
    passWord: passWord,
  });

  return apiResponse(res, "User created successfully", newUser, true);
};

export const Login = async (req: Request, res: Response) => {
  try {
    const { userName, passWord } = req.body;

    if (!userName || !passWord) {
      return apiResponse(
        res,
        "Username and Password is mandatory",
        null,
        false
      );
    }

    const isExistingUser = await auth.findOne({ userName });

    if (!isExistingUser) {
      return apiResponse(res, "Username is not found", null, false);
    }

    if (isExistingUser.passWord !== passWord) {
      return apiResponse(res, "Invalid Password", null, false);
    }

    const userObj = {
      userName: isExistingUser?.userName,
      id: isExistingUser?._id,
    };
    return apiResponse(res, "Login Successfull", {
      ...userObj,
      token: webTokenCreation({
        ...userObj,
      }),
    });
  } catch (err: any) {
    return apiResponse(res, "Server error", null, false);
  }
};
