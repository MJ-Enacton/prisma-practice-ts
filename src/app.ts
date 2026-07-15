import dotenv from "dotenv"
dotenv.config()
import express from "express"
import cors from "cors"
import morgan from "morgan"
import helmet from "helmet"
import userRoutes from "./routes/user.js"
import postRoutes from "./routes/post.js"


const app = express()

app.use(cors({ origin : "*", credentials:true}))
app.use(helmet({
    contentSecurityPolicy : false,
    crossOriginEmbedderPolicy : false
}))
app.use(morgan("dev"))
app.use(express.json())
app.use("/api/users", userRoutes)
app.use("/api/posts", postRoutes)

const PORT = process.env.PORT || 3000

app.get("/health", (_, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})