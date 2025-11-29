import "dotenv/config";
import app from "./src/app.js";

//create a server
app.listen(3000, () => {
    console.log("Server is listenning...");
    
});