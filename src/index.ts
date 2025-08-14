import "reflect-metadata";
import { AppDataSource } from "./data-source";
import express from "express";
import { transformMiddleware } from "./app/middlewares/transformer.middleware";
import { errorHandler } from "./app/middlewares/error-handler.middleware";

import PermissionCategoryRouter from "./app/routes/permission-category.route";
import PermissionRouter from "./app/routes/permission.route";
import RoleRouter from "./app/routes/role.route";
import UserRouter from "./app/routes/user.route";
import AuthRouter from "./app/routes/auth.route";

import cors from "cors";
import { Role } from "./database/entities/Role";
import { Permission } from "./database/entities/Permission";
import { loadAccessControlConstants } from "./utils/constants/access-control.constants";
import { AuthCache } from "./utils/caches/auth.cache";

const app = express();
const port = process.env.PORT || 5000;

const allowedOrigins = ["http://localhost:3000", "https://your-domain.com"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(transformMiddleware());

AppDataSource.initialize()
  .then(async () => {
    console.log("Connected to database");

    // ✅ Load roles & permissions into cache
    await AuthCache.load(
      AppDataSource.getRepository(Role),
      AppDataSource.getRepository(Permission)
    );
    // ✅ Load constants after cache is ready
    // loadAccessControlConstants();

    app.get("/", (req, res) => {
      res.send("🚀 Hello from TypeORM & Express!");
    });

    app.use("/api/auth", AuthRouter);

    app.use("/api/permission-categories", PermissionCategoryRouter);
    app.use("/api/permissions", PermissionRouter);
    app.use("/api/roles", RoleRouter);
    app.use("/api/users", UserRouter);

    app.use(errorHandler);

    app.listen(port, () => {
      console.log(`🚀 Server is running at ${port}`);
    });
  })
  .catch((error) => console.log(error));
// .finally(() => {

// })
