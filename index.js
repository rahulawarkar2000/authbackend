    const express = require("express");
    const connectDB = require("./config/db");
    const authRoute = require("./routes/auth.route");


    require('dotenv').config({ quiet: true });

    const app = express();
    connectDB();
    app.use(express.json());


    app.use("/auth",authRoute);


    const PORT = process.env.PORT || 3000;
    app.listen(PORT, ()=>{
        console.log(`Server is running on port ${PORT}`);
    });

