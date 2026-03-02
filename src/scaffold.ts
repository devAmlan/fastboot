import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "fs-extra";
import { execa } from "execa";
import pc from "picocolors";
import type { UserOptions } from "./prompts.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveTemplateName(options: UserOptions): string {
  const base = `${options.orm}-${options.database}`;
  return options.auth === "none" ? base : `${base}-${options.auth}`;
}

async function replaceInFile(
  filePath: string,
  replacements: Record<string, string>,
): Promise<void> {
  const stat = await fs.stat(filePath);
  if (!stat.isFile()) return;

  try {
    let content = await fs.readFile(filePath, "utf-8");
    for (const [key, value] of Object.entries(replacements)) {
      content = content.replaceAll(key, value);
    }
    await fs.writeFile(filePath, content, "utf-8");
  } catch {
    // skip binary files
  }
}

async function replaceRecursive(
  dir: string,
  replacements: Record<string, string>,
): Promise<void> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await replaceRecursive(fullPath, replacements);
    } else {
      await replaceInFile(fullPath, replacements);
    }
  }
}

export async function createProject(options: UserOptions): Promise<void> {
  const templateName = resolveTemplateName(options);
  const templatesRoot = path.resolve(__dirname, "..", "templates");
  const templateDir = path.join(templatesRoot, templateName);
  const targetDir = path.resolve(process.cwd(), options.projectName);

  if (!(await fs.pathExists(templateDir))) {
    console.error(
      pc.red(`Template "${templateName}" not found at ${templateDir}`),
    );
    process.exit(1);
  }

  if (await fs.pathExists(targetDir)) {
    console.error(
      pc.red(`Directory "${options.projectName}" already exists.`),
    );
    process.exit(1);
  }

  console.log(
    pc.cyan(`\nScaffolding project into ${pc.bold(options.projectName)}...\n`),
  );

  await fs.copy(templateDir, targetDir, {
    filter: (src) => !src.includes("node_modules"),
  });

  await replaceRecursive(targetDir, {
    __PROJECT_NAME__: options.projectName,
  });

  const envExample = path.join(targetDir, ".env.example");
  const envFile = path.join(targetDir, ".env");
  if ((await fs.pathExists(envExample)) && !(await fs.pathExists(envFile))) {
    await fs.copy(envExample, envFile);
  }

  console.log(pc.cyan("Installing dependencies...\n"));

  const installCmd =
    options.packageManager === "yarn" ? "yarn" : options.packageManager;
  await execa(installCmd, ["install"], { cwd: targetDir, stdio: "inherit" });

  console.log(
    `\n${pc.green("Done!")} Your project is ready.\n\n` +
      `  ${pc.cyan("cd")} ${options.projectName}\n` +
      `  ${pc.cyan(`${options.packageManager} run`)} dev\n`,
  );
}
