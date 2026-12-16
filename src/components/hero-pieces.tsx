import * as stylex from "@stylexjs/stylex";
import { colors } from "@uix/design-system/styles/colors.stylex";
import { fontFamilies, fontWeights } from "@uix/design-system/styles/fonts.stylex";
import { radii } from "@uix/design-system/styles/radii.stylex";
import { spacing } from "@uix/design-system/styles/spacing.stylex";
import { typeLeadings, typeSizes } from "@uix/design-system/styles/typography.stylex";
import { ARTIFACT_LABELS, type ArtifactType, type Service } from "@/data/services";
import { CATEGORIES } from "@/data/categories";

/** Strongest artifact first, so a row's first pill is the reason to click. */
const ARTIFACT_ORDER: readonly ArtifactType[] = [
  "mcp",
  "openapi",
  "agent_skill",
  "llms_txt",
  "llms_full",
];

const styles = stylex.create({
  tags: {
    display: "inline-flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: spacing[1],
    minWidth: 0,
  },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    paddingInline: spacing[1.5],
    paddingBlock: spacing[0.5],
    borderRadius: radii.md,
    backgroundColor: colors.component,
    color: colors.secondaryForeground,
    fontFamily: fontFamilies.mono,
    fontSize: typeSizes.captionXs,
    lineHeight: typeLeadings.captionXs,
    fontWeight: fontWeights.medium,
    whiteSpace: "nowrap",
  },
  mcp: {
    backgroundColor: colors.brandSubtle,
    color: colors.brandForeground,
  },
  category: {
    display: "inline-flex",
    alignItems: "center",
    paddingInline: spacing[1.5],
    paddingBlock: spacing[0.5],
    borderRadius: radii.md,
    backgroundColor: colors.containerRecessed,
    color: colors.tertiaryForeground,
    fontSize: typeSizes.captionSm,
    lineHeight: typeLeadings.captionSm,
    whiteSpace: "nowrap",
  },
});

export function ArtifactTags({
  artifacts,
  style,
}: {
  artifacts: readonly ArtifactType[];
  style?: stylex.StyleXStyles;
}) {
  const sorted = ARTIFACT_ORDER.filter((artifact) => artifacts.includes(artifact));
  if (sorted.length === 0) return null;
  return (
    <span {...stylex.props(styles.tags, style)}>
      {sorted.map((artifact) => (
        <span
          key={artifact}
          {...stylex.props(styles.tag, artifact === "mcp" && styles.mcp)}
        >
          {ARTIFACT_LABELS[artifact]}
        </span>
      ))}
    </span>
  );
}

export function CategoryTag({ service }: { service: Service }) {
  const category = CATEGORIES.find((item) => item.slug === service.category);
  if (!category) return null;
  return <span {...stylex.props(styles.category)}>{category.name}</span>;
}
