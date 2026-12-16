/**
 * Local ESLint rules for uix-pro.
 *
 * These are the rules a shared component library cannot get from a generic
 * preset: they know our components (`Field`/`FieldError`, `Button`) and our
 * styling model (StyleX + semantic tokens, logical properties). Every rule
 * below runs at `error`, so a misuse fails `pnpm lint` and therefore CI —
 * a warning would be invisible in a terminal and ignored in review.
 *
 * The rules are deliberately syntactic. They catch the mistake where it is
 * cheap to catch (the call site) and leave semantics to typecheck and review.
 */

import { designSystemManifest } from "./design-system.manifest.mjs"

const PHYSICAL_PROPS = {
  marginLeft: "marginInlineStart",
  marginRight: "marginInlineEnd",
  paddingLeft: "paddingInlineStart",
  paddingRight: "paddingInlineEnd",
  borderLeftWidth: "borderInlineStartWidth",
  borderRightWidth: "borderInlineEndWidth",
  borderLeftColor: "borderInlineStartColor",
  borderRightColor: "borderInlineEndColor",
  borderLeftStyle: "borderInlineStartStyle",
  borderRightStyle: "borderInlineEndStyle",
  borderTopLeftRadius: "borderStartStartRadius",
  borderTopRightRadius: "borderStartEndRadius",
  borderBottomLeftRadius: "borderEndStartRadius",
  borderBottomRightRadius: "borderEndEndRadius",
}

/** `left`/`right` are legitimate in non-style objects, so they are checked only inside StyleX. */
const PHYSICAL_INSET = { left: "insetInlineStart", right: "insetInlineEnd" }

/** Properties whose literal value can only be a colour, or a shorthand that carries one. */
const COLOR_PROPERTY =
  /(^color$|Color$|^background$|^backgroundColor$|^fill$|^stroke$|^outlineColor$|^caretColor$|^textDecorationColor$|^border$|^outline$|^boxShadow$|^textShadow$)/

/** CSS named colours. `transparent`, `currentColor` and the CSS-wide keywords are not colours. */
const NAMED_COLORS = new Set(
  (
    "aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown " +
    "burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan " +
    "darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid " +
    "darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet " +
    "deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro " +
    "ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki " +
    "lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow " +
    "lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray " +
    "lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine " +
    "mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise " +
    "mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab " +
    "orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru " +
    "pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown " +
    "seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan " +
    "teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen"
  ).split(" "),
)

/**
 * True when a literal carries a raw colour, wherever it sits in the value:
 * `#fff`, `rgb(0 0 0 / 0.4)`, `oklch(...)`, or a bare name in a shorthand such
 * as `border: "1px solid red"`.
 */
