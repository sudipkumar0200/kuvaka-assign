import express from "express";
import dotenv from "dotenv";
import { execSync } from "child_process";
import routes from "./routes/routes";
import cors from "cors";
dotenv.config();
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

function currentCommitSha(): string {
  try {
    return execSync("git rev-parse HEAD").toString().trim();
  } catch {
    return process.env.GIT_COMMIT_SHA ?? "unknown";
  }
}

app.use("/api/v1", routes);
app.get("/api/v1/health", (req, res) =>
  res.json({
    message: "Kuvaka Backend Assignment API",
    commit: currentCommitSha(),
  })
);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
