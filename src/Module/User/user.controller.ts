import { Request, Response } from "express";
import User from "./user.model";
import { apiResponse } from "../../Utils/ResponseHandler";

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

  const isExistingUser = await User.findOne({ userName });

  if (isExistingUser) {
    return apiResponse(res, "User is already exist", null, false);
  }

  const newUser = await User.create({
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

    const isExistingUser = await User.findOne({ userName });

    if (!isExistingUser) {
      return apiResponse(res, "Username is not found", null, false);
    }

    if (isExistingUser.passWord !== passWord) {
      return apiResponse(res, "Invalid Password", null, false);
    }

    return apiResponse(res, "Login Successfull", {
      userName: isExistingUser?.userName,
      id: isExistingUser?._id,
    });
  } catch (err: any) {
    return apiResponse(res, "Server error", null, false);
  }
};

export const Users = async (req: Request, res: Response) => {
  try {
    const users = await User.find();

    if (users?.length <= 0) {
      return apiResponse(res, "No record found", [], false);
    }

    const data = users?.map((user: any) => {
      return {
        userName: user?.userName,
        passWord: user?.passWord,
        id: user?._id,
      };
    });
    return apiResponse(res, "Users fetched successfully", data, true);
  } catch (err: any) {
    return apiResponse(res, err.message || "Internal Server Error", [], false);
  }
};

export const InsertUsers = async (req: Request, res: Response) => {
  try {
    const name = [
      "Prakash",
      "Sanjay",
      "Anish",
      "Pranjaln",
      "Namashivayam",
      "Yogesh",
      "Naveen",
      "Ashwin",
      "Chandhan",
      "Jha",
      "Elavarasan",
      "Vignesh",
      "Karthik",
      "Mani",
    ];

    const age = [28, 30, 34, 16, 6, 30, 31, 34, 56, 1, 3, 3, 78, 32];

    const address = [
      "Sirkali",
      "Kumari",
      "Kumbakonam",
      "Madhya Pradesh",
      "Nellai",
      "Chennai",
      "Salem",
      "Dharmapuri",
      "Assam",
      "Bihar",
      "Thiruvannamalai",
      "Nellai",
      "Cuddalore",
      "Madurai",
    ];

    const users = [];

    for (let i = 0; i < name.length; i++) {
      users.push({
        userName: name[i],
        passWord: "123456",
        age: age[i],
        address: `No ${i + 1}, ${address[i]}`,
      });
    }

    const bulkInsertUser = await User.insertMany(users);

    return apiResponse(
      res,
      "Users Created Successfully",
      bulkInsertUser,
      true
    );
  } catch (err: any) {
    return apiResponse(
      res,
      err.message || "Internal Server Error",
      [],
      false
    );
  }
};