import express from 'express';

const router = express.Router();
 

router.get("/signup", (req, res) => {
  res.send("Hello from signup");
});

router.get("/login", (req, res) => {
  res.send("Hello from signup");
});

router.get("/logout", (req, res) => {
  res.send("Hello from signup");
});


export default router;