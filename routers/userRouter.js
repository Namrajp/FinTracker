import express from "express";
import { insertUser } from "../models/user/UserModel.js";
import { hashPassword } from "../util/bcryptjs.js";
const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    // const userData = req.body;
    // console.log(userData);
    const { email, password } = req.body
    
    req.body.password = hashPassword(req.body.password);
    console.log(req.body.password);
    const user = await insertUser(req.body);
    // Things to do here get user obj, data verify on server, encrypt the password, insert user...

    user?._id /// response  from db
      ?
      const accessJWT = singJWT({
          email: email
        })
      res.json({
          status: "success",
          message: "User created",
          user, accessJWT
        })


      : res.json({
          status: "error",
          message: "Error creating user, Please try again",
        });
  } catch (error) {
    res.json({
      status: "ERROR",
      message: error.message,
    });
  }
});

export default router;

// const postUser = function () {
//  Controller or Business Logic

// router.post('/', (req, res) => {

// })
// }
