import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import servicesRouter from "./services.js";
import productsRouter from "./products.js";
import bookingsRouter from "./bookings.js";
import contactRouter from "./contact.js";
import analyticsRouter from "./analytics.js";
import adminRouter from "./admin.js";
import chatRouter from "./chat.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(servicesRouter);
router.use(productsRouter);
router.use(bookingsRouter);
router.use(contactRouter);
router.use(analyticsRouter);
router.use(adminRouter);
router.use(chatRouter);

export default router;
