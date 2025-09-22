import express from 'express';

const router = express.Router();

router.get("/send", (req, res) => {
  res.send("Hello from messages");
});

router.get("/recieve", (req, res) => {
  res.send("Hello from messages");
});

export default router;