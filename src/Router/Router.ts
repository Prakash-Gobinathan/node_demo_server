import { Router } from "express";
import { Users } from "../Module/User/user.controller";
import { Login, signUp } from "../Module/Auth/auth.controller";


const route = Router();

route.post("/signup", signUp);

route.post("/login", Login);

route.get("/users", Users);

export default route;
