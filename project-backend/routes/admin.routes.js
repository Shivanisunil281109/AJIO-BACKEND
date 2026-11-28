
import { Router } from "express";
import {
    getAllSellers,
    getAllUsers,
    approveSeller,
    getAllProducts,
    approveProduct,
    rejectProduct,   
     getAllOrderDetails,getDashboardData
} from "../controllers/admin.controllers.js";



const AdminRouter = Router();

AdminRouter.get("/get-all-sellers", getAllSellers);

AdminRouter.get("/get-all-users", getAllUsers);

AdminRouter.post("/approve-seller", approveSeller);

AdminRouter.get("/get-all-products", getAllProducts);

AdminRouter.post("/approve-product", approveProduct);

AdminRouter.post("/reject-product", rejectProduct);

AdminRouter.get("/get-all-order-details", getAllOrderDetails);

AdminRouter.get("/get-dashboard-data", getDashboardData);

export default AdminRouter;
