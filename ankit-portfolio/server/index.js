import "dotenv/config";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import { z } from "zod";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Message from "./models/Message.js";

const app = express();
// Render sits behind one trusted proxy; this lets rate limiting read visitor IPs correctly.
app.set("trust proxy", 1);
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const port = process.env.PORT || 5000;
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use("/api/contact", rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false }));
const projects = [
  { id:"shopme",name:"ShopMe",type:"E-commerce web application",description:"A responsive shopping experience with reusable React components, product browsing and a clean, intuitive interface.",stack:["React.js","Vite","JavaScript","CSS"],live:"https://shopme-ecommerce.vercel.app/",github:"https://github.com/headmare7/shopme-ecommerce",accent:"mint",number:"01" },
  { id:"newshub",name:"NewsHub",type:"Real-time news application",description:"A news discovery app with live API fetching, category filters and keyword search, built with asynchronous JavaScript.",stack:["HTML","CSS","JavaScript","NewsAPI"],live:"",github:"https://github.com/headmare7/real-time-news-app",accent:"violet",number:"02" }
];
app.get("/api/health", (_req,res) => res.json({status:"ok",database:mongoose.connection.readyState === 1 ? "connected" : "not_configured"}));
app.get("/api/projects", (_req,res) => res.json({projects}));
const schema = z.object({
  name:z.string().trim().min(2).max(80),
  email:z.string().trim().email().max(160),
  subject:z.string().trim().max(120).optional().default("Portfolio enquiry"),
  message:z.string().trim().min(10).max(3000),
  website:z.string().optional()
});
app.post("/api/contact", async (req,res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({error:parsed.error.issues[0]?.message || "Please check your details."});
  if (parsed.data.website) return res.json({message:"Thanks! Your message has been received."});
  if (mongoose.connection.readyState !== 1) return res.status(503).json({error:"The contact form database is not connected yet."});
  try {
    const {name,email,subject,message} = parsed.data;
    await Message.create({name,email,subject,message});
    return res.status(201).json({message:"Message sent successfully. Thank you for reaching out!"});
  } catch (err) {
    console.error("Contact form error:",err.message);
    return res.status(500).json({error:"Could not send your message. Please email me directly."});
  }
});
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(root,"dist")));
  app.get("*",(_req,res) => res.sendFile(path.join(root,"dist","index.html")));
}
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI).then(() => console.log("MongoDB connected")).catch(err => console.error("MongoDB connection failed:",err.message));
} else {
  console.warn("MONGODB_URI not configured; contact form will offer email fallback.");
}
app.listen(port,"0.0.0.0",() => console.log("Portfolio server listening on port " + port));
