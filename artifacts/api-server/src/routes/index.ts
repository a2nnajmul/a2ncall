import { Router, type IRouter } from "express";
import healthRouter from "./health";
import blogPostsRouter from "./blogPosts";

const router: IRouter = Router();

router.use(healthRouter);
router.use(blogPostsRouter);

export default router;