function hasRawColor(value) {
  if (/#[0-9a-fA-F]{3,8}\b/.test(value)) return true
  if (/\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch|color|color-mix)\(/.test(value)) return true
  return value.split(/[\s,()/]+/).some((word) => NAMED_COLORS.has(word.toLowerCase()))
}

const TOKEN_FILE = /(^|[\\/])styles[\\/][^\\/]*\.stylex\.ts$/

const SPACING_PROPERTY =
  /^(padding|paddingBlock|paddingInline|paddingBlockStart|paddingBlockEnd|paddingInlineStart|paddingInlineEnd|margin|marginBlock|marginInline|marginBlockStart|marginBlockEnd|marginInlineStart|marginInlineEnd|gap|rowGap|columnGap|inset|insetBlock|insetInline|insetBlockStart|insetBlockEnd|insetInlineStart|insetInlineEnd)$/

/** Pixel value to spacing scale key, mirrored from styles/spacing.stylex.ts. */
const SPACING_STEP = {
  2: "0.5",
  4: "1",
  6: "1.5",
  8: "2",
  10: "2.5",
  12: "3",
  14: "3.5",
  16: "4",
  20: "5",
  24: "6",
  32: "8",
  40: "10",
  48: "12",
  64: "16",
}

/**
 * 1px is a hairline, not a rhythm step: a ring gap or a border overlap.
 * Every other literal is either a scale step (so it must be a token) or a
 * decision nobody made.
 */
const HAIRLINE = new Set(["1", "-1"])

function getPropertyName(node) {
  if (!node || node.type !== "Property" || node.computed) return null
  if (node.key.type === "Identifier") return node.key.name
  if (node.key.type === "Literal" && typeof node.key.value === "string") return node.key.value
  return null
}

function isStylexCreateAncestor(node) {
  let current = node.parent
  while (current) {
    if (
      current.type === "CallExpression" &&
      current.callee.type === "MemberExpression" &&
      current.callee.object.type === "Identifier" &&
      current.callee.object.name === "stylex" &&
      current.callee.property.type === "Identifier" &&
      current.callee.property.name === "create"
    ) {
      return true
    }
    if (current.type === "FunctionDeclaration" || current.type === "FunctionExpression")
      return false
    current = current.parent
  }
  return false
}

function isInsetValue(value) {
  if (value.type === "Literal") {
    if (typeof value.value === "number") return true
    if (typeof value.value === "string") {
      return /^(auto|0|[-+]?[\d.]+(px|rem|em|%|vw|vh|dvh|svh|lvh)|var\(|calc\(|min\(|max\(|clamp\(|env\()/.test(
        value.value,
      )
    }
  }
  return value.type === "UnaryExpression"
}

function attributeName(attribute) {
  return attribute.type === "JSXAttribute" && attribute.name.type === "JSXIdentifier"
    ? attribute.name.name
    : null
}

function hasAttribute(opening, names) {
  return opening.attributes.some((attribute) => {
    const name = attributeName(attribute)
    return name != null && names.includes(name)
  })
}

function jsxName(node) {
  const name = node.openingElement?.name
  if (!name) return null
  if (name.type === "JSXIdentifier") return name.name
  if (name.type === "JSXMemberExpression") return name.property.name
  return null
}

/** True when the element tree contains text a sighted user would read. */
function hasVisibleText(node) {
  if (!node) return false
  if (node.type === "JSXText") return node.value.trim().length > 0
  if (node.type === "JSXExpressionContainer") {
    const expression = node.expression
    if (expression.type === "Literal") return String(expression.value ?? "").trim().length > 0
    // A dynamic child may be text; do not guess it away.
    if (expression.type === "Identifier" || expression.type === "MemberExpression") return true
    return expression.type !== "JSXEmptyExpression"
  }
  if (node.type === "JSXElement" || node.type === "JSXFragment") {
    return node.children.some(hasVisibleText)
  }
  return false
}

const noPhysicalStyleProps = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Use logical CSS properties so a style mirrors under RTL instead of pinning a physical side.",
    },
    schema: [],
    messages: {
      physical: "`{{from}}` is physical. Use `{{to}}` so the style mirrors under RTL.",
      align: '`textAlign: "{{value}}"` is physical. Use "start" or "end".',
    },
  },
  create(context) {
    return {
      Property(node) {
        const name = getPropertyName(node)
        if (name == null) return

        const replacement = PHYSICAL_PROPS[name]
        if (replacement) {
          context.report({
            node: node.key,
            messageId: "physical",
            data: { from: name, to: replacement },
          })
          return
        }

        if (
          Object.prototype.hasOwnProperty.call(PHYSICAL_INSET, name) &&
          isStylexCreateAncestor(node)
        ) {
          // `left: "rotate(90deg)"` is a variant key, not an inset.
          if (!isInsetValue(node.value)) return
          context.report({
            node: node.key,
            messageId: "physical",
            data: { from: name, to: PHYSICAL_INSET[name] },
          })
          return
        }

        if (name === "textAlign" && node.value.type === "Literal") {
          const value = node.value.value
          if (value === "left" || value === "right") {
            context.report({ node: node.value, messageId: "align", data: { value } })
          }
        }
      },
    }
  },
}

const semanticTokensOnly = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Colour values must come from a semantic token, so a theme change stays in one file.",
    },
    schema: [],
    messages: {
      raw: "`{{value}}` is a raw colour. Use a semantic token (for example `colors.surface`) or add the value to a ramp under src/styles.",
    },
  },
  create(context) {
    const filename = context.filename ?? context.getFilename()
    if (TOKEN_FILE.test(filename)) return {}

    return {
      Property(node) {
        const name = getPropertyName(node)
        if (name == null || !COLOR_PROPERTY.test(name)) return
        if (node.value.type !== "Literal" || typeof node.value.value !== "string") return

        const value = node.value.value
        if (!hasRawColor(value)) return
        context.report({ node: node.value, messageId: "raw", data: { value } })
      },
    }
  },
}

/** The literal a spacing property is set to, if it is a plain px number. */
function spacingLiteral(node) {
  if (!node) return null
  if (node.type === "Literal") {
    if (typeof node.value === "number") return { value: node.value, node }
    if (typeof node.value === "string") {
      const match = /^(-?\d+(?:\.\d+)?)(?:px|rem|em)$/.exec(node.value)
      if (match) return { value: Number(match[1]), node }
    }
    return null
  }
  if (
    node.type === "UnaryExpression" &&
    node.operator === "-" &&
    node.argument.type === "Literal" &&
    typeof node.argument.value === "number"
  ) {
    return { value: -node.argument.value, node }
  }
  return null
}

const tokenSpacingOnly = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Spacing comes from the scale, so an off-scale value fails instead of drifting into the UI.",
    },
    schema: [],
    messages: {
      raw: "Use the token instead of {{value}}: `{{token}}`. The scale is in src/styles/spacing.stylex.ts.",
      offScale:
        "`{{value}}` is not on the spacing scale. Use {{near}} or add the step in src/styles/spacing.stylex.ts; if it encodes control geometry, name it in a constant above the style object.",
    },
  },
  create(context) {
    const filename = context.filename ?? context.getFilename()
    if (TOKEN_FILE.test(filename)) return {}

    const check = (node) => {
      const name = getPropertyName(node)
      if (name == null || !SPACING_PROPERTY.test(name)) return

      const values =
        node.value.type === "ObjectExpression"
          ? node.value.properties.filter((property) => property.type === "Property")
          : [node]

      for (const property of values) {
        const literal = spacingLiteral(property.value)
        if (!literal) continue
        const text = String(literal.value)
        if (text === "0" || HAIRLINE.has(text)) continue

        const key = SPACING_STEP[Math.abs(literal.value)]
        if (key === undefined) {
          const below = Object.keys(SPACING_STEP)
            .map(Number)
            .filter((step) => step < Math.abs(literal.value))
            .pop()
          const above = Object.keys(SPACING_STEP)
            .map(Number)
            .find((step) => step > Math.abs(literal.value))
          const near = [
            below && `spacing[${SPACING_STEP[below]}]`,
            above && `spacing[${SPACING_STEP[above]}]`,
          ]
            .filter(Boolean)
            .join(" or ")
          context.report({
            node: literal.node,
            messageId: "offScale",
            data: { value: text, near: near || "a scale step" },
          })
          continue
        }

        context.report({
          node: literal.node,
          messageId: "raw",
          data: {
            value: text,
            token: literal.value < 0 ? `calc(-1 * spacing[${key}])` : `spacing[${key}]`,
          },
        })
      }
    }

    return {
      Property(node) {
        if (!isStylexCreateAncestor(node)) return
        check(node)
      },
    }
  },
}

const LABEL_ATTRIBUTES = ["aria-label", "aria-labelledby", "title", "ariaLabel", "ariaLabelledby"]

function isEmptyAttributeValue(attribute) {
  const value = attribute.value
  if (value == null) return true
  if (value.type === "Literal") return String(value.value ?? "").trim() === ""
  if (value.type === "JSXExpressionContainer") {
    const expression = value.expression
    if (expression.type === "Literal") return String(expression.value ?? "").trim() === ""
    if (expression.type === "TemplateLiteral" && !expression.expressions?.length) {
      return expression.quasis.every((quasi) => String(quasi.value?.cooked ?? quasi.value?.raw ?? "").trim() === "")
    }
    if (expression.type === "Identifier" && expression.name === "undefined") return true
  }
  return false
}

function labelAttributes(opening) {
  return opening.attributes.filter((attribute) => {
    const name = attributeName(attribute)
    return name != null && LABEL_ATTRIBUTES.includes(name)
  })
}

function renderTarget(opening) {
  for (const attribute of opening.attributes) {
    if (attributeName(attribute) !== "render") continue
    const value = attribute.value
    if (value?.type !== "JSXExpressionContainer") return null
    const expression = value.expression
    return expression.type === "JSXElement" ? expression.openingElement : null
  }
  return null
}

