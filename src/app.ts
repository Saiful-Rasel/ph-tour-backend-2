import express, { Request, Response } from "express";


const app = express();

app.get('/',(req:Request,res:Response) => {
    res.send("server is running on port 5000")
})

export default app;