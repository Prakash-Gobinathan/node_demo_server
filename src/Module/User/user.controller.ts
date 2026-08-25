import { Request, Response } from "express";
import { apiResponse } from "../../Utils/ResponseHandler";
import { allUsers } from "./user.model";

export const Users = async (req: Request, res: Response) => {
  try {
    const limit: number = Number(req.query.limit || 10);
    const page: number = Number(req.query.page || 1);

    const skip = (page - 1) * limit;

    const totalUsers: any = await allUsers.countDocuments();

    const users: any = await allUsers.find().skip(skip).limit(limit);

    if (users?.length <= 0) {
      return apiResponse(res, "No record found", [], false);
    }

    const userData = users?.map((user: any) => {
      return {
        userName: user?.userName,
        passWord: user?.passWord,
        age: user?.age,
        address: user?.address,
        id: user?._id,
      };
    });

    const data = {
      data: userData,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalUsers / limit),
        totalUsers,
      },
    };
    return apiResponse(res, "Users fetched successfully", data, true);
  } catch (err: any) {
    return apiResponse(res, err.message || "Internal Server Error", [], false);
  }
};
