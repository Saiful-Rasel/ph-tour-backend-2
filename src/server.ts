/* eslint-disable no-console */
import { Server } from "http";

import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";


let  server : Server;



const startServer = async () => {
try {
    await mongoose.connect(
   envVars.DB_URL 
  );
  console.log("mongodb connected");
  server=app.listen(envVars.PORT, () => {
    console.log("Server is listening on port 5000");
  });
} catch (error) {
  console.log(error)
}
};

startServer()

process.on("unhandledRejection",()=>{

  if(server){
    server.close(() =>{
      process.exit(1)
    })
  }
  process.exit(1)
})

process.on("uncaughtException",() => {
   if(server){
    server.close(() =>{
      process.exit(1)
    })
  }
  process.exit(1)
})


process.on("SIGTERM",() => {
   if(server){
    server.close(() =>{
      process.exit(1)
    })
  }
  process.exit(1)
})

