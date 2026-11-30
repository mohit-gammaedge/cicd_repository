module.exports = [
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: { require: "readonly", module: "writable", process: "readonly", console: "readonly", describe: "readonly", it: "readonly", expect: "readonly" }
    },
    rules: { "no-unused-vars": "warn" }
  }
];