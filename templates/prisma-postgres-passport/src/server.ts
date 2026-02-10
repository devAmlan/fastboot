import express from "express";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import passport from "./auth.js";
import authRoutes from "./routes/auth.routes.js";
import protectedRoutes from "./routes/protected.routes.js";

export function createServer() {
  const app = express();

  app.use(express.json());

  const PgStore = connectPgSimple(session);

  app.use(
    session({
      store: new PgStore({ conString: process.env.DATABASE_URL }),
      secret: process.env.SESSION_SECRET!,
      resave: false,
      saveUninitialized: false,
      cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 },
    }),
  );

  app.use(passport.initialize());
  app.use(passport.session());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api", protectedRoutes);

  return app;
}
