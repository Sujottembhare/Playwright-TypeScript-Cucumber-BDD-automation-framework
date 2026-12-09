module.exports = {
  default: {
    requireModule: ["ts-node/register"],
    require: [
      "tests/world/**/*.ts",
      "tests/hooks/**/*.ts",
      "tests/steps/**/*.ts"
    ],
    paths: ["tests/features/**/*.feature"],
    format: [
      "progress",
      "html:reports/cucumber-report.html",
      "json:reports/cucumber-report.json"
    ],
    timeout: 9000
  }
};