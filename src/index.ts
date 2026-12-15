import express from "express";
import type { Application, Request, Response } from "express";
import "dotenv/config";
import cors from "cors";
const app: Application = express();
const PORT = process.env.PORT || 7000;

// * Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req: Request, res: Response) => {
  return res.send("It's working 🙌");
});

app.get('/about', (req, res) => {
    res.send(`
        <h1>About Us</h1>
        <p>Welcome to our application!</p>
        <p>This is a simple Express.js about page.</p>
    `);
});




app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));


