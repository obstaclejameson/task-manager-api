import express, { Response } from "express";
import { authorize, AuthRequest, protect } from "../middlewares/authMiddleware";

const router = express.Router();

router.get("/profile", protect, (req: AuthRequest, res: Response) => {
  res.status(200).json({ message: req.user });
});

router.get(
  "/admin",
  protect,
  authorize("admin"),
  (req: AuthRequest, res: Response) => {
    res.status(200).json({ message: "Welcome admin." });
  },
);

export default router;
