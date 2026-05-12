import { Router } from "express";
import { InsertUsers, Login, signUp, Users } from "./user.controller";

const route = Router();

route.post("/signup", signUp);

route.post("/login", Login);

route.get("/users", Users);

route.post("/insertUser", InsertUsers);

export default route;
