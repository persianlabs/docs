const path = require("path");

const stylexPluginOptions = {
  dev: process.env.NODE_ENV === "development",
  runtimeInjection: false,
  treeshakeCompensation: true,
  enableInlinedConditionalMerge: true,
  unstable_moduleResolution: {
    type: "commonJS",
    rootDir: __dirname,
  },
  aliases: {
    "@uix/design-system/*": path.join(__dirname, "src", "*"),
  },
};

module.exports = {
  presets: ["next/babel"],
  plugins: [["@stylexjs/babel-plugin", stylexPluginOptions]],
};
