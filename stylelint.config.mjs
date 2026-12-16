export default {
  extends: ["systomic/configs/stylelint.mjs"],
  rules: {
    // design.md loosens tracking on uppercase labels; .docs-overline is the
    // one stylesheet rule that sets it.
    "systomic/letter-spacing": [true, { max: "0.05em" }],
  },
};
