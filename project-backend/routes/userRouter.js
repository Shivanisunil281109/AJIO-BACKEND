import { Router } from "express";
import { getDashboardData, getUserProfile, updateUserProfile,updatePassword ,getAllProducts , getProductDetails, addToCart, getCartProducts,  removeFromCart ,updateCartProduct
       , createAddress, getAddresses ,  placeOrder,   getUserOrders, submitRating, addToWishlist, getWishlist, removeFromWishlist,

 } from "../controllers/user.controllers.js";
 import token from "../middleware/authMiddlewares.js";

const UserRouter = Router();




UserRouter.get("/profile", token, getUserProfile);

UserRouter.put("/profile", token, updateUserProfile);

UserRouter.put("/update-password", token, updatePassword);

UserRouter.get("/products", getAllProducts);

UserRouter.get("/product-details/:productId", getProductDetails);

// UserRouter.get("/add-to-cart/:productId", token, addToCart);

UserRouter.post("/add-to-cart/:productId", token, addToCart);

UserRouter.get("/get-cart-products", token, getCartProducts);

UserRouter.delete("/remove-from-cart/:productId", token, removeFromCart);

UserRouter.put("/update-cart-product/:productId", token, updateCartProduct);

UserRouter.post("/create-address", token, createAddress);

UserRouter.get("/get-addresses", token, getAddresses);

UserRouter.post("/place-order", token, placeOrder);

UserRouter.get("/get-orders", token, getUserOrders);

UserRouter.get("/get-dashboard-data", token, getDashboardData);

UserRouter.put("/submit-rating/:orderId", token, submitRating);

UserRouter.post("/add-to-wishlist", token, addToWishlist);

UserRouter.get("/get-wishlist", token, getWishlist);

UserRouter.delete( "/remove-from-wishlist/:productId", token, removeFromWishlist);

export default UserRouter;