function hasNestedTitle(node) {
  if (!node || node.type !== "JSXElement") return false
  return node.children.some(
    (child) => child.type === "JSXElement" && jsxName(child) === "title",
  )
}

function isNamedIcon(node) {
  if (!node || node.type !== "JSXElement") return false
  const opening = node.openingElement
  const hidden = literalJsxAttribute(opening, "aria-hidden")
  if (hidden !== false && hidden !== "false") {
    const hasHidden = hasAttribute(opening, ["aria-hidden"])
    if (hasHidden) return false
  }
  if (labelAttributes(opening).some((attribute) => !isEmptyAttributeValue(attribute))) {
    return true
  }
  return hasNestedTitle(node)
}

const iconButtonNeedsLabel = {
  meta: {
    type: "problem",
    docs: {
      description:
        "A button whose only child is an icon has no accessible name; require aria-label, aria-labelledby or a title.",
    },
    schema: [],
    messages: {
      label:
        "This Button renders only an icon, so it has no accessible name. Add `aria-label` (or `title`).",
      empty:
        "This Button renders only an icon and its label attribute is empty, so a screen reader has nothing to announce. Write the action in `aria-label`.",
    },
  },
  create(context) {
    return {
      JSXElement(node) {
        if (jsxName(node) !== "Button") return
        const opening = node.openingElement
        const rendered = renderTarget(opening)
        const targets = rendered ? [opening, rendered] : [opening]
        if (targets.some(hasSpreadAttribute)) return

        const given = targets.flatMap(labelAttributes)
        if (given.some((attribute) => !isEmptyAttributeValue(attribute))) return

        const children = node.children.filter(
          (child) => !(child.type === "JSXText" && child.value.trim() === ""),
        )
        if (children.length === 0) return
        if (children.some((child) => child.type === "JSXText" || hasVisibleText(child))) return
        if (children.some((child) => isNamedIcon(child))) return
        const onlyIcons = children.every(
          (child) =>
            child.type === "JSXElement" ||
            child.type === "JSXFragment" ||
            child.type === "JSXExpressionContainer",
        )
        if (!onlyIcons) return

        context.report({
          node: opening,
          messageId: given.length > 0 ? "empty" : "label",
        })
      },
    }
  },
}

const noInlineSvg = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Icons come from the icon set; a hand-written inline <svg> duplicates path data and skips currentColor.",
    },
    schema: [],
    messages: {
      svg: "Do not write an inline `<svg>`. Use an icon from `@uix/design-system/icons`, or add one there.",
    },
  },
  create(context) {
    const filename = context.filename ?? context.getFilename()
    if (/[\\/]icons[\\/]/.test(filename)) return {}

    return {
      JSXElement(node) {
        if (jsxName(node) === "svg") {
          context.report({ node: node.openingElement, messageId: "svg" })
        }
      },
    }
  },
}

const BOX_ELEMENTS = new Set([
  "div",
  "span",
  "section",
  "article",
  "aside",
  "header",
  "footer",
  "nav",
  "main",
  "form",
  "fieldset",
  "figure",
  "ul",
  "ol",
  "li",
])

function unwrapTypeExpression(node) {
  while (
    node.type === "TSAsExpression" ||
    node.type === "TSSatisfiesExpression" ||
    node.type === "TSNonNullExpression"
  )
    node = node.expression
  return node
}

function isCustomPropertiesOnly(node) {
  node = unwrapTypeExpression(node)
  return (
    node.type === "ObjectExpression" &&
    node.properties.every((property) => {
      if (property.type !== "Property" || property.method || property.shorthand) return false
      const name = getPropertyName(property)
      if (name != null) return name.startsWith("--")
      return (
        property.computed &&
        property.key.type === "Literal" &&
        typeof property.key.value === "string" &&
        property.key.value.startsWith("--")
      )
    })
  )
}

function isLiteralString(node) {
  node = unwrapTypeExpression(node)
  return node.type === "Literal" && typeof node.value === "string"
}

const preferBoxLayout = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Layout elements use Box and StyleX so spacing and design decisions stay inside the system.",
    },
    schema: [],
    messages: {
      box: "Use Box from `@uix/design-system/primitives/Box` instead of styling a raw <{{element}}>.",
    },
  },
  create(context) {
    const filename = (context.filename ?? context.getFilename()).replaceAll("\\", "/")
    if (/src\/(?:primitives|icons)\//.test(filename)) return {}
    return {
      JSXElement(node) {
        const name = node.openingElement.name
        if (name.type !== "JSXIdentifier" || !BOX_ELEMENTS.has(name.name)) return
        for (const jsxAttribute of node.openingElement.attributes) {
          const attribute = attributeName(jsxAttribute)
          if (attribute === "style") {
            const value = jsxAttribute.value
            if (
              value?.type === "JSXExpressionContainer" &&
              isCustomPropertiesOnly(value.expression)
            )
              continue
            context.report({
              node: node.openingElement,
              messageId: "box",
              data: { element: name.name },
            })
            return
          }
          if (attribute !== "className") continue
          const value = jsxAttribute.value
          if (
            (value?.type === "Literal" && isLiteralString(value)) ||
            (value?.type === "JSXExpressionContainer" && isLiteralString(value.expression))
          ) {
            context.report({
              node: node.openingElement,
              messageId: "box",
              data: { element: name.name },
            })
            return
          }
        }
      },
    }
  },
}

const RAMP_NAMES = new Set(["black", "white", "gray", "blue", "green", "orange", "tomato"])

