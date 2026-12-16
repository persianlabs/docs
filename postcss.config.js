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
  plugins: {
    "@stylexjs/postcss-plugin": {
      include: ["src/**/*.{js,jsx,mjs,ts,tsx}"],
      babelConfig: {
        presets: ["next/babel"],
        plugins: [["@stylexjs/babel-plugin", stylexPluginOptions]],
      },
    },
  },
};
