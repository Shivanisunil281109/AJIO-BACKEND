
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import mainRouter from "./routes/index.js";
import cookieParser from "cookie-parser";
import ProductSchema from "./models/product.schema.js";

import dns from "dns";

const app = express();

app.use(express.json());

app.use(cookieParser());







// app.use(
//     cors({
//         origin: "http://localhost:5173",
//         credentials: true
//     })
// );








// const corsConfig = {
//     origin: [
//         "http://localhost:5173",
//         "https://ajio-clone-frontend-alpha.vercel.app"
//     ],
//     credentials: true
// };

// app.use(cors(corsConfig));




const corsConfig = {
    origin: [
        "http://localhost:5173",
        "https://ajio-clone-frontend-alpha.vercel.app",
        "https://ajio-clone-umber.vercel.app"
    ],
    credentials: true
};

app.use(cors(corsConfig));










dotenv.config();


dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);





app.get("/", (req, res) => {
    res.send("Hello from backend.");
});


async function updateProducts() {
    const res = await ProductSchema.updateMany(
        { approvedByAdmin: true },
        {
            tags: ["best seller", "popular", "trending", "affordable"]
        }
    );


// console.log("Update Result:", res);

}







app.use("/api", mainRouter)




mongoose.connect(process.env.MONGODBURL)
    .then(async () => {
        console.log("Connected to MongoDB");

        await updateProducts();

        // console.log("Products Tags Updated Successfully");
    })
    .catch((error) => console.log(error));




app.listen(8000, () => console.log("server is running on port 8000."));