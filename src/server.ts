import express from "express";
import path from "path";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.static(path.join(__dirname, "../public")));
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/version", (_req, res) =>
  res.json({ version: process.env.APP_VERSION ?? "dev" })
);

app.listen(port, () => console.log(`Listening on ${port}`));
