import { Router, type IRouter } from "express";
import healthRouter from "./health";
import blogPostsRouter from "./blogPosts";
import siteContentRouter from "./siteContent";

const router: IRouter = Router();

router.use(healthRouter);
router.use(blogPostsRouter);
router.use(siteContentRouter);

export default router;
