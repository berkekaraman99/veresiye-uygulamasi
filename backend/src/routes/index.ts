import express, { Router } from "express";
import ReceiptRoutes from "./receipt_routes";
import CustomerRoutes from "./customer_routes";
import AuthRoutes from "./auth_routes";
import { requireAuth } from "../middleware/require_auth";

const RootRoutes: Router = express.Router();

RootRoutes.use("/auth", AuthRoutes);
RootRoutes.use("/receipt", requireAuth, ReceiptRoutes);
RootRoutes.use("/customer", requireAuth, CustomerRoutes);

export default RootRoutes;
