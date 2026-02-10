import prompts from "prompts";

export type UserOptions = {
  projectName: string;
  orm: "prisma" | "drizzle";
  database: "postgres" | "mongodb";
  auth: "better-auth" | "passport" | "none";
  packageManager: "npm" | "pnpm" | "yarn";
};

export async function getUserOptions(
  initial?: Partial<UserOptions>,
): Promise<UserOptions> {
  const response = await prompts(
    [
      {
        type: initial?.projectName ? null : "text",
        name: "projectName",
        message: "Project name",
        initial: "fastboot-app",
      },
      {
        type: initial?.orm ? null : "select",
        name: "orm",
        message: "Select ORM",
        choices: [
          { title: "Prisma", value: "prisma" },
          { title: "Drizzle", value: "drizzle" },
        ],
      },
      {
        type: initial?.database ? null : "select",
        name: "database",
        message: "Select database",
        choices: [
          { title: "PostgreSQL", value: "postgres" },
          { title: "MongoDB", value: "mongodb" },
        ],
      },
      {
        type: initial?.auth ? null : "select",
        name: "auth",
        message: "Authentication",
        choices: [
          { title: "Better Auth", value: "better-auth" },
          { title: "Passport", value: "passport" },
          { title: "None", value: "none" },
        ],
      },
      {
        type: initial?.packageManager ? null : "select",
        name: "packageManager",
        message: "Package manager",
        choices: [
          { title: "npm", value: "npm" },
          { title: "pnpm", value: "pnpm" },
          { title: "yarn", value: "yarn" },
        ],
      },
    ],
    {
      onCancel() {
        console.log("\n❌ Setup cancelled");
        process.exit(1);
      },
    },
  );

  return {
    projectName: response.projectName ?? initial?.projectName!,
    orm: response.orm ?? initial?.orm!,
    database: response.database ?? initial?.database!,
    auth: response.auth ?? initial?.auth!,
    packageManager: response.packageManager ?? initial?.packageManager!,
  };
}
