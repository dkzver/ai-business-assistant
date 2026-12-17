import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const errors = [];
const passed = [];

function readJson(relativePath) {
  const absolutePath = path.join(root, relativePath);
  try {
    return JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  } catch (error) {
    errors.push(`${relativePath}: ${error.message}`);
    return null;
  }
}

function requireFile(relativePath) {
  if (fs.existsSync(path.join(root, relativePath))) {
    passed.push(`File exists: ${relativePath}`);
  } else {
    errors.push(`Missing required file: ${relativePath}`);
  }
}

const rootPackage = readJson("package.json");
if (rootPackage) {
  if (!Array.isArray(rootPackage.workspaces) || rootPackage.workspaces.length === 0) {
    errors.push("package.json: npm workspaces must be configured.");
  } else {
    passed.push("npm workspaces are configured.");
  }

  for (const command of ["build", "test", "db:validate:sqlite", "db:validate:postgres", "check:foundation"]) {
    if (!rootPackage.scripts?.[command]) {
      errors.push(`package.json: missing script "${command}".`);
    } else {
      passed.push(`Root script exists: ${command}`);
    }
  }

  for (const pattern of rootPackage.workspaces ?? []) {
    const [parent, childPattern] = pattern.split("/");
    const parentPath = path.join(root, parent);
    if (!fs.existsSync(parentPath)) {
      errors.push(`Workspace directory does not exist: ${parent}`);
      continue;
    }

    const childDirectories = fs.readdirSync(parentPath, { withFileTypes: true })
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name);

    if (childPattern === "*" && childDirectories.length === 0) {
      errors.push(`Workspace pattern has no packages: ${pattern}`);
    }

    for (const directory of childDirectories) {
      const manifestPath = path.join(parent, directory, "package.json");
      if (!fs.existsSync(path.join(root, manifestPath))) {
        errors.push(`Workspace package is missing package.json: ${manifestPath}`);
        continue;
      }
      const manifest = readJson(manifestPath);
      if (manifest?.name) passed.push(`Workspace manifest: ${manifest.name}`);
      else errors.push(`${manifestPath}: package name is missing.`);
    }
  }
}

const requiredFiles = [
  "apps/server/src/app.js",
  "apps/server/src/index.js",
  "apps/server/src/app.test.js",
  "apps/web/src/App.jsx",
  "apps/desktop/electron/main.cjs",
  "apps/desktop/electron/preload.cjs",
  "apps/desktop/scripts/copy-web-build.cjs",
  "packages/shared/src/index.js",
  "prisma/sqlite/schema.prisma",
  "prisma/postgresql/schema.prisma",
  ".env.example",
  "docker-compose.yml"
];
requiredFiles.forEach(requireFile);

const syntaxFiles = [
  "apps/server/src/app.js",
  "apps/server/src/index.js",
  "apps/server/src/app.test.js",
  "apps/desktop/electron/main.cjs",
  "apps/desktop/electron/preload.cjs",
  "apps/desktop/scripts/copy-web-build.cjs",
  "packages/shared/src/index.js"
];

for (const relativePath of syntaxFiles) {
  const result = spawnSync(process.execPath, ["--check", relativePath], {
    cwd: root,
    encoding: "utf8"
  });
  if (result.status === 0) {
    passed.push(`JavaScript syntax: ${relativePath}`);
  } else {
    errors.push(`JavaScript syntax failed: ${relativePath}\n${result.stderr || result.stdout}`);
  }
}

for (const [relativePath, provider] of [
  ["prisma/sqlite/schema.prisma", "sqlite"],
  ["prisma/postgresql/schema.prisma", "postgresql"]
]) {
  const schemaPath = path.join(root, relativePath);
  if (!fs.existsSync(schemaPath)) continue;
  const schema = fs.readFileSync(schemaPath, "utf8");
  if (schema.includes(`provider = "${provider}"`) && schema.includes("model Business")) {
    passed.push(`Prisma schema has expected provider and Business model: ${provider}`);
  } else {
    errors.push(`Prisma schema is missing expected provider or Business model: ${relativePath}`);
  }
}

console.log("\nAI Business Assistant — dependency-free foundation check\n");
for (const item of passed) console.log(`PASS  ${item}`);
for (const item of errors) console.error(`FAIL  ${item}`);
console.log(`\nResult: ${passed.length} passed, ${errors.length} failed.\n`);

if (errors.length > 0) process.exitCode = 1;
