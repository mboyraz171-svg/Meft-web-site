import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import i18n from "i18n";
import dotenv from "dotenv";

import pageRoute from "./routes/pageRoutes.js";

dotenv.config();

const app = express();

// 🔴 cPanel/Passenger proxy arkasında çalıştığı için şart
app.set("trust proxy", 1);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ✅ Language switch (ONLINE FIX)
app.get("/setlang/:lang", (req, res) => {
  const { lang } = req.params;
  if (!["en", "tr"].includes(lang)) return res.redirect("/");

  // cache kapat
  res.set("Cache-Control", "no-store");

  // cookie yaz
  res.cookie("lang", lang, {
    maxAge: 1000 * 60 * 60 * 24 * 365, // 1 yıl
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    domain: ".meft.com.tr", // www / non-www farkı için
  });

  return res.redirect(req.get("referer") || "/");
});

// i18n
i18n.configure({
  locales: ["en", "tr"],
  defaultLocale: "en",
  directory: path.join(__dirname, "locales"),
  objectNotation: true,
  autoReload: true,
  updateFiles: false,
  cookie: "lang",
});
app.use(i18n.init);

// Locals
app.use((req, res, next) => {
  res.locals.__ = res.__.bind(res);
  res.locals.lang = req.getLocale();
  next();
});

// ✅ ACTIVE MENU FIX
app.use((req, res, next) => {
  const p = req.path;

  if (p === "/") res.locals.link = "home";
  else if (p.startsWith("/about")) res.locals.link = "about";
  else if (
    p.startsWith("/engineering") ||
    p.startsWith("/process") ||
    p.startsWith("/mechanical")
  ) {
    res.locals.link = "engineering";
  } else if (p.startsWith("/project")) res.locals.link = "project";
  else if (p.startsWith("/businessline")) res.locals.link = "businessline";
  else if (p.startsWith("/contact")) res.locals.link = "contact";
  else res.locals.link = "";

  next();
});

// Health check
app.get("/health", (req, res) => {
  res.type("text/plain").send("OK");
});

// Routes
app.use("/", pageRoute);

// Listen
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});
