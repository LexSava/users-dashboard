import path from "path";

const buildEslintCommand = (filenames) =>
  `eslint --fix ${filenames.map((f) => `"${path.relative(process.cwd(), f)}"`).join(" ")}`;

const buildTestCommand = (filenames) => {
  const testFiles = filenames.filter(
    (f) => f.includes("src/components/") || f.includes("__tests__/")
  );
  if (testFiles.length === 0) return [];
  return `jest --findRelatedTests --passWithNoTests ${testFiles.map((f) => `"${path.relative(process.cwd(), f)}"`).join(" ")}`;
};

const lintStagedConfig = {
  "*.{js,jsx,ts,tsx}": [buildEslintCommand, buildTestCommand],
  "*.{js,jsx,ts,tsx,json,css,md}": ["prettier --write"],
};

export default lintStagedConfig;
