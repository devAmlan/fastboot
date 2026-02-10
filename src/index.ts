#!/usr/bin/env node

import minimist from "minimist";
import pc from "picocolors";
import { getUserOptions, type UserOptions } from "./prompts.js";
import { createProject } from "./scaffold.js";

async function main() {
  const argv = minimist(process.argv.slice(2), {
    boolean: ["auth"],
    string: ["orm", "database", "pm"],
  });

  const initial: Partial<UserOptions> = {};

  if (argv._[0]) {
    initial.projectName = argv._[0];
  }
  if (argv.orm) {
    initial.orm = argv.orm as UserOptions["orm"];
  }
  if (argv.database) {
    initial.database = argv.database as UserOptions["database"];
  }
  if (argv.auth !== undefined) {
    initial.auth = argv.auth;
  }
  if (argv.pm) {
    initial.packageManager = argv.pm as UserOptions["packageManager"];
  }

  const options = await getUserOptions(initial);
  await createProject(options);
}

main().catch((err) => {
  console.error(pc.red(err.message ?? "Something went wrong."));
  process.exit(1);
});