const noRampValues = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Ramps are the primitive palette. Component code uses semantic roles so a theme change stays in one file.",
    },
    schema: [],
    messages: {
      import:
        "Ramps are the primitive palette, not a component role. Import `colors` from styles/colors.stylex instead.",
      member:
        "`{{name}}` is a raw ramp step. Use `colors.<role>`; if no role exists, add it in colors.stylex.ts.",
    },
  },
  create(context) {
    const filename = (context.filename ?? context.getFilename()).replaceAll("\\", "/")
    if (TOKEN_FILE.test(filename) || /\/src\/index\.ts$/.test(filename)) return {}
    if (/\/(?:tests|scripts)\//.test(filename)) return {}

    const rampLocals = new Set()
    const namespaces = new Set()

    return {
      ImportDeclaration(node) {
        if (!/(?:^|\/)ramps\.stylex$/.test(node.source.value)) return
        for (const specifier of node.specifiers) {
          if (specifier.type === "ImportSpecifier") {
            const imported = specifier.imported.name ?? specifier.imported.value
            if (RAMP_NAMES.has(imported)) rampLocals.add(specifier.local.name)
          } else if (
            specifier.type === "ImportNamespaceSpecifier" ||
            specifier.type === "ImportDefaultSpecifier"
          ) {
            namespaces.add(specifier.local.name)
          }
        }
        context.report({ node, messageId: "import" })
      },
      MemberExpression(node) {
        if (node.parent?.type === "MemberExpression" && node.parent.object === node) return
        const propertyName =
          node.property.type === "Identifier"
            ? node.property.name
            : node.property.type === "Literal"
              ? String(node.property.value)
              : null
        if (node.object.type === "Identifier") {
          if (rampLocals.has(node.object.name) || namespaces.has(node.object.name)) {
            context.report({
              node,
              messageId: "member",
              data: { name: propertyName ?? node.object.name },
            })
          }
          return
        }
        if (
          node.object.type === "MemberExpression" &&
          node.object.object.type === "Identifier" &&
          namespaces.has(node.object.object.name)
        ) {
          const ramp =
            node.object.property.type === "Identifier"
              ? node.object.property.name
              : String(node.object.property.value)
          context.report({ node, messageId: "member", data: { name: ramp } })
        }
      },
    }
  },
}

function isInsideRenderProp(node) {
  const container = node.parent
  if (!container || container.type !== "JSXExpressionContainer") return false
  const attribute = container.parent
  return attribute?.type === "JSXAttribute" && attributeName(attribute) === "render"
}

function hasSpreadAttribute(opening) {
  return opening.attributes.some((attribute) => attribute.type === "JSXSpreadAttribute")
}

function literalJsxAttribute(opening, name) {
  for (const attribute of opening.attributes) {
    if (attributeName(attribute) !== name) continue
    const value = attribute.value
    if (value?.type === "Literal") return value.value
    if (value?.type === "JSXExpressionContainer" && value.expression.type === "Literal") {
      return value.expression.value
    }
    return null
  }
  return undefined
}

const TYPED_INPUTS = new Set([
  "date",
  "datetime-local",
  "email",
  "month",
  "number",
  "password",
  "search",
  "tel",
  "text",
  "time",
  "url",
  "week",
])

const noRebuiltPrimitives = {
  meta: {
    type: "problem",
    docs: {
      description:
        "A raw element that has a primitive loses the primitive's pending, disabled, focus and token contract.",
    },
    schema: [],
    messages: {
      rebuild:
        "Raw <{{element}}> has no design-system contract here. Use `{{component}}` from `{{importPath}}`.",
    },
  },
  create(context) {
    const filename = (context.filename ?? context.getFilename()).replaceAll("\\", "/")
    if (/\/src\/(?:primitives|icons)\//.test(filename)) return {}
    if (/\/(?:tests|scripts)\//.test(filename)) return {}
    if (/\/apps\/design-system\/components\/docs\//.test(filename)) return {}

    return {
      JSXElement(node) {
        const element = jsxName(node)
        if (!element || element[0] !== element[0].toLowerCase()) return
        const opening = node.openingElement
        if (isInsideRenderProp(node) || hasSpreadAttribute(opening)) return

        let replacement
        if (element === "input") {
          if (hasAttribute(opening, ["hidden"])) return
          const written = literalJsxAttribute(opening, "type")
          if (typeof written === "string") {
            const type = written.toLowerCase()
            replacement = designSystemManifest.replacements[`input[type=${type}]`]
            if (!replacement && !TYPED_INPUTS.has(type)) return
          }
          replacement ??= designSystemManifest.replacements.input
        } else {
          replacement = designSystemManifest.replacements[element]
        }
        if (!replacement) return

        context.report({
          node: opening,
          messageId: "rebuild",
          data: {
            element,
            component: replacement.component,
            importPath: replacement.importPath,
          },
        })
      },
    }
  },
}

const TYPE_WRAPPERS = new Set([
  "TSIntersectionType",
  "TSParenthesizedType",
  "TSTypeLiteral",
  "TSUnionType",
])

const FUNCTION_NODES = new Set([
  "ArrowFunctionExpression",
  "FunctionDeclaration",
  "FunctionExpression",
])

function isComponentFunction(node) {
  if (node.id?.type === "Identifier") return /^[A-Z]/.test(node.id.name)
  let held = node
  let holder = node.parent
  while (holder) {
    if (
      holder.type === "VariableDeclarator" &&
      held === holder.init &&
      holder.id?.type === "Identifier"
    ) {
      return /^[A-Z]/.test(holder.id.name)
    }
    if (holder.type === "ExportDefaultDeclaration" && held === holder.declaration) {
      return true
    }
    held = holder
    holder = holder.parent
  }
  return false
}

/** True for a member of a *Props type or a component's first parameter type. */
function isPropsMember(member) {
  let holder = member.parent
  while (holder && TYPE_WRAPPERS.has(holder.type)) holder = holder.parent
  if (holder?.type === "TSInterfaceBody") holder = holder.parent
  if (holder?.type === "TSInterfaceDeclaration" || holder?.type === "TSTypeAliasDeclaration") {
    return (holder.id?.name ?? "").endsWith("Props")
  }
  const parameter = holder?.type === "TSTypeAnnotation" ? holder.parent : null
  const owner = parameter?.parent
  return (
    owner != null &&
    FUNCTION_NODES.has(owner.type) &&
    owner.params?.[0] === parameter &&
    isComponentFunction(owner)
  )
}

function openTypeKinds(node) {
  if (!node) return []
  switch (node.type) {
    case "TSStringKeyword":
      return ["string"]
    case "TSNumberKeyword":
      return ["number"]
    case "TSUnionType":
    case "TSIntersectionType":
      return (node.types ?? []).flatMap(openTypeKinds)
    case "TSParenthesizedType":
      return openTypeKinds(node.typeAnnotation)
    default:
      return []
  }
}

const CLOSED_PROP_NAMES = new Set([
  "variant",
  "size",
  "tone",
  "shape",
  "intent",
  "orientation",
  "side",
  "align",
])

const closedVariants = {
  meta: {
    type: "problem",
    docs: {
      description:
        "A design choice is a closed union. `string` turns every call site into an unchecked variant.",
    },
    schema: [],
    messages: {
      open: "`{{prop}}` is an open string. Use a closed union of the allowed values, such as {{example}}.",
    },
  },
  create(context) {
    const filename = (context.filename ?? context.getFilename()).replaceAll("\\", "/")
    if (!/\/src\/primitives\//.test(filename)) return {}
    return {
      TSPropertySignature(node) {
        if (node.key.type !== "Identifier" || !CLOSED_PROP_NAMES.has(node.key.name)) return
        if (!isPropsMember(node)) return
        const kinds = openTypeKinds(node.typeAnnotation?.typeAnnotation)
        if (kinds.includes("string") && !kinds.includes("number")) {
          const example =
            node.key.name === "size"
              ? '"sm" | "md" | "lg"'
              : '"primary" | "secondary"'
          context.report({
            node: node.key,
            messageId: "open",
            data: { prop: node.key.name, example },
          })
        }
      },
    }
  },
}

const BOOLEAN_VARIANT_NAMES = new Set([
  "primary",
  "secondary",
  "tertiary",
  "ghost",
  "outline",
  "outlined",
  "destructive",
  "danger",
  "small",
  "medium",
  "large",
  "compact",
  "sm",
  "md",
  "lg",
  "xl",
])

const SIZE_WORDS = new Set(["small", "medium", "large", "compact", "xs", "sm", "md", "lg", "xl"])

const noBooleanVariants = {
  meta: {
    type: "problem",
    docs: {
      description:
        "A look is one variant value, not independent booleans that can be true together.",
    },
    schema: [],
    messages: {
      boolean:
        "`{{name}}` is a boolean for one look, so two of them can be on at once. Make it a value of a {{prop}} prop: {{prop}}=\"{{word}}\".",
    },
  },
  create(context) {
    const filename = (context.filename ?? context.getFilename()).replaceAll("\\", "/")
    if (!/\/src\/primitives\//.test(filename)) return {}
    return {
      TSPropertySignature(node) {
        if (node.typeAnnotation?.typeAnnotation?.type !== "TSBooleanKeyword") return
        if (!isPropsMember(node)) return
        const name = node.key.type === "Identifier" ? node.key.name : null
        if (!name) return
        const word = name.replace(/^(?:is|has)(?=[A-Z])/, "").toLowerCase()
        if (!BOOLEAN_VARIANT_NAMES.has(word)) return
        const prop = SIZE_WORDS.has(word) ? "size" : "variant"
        context.report({
          node: node.key,
          messageId: "boolean",
          data: { name, prop, word },
        })
      },
    }
  },
}

const WRAPPED_UTILITIES = new Set([
  "ClientOnly",
  "Direction",
  "DirectionProvider",
  "EnvironmentProvider",
  "Focusable",
  "FocusTrap",
  "Format",
  "FormatByte",
  "FormatNumber",
  "FormatRelativeTime",
  "FormatTime",
  "I18nProvider",
  "LocaleProvider",
  "Portal",
  "Presence",
  "PresenceProvider",
  "Pressable",
  "RouterProvider",
  "Slot",
  "Slottable",
  "VisuallyHidden",
])

const COMPONENT_IMPORT_NAME = /^[A-Z](?![\dA-Z_]*$)/

function bringsComponent(node) {
  if (node.type === "ImportExpression") return true
  const specifiers = node.specifiers ?? []
  if (specifiers.length === 0) return true
  return specifiers.some((specifier) => {
    if (specifier.importKind === "type") return false
    if (specifier.type !== "ImportSpecifier") return true
    const name =
      specifier.imported?.type === "Identifier"
        ? specifier.imported.name
        : String(specifier.imported?.value ?? "")
    return COMPONENT_IMPORT_NAME.test(name) && !WRAPPED_UTILITIES.has(name)
  })
}

const wrappedLibraries = {
  meta: {
    type: "problem",
    docs: {
      description:
        "ui-sdk behavior belongs inside the design system. App code imports the primitive, not the library underneath it.",
    },
    schema: [],
    messages: {
      wrapped:
        "`@ui-sdk` is wrapped by the design system. Import the primitive from `@uix/design-system` instead.",
    },
  },
  create(context) {
    const filename = (context.filename ?? context.getFilename()).replaceAll("\\", "/")
    if (/\/src\/primitives\//.test(filename)) return {}
    if (/\/(?:tests|scripts)\//.test(filename)) return {}
    if (/\/apps\/design-system\/components\/docs\//.test(filename)) return {}
    if (/\/apps\/design-system\/mdx-components\.tsx$/.test(filename)) return {}
    if (/\.config\.[cm]?[jt]s$/.test(filename)) return {}
    if (/\.(?:test|spec|stories)\.[cm]?[jt]sx?$/.test(filename)) return {}

    const visit = (node) => {
      const source = node.type === "ImportExpression" ? node.source : node.source
      const value =
        source?.type === "Literal"
          ? String(source.value)
          : source?.type === "TemplateLiteral" && source.expressions?.length === 0
            ? source.quasis.map((quasi) => quasi.value?.cooked ?? "").join("")
            : ""
      if (!value.startsWith("@ui-sdk/")) return
      if (node.type !== "ImportExpression" && node.importKind === "type") return
      if (!bringsComponent(node)) return
      context.report({ node: source, messageId: "wrapped" })
    }

    return {
      ImportDeclaration: visit,
      ImportExpression: visit,
    }
  },
}

const STYLE_RADII = {
  xs: 2,
  sm: 4,
  md: 6,
  lg: 8,
  xl: 10,
  xl2: 12,
  xl3: 16,
  xl4: 20,
  xl5: 24,
  xl6: 32,
}

const STYLE_SPACING = {
  "0": 0,
  "0.5": 2,
  "1": 4,
  "1.5": 6,
  "2": 8,
  "2.5": 10,
  "3": 12,
  "3.5": 14,
  "4": 16,
  "5": 20,
  "6": 24,
  "8": 32,
  "10": 40,
  "12": 48,
  "16": 64,
}

const RESPONSIVE_WRAPPERS = new Set([
  "TSParenthesizedType",
  "TSAsExpression",
  "TSNonNullExpression",
  "TSSatisfiesExpression",
  "TSTypeAssertion",
])

function unwrapStylexValue(node) {
  let held = node
  while (held && RESPONSIVE_WRAPPERS.has(held.type)) held = held.expression
  return held
}

function defaultBranch(node) {
  let held = unwrapStylexValue(node)
  if (held?.type === "ObjectExpression") {
    const property = held.properties.find(
      (entry) =>
        entry.type === "Property" &&
        ((entry.key.type === "Identifier" && entry.key.name === "default") ||
          (entry.key.type === "Literal" && entry.key.value === "default")),
    )
    if (property) held = unwrapStylexValue(property.value)
  }
  return held
}

function metricNumber(node, kind) {
  const held = defaultBranch(node)
  if (!held) return null
  if (held.type === "Literal") {
    if (typeof held.value === "number") return held.value
    if (typeof held.value === "string") {
      const match = /^(-?\d+(?:\.\d+)?)(?:px)?$/.exec(held.value.trim())
      if (match) return Number(match[1])
    }
    return null
  }
  if (
    held.type === "UnaryExpression" &&
    held.operator === "-" &&
    held.argument?.type === "Literal" &&
    typeof held.argument.value === "number"
  ) {
    return -held.argument.value
  }
  if (held.type === "MemberExpression") {
    const objectName = held.object?.type === "Identifier" ? held.object.name : null
    const key =
      held.property?.type === "Identifier"
        ? held.property.name
        : held.property?.type === "Literal"
          ? String(held.property.value)
          : null
    if (key == null) return null
    if (kind === "radius" && objectName === "radii") {
      return Object.prototype.hasOwnProperty.call(STYLE_RADII, key) ? STYLE_RADII[key] : null
    }
    if (kind === "spacing" && objectName === "spacing") {
      return Object.prototype.hasOwnProperty.call(STYLE_SPACING, key) ? STYLE_SPACING[key] : null
    }
  }
  return null
}

function propertyName(property) {
  if (property.type !== "Property") return null
  if (property.key.type === "Identifier") return property.key.name
  if (property.key.type === "Literal") return String(property.key.value)
  return null
}

function styleMetrics(node) {
  const object = defaultBranch(node)
  if (!object || object.type !== "ObjectExpression") return null
  let radius = null
  const sides = { top: 0, right: 0, bottom: 0, left: 0 }
  let hasPadding = false
  const assign = (value, keys) => {
    if (value == null) return
    for (const key of keys) sides[key] = value
    hasPadding = true
  }
  for (const property of object.properties) {
    const name = propertyName(property)
    if (!name) continue
    if (name === "borderRadius") {
      const value = metricNumber(property.value, "radius")
      if (value != null) radius = value
    } else if (name === "padding") {
      assign(metricNumber(property.value, "spacing"), ["top", "right", "bottom", "left"])
    } else if (name === "paddingBlock") {
      assign(metricNumber(property.value, "spacing"), ["top", "bottom"])
    } else if (name === "paddingInline") {
      assign(metricNumber(property.value, "spacing"), ["right", "left"])
    } else if (name === "paddingBlockStart") {
      assign(metricNumber(property.value, "spacing"), ["top"])
    } else if (name === "paddingBlockEnd") {
      assign(metricNumber(property.value, "spacing"), ["bottom"])
    } else if (name === "paddingInlineStart") {
      assign(metricNumber(property.value, "spacing"), ["right"])
    } else if (name === "paddingInlineEnd") {
      assign(metricNumber(property.value, "spacing"), ["left"])
    }
  }
  const uniformPadding =
    hasPadding &&
    sides.top > 0 &&
    sides.top === sides.right &&
    sides.right === sides.bottom &&
    sides.bottom === sides.left
      ? sides.top
      : null
  return { radius, padding: uniformPadding }
}

function walkAst(node, visit) {
  if (!node || typeof node !== "object") return
  if (Array.isArray(node)) {
    for (const entry of node) walkAst(entry, visit)
    return
  }
  if (typeof node.type === "string") visit(node)
  for (const [key, value] of Object.entries(node)) {
    if (key === "parent" || typeof value !== "object" || value == null) continue
    walkAst(value, visit)
  }
}

function collectStyleRefs(expression, styleVars, refs) {
  const held = unwrapStylexValue(expression)
  if (!held) return
  if (held.type === "MemberExpression") {
    if (
      held.object?.type === "Identifier" &&
      styleVars.has(held.object.name) &&
      !held.computed
    ) {
      const property =
        held.property?.type === "Identifier" ? held.property.name : null
      if (property) refs.add(`${held.object.name}.${property}`)
    }
    return
  }
  if (held.type === "ArrayExpression") {
    for (const element of held.elements ?? []) collectStyleRefs(element, styleVars, refs)
    return
  }
  if (held.type === "CallExpression") {
    const callee = held.callee
    if (
      callee?.type === "MemberExpression" &&
      callee.object?.type === "Identifier" &&
      callee.object.name === "stylex" &&
      callee.property?.type === "Identifier" &&
      callee.property.name === "props"
    ) {
      for (const argument of held.arguments ?? []) {
        // Only unconditional arguments contribute; conditionals use their base style.
        const arg = unwrapStylexValue(argument)
        if (arg?.type === "LogicalExpression" && arg.operator === "&&") {
          collectStyleRefs(arg.left, styleVars, refs)
        } else {
          collectStyleRefs(arg, styleVars, refs)
        }
      }
    }
    return
  }
  if (held.type === "LogicalExpression" && held.operator === "&&") {
    collectStyleRefs(held.left, styleVars, refs)
  }
}

function styleRefsOfOpening(opening, styleVars) {
  const refs = new Set()
  for (const attribute of opening.attributes ?? []) {
    if (attribute.type === "JSXSpreadAttribute") {
      collectStyleRefs(attribute.argument, styleVars, refs)
    } else if (attributeName(attribute) === "style") {
      const value = attribute.value
      if (value?.type === "JSXExpressionContainer") {
        collectStyleRefs(value.expression, styleVars, refs)
      }
    }
  }
  return refs
}

function radiusToken(value) {
  const entry = Object.entries(STYLE_RADII).find(([, px]) => px === value)
  return entry ? `radii.${entry[0]}` : `${value}px`
}

const concentricBorderRadius = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Nested surfaces share concentric corners: the inner radius is the outer radius minus the padding between them.",
    },
    schema: [],
    messages: {
      radius:
        "Concentric radius: a {{outer}}px surface with {{padding}}px padding needs {{expected}}px ({{token}}) on the inner surface, not {{actual}}px.",
    },
  },
  create(context) {
    const filename = (context.filename ?? context.getFilename()).replaceAll("\\", "/")
    if (/\/(?:tests|scripts)\//.test(filename)) return {}
    if (/\/apps\/design-system\/components\/docs\//.test(filename)) return {}

    const styleMetricsByRef = new Map()
    const styleVars = new Set()

    const metricsOf = (opening) => {
      const refs = styleRefsOfOpening(opening, styleVars)
      let radius = null
      let padding = null
      for (const ref of refs) {
        const metrics = styleMetricsByRef.get(ref)
        if (!metrics) continue
        if (metrics.radius != null) radius = metrics.radius
        if (metrics.padding != null) padding = metrics.padding
      }
      const tag = jsxName({ openingElement: opening })
      if (tag === "Card") {
        if (radius == null) radius = STYLE_RADII.xl5
        if (padding == null) {
          const size = literalJsxAttribute(opening, "size")
          padding = size === "sm" ? STYLE_SPACING["3"] : STYLE_SPACING["5"]
        }
      }
      return radius == null && padding == null ? null : { radius, padding }
    }

    return {
      Program(program) {
        walkAst(program, (node) => {
          if (
            node.type === "VariableDeclarator" &&
            node.id?.type === "Identifier" &&
            node.init?.type === "CallExpression" &&
            node.init.callee?.type === "MemberExpression" &&
            node.init.callee.object?.type === "Identifier" &&
            node.init.callee.object.name === "stylex" &&
            node.init.callee.property?.type === "Identifier" &&
            node.init.callee.property.name === "create"
          ) {
            const argument = node.init.arguments?.[0]
            if (argument?.type !== "ObjectExpression") return
            styleVars.add(node.id.name)
            for (const property of argument.properties) {
              const name = propertyName(property)
              if (!name) continue
              const metrics = styleMetrics(property.value)
              if (metrics) styleMetricsByRef.set(`${node.id.name}.${name}`, metrics)
            }
          }
        })
      },
      JSXElement(node) {
        const parent = metricsOf(node.openingElement)
        if (!parent || parent.radius == null || parent.padding == null) return
        // Tight controls are the reliable case: large padding can hold
        // independent cards or pills whose corners need not follow the outer.
        if (parent.radius <= 0 || parent.radius >= 1000) return
        if (parent.padding <= 0 || parent.padding > 8) return
        const expected = parent.radius - parent.padding
        if (expected <= 0) return
        for (const child of node.children ?? []) {
          if (child.type !== "JSXElement") continue
          const inner = metricsOf(child.openingElement)
          if (!inner || inner.radius == null || inner.radius <= 0) continue
          if (inner.radius >= 1000) continue
          if (Math.abs(inner.radius - expected) <= 0.5) continue
          context.report({
            node: child.openingElement,
            messageId: "radius",
            data: {
              outer: parent.radius,
              padding: parent.padding,
              expected,
              actual: inner.radius,
              token: radiusToken(expected),
            },
          })
        }
      },
    }
  },
}

const noDuplicatePrimitives = {
  meta: {
    type: "problem",
    docs: {
      description:
        "A file outside the primitives folder with a primitive's name forks the design system.",
    },
    schema: [],
    messages: {
      duplicate:
        "{{file}} has the same name as the primitive {{component}}. Use the primitive, or name this file for what it adds.",
    },
  },
  create(context) {
    const filename = (context.filename ?? context.getFilename()).replaceAll("\\", "/")
    if (/\/src\/primitives\//.test(filename)) return {}
    if (/\/src\/icons?\//.test(filename)) return {}
    if (/\/(?:tests|scripts)\//.test(filename)) return {}
    if (/\/apps\/design-system\/components\/docs\//.test(filename)) return {}
    if (/\.(?:test|spec|stories)\./.test(filename)) return {}
    if (!/\.[jt]sx$/.test(filename)) return {}
    if (/\/app\/(?:.*\/)?(?:page|layout|loading|error|not-found|template|icon|opengraph-image|twitter-image|apple-icon|sitemap|robots)\.[jt]sx$/.test(filename)) return {}
    const base = filename.split("/").pop().replace(/\.[jt]sx$/, "")
    if (base.toLowerCase() === "index") return {}
    const component = Object.keys(designSystemManifest.components).find(
      (name) => name.toLowerCase() === base.toLowerCase(),
    )
    if (!component) return {}
    const relative = filename.replace(/^.*?\/(?:apps|packages)\//, "$1/")
    return {
      Program(node) {
        context.report({
          node,
          messageId: "duplicate",
          data: { file: relative, component },
        })
      },
    }
  },
}

const PRIMITIVE_BANNED = new Set([
  "home",
  "landing",
  "pricing",
  "checkout",
  "dashboard",
  "pro",
  "premium",
  "primary",
  "secondary",
  "large",
  "small",
  "old",
  "v2",
])

const primitiveNaming = {
  meta: {
    type: "problem",
    docs: {
      description:
        "A primitive is named for what it is, not for a page or a variant.",
    },
    schema: [],
    messages: {
      naming:
        "{{base}} is named after a page or a variant: {{words}}. Name the primitive for what it is and move the variant into a prop.",
    },
  },
  create(context) {
    const filename = (context.filename ?? context.getFilename()).replaceAll("\\", "/")
    if (!/\/src\/primitives\//.test(filename)) return {}
    if (/\.(?:test|spec|stories)\./.test(filename)) return {}
    if (!/\.[jt]sx$/.test(filename)) return {}
    const base = filename.split("/").pop().replace(/\.[jt]sx$/, "")
    if (!/^[A-Z]/.test(base)) return {}
    const isIcon = /\/icons?\//.test(filename)
    const words = base
      .replace(/([a-z\d])([A-Z])/g, "$1-$2")
      .split(/[-_]/)
      .map((word) => word.toLowerCase())
    const found = words.filter((word) =>
      isIcon ? /^(?:old|v\d+)$/.test(word) : PRIMITIVE_BANNED.has(word),
    )
    if (found.length === 0) return {}
    return {
      Program(node) {
        context.report({
          node,
          messageId: "naming",
          data: { base, words: found.join(", ") },
        })
      },
    }
  },
}

const indexInSync = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Every primitive appears in the generated component index with its metadata.",
    },
    schema: [],
    messages: {
      index:
        "{{base}} is not listed in lint/design-system.manifest.mjs. Add its metadata beside the primitive so the component index includes it.",
    },
  },
  create(context) {
    const filename = (context.filename ?? context.getFilename()).replaceAll("\\", "/")
    if (!/\/src\/primitives\//.test(filename)) return {}
    if (!/\.[jt]sx$/.test(filename)) return {}
    if (/\.(?:test|spec|stories)\./.test(filename)) return {}
    const base = filename.split("/").pop().replace(/\.[jt]sx$/, "")
    if (!/^[A-Z]/.test(base)) return {}
    if (Object.prototype.hasOwnProperty.call(designSystemManifest.components, base)) return {}
    return {
      Program(node) {
        context.report({ node, messageId: "index", data: { base } })
      },
    }
  },
}

const COMPOSITION_OPTIONS = [
  {
    type: "object",
    properties: { parts: { type: "object" } },
    additionalProperties: false,
  },
]

function collectElementNames(node, names) {
  if (node?.type === "JSXElement") {
    const name = jsxName(node)
    if (name) names.add(name)
    for (const child of node.children ?? []) collectElementNames(child, names)
  } else if (node?.type === "JSXFragment") {
    for (const child of node.children ?? []) collectElementNames(child, names)
  } else if (node?.type === "JSXExpressionContainer") {
    collectElementNames(node.expression, names)
  }
}

function isOpaqueChildren(children) {
  return (children ?? []).some((child) => {
    if (child.type !== "JSXExpressionContainer") return false
    const expression = child.expression
    if (
      expression.type === "Literal" ||
      expression.type === "TemplateLiteral" ||
      expression.type === "JSXElement" ||
      expression.type === "JSXFragment" ||
      expression.type === "JSXEmptyExpression"
    ) {
      return false
    }
    return true
  })
}

const completeComposition = {
  meta: {
    type: "problem",
    docs: {
      description:
        "A composition uses every required part, so its contract is complete in one place.",
    },
    schema: COMPOSITION_OPTIONS,
    messages: {
      missing:
        "<{{name}}> is missing {{parts}}. Use every required part, as in the component's full example.",
    },
  },
  create(context) {
    const parts = context.options?.[0]?.parts ?? {}
    const names = Object.keys(parts)
    if (names.length === 0) return {}
    return {
      JSXElement(node) {
        const name = jsxName(node)
        if (!name || !Object.prototype.hasOwnProperty.call(parts, name)) return
        const opening = node.openingElement
        if (hasSpreadAttribute(opening) || hasAttribute(opening, ["children"])) return
        if (isOpaqueChildren(node.children)) return
        const found = new Set()
        for (const child of node.children ?? []) collectElementNames(child, found)
        const required = parts[name]
        const missing = required.filter((part) => {
          const alternatives = Array.isArray(part) ? part : [part]
          return !alternatives.some((candidate) => found.has(candidate))
        })
        if (missing.length === 0) return
        context.report({
          node: opening,
          messageId: "missing",
          data: {
            name,
            parts: missing
              .map((part) => (Array.isArray(part) ? part.join(" or ") : part))
              .join(", "),
          },
        })
      },
    }
  },
}

const DEPRECATED_OPTIONS = [
  {
    type: "object",
    properties: {
      components: { type: "object" },
      imports: { type: "object" },
      props: { type: "object" },
    },
    additionalProperties: false,
  },
]

const noDeprecated = {
  meta: {
    type: "problem",
    fixable: "code",
    docs: {
      description:
        "A deprecated API points at its replacement so call sites migrate in the same change.",
    },
    schema: DEPRECATED_OPTIONS,
    messages: {
      component: "<{{name}}> is deprecated. Use {{replacement}}.",
      import: "{{from}} is deprecated. Import from {{replacement}}.",
      prop: "{{prop}} on <{{name}}> is deprecated. Use {{replacement}}.",
    },
  },
  create(context) {
    const options = context.options?.[0] ?? {}
    const components = options.components ?? {}
    const imports = options.imports ?? {}
    const props = options.props ?? {}
    if (
      Object.keys(components).length === 0 &&
      Object.keys(imports).length === 0 &&
      Object.keys(props).length === 0
    ) {
      return {}
    }
    return {
      ImportDeclaration(node) {
        const source = String(node.source.value)
        if (!Object.prototype.hasOwnProperty.call(imports, source)) return
        const replacement = imports[source]
        context.report({
          node: node.source,
          messageId: "import",
          data: { from: source, replacement },
          fix: (fixer) => fixer.replaceText(node.source, JSON.stringify(replacement)),
        })
      },
      JSXElement(node) {
        const opening = node.openingElement
        const name = jsxName(node)
        if (!name) return
        if (Object.prototype.hasOwnProperty.call(components, name)) {
          context.report({
            node: opening,
            messageId: "component",
            data: { name, replacement: components[name] },
          })
        }
        for (const attribute of opening.attributes) {
          if (attribute.type !== "JSXAttribute") continue
          const prop = attributeName(attribute)
          if (!prop) continue
          const key = `${name}.${prop}`
          if (!Object.prototype.hasOwnProperty.call(props, key)) continue
          context.report({
            node: attribute,
            messageId: "prop",
            data: { name, prop, replacement: props[key] },
          })
        }
      },
    }
  },
}

export const uixPlugin = {
  meta: { name: "eslint-plugin-uix" },
  rules: {
    "no-physical-style-props": noPhysicalStyleProps,
    "semantic-tokens-only": semanticTokensOnly,
    "token-spacing-only": tokenSpacingOnly,
    "icon-button-needs-label": iconButtonNeedsLabel,
    "no-inline-svg": noInlineSvg,
    "prefer-box-layout": preferBoxLayout,
    "no-ramp-values": noRampValues,
    "no-rebuilt-primitives": noRebuiltPrimitives,
    "closed-variants": closedVariants,
    "no-boolean-variants": noBooleanVariants,
    "wrapped-libraries": wrappedLibraries,
    "concentric-border-radius": concentricBorderRadius,
    "no-duplicate-primitives": noDuplicatePrimitives,
    "primitive-naming": primitiveNaming,
    "index-in-sync": indexInSync,
    "complete-composition": completeComposition,
    "no-deprecated": noDeprecated,
  },
}

export default uixPlugin
