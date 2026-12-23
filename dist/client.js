// Generated from src/ by scripts/build.mjs. Do not edit.
(() => {
  const __GENUI_MODULE_URL__ = typeof document !== "undefined" ? document.currentScript?.src : undefined;
  window.__ModuleLoader__.load({
    id: "@liuxing7954/dsh-plugin-genui",
    factory: (require) => {
      "use strict";
      const module = { exports: {} };
      const exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/dsh/client.tsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  fileAddressFor: () => fileAddressFor,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(client_exports);
var import_react27 = require("react");

// shared/logic/reply.ts
function composeReply(queued, last) {
  return [...queued, last ?? ""].map((part) => part.trim()).filter((part) => part !== "").join("\n\n");
}
function commentText(label5, comment) {
  const trimmed = comment.trim();
  return trimmed === "" ? null : `On ${label5}: ${trimmed}`;
}
function editText(label5, before, after) {
  const changes = Object.keys(before).flatMap((field3) => {
    const was = before[field3] ?? "";
    const now = (after[field3] ?? was).trim();
    return now === was.trim() ? [] : [`${field3} "${was}" \u2192 "${now}"`];
  });
  return changes.length === 0 ? null : `Edit ${label5}: ${changes.join("; ")}`;
}
function hasOwnNumber(title) {
  return /^\s*\d+[a-z]?[.):]\s/i.test(title);
}

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
var import_react3 = require("react");

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
var toKebabCase = (value) => (value.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function toLucideIconData(iconName, iconNode, aliases = []) {
  if (iconNode == null) {
    throw new Error("[lucide]: iconNode is required when icon name is used");
  }
  return {
    name: toKebabCase(iconName),
    size: 24,
    node: iconNode,
    ...aliases.length > 0 ? { aliases } : {}
  };
}

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var toCamelCase = (string) => {
  let out = "";
  let upperNext = false;
  for (const ch of string) {
    if (ch === "-" || ch === "_" || ch <= " ") {
      upperNext = out.length > 0;
      continue;
    }
    if (out.length === 0) {
      out += ch.toLowerCase();
    } else {
      out += upperNext ? ch.toUpperCase() : ch;
    }
    upperNext = false;
  }
  return out;
};

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/Icon.mjs
var import_react2 = require("react");

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var mergeClasses = (...classes) => {
  const tokens = /* @__PURE__ */ new Set();
  for (const cls of classes) {
    if (typeof cls !== "string") continue;
    for (const token of cls.split(/\s+/)) {
      if (token) tokens.add(token);
    }
  }
  return [...tokens].join(" ");
};

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function isDefined(value) {
  return value !== null && value !== void 0;
}
function buildLucideIconNode(icon, params = {}) {
  const attributeNames = params.attributeNames ?? {};
  const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
  const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
  const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
  const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
  const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
  const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
  const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
  let calculatedStrokeWidth = params.strokeWidth ?? defaultAttributes["stroke-width"];
  if (params.absoluteStrokeWidth) {
    const scaled = Number(calculatedStrokeWidth) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]);
    if (Number.isFinite(scaled)) calculatedStrokeWidth = scaled;
  }
  const attributes = {
    ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
      attrs[getAttributeName(attrName)] = value;
      return attrs;
    }, {}),
    ..."color" in params && params.color && {
      [getAttributeName("stroke")]: params.color
    },
    ..."size" in params && isDefined(params.size) && {
      [getAttributeName("width")]: params.size,
      [getAttributeName("height")]: params.size
    },
    ..."width" in params && isDefined(params.width) && {
      [getAttributeName("width")]: params.width
    },
    ..."height" in params && isDefined(params.height) && {
      [getAttributeName("height")]: params.height
    },
    [getAttributeName("stroke-width")]: calculatedStrokeWidth,
    ...className && {
      [getAttributeName("class")]: className
    },
    [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
    ...params.hasA11yProp === false ? {
      [getAttributeName("aria-hidden")]: "true"
    } : {},
    ..."attributes" in params && params.attributes
  };
  return [
    "svg",
    attributes,
    icon.node.map((child2) => {
      const [name2, attrs, children3] = child2;
      const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
      return children3 ? [name2, nextAttrs, children3] : [name2, nextAttrs];
    })
  ];
}

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function buildLucideIconForReact(icon, params = {}) {
  return buildLucideIconNode(icon, {
    ...params,
    attributeNames: {
      ...params.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var hasA11yProp = (props) => {
  if (props == null || typeof props !== "object") {
    return false;
  }
  for (const prop in props) {
    if (Object.prototype.hasOwnProperty.call(props, prop) && (prop.startsWith("aria-") || prop === "role" || prop === "title") && props[prop] != null) {
      return true;
    }
  }
  return false;
};

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/context.mjs
var import_react = require("react");
var LucideContext = (0, import_react.createContext)({});
var useLucideContext = () => (0, import_react.useContext)(LucideContext);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/Icon.mjs
var Icon = (0, import_react2.forwardRef)(
  ({
    color,
    size,
    width,
    height,
    strokeWidth,
    absoluteStrokeWidth,
    nonScalingStroke,
    className = "",
    children: children3,
    iconNode = [],
    icon = {
      node: iconNode,
      aliases: [],
      size: 24
    },
    ...rest
  }, ref) => {
    const {
      size: contextSize = 24,
      strokeWidth: contextStrokeWidth = 2,
      absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
      nonScalingStroke: contextNonScalingStroke = false,
      color: contextColor = "currentColor",
      className: contextClass = ""
    } = useLucideContext() ?? {};
    const hasAccessibleProp = hasA11yProp(rest);
    const [name2, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
      color: color ?? contextColor,
      width: width ?? size ?? contextSize,
      height: height ?? size ?? contextSize,
      strokeWidth: strokeWidth ?? contextStrokeWidth,
      absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
      nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
      className: mergeClasses(contextClass, className),
      hasA11yProp: hasAccessibleProp,
      attributes: rest
    });
    return (0, import_react2.createElement)(
      name2,
      {
        ref,
        ...svgAttributes
      },
      [
        ...builtIconNode.map(([tag, attrs]) => (0, import_react2.createElement)(tag, attrs)),
        ...Array.isArray(children3) ? children3 : [children3]
      ]
    );
  }
);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
  const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
  const Component2 = (0, import_react3.forwardRef)(
    ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
      ref,
      icon: iconData,
      className,
      ...props
    })
  );
  if (iconData.name) {
    Component2.displayName = toPascalCase(iconData.name);
  }
  return Component2;
}

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/archive-arrow-up.mjs
var __iconData = {
  name: "archive-arrow-up",
  size: 24,
  node: [
    ["path", { d: "M12 13v8", key: "1l5pq0" }],
    ["path", { d: "M20 8v11a2 2 0 0 1-2 2h-2", key: "1gkqxj" }],
    ["path", { d: "M4 8v11a2 2 0 0 0 2 2h2", key: "tvwodi" }],
    ["path", { d: "m9 16 3-3 3 3", key: "1idcnm" }],
    ["rect", { x: "2", y: "3", width: "20", height: "5", rx: "1", key: "nmr8ti" }]
  ],
  aliases: ["archive-restore"]
};
__iconData.node;
var ArchiveArrowUp = createLucideIcon(__iconData);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/beaker.mjs
var __iconData2 = {
  name: "beaker",
  size: 24,
  node: [
    ["path", { d: "M4.5 3h15", key: "c7n0jr" }],
    ["path", { d: "M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3", key: "m1uhx7" }],
    ["path", { d: "M6 14h12", key: "4cwo0f" }]
  ]
};
__iconData2.node;
var Beaker = createLucideIcon(__iconData2);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/bell-dot.mjs
var __iconData3 = {
  name: "bell-dot",
  size: 24,
  node: [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    [
      "path",
      {
        d: "M11.68 2.009A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.824-.85-1.678-1.731-2.21-3.348",
        key: "xaq59h"
      }
    ],
    ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }]
  ]
};
__iconData3.node;
var BellDot = createLucideIcon(__iconData3);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/bot.mjs
var __iconData4 = {
  name: "bot",
  size: 24,
  node: [
    ["path", { d: "M12 8V4H8", key: "hb8ula" }],
    ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
    ["path", { d: "M2 14h2", key: "vft8re" }],
    ["path", { d: "M20 14h2", key: "4cs60a" }],
    ["path", { d: "M15 13v2", key: "1xurst" }],
    ["path", { d: "M9 13v2", key: "rq6x2g" }]
  ]
};
__iconData4.node;
var Bot = createLucideIcon(__iconData4);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/calendar.mjs
var __iconData5 = {
  name: "calendar",
  size: 24,
  node: [
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["path", { d: "M16 2v3", key: "otl347" }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
    ["path", { d: "M3 9h18", key: "1pudct" }]
  ]
};
__iconData5.node;
var Calendar = createLucideIcon(__iconData5);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/chart-column.mjs
var __iconData6 = {
  name: "chart-column",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M18 17V9", key: "2bz60n" }],
    ["path", { d: "M13 17V5", key: "1frdt8" }],
    ["path", { d: "M8 17v-3", key: "17ska0" }]
  ],
  aliases: ["bar-chart-3"]
};
__iconData6.node;
var ChartColumn = createLucideIcon(__iconData6);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/check.mjs
var __iconData7 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
__iconData7.node;
var Check = createLucideIcon(__iconData7);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
var __iconData8 = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
__iconData8.node;
var ChevronLeft = createLucideIcon(__iconData8);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
var __iconData9 = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
__iconData9.node;
var ChevronRight = createLucideIcon(__iconData9);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/circle-check.mjs
var __iconData10 = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
__iconData10.node;
var CircleCheck = createLucideIcon(__iconData10);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
var __iconData11 = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
__iconData11.node;
var CircleExclamationPoint = createLucideIcon(__iconData11);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
var __iconData12 = {
  name: "circle-question-mark",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", key: "1k8m61" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["help-circle", "circle-help"]
};
__iconData12.node;
var CircleQuestionMark = createLucideIcon(__iconData12);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/circle-x.mjs
var __iconData13 = {
  name: "circle-x",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ],
  aliases: ["x-circle"]
};
__iconData13.node;
var CircleX = createLucideIcon(__iconData13);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/circle.mjs
var __iconData14 = {
  name: "circle",
  size: 24,
  node: [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]]
};
__iconData14.node;
var Circle = createLucideIcon(__iconData14);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/clock.mjs
var __iconData15 = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
__iconData15.node;
var Clock = createLucideIcon(__iconData15);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/code.mjs
var __iconData16 = {
  name: "code",
  size: 24,
  node: [
    ["path", { d: "m16 18 6-6-6-6", key: "eg8j8" }],
    ["path", { d: "m8 6-6 6 6 6", key: "ppft3o" }]
  ]
};
__iconData16.node;
var Code = createLucideIcon(__iconData16);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/columns-2.mjs
var __iconData17 = {
  name: "columns-2",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M12 3v18", key: "108xh3" }]
  ],
  aliases: ["columns"]
};
__iconData17.node;
var Columns2 = createLucideIcon(__iconData17);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/copy.mjs
var __iconData18 = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
__iconData18.node;
var Copy = createLucideIcon(__iconData18);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/download.mjs
var __iconData19 = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
__iconData19.node;
var Download = createLucideIcon(__iconData19);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs
var __iconData20 = {
  name: "ellipsis",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
    ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
  ],
  aliases: ["more-horizontal"]
};
__iconData20.node;
var Ellipsis = createLucideIcon(__iconData20);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/external-link.mjs
var __iconData21 = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
__iconData21.node;
var ExternalLink = createLucideIcon(__iconData21);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/eye.mjs
var __iconData22 = {
  name: "eye",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]
};
__iconData22.node;
var Eye = createLucideIcon(__iconData22);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/file-text.mjs
var __iconData23 = {
  name: "file-text",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
        key: "1oefj6"
      }
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }]
  ]
};
__iconData23.node;
var FileText = createLucideIcon(__iconData23);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/git-branch.mjs
var __iconData24 = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
__iconData24.node;
var GitBranch = createLucideIcon(__iconData24);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/git-merge.mjs
var __iconData25 = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
__iconData25.node;
var GitMerge = createLucideIcon(__iconData25);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/git-pull-request.mjs
var __iconData26 = {
  name: "git-pull-request",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M13 6h3a2 2 0 0 1 2 2v7", key: "1yeb86" }],
    ["line", { x1: "6", x2: "6", y1: "9", y2: "21", key: "rroup" }]
  ]
};
__iconData26.node;
var GitPullRequest = createLucideIcon(__iconData26);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/globe.mjs
var __iconData27 = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
__iconData27.node;
var Globe = createLucideIcon(__iconData27);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/house.mjs
var __iconData28 = {
  name: "house",
  size: 24,
  node: [
    ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
    [
      "path",
      {
        d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
        key: "r6nss1"
      }
    ]
  ],
  aliases: ["home"]
};
__iconData28.node;
var House = createLucideIcon(__iconData28);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/info.mjs
var __iconData29 = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
__iconData29.node;
var Info = createLucideIcon(__iconData29);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/layout-grid.mjs
var __iconData30 = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
__iconData30.node;
var LayoutGrid = createLucideIcon(__iconData30);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/link.mjs
var __iconData31 = {
  name: "link",
  size: 24,
  node: [
    ["path", { d: "m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13", key: "ql50fw" }],
    ["path", { d: "m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11", key: "sxqmtf" }],
    ["path", { d: "m9 15 6-6", key: "1ygkhp" }]
  ]
};
__iconData31.node;
var Link = createLucideIcon(__iconData31);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/list.mjs
var __iconData32 = {
  name: "list",
  size: 24,
  node: [
    ["path", { d: "M3 5h.01", key: "18ugdj" }],
    ["path", { d: "M3 12h.01", key: "nlz23k" }],
    ["path", { d: "M3 19h.01", key: "noohij" }],
    ["path", { d: "M8 5h13", key: "1pao27" }],
    ["path", { d: "M8 12h13", key: "1za7za" }],
    ["path", { d: "M8 19h13", key: "m83p4d" }]
  ]
};
__iconData32.node;
var List = createLucideIcon(__iconData32);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
var __iconData33 = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
__iconData33.node;
var LoaderCircle = createLucideIcon(__iconData33);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/lock-open.mjs
var __iconData34 = {
  name: "lock-open",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
  ],
  aliases: ["unlock"]
};
__iconData34.node;
var LockOpen = createLucideIcon(__iconData34);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/mail.mjs
var __iconData35 = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
__iconData35.node;
var Mail = createLucideIcon(__iconData35);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/maximize-2.mjs
var __iconData36 = {
  name: "maximize-2",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "m21 3-7 7", key: "1l2asr" }],
    ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
    ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
  ]
};
__iconData36.node;
var Maximize2 = createLucideIcon(__iconData36);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/message-square.mjs
var __iconData37 = {
  name: "message-square",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
        key: "18887p"
      }
    ]
  ]
};
__iconData37.node;
var MessageSquare = createLucideIcon(__iconData37);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/mic.mjs
var __iconData38 = {
  name: "mic",
  size: 24,
  node: [
    ["path", { d: "M12 19v3", key: "npa21l" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
    ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
  ]
};
__iconData38.node;
var Mic = createLucideIcon(__iconData38);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/minimize-2.mjs
var __iconData39 = {
  name: "minimize-2",
  size: 24,
  node: [
    ["path", { d: "m14 10 7-7", key: "oa77jy" }],
    ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
    ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
    ["path", { d: "M4 14h6v6", key: "rmj7iw" }]
  ]
};
__iconData39.node;
var Minimize2 = createLucideIcon(__iconData39);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/paperclip.mjs
var __iconData40 = {
  name: "paperclip",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
        key: "1miecu"
      }
    ]
  ]
};
__iconData40.node;
var Paperclip = createLucideIcon(__iconData40);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/play.mjs
var __iconData41 = {
  name: "play",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1"
      }
    ]
  ]
};
__iconData41.node;
var Play = createLucideIcon(__iconData41);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/plug.mjs
var __iconData42 = {
  name: "plug",
  size: 24,
  node: [
    ["path", { d: "M12 22v-5", key: "1ega77" }],
    ["path", { d: "M15 8V2", key: "18g5xt" }],
    [
      "path",
      { d: "M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z", key: "1xoxul" }
    ],
    ["path", { d: "M9 8V2", key: "14iosj" }]
  ]
};
__iconData42.node;
var Plug = createLucideIcon(__iconData42);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/plus.mjs
var __iconData43 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
__iconData43.node;
var Plus = createLucideIcon(__iconData43);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/redo-2.mjs
var __iconData44 = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13", key: "130331" }]
  ]
};
__iconData44.node;
var Redo2 = createLucideIcon(__iconData44);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
var __iconData45 = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
__iconData45.node;
var RefreshCw = createLucideIcon(__iconData45);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/rows-2.mjs
var __iconData46 = {
  name: "rows-2",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 12h18", key: "1i2n21" }]
  ],
  aliases: ["rows"]
};
__iconData46.node;
var Rows2 = createLucideIcon(__iconData46);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/search.mjs
var __iconData47 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
__iconData47.node;
var Search = createLucideIcon(__iconData47);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/send.mjs
var __iconData48 = {
  name: "send",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z",
        key: "16rpl6"
      }
    ],
    ["path", { d: "M20.7 3.3 9.34 14.66", key: "zlf921" }]
  ]
};
__iconData48.node;
var Send = createLucideIcon(__iconData48);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/settings.mjs
var __iconData49 = {
  name: "settings",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
        key: "1i5ecw"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]
};
__iconData49.node;
var Settings = createLucideIcon(__iconData49);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/smartphone.mjs
var __iconData50 = {
  name: "smartphone",
  size: 24,
  node: [
    ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }]
  ]
};
__iconData50.node;
var Smartphone = createLucideIcon(__iconData50);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/square-pen.mjs
var __iconData51 = {
  name: "square-pen",
  size: 24,
  node: [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    [
      "path",
      {
        d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
        key: "ohrbg2"
      }
    ]
  ],
  aliases: ["pen-box", "edit", "pen-square"]
};
__iconData51.node;
var SquarePen = createLucideIcon(__iconData51);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/square.mjs
var __iconData52 = {
  name: "square",
  size: 24,
  node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]
};
__iconData52.node;
var Square = createLucideIcon(__iconData52);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/star.mjs
var __iconData53 = {
  name: "star",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z",
        key: "1ijqcx"
      }
    ]
  ]
};
__iconData53.node;
var Star = createLucideIcon(__iconData53);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/terminal.mjs
var __iconData54 = {
  name: "terminal",
  size: 24,
  node: [
    ["path", { d: "M12 19h8", key: "baeox8" }],
    ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
  ]
};
__iconData54.node;
var Terminal = createLucideIcon(__iconData54);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData55 = {
  name: "trash",
  size: 24,
  node: [
    ["path", { d: "M10 11v6", key: "nco0om" }],
    ["path", { d: "M14 11v6", key: "outv1u" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
  ],
  aliases: ["trash-2"]
};
__iconData55.node;
var Trash = createLucideIcon(__iconData55);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
var __iconData56 = {
  name: "triangle-exclamation-point",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["alert-triangle", "triangle-alert"]
};
__iconData56.node;
var TriangleExclamationPoint = createLucideIcon(__iconData56);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/undo-2.mjs
var __iconData57 = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11", key: "1hiwst" }]
  ]
};
__iconData57.node;
var Undo2 = createLucideIcon(__iconData57);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/user-round.mjs
var __iconData58 = {
  name: "user-round",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
  ],
  aliases: ["user-2"]
};
__iconData58.node;
var UserRound = createLucideIcon(__iconData58);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/workflow.mjs
var __iconData59 = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
__iconData59.node;
var Workflow = createLucideIcon(__iconData59);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/x.mjs
var __iconData60 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
__iconData60.node;
var X = createLucideIcon(__iconData60);

// node_modules/.pnpm/lucide-react@1.89.0_@types+react@19.2.18_react@19.1.0/node_modules/lucide-react/dist/esm/icons/zap.mjs
var __iconData61 = {
  name: "zap",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z",
        key: "1ozidm"
      }
    ]
  ]
};
__iconData61.node;
var Zap = createLucideIcon(__iconData61);

// src/client/compat/paseo-shim.tsx
var import_react6 = require("react");

// shared/rpc.ts
var import_zod = require("zod");

// shared/core/project.ts
var COMMIT_SHA = /^[0-9a-f]{7,40}$/;
var MAX_PATH_FILTERS = 50;
var MAX_THREAD_IDS = 50;
var MAX_COMMITS = 500;
function parseChangesTarget(value) {
  if (value === void 0 || value === null) return { ok: true, value: { kind: "branch" } };
  const written = typeof value === "string" ? value.trim().toLowerCase() : null;
  if (written === "") return { ok: true, value: { kind: "branch" } };
  if (written === "uncommitted") return { ok: true, value: { kind: "uncommitted" } };
  if (written !== null && COMMIT_SHA.test(written)) return { ok: true, value: { kind: "commit", sha: written } };
  return {
    ok: false,
    error: `Changes target must be omitted, "uncommitted" or a commit sha, not ${JSON.stringify(value)}`
  };
}
var MAX_PULL_REQUEST_TARGET = 500;
var PR_NUMBER = /^#?(\d{1,9})$/;
var PR_REPO_NUMBER = /^([\w.-]+\/[\w.-]+)#(\d{1,9})$/;
var PR_URL = /^https:\/\/([\w.-]+)\/([\w.-]+\/[\w.-]+)\/pull\/(\d{1,9})(?:[/?#].*)?$/i;
function parsePullRequestTarget(value) {
  if (value === void 0 || value === null) return { ok: true, value: { kind: "branch" } };
  if (typeof value === "string" && value.length > MAX_PULL_REQUEST_TARGET) {
    return { ok: false, error: `PullRequest target must be at most ${MAX_PULL_REQUEST_TARGET} characters` };
  }
  const written = typeof value === "number" ? String(value) : typeof value === "string" ? value.trim() : null;
  if (written === "") return { ok: true, value: { kind: "branch" } };
  if (written !== null) {
    const bare = PR_NUMBER.exec(written);
    if (bare) return pullRequestNumber(Number(bare[1]), null, value);
    const scoped = PR_REPO_NUMBER.exec(written);
    if (scoped) return pullRequestNumber(Number(scoped[2]), scoped[1], value);
    const url = PR_URL.exec(written);
    if (url) return pullRequestNumber(Number(url[3]), `${url[1].toLowerCase()}/${url[2]}`, value);
  }
  return pullRequestTargetError(value);
}
function pullRequestNumber(number, repo, value) {
  if (number < 1) return pullRequestTargetError(value);
  return { ok: true, value: { kind: "number", number, repo } };
}
function pullRequestTargetError(value) {
  return {
    ok: false,
    error: `PullRequest target must be omitted, a number, "owner/repo#12" or a pull request URL, not ${JSON.stringify(value)}`
  };
}
function parsePathFilter(value) {
  if (value === void 0 || value === null) return { ok: true, value: null };
  if (!Array.isArray(value)) return { ok: false, error: "Changes paths must be a list of paths" };
  if (value.length > MAX_PATH_FILTERS) return { ok: false, error: `Changes takes at most ${MAX_PATH_FILTERS} paths` };
  const paths = [];
  for (const item of value) {
    if (typeof item !== "string") return { ok: false, error: "Changes paths must be strings" };
    const path = item.trim().replace(/^(?:\.\/)+/, "").replace(/\/+$/, "");
    if (path === "" || path === ".") return { ok: false, error: `"${item}" is not a path in the repository` };
    if (!paths.includes(path)) paths.push(path);
  }
  return { ok: true, value: paths.length === 0 ? null : paths };
}
function parseCommitLimit(value) {
  if (value === void 0 || value === null) return { ok: true, value: null };
  if (typeof value !== "number" || !Number.isFinite(value) || value < 1) {
    return { ok: false, error: "Commits limit must be a number from 1" };
  }
  return { ok: true, value: Math.min(MAX_COMMITS, Math.floor(value)) };
}
function parseThreadIds(value) {
  if (value === void 0 || value === null) return { ok: true, value: null };
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    return { ok: false, error: "Threads ids must be a list of thread ids" };
  }
  const ids = [...new Set(value.map((id) => id.trim()).filter((id) => id !== ""))];
  if (ids.length > MAX_THREAD_IDS) return { ok: false, error: `Threads takes at most ${MAX_THREAD_IDS} ids` };
  return { ok: true, value: ids };
}
function scopeLabel(scope) {
  switch (scope.kind) {
    case "branch": {
      const name2 = scope.branch ?? (scope.head === null ? "HEAD" : `detached ${scope.head}`);
      return scope.onBase ? `${name2}, uncommitted` : `${name2} vs ${scope.base}, incl. uncommitted`;
    }
    case "uncommitted":
      return scope.unborn ? "uncommitted, no commits yet" : "uncommitted";
    case "commit":
      return `commit ${scope.sha.slice(0, 7)}`;
  }
}
function changeTotals(files) {
  let additions = 0;
  let deletions = 0;
  for (const file of files) {
    additions += file.additions;
    deletions += file.deletions;
  }
  return { files: files.length, additions, deletions };
}
function threadStatusLabel(thread) {
  if (thread.needsInput) return "Needs input";
  switch (thread.status) {
    case "active":
      return "Running";
    case "error":
      return "Failed";
    case "idle":
      return thread.archived ? "Archived" : "Idle";
    case "pending":
      return "Queued";
    case "provisioning":
      return "Preparing";
    case "starting":
      return "Starting";
    case "stopping":
      return "Stopping";
    case "waiting-for-host":
      return "Waiting for machine";
  }
}
function checkCounts(checks) {
  return [
    checks.failed > 0 ? `${checks.failed} failed` : "",
    checks.passed > 0 ? `${checks.passed} passed` : "",
    checks.pending > 0 ? `${checks.pending} running` : ""
  ].filter((part) => part !== "").join(" \xB7 ");
}
var MINUTE = 6e4;
var HOUR = 60 * MINUTE;
var DAY = 24 * HOUR;
var SHORT_DATE = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
var LONG_DATE = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

// shared/rpc.ts
function defineRpc(def) {
  return def;
}
var MAX_TILE_ZOOM = 19;
var foundImageSchema = import_zod.z.object({
  url: import_zod.z.string(),
  width: import_zod.z.number(),
  height: import_zod.z.number(),
  title: import_zod.z.string(),
  creator: import_zod.z.string(),
  license: import_zod.z.string(),
  licenseUrl: import_zod.z.string().nullable(),
  sourceUrl: import_zod.z.string()
});
var locatedSchema = import_zod.z.object({
  lat: import_zod.z.number().min(-90).max(90),
  lng: import_zod.z.number().min(-180).max(180)
});
var filePath = import_zod.z.string().min(1).max(1024);
var agentIdSchema = import_zod.z.string().min(1).max(128);
var blockKeySchema = import_zod.z.string().min(1).max(512).nullable();
var loadedDataSchema = import_zod.z.discriminatedUnion("ok", [
  import_zod.z.object({ ok: import_zod.z.literal(true), value: import_zod.z.custom() }),
  import_zod.z.object({ ok: import_zod.z.literal(false), error: import_zod.z.string() })
]);
var loadedImageSchema = import_zod.z.discriminatedUnion("ok", [
  import_zod.z.object({ ok: import_zod.z.literal(true), dataUrl: import_zod.z.string() }),
  import_zod.z.object({ ok: import_zod.z.literal(false), error: import_zod.z.string(), off: import_zod.z.boolean().optional() })
]);
var webFailureSchema = import_zod.z.object({
  ok: import_zod.z.literal(false),
  error: import_zod.z.string(),
  off: import_zod.z.boolean().optional()
});
var webImageSchema = import_zod.z.discriminatedUnion("ok", [
  import_zod.z.object({ ok: import_zod.z.literal(true), dataUrl: import_zod.z.string() }),
  webFailureSchema
]);
var loadDataRpc = defineRpc({
  name: "genui.load_data",
  input: import_zod.z.object({ agentId: agentIdSchema, path: filePath, raw: import_zod.z.boolean().optional() }),
  output: loadedDataSchema
});
var loadImageRpc = defineRpc({
  name: "genui.load_image",
  input: import_zod.z.object({ agentId: agentIdSchema, path: filePath }),
  output: loadedImageSchema
});
var loadAudioRpc = defineRpc({
  name: "genui.load_audio",
  input: import_zod.z.object({ agentId: agentIdSchema, path: filePath }),
  output: loadedImageSchema
});
var renderMarkdownRpc = defineRpc({
  name: "genui.render_markdown",
  input: import_zod.z.object({ agentId: agentIdSchema, text: import_zod.z.string() }),
  output: import_zod.z.object({ markdown: import_zod.z.string() })
});
var checkUiRpc = defineRpc({
  name: "genui.check_ui",
  input: import_zod.z.object({ agentId: agentIdSchema, spec: import_zod.z.string().min(1).max(2e4) }),
  output: import_zod.z.object({ ok: import_zod.z.boolean(), report: import_zod.z.string() })
});
var uiExamplesRpc = defineRpc({
  name: "genui.ui_examples",
  input: import_zod.z.object({ components: import_zod.z.array(import_zod.z.string().min(1).max(40)).min(1).max(6) }),
  output: import_zod.z.object({ ok: import_zod.z.boolean(), text: import_zod.z.string() })
});
var galleryListRpc = defineRpc({
  name: "genui.gallery_list",
  input: import_zod.z.object({}),
  output: import_zod.z.object({ names: import_zod.z.array(import_zod.z.string()) })
});
var galleryGetRpc = defineRpc({
  name: "genui.gallery_get",
  input: import_zod.z.object({ name: import_zod.z.string().min(1).max(200) }),
  output: import_zod.z.object({ source: import_zod.z.string() })
});
var galleryDataRpc = defineRpc({
  name: "genui.gallery_data",
  input: import_zod.z.object({ path: filePath, raw: import_zod.z.boolean().optional() }),
  output: loadedDataSchema
});
var galleryImageRpc = defineRpc({
  name: "genui.gallery_image",
  input: import_zod.z.object({ path: filePath }),
  output: loadedImageSchema
});
var galleryAudioRpc = defineRpc({
  name: "genui.gallery_audio",
  input: import_zod.z.object({ path: filePath }),
  output: loadedImageSchema
});
var sketchFontRpc = defineRpc({
  name: "genui.sketch_font",
  input: import_zod.z.object({}),
  output: import_zod.z.object({ dataUrl: import_zod.z.string() })
});
var webImageRpc = defineRpc({
  name: "genui.web_image",
  input: import_zod.z.object({ url: import_zod.z.string().min(1).max(2048) }),
  output: webImageSchema
});
var webSearchRpc = defineRpc({
  name: "genui.web_search",
  input: import_zod.z.object({ query: import_zod.z.string().min(1).max(200) }),
  output: import_zod.z.discriminatedUnion("ok", [
    import_zod.z.object({ ok: import_zod.z.literal(true), image: foundImageSchema }),
    webFailureSchema
  ])
});
var webGeocodeRpc = defineRpc({
  name: "genui.web_geocode",
  input: import_zod.z.object({ name: import_zod.z.string().min(1).max(200), near: locatedSchema.nullable() }),
  output: import_zod.z.discriminatedUnion("ok", [
    locatedSchema.extend({ ok: import_zod.z.literal(true) }),
    webFailureSchema
  ])
});
var webTileRpc = defineRpc({
  name: "genui.web_tile",
  input: import_zod.z.object({
    z: import_zod.z.number().int().min(0).max(MAX_TILE_ZOOM),
    x: import_zod.z.number().int().min(0),
    y: import_zod.z.number().int().min(0)
  }),
  output: webImageSchema
});
var projectChangesRpc = defineRpc({
  name: "genui.project_changes",
  input: import_zod.z.object({
    agentId: agentIdSchema,
    target: import_zod.z.string().max(64).nullable(),
    paths: import_zod.z.array(import_zod.z.string().max(1024)).max(MAX_PATH_FILTERS).nullable(),
    blockKey: blockKeySchema,
    refresh: import_zod.z.boolean()
  }),
  output: import_zod.z.custom()
});
var projectPatchesRpc = defineRpc({
  name: "genui.project_patches",
  input: import_zod.z.object({
    agentId: agentIdSchema,
    target: import_zod.z.string().max(64).nullable(),
    paths: import_zod.z.array(filePath).min(1).max(25)
  }),
  output: import_zod.z.custom()
});
var projectCommitsRpc = defineRpc({
  name: "genui.project_commits",
  input: import_zod.z.object({
    agentId: agentIdSchema,
    blockKey: blockKeySchema,
    refresh: import_zod.z.boolean()
  }),
  output: import_zod.z.custom()
});
var projectPullRequestRpc = defineRpc({
  name: "genui.project_pull_request",
  input: import_zod.z.object({ agentId: agentIdSchema, target: import_zod.z.string().max(MAX_PULL_REQUEST_TARGET).nullish() }),
  output: import_zod.z.custom()
});
var projectThreadsRpc = defineRpc({
  name: "genui.project_threads",
  input: import_zod.z.object({
    agentId: agentIdSchema,
    ids: import_zod.z.array(import_zod.z.string().max(128)).max(MAX_THREAD_IDS).nullable()
  }),
  output: import_zod.z.custom()
});
var projectEnvironmentsRpc = defineRpc({
  name: "genui.project_environments",
  input: import_zod.z.object({ agentId: agentIdSchema }),
  output: import_zod.z.custom()
});
var projectEnvironmentRpc = defineRpc({
  name: "genui.project_environment",
  input: import_zod.z.object({ agentId: agentIdSchema, environmentId: import_zod.z.string().min(1).max(128) }),
  output: import_zod.z.custom()
});
var appendDemoRpc = defineRpc({
  name: "genui.append_demo",
  input: import_zod.z.object({
    agentId: agentIdSchema,
    component: import_zod.z.string().max(80).optional()
  }),
  output: import_zod.z.object({ appended: import_zod.z.boolean(), name: import_zod.z.string() })
});
var settingsGetRpc = defineRpc({
  name: "genui.settings_get",
  input: import_zod.z.object({}),
  output: import_zod.z.object({
    autoInstructions: import_zod.z.boolean(),
    autoRepair: import_zod.z.boolean(),
    webLookups: import_zod.z.boolean(),
    extraFolders: import_zod.z.string(),
    sidebarItem: import_zod.z.boolean()
  })
});
var settingsSaveRpc = defineRpc({
  name: "genui.settings_save",
  input: import_zod.z.object({
    autoInstructions: import_zod.z.boolean().optional(),
    autoRepair: import_zod.z.boolean().optional(),
    webLookups: import_zod.z.boolean().optional(),
    extraFolders: import_zod.z.string().optional(),
    sidebarItem: import_zod.z.boolean().optional()
  }),
  output: import_zod.z.object({
    autoInstructions: import_zod.z.boolean(),
    autoRepair: import_zod.z.boolean(),
    webLookups: import_zod.z.boolean(),
    extraFolders: import_zod.z.string(),
    sidebarItem: import_zod.z.boolean()
  })
});
var genuiBlockDataSchema = import_zod.z.object({
  language: import_zod.z.enum(["ui", "app"]),
  code: import_zod.z.string(),
  complete: import_zod.z.boolean(),
  fenceIndex: import_zod.z.number(),
  messageId: import_zod.z.string().optional()
});
var genuiTextDataSchema = import_zod.z.object({
  text: import_zod.z.string(),
  phase: import_zod.z.enum(["streaming", "complete"]).optional()
});

// shared/settings.ts
var import_zod2 = require("zod");
var genuiSettingsSchema = import_zod2.z.object({
  autoInstructions: import_zod2.z.boolean().default(true),
  autoRepair: import_zod2.z.boolean().default(true),
  webLookups: import_zod2.z.boolean().default(true),
  extraFolders: import_zod2.z.string().default(""),
  sidebarItem: import_zod2.z.boolean().default(true)
});
var DEFAULT_GENUI_SETTINGS = {
  autoInstructions: true,
  autoRepair: true,
  webLookups: true,
  extraFolders: "",
  sidebarItem: true
};
var genuiSettings = {
  schema: genuiSettingsSchema,
  defaults: DEFAULT_GENUI_SETTINGS
};

// src/client/compat/rpc-client.ts
var RPC_TIMEOUT_MS = 3e4;
var SLOW_CHANNEL_LIMIT = 2;
var FAST_CHANNEL_LIMIT = 4;
function abortError(message = "the request was cancelled") {
  const error = new Error(message);
  error.name = "AbortError";
  return error;
}
function createLimiter(max) {
  const limit = Math.max(1, Math.floor(max));
  let active = 0;
  const queue = [];
  const pump = () => {
    while (active < limit && queue.length > 0) {
      const begin = queue.shift();
      if (begin === void 0) break;
      active += 1;
      begin();
    }
  };
  const run = (task, signal) => new Promise((resolve, reject) => {
    if (signal?.aborted === true) {
      reject(abortError());
      return;
    }
    const controller = new AbortController();
    let settled = false;
    let holdsSlot = false;
    let listener = null;
    const finish3 = (apply2) => {
      if (settled) return;
      settled = true;
      if (listener !== null) signal?.removeEventListener("abort", listener);
      if (holdsSlot) {
        holdsSlot = false;
        active -= 1;
      }
      apply2();
      pump();
    };
    const begin = () => {
      holdsSlot = true;
      if (listener !== null) {
        signal?.removeEventListener("abort", listener);
        listener = null;
      }
      if (signal?.aborted === true) {
        finish3(() => reject(abortError()));
        return;
      }
      if (signal !== void 0) {
        listener = () => controller.abort();
        signal.addEventListener("abort", listener, { once: true });
      }
      void Promise.resolve().then(() => task(controller.signal)).then(
        (value) => finish3(() => resolve(value)),
        (cause) => finish3(() => reject(cause))
      );
    };
    if (signal !== void 0) {
      listener = () => {
        const index = queue.indexOf(begin);
        if (index >= 0) queue.splice(index, 1);
        finish3(() => reject(abortError()));
      };
      signal.addEventListener("abort", listener, { once: true });
    }
    queue.push(begin);
    pump();
  });
  return {
    limit,
    get active() {
      return active;
    },
    get waiting() {
      return queue.length;
    },
    run
  };
}
var slowLimiter = createLimiter(SLOW_CHANNEL_LIMIT);
var fastLimiter = createLimiter(FAST_CHANNEL_LIMIT);
function rpcChannel(method) {
  return method.startsWith("genui.web_") ? "slow" : "fast";
}
function channelLimiter(method) {
  return rpcChannel(method) === "slow" ? slowLimiter : fastLimiter;
}
function apiUrl(p) {
  try {
    const loc = typeof window !== "undefined" && window.location?.href ? window.location.href : "http://localhost/";
    const page = new URL(loc);
    const modSrc = typeof __GENUI_MODULE_URL__ !== "undefined" && __GENUI_MODULE_URL__ ? __GENUI_MODULE_URL__ : page.href;
    const moduleUrl = new URL(modSrc, page);
    let base;
    const marker = moduleUrl.pathname.indexOf("/plugins/");
    if (moduleUrl.origin === page.origin && marker >= 0) {
      base = new URL(moduleUrl.pathname.slice(0, marker + 1), page);
    } else {
      const declared = typeof document !== "undefined" ? document.baseURI : void 0;
      const candidate = declared ? new URL(declared, page) : null;
      base = candidate && candidate.origin === page.origin ? candidate : page;
      base = new URL(base.href);
      if (!base.pathname.endsWith("/")) base.pathname += "/";
    }
    base.search = "";
    base.hash = "";
    if (!p.startsWith("/") || p.startsWith("//")) return p;
    return new URL(p.slice(1), base).toString();
  } catch {
    return p;
  }
}
function forwardAbort(from, to) {
  if (from === void 0) return () => void 0;
  if (from.aborted) {
    to.abort();
    return () => void 0;
  }
  const forward = () => to.abort();
  from.addEventListener("abort", forward, { once: true });
  return () => from.removeEventListener("abort", forward);
}
async function callGenUiRpc(method, input, options) {
  const outer = options?.signal;
  if (outer?.aborted === true) throw abortError();
  const limiter = channelLimiter(method);
  return limiter.run(async (slotSignal) => {
    const controller = new AbortController();
    const unlinkOuter = forwardAbort(outer, controller);
    const unlinkSlot = forwardAbort(slotSignal, controller);
    const timer = setTimeout(() => controller.abort(), RPC_TIMEOUT_MS);
    try {
      const response = await fetch(apiUrl("/genui/api"), {
        method: "POST",
        cache: "no-store",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ method, input }),
        signal: controller.signal
      });
      const text4 = await response.text().catch(() => "");
      let parsed = null;
      if (text4) {
        try {
          parsed = JSON.parse(text4);
        } catch {
          parsed = null;
        }
      }
      if (!response.ok || !parsed || parsed.ok !== true) {
        const message = parsed?.error || (text4 && text4.length < 240 ? text4 : "") || `RPC ${method} failed with HTTP ${response.status}`;
        throw new Error(message);
      }
      return parsed.data;
    } finally {
      clearTimeout(timer);
      unlinkOuter();
      unlinkSlot();
    }
  }, outer);
}

// src/client/compat/rn-web.tsx
var import_react5 = require("react");
var import_react_dom = require("react-dom");

// src/client/compat/theme.ts
var import_react4 = require("react");
var LIGHT_PALETTE = {
  surface0: "#ffffff",
  surface1: "#fafafa",
  surface2: "#f4f4f5",
  border: "#e4e4e7",
  foreground: "#1a1a1e",
  foregroundMuted: "#71717a",
  accent: "#20744A",
  accentForeground: "#ffffff",
  statusSuccess: "#3e704a",
  statusWarning: "#7b5d39",
  statusDanger: "#9d433b"
};
var DARK_PALETTE = {
  surface0: "#181B1A",
  surface1: "#1E2120",
  surface2: "#272A29",
  border: "#2F3534",
  foreground: "#fafafa",
  foregroundMuted: "#A1A5A4",
  accent: "#239956",
  accentForeground: "#ffffff",
  statusSuccess: "#6cb17b",
  statusWarning: "#c09664",
  statusDanger: "#d8847b"
};
function parseCssColorRgb(value) {
  const s = value.trim();
  const hex = /^#([0-9a-f]{3,8})$/i.exec(s);
  if (hex) {
    const raw = hex[1];
    if (raw.length === 3 || raw.length === 4) {
      return [
        parseInt(raw[0] + raw[0], 16),
        parseInt(raw[1] + raw[1], 16),
        parseInt(raw[2] + raw[2], 16)
      ];
    }
    if (raw.length === 6 || raw.length === 8) {
      return [
        parseInt(raw.slice(0, 2), 16),
        parseInt(raw.slice(2, 4), 16),
        parseInt(raw.slice(4, 6), 16)
      ];
    }
  }
  const rgb = /^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)/i.exec(s);
  if (rgb) {
    return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  }
  return null;
}
function isDarkColor(color) {
  const rgb = parseCssColorRgb(color);
  if (!rgb) return null;
  const luminance = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  return luminance < 0.5;
}
function detectDarkMode() {
  if (typeof document !== "undefined") {
    const elements = [document.documentElement, document.body].filter(
      (el) => Boolean(el)
    );
    if (document.body?.hasAttribute("data-ds-dark-theme")) return true;
    const darkSignal = (el) => {
      if (el.hasAttribute("data-ds-dark-theme")) return true;
      const dataTheme = el.getAttribute("data-theme")?.toLowerCase() ?? "";
      if (dataTheme.includes("dark")) return true;
      const cls = (el.getAttribute("class") ?? "").toLowerCase();
      return /(^|\s)dark(-|\s|$)/.test(cls);
    };
    const lightSignal = (el) => {
      const dataTheme = el.getAttribute("data-theme")?.toLowerCase() ?? "";
      if (dataTheme.includes("light")) return true;
      const cls = (el.getAttribute("class") ?? "").toLowerCase();
      return /(^|\s)light(-|\s|$)/.test(cls);
    };
    if (elements.some(darkSignal)) return true;
    if (elements.some(lightSignal)) return false;
    if (typeof getComputedStyle === "function" && document.body) {
      const styles2 = getComputedStyle(document.body);
      const bg = styles2.getPropertyValue("--dsw-alias-bg-base").trim() || styles2.backgroundColor.trim();
      const dark = isDarkColor(bg);
      if (dark !== null) return dark;
    }
  }
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  return false;
}
function resolveDshTheme() {
  if (typeof document === "undefined") {
    return { mode: "light", colors: LIGHT_PALETTE };
  }
  const mode = detectDarkMode() ? "dark" : "light";
  const fallback = mode === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
  if (typeof getComputedStyle !== "function" || !document.body) {
    return { mode, colors: fallback };
  }
  try {
    const styles2 = getComputedStyle(document.body);
    return { mode, colors: withDshTokens(mode, (name2) => styles2.getPropertyValue(name2)) };
  } catch {
    return { mode, colors: fallback };
  }
}
function withDshTokens(mode, read) {
  const base = mode === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
  const pick2 = (name2, fallback) => {
    const value = read(name2).trim();
    return value === "" ? fallback : value;
  };
  return {
    surface0: pick2("--dsw-alias-bg-base", base.surface0),
    surface1: pick2("--dsw-alias-bg-layer-1", base.surface1),
    surface2: mode === "dark" ? pick2("--dsw-alias-bg-layer-2", base.surface2) : pick2("--dsw-alias-card-fill", base.surface2),
    border: pick2("--dsw-alias-border-l2", base.border),
    foreground: pick2("--dsw-alias-label-primary", base.foreground),
    foregroundMuted: pick2("--dsw-alias-label-secondary", base.foregroundMuted),
    accent: pick2("--dsw-alias-button-primary-fill", base.accent),
    accentForeground: pick2("--dsw-alias-label-primary-foreground", base.accentForeground),
    statusSuccess: base.statusSuccess,
    statusWarning: base.statusWarning,
    statusDanger: base.statusDanger
  };
}
function useDshTheme() {
  const [theme, setTheme] = (0, import_react4.useState)(() => resolveDshTheme());
  (0, import_react4.useEffect)(() => {
    if (typeof document === "undefined") return;
    const refresh = () => setTheme(resolveDshTheme());
    refresh();
    const observer = new MutationObserver(() => {
      refresh();
    });
    const filter = ["class", "data-theme", "data-ds-dark-theme", "style"];
    observer.observe(document.documentElement, { attributes: true, attributeFilter: filter });
    if (document.body) {
      observer.observe(document.body, { attributes: true, attributeFilter: filter });
    }
    const mq = typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    mq?.addEventListener?.("change", refresh);
    return () => {
      observer.disconnect();
      mq?.removeEventListener?.("change", refresh);
    };
  }, []);
  return theme;
}

// src/client/compat/rn-web.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var Platform = {
  OS: "web",
  select(spec) {
    return "web" in spec ? spec.web : spec.default;
  }
};
function flattenStyle(input) {
  if (!input) return {};
  if (!Array.isArray(input)) return input;
  const out = {};
  for (const item of input) {
    if (!item) continue;
    Object.assign(out, Array.isArray(item) ? flattenStyle(item) : item);
  }
  return out;
}
var BORDER_SIDES = ["Top", "Right", "Bottom", "Left"];
var MONOSPACE_STACK = 'var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace)';
function transformArrayToCss(value) {
  const parts = [];
  const length = (raw, unit) => {
    if (typeof raw === "number" && Number.isFinite(raw)) return `${raw}${unit}`;
    if (typeof raw === "string" && /^-?\d*\.?\d+[a-z%]*$/i.test(raw.trim())) return raw.trim();
    return null;
  };
  const amount = (raw) => typeof raw === "number" && Number.isFinite(raw) ? String(raw) : null;
  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;
    for (const [op, raw] of Object.entries(entry)) {
      switch (op) {
        case "rotate":
        case "rotateX":
        case "rotateY":
        case "rotateZ":
        case "skewX":
        case "skewY": {
          const v = length(raw, "deg");
          if (v) parts.push(`${op}(${v})`);
          break;
        }
        case "scale":
        case "scaleX":
        case "scaleY":
        case "scaleZ": {
          const v = amount(raw);
          if (v) parts.push(`${op}(${v})`);
          break;
        }
        case "translateX":
        case "translateY":
        case "translateZ": {
          const v = length(raw, "px");
          if (v) parts.push(`${op}(${v})`);
          break;
        }
        case "translate": {
          const v = length(raw, "px");
          if (v) parts.push(`translate(${v}, ${v})`);
          break;
        }
        case "perspective": {
          const v = length(raw, "px");
          if (v) parts.push(`perspective(${v})`);
          break;
        }
        default:
          break;
      }
    }
  }
  return parts.length > 0 ? parts.join(" ") : void 0;
}
function toCssStyle(input, defaults) {
  const flat = flattenStyle(input);
  const css = defaults ? { ...defaults } : {};
  let widthAll;
  let colorAll;
  let borderStyle;
  const widths = {};
  const colors = {};
  for (const [key, value] of Object.entries(flat)) {
    if (value === void 0 || value === null) continue;
    switch (key) {
      case "paddingHorizontal":
        css.paddingLeft = value;
        css.paddingRight = value;
        break;
      case "paddingVertical":
        css.paddingTop = value;
        css.paddingBottom = value;
        break;
      case "marginHorizontal":
        css.marginLeft = value;
        css.marginRight = value;
        break;
      case "marginVertical":
        css.marginTop = value;
        css.marginBottom = value;
        break;
      case "paddingStart":
        css.paddingInlineStart = value;
        break;
      case "paddingEnd":
        css.paddingInlineEnd = value;
        break;
      case "marginStart":
        css.marginInlineStart = value;
        break;
      case "marginEnd":
        css.marginInlineEnd = value;
        break;
      case "borderWidth":
        widthAll = value;
        break;
      case "borderTopWidth":
      case "borderRightWidth":
      case "borderBottomWidth":
      case "borderLeftWidth":
        widths[key.slice(6, -5)] = value;
        break;
      case "borderStartWidth":
        widths.Left = value;
        break;
      case "borderEndWidth":
        widths.Right = value;
        break;
      case "borderColor":
        colorAll = value;
        break;
      case "borderTopColor":
      case "borderRightColor":
      case "borderBottomColor":
      case "borderLeftColor":
        colors[key.slice(6, -5)] = value;
        break;
      case "borderStyle":
        borderStyle = value;
        break;
      case "fontFamily":
        css.fontFamily = value === "monospace" ? MONOSPACE_STACK : value;
        break;
      case "textDecorationLine":
        css.textDecorationLine = value;
        if (typeof value === "string" && value.includes("underline")) {
          css.textUnderlineOffset = "2px";
        }
        break;
      case "transform":
        css.transform = Array.isArray(value) ? transformArrayToCss(value) : value;
        break;
      case "lineHeight":
        css.lineHeight = typeof value === "number" ? `${value}px` : value;
        break;
      case "flex":
        if (typeof value === "number") {
          css.flexGrow = value > 0 ? value : 0;
          css.flexShrink = value > 0 ? 1 : 0;
          css.flexBasis = value > 0 ? "0%" : "auto";
        } else {
          css.flex = value;
        }
        break;
      case "tintColor":
      case "elevation":
      case "shadowColor":
      case "shadowOffset":
      case "shadowOpacity":
      case "shadowRadius":
        break;
      default:
        css[key] = value;
        break;
    }
  }
  delete css.borderWidth;
  delete css.borderColor;
  const declaredWidths = [widthAll, ...Object.values(widths)].filter((w) => w !== void 0 && w !== null);
  const visible = declaredWidths.some((w) => Number(w) > 0);
  if (visible) {
    const baseWidth = widthAll ?? 0;
    const baseColor = colorAll ?? "transparent";
    for (const side of BORDER_SIDES) {
      css[`border${side}Width`] = widths[side] !== void 0 ? widths[side] : baseWidth;
      css[`border${side}Color`] = colors[side] !== void 0 ? colors[side] : baseColor;
    }
    css.borderStyle = borderStyle ?? "solid";
  } else if (declaredWidths.length > 0) {
    const baseColor = colorAll ?? "transparent";
    for (const side of BORDER_SIDES) {
      css[`border${side}Width`] = widths[side] !== void 0 ? widths[side] : 0;
      css[`border${side}Color`] = colors[side] !== void 0 ? colors[side] : baseColor;
    }
    if (borderStyle !== void 0) css.borderStyle = borderStyle;
  }
  return css;
}
var absoluteFillObject = {
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0
};
var StyleSheet = {
  hairlineWidth: 1,
  absoluteFill: absoluteFillObject,
  absoluteFillObject,
  create(styles2) {
    return styles2;
  },
  flatten: flattenStyle
};
var View = (0, import_react5.forwardRef)(function View2({
  style,
  testID,
  onLayout,
  pointerEvents,
  accessible: _accessible,
  accessibilityLabel,
  accessibilityRole,
  children: children3,
  ...rest
}, forwardedRef) {
  const innerRef = (0, import_react5.useRef)(null);
  const setRef = (0, import_react5.useCallback)(
    (node) => {
      innerRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );
  const onLayoutRef = (0, import_react5.useRef)(onLayout);
  onLayoutRef.current = onLayout;
  (0, import_react5.useEffect)(() => {
    const el = innerRef.current;
    if (!el || !onLayoutRef.current) return;
    const emit = () => {
      const rect = el.getBoundingClientRect();
      onLayoutRef.current?.({
        nativeEvent: {
          layout: {
            x: el.offsetLeft,
            y: el.offsetTop,
            width: rect.width,
            height: rect.height
          }
        }
      });
    };
    emit();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(emit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [Boolean(onLayout)]);
  const baseCss = {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    boxSizing: "border-box",
    position: "relative",
    minWidth: 0,
    minHeight: 0,
    ...pointerEvents ? { pointerEvents: pointerEvents === "box-none" ? "none" : pointerEvents === "box-only" ? "auto" : pointerEvents } : {}
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      ref: setRef,
      "data-testid": testID,
      "aria-label": accessibilityLabel,
      role: accessibilityRole,
      style: toCssStyle(style, baseCss),
      ...rest,
      children: children3
    }
  );
});
var SafeAreaView = View;
function Text({
  style,
  numberOfLines,
  ellipsizeMode: _ellipsizeMode,
  selectable,
  onPress,
  accessibilityRole,
  accessibilityLabel,
  children: children3,
  ...rest
}) {
  const clampStyle = numberOfLines === 1 ? { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } : typeof numberOfLines === "number" && numberOfLines > 1 ? {
    overflow: "hidden",
    display: "-webkit-box",
    WebkitLineClamp: numberOfLines,
    WebkitBoxOrient: "vertical"
  } : {};
  const css = toCssStyle(style, {
    boxSizing: "border-box",
    margin: 0,
    padding: 0,
    whiteSpace: numberOfLines === 1 ? "nowrap" : "pre-wrap",
    overflowWrap: "anywhere",
    userSelect: selectable === false ? "none" : "text",
    cursor: onPress ? "pointer" : void 0,
    WebkitFontSmoothing: "antialiased",
    MozOsxFontSmoothing: "grayscale",
    ...clampStyle
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "span",
    {
      role: accessibilityRole,
      "aria-label": accessibilityLabel,
      onClick: onPress ? () => onPress() : void 0,
      style: css,
      ...rest,
      children: children3
    }
  );
}
function Pressable({
  style,
  disabled = false,
  onPress,
  onLongPress,
  onHoverIn,
  onHoverOut,
  accessibilityRole = "button",
  accessibilityLabel,
  accessibilityState,
  hitSlop: _hitSlop,
  testID,
  children: children3,
  ...rest
}) {
  const [pressed, setPressed] = (0, import_react5.useState)(false);
  const [hovered, setHovered] = (0, import_react5.useState)(false);
  const isDisabled = disabled || Boolean(accessibilityState?.disabled);
  const resolvedStyle = typeof style === "function" ? style({ pressed, hovered }) : style;
  const resolvedChildren = typeof children3 === "function" ? children3({ pressed, hovered }) : children3;
  const css = toCssStyle(resolvedStyle, {
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    cursor: isDisabled ? "default" : "pointer",
    userSelect: "none",
    transition: "background-color 120ms ease, border-color 120ms ease, opacity 120ms ease"
  });
  if (!isDisabled && hovered && typeof style !== "function" && css.opacity === void 0) {
    css.opacity = 0.92;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      role: accessibilityRole,
      "aria-label": accessibilityLabel,
      "aria-disabled": isDisabled || void 0,
      "aria-checked": accessibilityState?.checked,
      "aria-selected": accessibilityState?.selected,
      "data-testid": testID,
      tabIndex: isDisabled ? -1 : 0,
      onClick: (e) => {
        if (isDisabled) return;
        onPress?.(e);
      },
      onContextMenu: onLongPress ? (e) => {
        if (isDisabled) return;
        e.preventDefault();
        onLongPress(e);
      } : void 0,
      onKeyDown: (e) => {
        if (isDisabled) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPress?.(e);
        }
      },
      onMouseDown: () => {
        if (!isDisabled) setPressed(true);
      },
      onMouseUp: () => setPressed(false),
      onMouseEnter: () => {
        setHovered(true);
        onHoverIn?.();
      },
      onMouseLeave: () => {
        setPressed(false);
        setHovered(false);
        onHoverOut?.();
      },
      style: css,
      ...rest,
      children: resolvedChildren
    }
  );
}
var ScrollView = (0, import_react5.forwardRef)(function ScrollView2({
  style,
  contentContainerStyle,
  horizontal: horizontal2 = false,
  showsHorizontalScrollIndicator: _sh,
  showsVerticalScrollIndicator: _sv,
  onLayout,
  onScroll,
  scrollEventThrottle: _throttle,
  scrollEnabled = true,
  maximumZoomScale: _maxZoom,
  minimumZoomScale: _minZoom,
  centerContent: _centerContent,
  children: children3,
  ...rest
}, forwardedRef) {
  const innerRef = (0, import_react5.useRef)(null);
  const setRef = (0, import_react5.useCallback)(
    (node) => {
      innerRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );
  const onLayoutRef = (0, import_react5.useRef)(onLayout);
  onLayoutRef.current = onLayout;
  (0, import_react5.useEffect)(() => {
    const el = innerRef.current;
    if (!el || !onLayoutRef.current) return;
    const emit = () => {
      const rect = el.getBoundingClientRect();
      onLayoutRef.current?.({
        nativeEvent: {
          layout: {
            x: el.offsetLeft,
            y: el.offsetTop,
            width: rect.width,
            height: rect.height
          }
        }
      });
    };
    emit();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(emit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [Boolean(onLayout)]);
  const outerCss = toCssStyle(style, {
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    overflowX: !scrollEnabled ? "hidden" : horizontal2 ? "auto" : "hidden",
    overflowY: !scrollEnabled ? "hidden" : horizontal2 ? "hidden" : "auto",
    minWidth: 0,
    minHeight: 0
  });
  const handleDomScroll = onScroll ? (e) => {
    const el = e.currentTarget;
    onScroll({
      nativeEvent: {
        contentOffset: { x: el.scrollLeft, y: el.scrollTop },
        contentSize: { width: el.scrollWidth, height: el.scrollHeight },
        layoutMeasurement: { width: el.clientWidth, height: el.clientHeight }
      }
    });
  } : void 0;
  if (contentContainerStyle) {
    const innerCss = toCssStyle(contentContainerStyle, {
      display: "flex",
      flexDirection: horizontal2 ? "row" : "column",
      boxSizing: "border-box"
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: setRef, style: outerCss, onScroll: handleDomScroll, ...rest, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: innerCss, children: children3 }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: setRef, style: outerCss, onScroll: handleDomScroll, ...rest, children: children3 });
});
var OBJECT_FIT = {
  cover: "cover",
  contain: "contain",
  stretch: "fill",
  repeat: "none",
  center: "none"
};
function Image({
  source,
  style,
  resizeMode = "contain",
  accessibilityLabel,
  alt,
  onLoad,
  onError,
  ...rest
}) {
  const src = typeof source === "string" ? source : typeof source === "object" && source ? source.uri : void 0;
  const css = toCssStyle(style, {
    display: "block",
    boxSizing: "border-box",
    objectFit: OBJECT_FIT[resizeMode] ?? "contain"
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "img",
    {
      src,
      alt: alt ?? accessibilityLabel ?? "",
      style: css,
      onLoad: onLoad ? (e) => {
        const img = e.currentTarget;
        onLoad({
          nativeEvent: {
            source: { width: img.naturalWidth, height: img.naturalHeight }
          }
        });
      } : void 0,
      onError: onError ? () => {
        onError({ nativeEvent: { error: "Image failed to load" } });
      } : void 0,
      ...rest
    }
  );
}
Image.getSize = (uri, success, failure) => {
  if (typeof window === "undefined") return;
  const probe = new window.Image();
  probe.onload = () => success(probe.naturalWidth, probe.naturalHeight);
  probe.onerror = (err) => failure?.(err);
  probe.src = uri;
};
function ModalBase({
  visible,
  open,
  title,
  icon,
  transparent = false,
  onRequestClose,
  onOpenChange,
  children: children3
}) {
  const isOpen = visible ?? open ?? false;
  const { colors } = resolveDshTheme();
  const close = (0, import_react5.useCallback)(() => {
    onRequestClose?.();
    onOpenChange?.(false);
  }, [onRequestClose, onOpenChange]);
  (0, import_react5.useEffect)(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);
  if (!isOpen || typeof document === "undefined") return null;
  if (open !== void 0 || title !== void 0) {
    return (0, import_react_dom.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          onClick: (e) => {
            if (e.target === e.currentTarget) close();
          },
          style: {
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
            backgroundColor: "rgba(0, 0, 0, 0.56)"
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              style: {
                width: "100%",
                maxWidth: 720,
                maxHeight: "88vh",
                display: "flex",
                flexDirection: "column",
                borderRadius: 12,
                backgroundColor: colors.surface1,
                border: `1px solid ${colors.border}`,
                color: colors.foreground,
                boxShadow: "0 16px 44px rgba(0, 0, 0, 0.28)",
                overflow: "hidden"
              },
              children: [
                title !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      padding: "12px 16px",
                      borderBottom: `1px solid ${colors.border}`
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600 }, children: [
                        icon,
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "button",
                        {
                          type: "button",
                          "aria-label": "Close",
                          onClick: close,
                          style: {
                            border: "none",
                            background: "transparent",
                            color: colors.foregroundMuted,
                            cursor: "pointer",
                            fontSize: 16,
                            lineHeight: 1,
                            padding: 4
                          },
                          children: "\xD7"
                        }
                      )
                    ]
                  }
                ) : null,
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { padding: 16, overflowY: "auto", flex: 1, display: "flex", flexDirection: "column" }, children: children3 })
              ]
            }
          )
        }
      ),
      document.body
    );
  }
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        style: {
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          backgroundColor: transparent ? "rgba(0, 0, 0, 0.55)" : colors.surface0
        },
        children: children3
      }
    ),
    document.body
  );
}
var Modal = Object.assign(ModalBase, {
  Content({ children: children3 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: children3 });
  }
});
function useWindowDimensions() {
  const read = () => typeof window !== "undefined" ? {
    width: window.innerWidth,
    height: window.innerHeight,
    scale: window.devicePixelRatio || 1,
    fontScale: 1
  } : { width: 1280, height: 800, scale: 1, fontScale: 1 };
  const [dims, setDims] = (0, import_react5.useState)(read);
  (0, import_react5.useEffect)(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setDims(read());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return dims;
}

// src/client/compat/paseo-shim.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var ICON_COMPONENTS = {
  AlertCircle: CircleExclamationPoint,
  AlertTriangle: TriangleExclamationPoint,
  ArchiveRestore: ArchiveArrowUp,
  ArrowReloadHorizontal: RefreshCw,
  ArrowTurnBackward: Undo2,
  ArrowTurnForward: Redo2,
  Beaker,
  BellDot,
  Bot,
  Calendar,
  ChartColumn,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleCheck,
  CircleHelp: CircleQuestionMark,
  CircleQuestion: CircleQuestionMark,
  CircleX,
  Clock,
  Code,
  Columns2,
  Copy,
  Download,
  Edit: SquarePen,
  ExternalLink,
  Eye,
  FileText,
  GitBranch,
  GitMerge,
  GitPullRequest,
  Globe,
  GridView: LayoutGrid,
  Home: House,
  Info,
  LayoutGrid,
  Link,
  List,
  ListView: List,
  Loader2: LoaderCircle,
  Loading: LoaderCircle,
  LockOpen,
  Mail,
  Maximize2,
  MessageSquare,
  Mic,
  Minimize2,
  MoreHorizontal: Ellipsis,
  Paperclip,
  Play,
  Plug,
  Plug02: Plug,
  Plus,
  Redo2,
  RefreshCw,
  Rows2,
  Search,
  Send,
  Sent: Send,
  Settings,
  Smartphone,
  Square,
  SquarePen,
  SquareUnlock02: LockOpen,
  Star,
  Terminal,
  Trash2: Trash,
  Undo2,
  UserRound,
  Workflow,
  X,
  Zap
};
function Icon2({
  name: name2,
  size = 16,
  color = "currentColor",
  strokeWidth = 1.85
}) {
  const Comp = ICON_COMPONENTS[name2] ?? Circle;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Comp, { size, color, strokeWidth, "aria-hidden": "true" });
}
var TEXT_INPUT_CSS_DEFAULTS = {
  boxSizing: "border-box",
  outline: "none",
  backgroundColor: "transparent",
  fontFamily: "inherit",
  fontSize: 13,
  width: "100%",
  borderTopWidth: 0,
  borderRightWidth: 0,
  borderBottomWidth: 0,
  borderLeftWidth: 0,
  borderStyle: "solid",
  borderTopColor: "transparent",
  borderRightColor: "transparent",
  borderBottomColor: "transparent",
  borderLeftColor: "transparent"
};
function TextInput({
  value,
  defaultValue,
  onChangeText,
  placeholder,
  placeholderTextColor,
  multiline = false,
  numberOfLines = 3,
  editable: editable2 = true,
  secureTextEntry = false,
  autoFocus = false,
  onSubmitEditing,
  style,
  accessibilityLabel,
  testID,
  onFocus,
  onBlur
}) {
  const css = toCssStyle(style, TEXT_INPUT_CSS_DEFAULTS);
  if (placeholderTextColor) {
    css.caretColor = css.color;
  }
  if (multiline) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "textarea",
      {
        value,
        defaultValue,
        rows: numberOfLines,
        disabled: !editable2,
        autoFocus,
        placeholder,
        "aria-label": accessibilityLabel,
        "data-testid": testID,
        onChange: (e) => onChangeText?.(e.target.value),
        onFocus,
        onBlur,
        style: { ...css, resize: "vertical" }
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "input",
    {
      type: secureTextEntry ? "password" : "text",
      value,
      defaultValue,
      disabled: !editable2,
      autoFocus,
      placeholder,
      "aria-label": accessibilityLabel,
      "data-testid": testID,
      onChange: (e) => onChangeText?.(e.target.value),
      onFocus,
      onBlur,
      onKeyDown: (e) => {
        if (e.key === "Enter" && onSubmitEditing) {
          onSubmitEditing();
        }
      },
      style: css
    }
  );
}
function useRpc(def) {
  return (0, import_react6.useCallback)(
    (input, options) => callGenUiRpc(def.name, input, options),
    [def.name]
  );
}
var settingsListeners = /* @__PURE__ */ new Set();
function notifyGenUiSettings(settings) {
  for (const listener of settingsListeners) {
    try {
      listener(settings);
    } catch {
    }
  }
}
function subscribeGenUiSettings(listener) {
  settingsListeners.add(listener);
  return () => {
    settingsListeners.delete(listener);
  };
}
async function fetchGenUiSettings() {
  const res = await callGenUiRpc(settingsGetRpc.name, {});
  notifyGenUiSettings(res);
  return res;
}
function useSettings(_def) {
  const [status, setStatus] = (0, import_react6.useState)("loading");
  const [values, setValues] = (0, import_react6.useState)(genuiSettings.defaults);
  const [revision, setRevision] = (0, import_react6.useState)(1);
  const [error, setError] = (0, import_react6.useState)("");
  (0, import_react6.useEffect)(() => {
    let active = true;
    const unsubscribe = subscribeGenUiSettings((next) => {
      if (!active) return;
      setValues(next);
      setStatus("ready");
    });
    void fetchGenUiSettings().then((res) => {
      if (!active) return;
      setValues(res);
      setStatus("ready");
    }).catch((err) => {
      if (!active) return;
      setError(err instanceof Error ? err.message : String(err));
      setStatus("error");
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);
  const save = (0, import_react6.useCallback)(async (next, _rev) => {
    const updated = await callGenUiRpc(
      settingsSaveRpc.name,
      next
    );
    setValues(updated);
    setRevision((r) => r + 1);
    notifyGenUiSettings(updated);
  }, []);
  if (status === "loading") return { status: "loading" };
  if (status === "error") return { status: "error", error };
  return { status: "ready", values, revision, save };
}
async function openExternalUrl(url) {
  try {
    const parsed = new URL(url, typeof window !== "undefined" ? window.location.href : "https://localhost");
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:" && parsed.protocol !== "mailto:") {
      return;
    }
    window.open(parsed.href, "_blank", "noopener,noreferrer");
  } catch {
  }
}
async function copyText(text4) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text4);
      return;
    } catch {
    }
  }
  if (typeof document === "undefined") return;
  const el = document.createElement("textarea");
  el.value = text4;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.left = "-9999px";
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(el);
  }
}
var nextToastId = 1;
var toastListeners = /* @__PURE__ */ new Set();
var activeToasts = [];
function emitToasts() {
  for (const listener of toastListeners) listener(activeToasts);
}
function pushToast(message) {
  const id = nextToastId++;
  activeToasts = [...activeToasts.slice(-3), { id, message }];
  emitToasts();
  setTimeout(() => {
    activeToasts = activeToasts.filter((t) => t.id !== id);
    emitToasts();
  }, 2400);
}
function useToast() {
  return {
    show(message, _options) {
      pushToast(message);
    },
    success(message) {
      pushToast(message);
    },
    error(message) {
      pushToast(message);
    }
  };
}
function ToastOverlay() {
  const [items, setItems] = (0, import_react6.useState)(() => activeToasts);
  const theme = useDshTheme();
  (0, import_react6.useEffect)(() => {
    toastListeners.add(setItems);
    return () => {
      toastListeners.delete(setItems);
    };
  }, []);
  if (items.length === 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "div",
    {
      style: {
        position: "fixed",
        right: 16,
        bottom: 16,
        zIndex: 1e4,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        pointerEvents: "none"
      },
      children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "div",
        {
          style: {
            maxWidth: 360,
            padding: "9px 13px",
            borderRadius: 10,
            backgroundColor: theme.colors.surface0,
            border: `1px solid ${theme.colors.border}`,
            color: theme.colors.foreground,
            fontSize: 12.5,
            lineHeight: 1.45,
            fontWeight: 500,
            boxShadow: "0 6px 20px rgba(0,0,0,0.14)"
          },
          children: item.message
        },
        item.id
      ))
    }
  );
}
function ExternalLink2({
  href,
  children: children3,
  style
}) {
  let safeHref;
  try {
    const parsed = new URL(href);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      safeHref = parsed.href;
    }
  } catch {
    safeHref = void 0;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "a",
    {
      href: safeHref,
      target: "_blank",
      rel: "noopener noreferrer",
      style: toCssStyle(style, { textDecoration: "none", color: "inherit", cursor: safeHref ? "pointer" : "default" }),
      children: children3
    }
  );
}
function SettingsSection({ title, children: children3 }) {
  const theme = useDshTheme();
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(View, { style: { gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5, fontWeight: "600", textTransform: "uppercase" }, children: title }),
    children3
  ] });
}
function SettingsCard({ children: children3 }) {
  const theme = useDshTheme();
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    View,
    {
      style: {
        borderRadius: 12,
        backgroundColor: theme.colors.surface1,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        padding: 14,
        gap: 14
      },
      children: children3
    }
  );
}
function SettingsSwitch({
  label: label5,
  hint,
  value,
  onValueChange
}) {
  const theme = useDshTheme();
  const [focused, setFocused] = (0, import_react6.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 16 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(View, { style: { flex: 1, gap: 2 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13.5, fontWeight: "500" }, children: label5 }),
      hint ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12, lineHeight: 17 }, children: hint }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      Pressable,
      {
        accessibilityRole: "switch",
        accessibilityState: { checked: value },
        onPress: () => onValueChange(!value),
        onFocus: () => setFocused(true),
        onBlur: () => setFocused(false),
        style: ({ hovered }) => ({
          width: 38,
          height: 22,
          borderRadius: 999,
          padding: 2,
          justifyContent: "center",
          alignItems: value ? "flex-end" : "flex-start",
          backgroundColor: value ? theme.colors.accent : theme.colors.surface2,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: value ? theme.colors.accent : hovered ? theme.colors.foregroundMuted : theme.colors.border,
          boxShadow: focused ? `0 0 0 3px ${theme.colors.accent}33` : void 0
        }),
        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          View,
          {
            style: {
              width: 16,
              height: 16,
              borderRadius: 999,
              backgroundColor: value ? theme.colors.accentForeground : theme.colors.foregroundMuted
            }
          }
        )
      }
    )
  ] });
}
function SettingsInput({
  label: label5,
  hint,
  initialValue,
  placeholder,
  onChangeText
}) {
  const theme = useDshTheme();
  const [local, setLocal] = (0, import_react6.useState)(initialValue);
  const [focused, setFocused] = (0, import_react6.useState)(false);
  (0, import_react6.useEffect)(() => {
    setLocal(initialValue);
  }, [initialValue]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(View, { style: { gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13.5, fontWeight: "500" }, children: label5 }),
    hint ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12, lineHeight: 17 }, children: hint }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      TextInput,
      {
        value: local,
        placeholder,
        placeholderTextColor: theme.colors.foregroundMuted,
        onFocus: () => setFocused(true),
        onBlur: () => setFocused(false),
        onChangeText: (txt) => {
          setLocal(txt);
          onChangeText(txt);
        },
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: focused ? theme.colors.accent : theme.colors.border,
          backgroundColor: theme.colors.surface0,
          color: theme.colors.foreground,
          paddingHorizontal: 10,
          paddingVertical: 7,
          fontSize: 13,
          boxShadow: focused ? `0 0 0 3px ${theme.colors.accent}22` : void 0
        }
      }
    )
  ] });
}
function SettingsAction({
  label: label5,
  actionLabel,
  disabled,
  onPress
}) {
  const theme = useDshTheme();
  const [focused, setFocused] = (0, import_react6.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12.5 }, children: label5 }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      Pressable,
      {
        disabled,
        onPress,
        onFocus: () => setFocused(true),
        onBlur: () => setFocused(false),
        style: ({ hovered, pressed }) => ({
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 7,
          backgroundColor: disabled ? theme.colors.surface2 : theme.colors.accent,
          opacity: disabled ? 0.6 : hovered || pressed ? 0.9 : 1,
          boxShadow: focused && !disabled ? `0 0 0 3px ${theme.colors.accent}33` : void 0
        }),
        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          Text,
          {
            style: {
              color: disabled ? theme.colors.foregroundMuted : theme.colors.accentForeground,
              fontSize: 12.5,
              fontWeight: "600"
            },
            children: actionLabel
          }
        )
      }
    )
  ] });
}

// client/live-ui.tsx
var import_react24 = require("react");

// shared/core/catalog.ts
var TONES = ["neutral", "good", "warn", "bad", "info"];
var tone = { name: "tone", kind: "enum", optional: true, values: TONES };
var label = { name: "label", kind: "string", optional: true };
var children = { name: "children", kind: "nodes" };
var comments = { name: "comments", kind: "boolean", optional: true };
var editable = { name: "editable", kind: "boolean", optional: true };
var COMPONENTS = {
  Card: {
    group: "Layout",
    params: [{ name: "title", kind: "string", nullable: true }, children]
  },
  Row: {
    group: "Layout",
    params: [children],
    summary: "equal-width, wraps"
  },
  Stack: {
    group: "Layout",
    params: [children]
  },
  Grid: {
    group: "Layout",
    params: [children, { name: "columns", kind: "number", optional: true }],
    summary: "tiles"
  },
  Tabs: {
    group: "Layout",
    params: [{ name: "labels", kind: "list" }, children]
  },
  Details: {
    group: "Layout",
    params: [{ name: "title", kind: "string" }, children, { name: "open", kind: "boolean", optional: true }],
    summary: "collapsible"
  },
  Divider: {
    group: "Layout",
    params: []
  },
  When: {
    group: "Layout",
    params: [{ name: "condition", kind: "any" }, children],
    summary: 'conditional sugar: render children only when condition is truthy, e.g. When($plan == "Pro", [Slider($n, 1, 50)])'
  },
  Text: {
    group: "Content",
    params: [{ name: "text", kind: "text" }, tone],
    summary: "markdown"
  },
  Callout: {
    group: "Content",
    params: [{ name: "text", kind: "text" }, tone, { name: "title", kind: "string", optional: true }]
  },
  Draft: {
    group: "Content",
    params: [{ name: "markdown", kind: "text" }, { name: "title", kind: "string", optional: true }],
    summary: "text the user approves before it is posted: rendered, with Source and Copy"
  },
  Metric: {
    group: "Content",
    params: [
      { name: "label", kind: "string" },
      { name: "value", kind: "string" },
      { name: "note", kind: "string", optional: true },
      tone
    ],
    summary: "key number; 2-4 in a Row"
  },
  Badge: {
    group: "Content",
    params: [{ name: "text", kind: "string" }, tone],
    summary: "1-3 word status; explain in the next cell"
  },
  Icon: {
    group: "Content",
    params: [{ name: "name", kind: "string" }, tone],
    summary: "lucide name"
  },
  KeyValue: {
    group: "Content",
    params: [{ name: "pairs", kind: "any" }],
    summary: "object or [[k, v]]"
  },
  Image: {
    group: "Content",
    params: [{ name: "src", kind: "string" }, { name: "alt", kind: "string", optional: true }],
    summary: "path or https URL; the only way the user sees an image (they never see images your tools open)"
  },
  File: {
    group: "Content",
    params: [
      { name: "path", kind: "string" },
      { name: "line", kind: "number", optional: true }
    ]
  },
  Table: {
    group: "Data",
    params: [
      { name: "columns", kind: "list" },
      { name: "rows", kind: "list" },
      comments
    ],
    summary: "rows: lists of values or components"
  },
  Chart: {
    group: "Data",
    params: [
      { name: "type", kind: "enum", values: ["bar", "line", "area", "pie", "scatter", "radar", "funnel", "heatmap"] },
      { name: "labels", kind: "list" },
      { name: "series", kind: "series" },
      { name: "unit", kind: "string", optional: true },
      { name: "stacked", kind: "boolean", optional: true }
    ],
    summary: "series: numbers or {name: numbers | {values, tone}}; scatter: labels are the x values; heatmap: one series per row"
  },
  Sparkline: {
    group: "Data",
    params: [{ name: "values", kind: "list" }, tone]
  },
  Progress: {
    group: "Data",
    params: [
      { name: "value", kind: "number" },
      { name: "max", kind: "number", optional: true },
      label,
      tone
    ],
    summary: "% without max"
  },
  Steps: {
    group: "Data",
    params: [{ name: "items", kind: "list" }, comments, editable],
    summary: "{title,detail?,status?:done|current|blocked}"
  },
  Timeline: {
    group: "Data",
    params: [{ name: "items", kind: "list" }],
    summary: "{time,title,detail?,tone?}"
  },
  Tree: {
    group: "Data",
    params: [{ name: "items", kind: "list" }],
    summary: "paths or {label,children?,note?}"
  },
  Code: {
    group: "Data",
    params: [
      { name: "code", kind: "string" },
      { name: "language", kind: "string", optional: true }
    ]
  },
  Snippet: {
    group: "Data",
    params: [
      { name: "path", kind: "string" },
      { name: "from", kind: "number", optional: true },
      { name: "to", kind: "number", optional: true }
    ],
    summary: "lines of a file, 1-based"
  },
  Diff: {
    group: "Data",
    params: [{ name: "patch", kind: "string" }],
    summary: "unified, one file"
  },
  Diagram: {
    group: "Data",
    params: [
      { name: "mermaid", kind: "string" },
      { name: "details", kind: "any", optional: true }
    ],
    summary: "details {nodeId: text or components} open when that node is clicked"
  },
  Slider: {
    group: "Inputs",
    params: [
      { name: "value", kind: "binding", holds: "number" },
      { name: "min", kind: "number" },
      { name: "max", kind: "number" },
      { name: "step", kind: "number", optional: true },
      label
    ]
  },
  Stepper: {
    group: "Inputs",
    params: [
      { name: "value", kind: "binding", holds: "number" },
      { name: "min", kind: "number", optional: true },
      { name: "max", kind: "number", optional: true },
      { name: "step", kind: "number", optional: true },
      label
    ],
    summary: "counts"
  },
  Toggle: {
    group: "Inputs",
    params: [
      { name: "value", kind: "binding", holds: "boolean" },
      { name: "label", kind: "string" }
    ]
  },
  Choice: {
    group: "Inputs",
    params: [{ name: "value", kind: "binding", holds: "scalar" }, { name: "options", kind: "list" }, label],
    summary: "single-select short options"
  },
  Radio: {
    group: "Inputs",
    params: [{ name: "value", kind: "binding", holds: "scalar" }, { name: "options", kind: "list" }, label],
    summary: "single-select; one clickable row per option: {value, detail?}"
  },
  Select: {
    group: "Inputs",
    params: [{ name: "value", kind: "binding", holds: "scalar" }, { name: "options", kind: "list" }, label],
    summary: "many options"
  },
  Checklist: {
    group: "Inputs",
    params: [
      { name: "value", kind: "binding", holds: "list" },
      { name: "options", kind: "list" },
      label,
      { name: "max", kind: "number", optional: true },
      { name: "min", kind: "number", optional: true },
      { name: "required", kind: "boolean", optional: true }
    ],
    summary: "multi-select: state must start []; options are strings or {value,label?,detail?,meta?,icon?,recommended?,disabled?,reason?}; the whole row is clickable and carries its own description; max: N caps picks; min: N / required: true block the sibling Form submit until enough are picked"
  },
  ListEditor: {
    group: "Inputs",
    params: [
      { name: "value", kind: "binding", holds: "list" },
      label,
      { name: "placeholder", kind: "string", optional: true }
    ],
    summary: "editable list of strings"
  },
  Input: {
    group: "Inputs",
    params: [
      { name: "value", kind: "binding", holds: "text" },
      label,
      { name: "placeholder", kind: "string", optional: true }
    ]
  },
  TextArea: {
    group: "Inputs",
    params: [
      { name: "value", kind: "binding", holds: "text" },
      label,
      { name: "placeholder", kind: "string", optional: true }
    ]
  },
  DateInput: {
    group: "Inputs",
    params: [{ name: "value", kind: "binding", holds: "text" }, label],
    summary: "yyyy-mm-dd"
  },
  Rating: {
    group: "Inputs",
    params: [
      { name: "value", kind: "binding", holds: "number" },
      { name: "max", kind: "number", optional: true },
      label
    ]
  },
  Button: {
    group: "Inputs",
    params: [
      { name: "label", kind: "string" },
      { name: "action", kind: "actions", optional: true },
      {
        name: "variant",
        kind: "enum",
        optional: true,
        values: ["primary", "secondary", "destructive"]
      },
      { name: "icon", kind: "string", optional: true }
    ],
    summary: "no action sends its label as the user's reply; primary for the one main action, destructive for deleting or discarding; icon: lucide name"
  },
  Form: {
    group: "Inputs",
    params: [children, { name: "submit", kind: "string", optional: true }],
    summary: "one labeled field per question; submit sends every answer in one message"
  },
  Timer: {
    group: "Widgets",
    params: [{ name: "seconds", kind: "number", optional: true }, label],
    summary: "no seconds = stopwatch"
  },
  Quiz: {
    group: "Widgets",
    params: [{ name: "questions", kind: "list" }],
    summary: "{q,options,answer:index,why?}"
  },
  Flashcards: {
    group: "Widgets",
    params: [{ name: "cards", kind: "list" }],
    summary: "{front,back}"
  },
  // Added from ChatGPT's catalog (see README "Components").
  ImageSearch: {
    group: "Media",
    params: [
      { name: "query", kind: "string" },
      { name: "alt", kind: "string", optional: true },
      { name: "aspect", kind: "enum", optional: true, values: ["wide", "square", "tall"] }
    ],
    summary: "a photo found on the web from a description, credited; for things no file shows; aspect wide by default"
  },
  Gallery: {
    group: "Media",
    params: [
      { name: "images", kind: "list" },
      { name: "columns", kind: "number", optional: true }
    ],
    summary: "paths, https URLs or {src|query, caption?}"
  },
  Map: {
    group: "Media",
    params: [
      { name: "places", kind: "list" },
      { name: "route", kind: "boolean", optional: true }
    ],
    summary: "{name, lat?, lng?, note?}; names without lat/lng are looked up; route joins them in order"
  },
  Hotspots: {
    group: "Media",
    params: [
      { name: "image", kind: "string" },
      { name: "points", kind: "list" }
    ],
    summary: "numbered pins on an image: {x, y (% across, down), title, text?}"
  },
  Visual: {
    group: "Media",
    params: [
      { name: "html", kind: "text" },
      { name: "title", kind: "string", optional: true },
      { name: "height", kind: "number", optional: true }
    ],
    summary: "self-contained HTML in a sandboxed iframe inside the card (same no-network sandbox as ```app); for an inline mini tool or preview"
  },
  Entity: {
    group: "Content",
    params: [
      { name: "name", kind: "string" },
      { name: "kind", kind: "enum", optional: true, values: ["product", "place", "person", "org", "link", "other"] },
      { name: "image", kind: "string", optional: true },
      { name: "facts", kind: "any", optional: true },
      { name: "url", kind: "string", optional: true },
      { name: "note", kind: "text", optional: true }
    ],
    summary: "a product, place or person card; facts {label: value} open in its detail view"
  },
  Sources: {
    group: "Content",
    params: [{ name: "links", kind: "list" }],
    summary: "https URLs or {url, title?, note?}"
  },
  List: {
    group: "Content",
    params: [{ name: "items", kind: "list" }, comments, editable],
    summary: "rows {title, detail?, icon?, value?, tone?, action?}"
  },
  Calendar: {
    group: "Data",
    params: [
      { name: "events", kind: "list" },
      { name: "month", kind: "string", optional: true }
    ],
    summary: "{date: yyyy-mm-dd, title, tone?} on a month grid; month yyyy-mm"
  },
  Gauge: {
    group: "Data",
    params: [
      { name: "value", kind: "number" },
      { name: "min", kind: "number", optional: true },
      { name: "max", kind: "number", optional: true },
      label,
      tone
    ],
    summary: "a dial; max defaults to 100"
  },
  CalendarHeatmap: {
    group: "Data",
    params: [{ name: "days", kind: "any" }, label, tone],
    summary: "{yyyy-mm-dd: count} or [{date, value}]"
  },
  SegmentedBar: {
    group: "Data",
    params: [
      { name: "parts", kind: "list" },
      { name: "unit", kind: "string", optional: true }
    ],
    summary: "shares of one whole: {label, value, tone?}"
  },
  Carousel: {
    group: "Layout",
    params: [children],
    summary: "a swipeable row of cards"
  },
  Other: {
    group: "Inputs",
    params: [
      { name: "label", kind: "string", optional: true },
      { name: "placeholder", kind: "string", optional: true }
    ],
    summary: 'an "Other\u2026" button that opens a box for free-form feedback, queued into the reply'
  },
  OptionCards: {
    group: "Inputs",
    params: [{ name: "value", kind: "binding" }, { name: "options", kind: "list" }, label, comments],
    summary: "picture or detail cards {value, title?, detail?, image?, icon?}; a list state picks several; use Choice/Checklist for dense lists"
  },
  Swatches: {
    group: "Inputs",
    params: [
      { name: "colors", kind: "list" },
      { name: "value", kind: "binding", holds: "text", optional: true },
      label
    ],
    summary: "CSS colors or {value, name?}; with a $state the user picks one"
  },
  EditableTable: {
    group: "Inputs",
    params: [{ name: "value", kind: "binding", holds: "list" }, { name: "columns", kind: "list" }, label],
    summary: "state: list of row objects; columns: keys or {key, label?, type?: text|number|boolean}, type inferred if omitted"
  },
  FollowUps: {
    group: "Inputs",
    params: [{ name: "prompts", kind: "list" }],
    summary: "single-click suggested next questions; a tap sends one \u2014 for choosing several items after a summary use Checklist + Form/Button instead"
  },
  Walkthrough: {
    group: "Widgets",
    params: [{ name: "steps", kind: "list" }],
    summary: "{title, body, code?, language?} revealed one step at a time"
  },
  // Project: the first four read BB's own state for the reply's thread, so the
  // model writes no data at all; Tests and Json take Load() of a report.
  Changes: {
    group: "Project",
    params: [
      { name: "target", kind: "string", optional: true },
      { name: "paths", kind: "list", optional: true }
    ],
    summary: `files changed in this thread's checkout with +/- and diffs; target: omit for the branch's work incl. uncommitted, "uncommitted", or a commit sha; paths filters`
  },
  Commits: {
    group: "Project",
    params: [{ name: "limit", kind: "number", optional: true }],
    summary: "this branch's commits since the default branch, each opening its changes"
  },
  PullRequest: {
    group: "Project",
    params: [{ name: "target", kind: "string", optional: true }],
    summary: `a pull request: state, checks, review; target: omit for this branch's, or a number, "owner/repo#12" or a PR URL for another one`
  },
  Threads: {
    group: "Project",
    params: [{ name: "ids", kind: "list", optional: true }],
    summary: "live status of BB threads; omit ids for this thread's subthreads"
  },
  Tests: {
    group: "Project",
    params: [{ name: "results", kind: "any" }, { name: "title", kind: "string", optional: true }],
    summary: "Load a vitest/jest JSON or JUnit XML report, or [{name, status: passed|failed|skipped, message?, file?, line?}]"
  },
  Json: {
    group: "Project",
    params: [{ name: "value", kind: "any" }, label],
    summary: "collapsible JSON explorer; Load() a big file instead of retyping it"
  },
  // Dev: what tools print, read from the file the agent saved (Load), never
  // retyped: logs, errors, findings, CI runs, coverage, dependencies, timings.
  Logs: {
    group: "Dev",
    params: [
      { name: "output", kind: "any" },
      { name: "command", kind: "string", optional: true },
      { name: "exit", kind: "number", optional: true }
    ],
    summary: "Load a log or command output; exit: its exit code"
  },
  StackTrace: {
    group: "Dev",
    params: [{ name: "trace", kind: "any" }, { name: "title", kind: "string", optional: true }],
    summary: "an error and its stack, any language"
  },
  Findings: {
    group: "Dev",
    params: [{ name: "items", kind: "any" }, { name: "title", kind: "string", optional: true }, comments, editable],
    summary: "review/lint/type errors [{severity, title, file?, line?, detail?, fix?, status?: open|fixed|confirmed|rejected}] or Load ESLint JSON, SARIF, tsc output"
  },
  Coverage: {
    group: "Dev",
    params: [{ name: "report", kind: "any" }],
    summary: "Load coverage-summary.json, lcov.info, coverage.py JSON or Go coverage.out"
  },
  Dependencies: {
    group: "Dev",
    params: [{ name: "report", kind: "any" }],
    summary: "Load npm outdated/audit --json or pip list --outdated --format=json; or [{name, current, latest}]"
  },
  Pipeline: {
    group: "Dev",
    params: [{ name: "run", kind: "any" }],
    summary: "a CI run: Load gh run view --json jobs, or [{name, status, jobs?}]"
  },
  Benchmark: {
    group: "Dev",
    params: [{ name: "results", kind: "any" }, { name: "unit", kind: "string", optional: true }],
    summary: "before/after [{name, before, after, better?: lower|higher, context?}], every run [{name, metrics, status?, context?}] or Load hyperfine JSON"
  },
  Waterfall: {
    group: "Dev",
    params: [{ name: "spans", kind: "any" }, { name: "unit", kind: "string", optional: true }],
    summary: "timings [{name, start, duration, depth?}] or Load a .har"
  },
  Treemap: {
    group: "Dev",
    params: [{ name: "items", kind: "any" }, { name: "unit", kind: "string", optional: true }],
    summary: "sizes [{path, size}] or Load an esbuild metafile"
  },
  // Manage: planning and tracking, plus BB's own environments.
  Board: {
    group: "Manage",
    params: [{ name: "items", kind: "any" }, { name: "columns", kind: "list", optional: true }],
    summary: "kanban: [{title, status, \u2026}] or Load bb tasks list --json, gh issue list --json"
  },
  Roadmap: {
    group: "Manage",
    params: [{ name: "items", kind: "list" }],
    summary: "Gantt [{title, start, end, lane?, status?, milestone?}], dates yyyy-mm-dd"
  },
  Status: {
    group: "Manage",
    params: [{ name: "items", kind: "list" }],
    summary: "health [{name, status: on-track|at-risk|off-track|done, progress?, owner?, due?, note?}]"
  },
  Plan: {
    group: "Manage",
    params: [{ name: "steps", kind: "list" }, { name: "submit", kind: "string", optional: true }, comments, editable],
    summary: "steps the user approves before you start [{title, detail?, files?, risk?, estimate?}]"
  },
  Decision: {
    group: "Manage",
    params: [
      { name: "options", kind: "list" },
      { name: "criteria", kind: "list" },
      comments
    ],
    summary: "options [{name, scores: 1-5 per criterion, pros?, cons?}] vs criteria; user tunes weights"
  },
  Estimate: {
    group: "Manage",
    params: [{ name: "tasks", kind: "list" }, { name: "unit", kind: "string", optional: true }],
    summary: "three-point effort [{title, low, high, likely?}]: P50/P90 total"
  },
  Environments: {
    group: "Manage",
    params: [],
    summary: "this project's worktrees: branch, threads, changes, PR"
  },
  // Evidence: what is actually proven, running, or heard, as opposed to what
  // an agent says. Grounded in the user's own BB history (acceptance claims
  // without proof, visual parity disputes, wrong installed builds, speech).
  Acceptance: {
    group: "Evidence",
    params: [{ name: "criteria", kind: "any" }, { name: "columns", kind: "list", optional: true }],
    summary: "is it really done (criteria, a review verdict, claimed vs checked): [{name, status | cells: {column: status | {status, note?, evidence?}}}]; passed|failed|blocked|untested|claimed"
  },
  Compare: {
    group: "Evidence",
    params: [{ name: "images", kind: "list" }],
    summary: "a visual difference vs a reference or before/after: [src | {src, label?}], reference first; wipe, blink, pixel diff"
  },
  Transcript: {
    group: "Evidence",
    params: [{ name: "tracks", kind: "any" }, { name: "audio", kind: "string", optional: true }],
    summary: "transcription or speaker errors: [{name, words: [{text, start, end, speaker?}]} | {name, text}], the first is the reference; WER; a word seeks the audio"
  },
  Provenance: {
    group: "Evidence",
    params: [{ name: "stages", kind: "list" }, { name: "expected", kind: "any", optional: true }],
    summary: "which build/revision is really installed or deployed where: [{name, status, facts?: {branch, sha, build, device}}], source to live; expected flags mismatches"
  }
};
function callSignature(name2, spec) {
  const params = spec.params.map((param) => {
    let base = param.kind === "binding" ? `$${param.name}` : param.name;
    if (param.kind === "enum" && param.name !== "tone") {
      base += `:${param.values?.join("|")}`;
    }
    return param.optional ? `${base}?` : base;
  });
  return `${name2}(${params.join(", ")})`;
}
function componentSignature(name2) {
  const spec = COMPONENTS[name2];
  const sig = callSignature(name2, spec);
  return spec.summary === void 0 ? sig : `${sig}: ${spec.summary}`;
}
var ACTIONS = {
  Send: {
    params: [{ name: "text", kind: "string" }],
    summary: "send text as the user's next message"
  },
  Set: {
    params: [
      { name: "state", kind: "binding" },
      { name: "value", kind: "any" }
    ],
    summary: "assign a state variable"
  },
  OpenUrl: {
    params: [{ name: "url", kind: "string" }],
    summary: "open an http(s) URL"
  },
  Copy: {
    params: [{ name: "text", kind: "string" }],
    summary: "copy text to the clipboard"
  },
  Queue: {
    params: [{ name: "text", kind: "string" }],
    summary: "add text to the user's reply without sending; the next Send sends it too"
  }
};
var FUNCTIONS = {
  round: "round(x, digits?)",
  fmt: "fmt(x, digits?) \u2192 grouped string, e.g. 1,234.5",
  sum: "sum(list)",
  min: "min(list | ...numbers)",
  max: "max(list | ...numbers)",
  abs: "abs(x)",
  floor: "floor(x)",
  ceil: "ceil(x)",
  sqrt: "sqrt(x)",
  pow: "pow(x, y)",
  keys: "keys(object) \u2192 list of keys",
  values: "values(object) \u2192 list of values",
  entries: "entries(object) \u2192 list of [key, value]",
  Number: "Number(x) \u2192 a number, or null for text that is not one",
  String: "String(x) \u2192 text",
  parseInt: "parseInt(text, radix?) \u2192 a whole number, or null",
  parseFloat: "parseFloat(text) \u2192 a number, or null",
  "JSON.stringify": "JSON.stringify(value, null?, indent?) \u2192 JSON text",
  "Date.now": "Date.now() \u2192 milliseconds since 1970",
  Load: "Load(path): JSON/CSV/TSV/JSONL/text file, workspace-relative or in thread storage"
};
var METHODS = {
  list: [
    "map",
    "filter",
    "find",
    "some",
    "every",
    "join",
    "slice",
    "includes",
    "indexOf",
    "concat",
    "sort",
    "reduce",
    "flatMap",
    "flat",
    "at",
    "findIndex",
    "lastIndexOf",
    "reverse"
  ],
  string: [
    "includes",
    "slice",
    "split",
    "trim",
    "toUpperCase",
    "toLowerCase",
    "startsWith",
    "endsWith",
    "replace",
    "replaceAll",
    "indexOf",
    "lastIndexOf",
    "at",
    "charAt",
    "substring",
    "padStart",
    "padEnd",
    "repeat",
    "trimStart",
    "trimEnd",
    "toString"
  ],
  number: ["toFixed", "toLocaleString", "toString"]
};
var FORBIDDEN_PROPERTIES = [
  "__proto__",
  "prototype",
  "constructor"
];
var LIMITS = {
  sourceChars: 2e4,
  /** Interpreter steps per evaluate() call. */
  steps: 2e5,
  /** UiNodes produced per evaluate() call. */
  nodes: 2e3,
  /** Elements in any list produced or iterated. */
  listLength: 1e3,
  /**
   * Elements in any list of a loaded file. Reports (SARIF results, Ruff, a HAR)
   * pass 1,000 often and go to a component whole; iterating one in the spec
   * (`.map`, `.filter`, …) is still capped at listLength.
   */
  loadedListLength: 2e4
};

// shared/core/define-class.ts
function defineClass(init, methods, parent) {
  function Constructor(...args) {
    init.apply(this, args);
  }
  const prototype = Object.create(
    parent === void 0 ? Object.prototype : parent.prototype
  );
  Object.defineProperty(prototype, "constructor", { value: Constructor, writable: true, configurable: true });
  if (methods !== void 0) {
    for (const name2 of Object.keys(methods)) {
      Object.defineProperty(prototype, name2, {
        value: methods[name2],
        writable: true,
        configurable: true
      });
    }
  }
  Constructor.prototype = prototype;
  return Constructor;
}

// shared/core/diagnostics.ts
var MAX_DIAGNOSTICS = 20;
var DiagnosticList = defineClass(
  function() {
    this.items = [];
    this.hasErrors = false;
    this.seen = /* @__PURE__ */ new Set();
  },
  {
    report(pos, message, severity = "error") {
      if (severity === "error") this.hasErrors = true;
      const id = `${pos.line}:${pos.column}:${message}`;
      if (this.items.length >= MAX_DIAGNOSTICS || this.seen.has(id)) return;
      this.seen.add(id);
      this.items.push({ severity, line: pos.line, column: pos.column, message });
    }
  }
);

// shared/core/lexer.ts
var PUNCTUATION = [
  "===",
  "!==",
  "...",
  "?.",
  "==",
  "!=",
  "<=",
  ">=",
  "&&",
  "||",
  "??",
  "=>",
  "**",
  "(",
  ")",
  "[",
  "]",
  "{",
  "}",
  ",",
  ":",
  ".",
  "?",
  "<",
  ">",
  "+",
  "-",
  "*",
  "/",
  "%",
  "!",
  "="
];
var CONTINUES_AFTER = {
  "+": true,
  "-": true,
  "*": true,
  "/": true,
  "%": true,
  "**": true,
  "==": true,
  "!=": true,
  "===": true,
  "!==": true,
  "<": true,
  "<=": true,
  ">": true,
  ">=": true,
  "&&": true,
  "||": true,
  "??": true,
  "?": true,
  ":": true,
  ".": true,
  "?.": true,
  "=": true,
  "=>": true
};
var CONTINUES_BEFORE = {
  "+": true,
  "*": true,
  "/": true,
  "%": true,
  "**": true,
  "==": true,
  "!=": true,
  "===": true,
  "!==": true,
  "<": true,
  "<=": true,
  ">": true,
  ">=": true,
  "&&": true,
  "||": true,
  "??": true,
  "?": true,
  ":": true,
  ".": true,
  "?.": true,
  "=>": true
};
var NUMBER = /\d(?:_?\d)*(?:\.\d(?:_?\d)*)?(?:[eE][+-]?\d+)?/y;
var IDENT = /[A-Za-z_][A-Za-z0-9_]*/y;
var IDENT_CHAR = /[A-Za-z0-9_]/;
var HEX = /^[0-9a-fA-F]+$/;
var ESCAPES = {
  n: "\n",
  t: "	",
  r: "\r",
  "\\": "\\",
  '"': '"',
  "'": "'",
  "`": "`",
  $: "$"
};
function tokenize(source, diagnostics) {
  return new Lexer(source, diagnostics).run(false);
}
var Lexer = defineClass(
  function(src, diagnostics) {
    this.src = src;
    this.diagnostics = diagnostics;
    this.i = 0;
    this.line = 1;
    this.column = 1;
  },
  {
    advance(count2 = 1) {
      for (let n = 0; n < count2; n++) {
        if (this.src[this.i] === "\n") {
          this.line++;
          this.column = 1;
        } else {
          this.column++;
        }
        this.i++;
      }
    },
    match(re) {
      re.lastIndex = this.i;
      const m = re.exec(this.src);
      return m ? m[0] : null;
    },
    /**
     * Top level: tokens until end of input, separators at bracket depth 0.
     * Inside a template `${`: tokens until the matching `}`, no separators.
     */
    run(inTemplate) {
      const out = [];
      let depth = 0;
      for (; ; ) {
        this.skipBlank();
        const pos = { line: this.line, column: this.column };
        const c = this.src[this.i];
        if (c === void 0) {
          if (inTemplate) this.diagnostics.report(pos, "unterminated template: `${` is missing its `}`");
          out.push({ ...pos, t: "eof" });
          return inTemplate ? out : joinContinuations(out);
        }
        if (c === "\n") {
          this.advance();
          if (!inTemplate && depth === 0) out.push({ ...pos, t: "sep", value: "\n" });
          continue;
        }
        if (c === ";") {
          this.advance();
          out.push({ ...pos, t: "sep", value: ";" });
          continue;
        }
        if (inTemplate && c === "}" && depth === 0) {
          out.push({ ...pos, t: "eof" });
          this.advance();
          return out;
        }
        const number = this.match(NUMBER);
        if (number !== null) {
          this.advance(number.length);
          if (IDENT_CHAR.test(this.src[this.i] ?? "")) {
            this.diagnostics.report(pos, `invalid number \`${number}${this.src[this.i]}\``);
          }
          out.push({ ...pos, t: "num", value: Number(number.replaceAll("_", "")) });
          continue;
        }
        const ident = this.match(IDENT);
        if (ident !== null) {
          this.advance(ident.length);
          out.push({ ...pos, t: "ident", value: ident });
          continue;
        }
        if (c === "$") {
          this.advance();
          while (this.src[this.i] === " " || this.src[this.i] === "	") this.advance();
          const name2 = this.match(IDENT);
          if (name2 === null) {
            this.diagnostics.report(pos, "expected a state name after `$`, as in `$count`");
            continue;
          }
          this.advance(name2.length);
          out.push({ ...pos, t: "state", value: name2 });
          continue;
        }
        if (c === '"' || c === "'") {
          const value = this.string(c, pos);
          if (value !== null) out.push({ ...pos, t: "str", value });
          continue;
        }
        if (c === "`") {
          out.push(this.template(pos));
          continue;
        }
        const punct = PUNCTUATION.find((p) => this.src.startsWith(p, this.i));
        if (punct === void 0) {
          this.diagnostics.report(pos, `unexpected character \`${c}\``);
          this.advance();
          continue;
        }
        if (punct === "(" || punct === "[" || punct === "{") depth++;
        if ((punct === ")" || punct === "]" || punct === "}") && depth > 0) depth--;
        this.advance(punct.length);
        out.push({ ...pos, t: "punct", value: punct });
      }
    },
    skipBlank() {
      for (; ; ) {
        const c = this.src[this.i];
        if (c === " " || c === "	" || c === "\r") {
          this.advance();
        } else if (c === "/" && this.src[this.i + 1] === "/") {
          while (this.i < this.src.length && this.src[this.i] !== "\n") this.advance();
        } else {
          return;
        }
      }
    },
    /** Reads one escape after `\`; returns the decoded text or null after reporting. */
    escape() {
      const pos = { line: this.line, column: this.column };
      this.advance();
      const c = this.src[this.i];
      if (c !== void 0 && ESCAPES[c] !== void 0) {
        this.advance();
        return ESCAPES[c];
      }
      if (c === "u") {
        const braced = this.src[this.i + 1] === "{";
        const end = braced ? this.src.indexOf("}", this.i + 2) : this.i + 5;
        const hex = braced ? this.src.slice(this.i + 2, end) : this.src.slice(this.i + 1, end);
        const code = parseInt(hex, 16);
        if (end > 0 && HEX.test(hex) && (braced || hex.length === 4) && code <= 1114111) {
          this.advance(end - this.i + (braced ? 1 : 0));
          return String.fromCodePoint(code);
        }
      }
      this.diagnostics.report(pos, `unknown escape \`\\${c ?? ""}\`; use \\n \\t \\\\ \\" \\' \\$ or \\u{hex}`);
      return null;
    },
    string(quote, pos) {
      this.advance();
      let value = "";
      for (; ; ) {
        const c = this.src[this.i];
        if (c === void 0 || c === "\n") {
          this.diagnostics.report(pos, `unterminated string: close it with ${quote} on the same line`);
          return null;
        }
        if (c === quote) {
          this.advance();
          return value;
        }
        if (c === "\\") {
          value += this.escape() ?? "";
          continue;
        }
        value += c;
        this.advance();
      }
    },
    template(pos) {
      this.advance();
      const quasis = [];
      const parts = [];
      let text4 = "";
      for (; ; ) {
        const c = this.src[this.i];
        if (c === void 0) {
          this.diagnostics.report(pos, "unterminated template: close it with `");
          quasis.push(text4);
          return { ...pos, t: "tpl", quasis, parts };
        }
        if (c === "`") {
          this.advance();
          quasis.push(text4);
          return { ...pos, t: "tpl", quasis, parts };
        }
        if (c === "\\") {
          text4 += this.escape() ?? "";
        } else if (c === "$" && this.src[this.i + 1] === "{") {
          this.advance(2);
          quasis.push(text4);
          text4 = "";
          parts.push(this.run(true));
        } else {
          text4 += c;
          this.advance();
        }
      }
    }
  }
);
function joinContinuations(tokens) {
  const out = [];
  for (const token of tokens) {
    const last = out[out.length - 1];
    if (token.t === "sep") {
      if (last === void 0 || last.t === "sep") continue;
      if (token.value === "\n" && last.t === "punct" && CONTINUES_AFTER[last.value]) continue;
    } else if (token.t === "punct" && CONTINUES_BEFORE[token.value] && last?.t === "sep" && last.value === "\n") {
      out.pop();
    }
    out.push(token);
  }
  return out;
}

// shared/core/parser.ts
var PRECEDENCE = {
  "??": 1,
  "||": 2,
  "&&": 3,
  "==": 4,
  "!=": 4,
  "===": 4,
  "!==": 4,
  "<": 5,
  "<=": 5,
  ">": 5,
  ">=": 5,
  in: 5,
  "+": 6,
  "-": 6,
  "*": 7,
  "/": 7,
  "%": 7
};
var KEYWORDS = { true: true, false: false, null: null };
var NAMESPACES = { Math: "", Object: "", JSON: "JSON.", Date: "Date." };
var BLOCK_WORDS = { return: true, const: true, let: true, var: true };
var MAX_NESTING = 100;
var ParseError = defineClass(
  function(pos, message) {
    this.pos = pos;
    this.message = message;
  },
  {}
);
function describe(token) {
  switch (token.t) {
    case "num":
      return `number ${token.value}`;
    case "str":
      return "a string";
    case "tpl":
      return "a template string";
    case "ident":
      return `\`${token.value}\``;
    case "state":
      return `\`$${token.value}\``;
    case "punct":
      return `\`${token.value}\``;
    case "sep":
      return token.value === ";" ? "`;`" : "end of line";
    case "eof":
      return "end of input";
  }
}
function parse(tokens, diagnostics) {
  const parser = new Parser(tokens, 0);
  const statements = [];
  for (; ; ) {
    while (parser.peek().t === "sep") parser.i++;
    if (parser.peek().t === "eof") return statements;
    try {
      statements.push(parser.statement());
    } catch (error) {
      if (!(error instanceof ParseError)) throw error;
      diagnostics.report(error.pos, error.message);
      while (parser.peek().t !== "sep" && parser.peek().t !== "eof") parser.i++;
    }
  }
}
var Parser = defineClass(
  function(tokens, depth) {
    this.tokens = tokens;
    this.depth = depth;
    this.i = 0;
    this.hidden = 0;
  },
  {
    peek(offset = 0) {
      return this.tokens[Math.min(this.i + offset, this.tokens.length - 1)];
    },
    isPunct(value, offset = 0) {
      const token = this.peek(offset);
      return token.t === "punct" && token.value === value;
    },
    eat(value) {
      if (!this.isPunct(value)) return false;
      this.i++;
      return true;
    },
    /** Consumes the closer of `open`, or fails naming what else was acceptable. */
    close(closer, open, alternatives = "") {
      if (this.eat(closer)) return;
      const opener = open.t === "punct" ? open.value : "(";
      throw new ParseError(
        this.peek(),
        `expected ${alternatives}\`${closer}\` to close \`${opener}\` from ${open.line}:${open.column}, found ${describe(this.peek())}`
      );
    },
    ident(what) {
      const token = this.peek();
      if (token.t !== "ident") throw new ParseError(token, `expected ${what}, found ${describe(token)}`);
      this.i++;
      return token;
    },
    statement() {
      this.depth = 0;
      const first3 = this.peek();
      let statement;
      if ((first3.t === "state" || first3.t === "ident") && this.isPunct("=", 1)) {
        if (first3.t === "ident" && Object.hasOwn(KEYWORDS, first3.value)) {
          throw new ParseError(first3, `\`${first3.value}\` is a keyword and cannot be assigned`);
        }
        this.i += 2;
        const kind = first3.t === "state" ? "state" : "named";
        statement = { kind, name: first3.value, value: this.expr(), pos: first3 };
      } else {
        statement = { kind: "root", value: this.expr() };
      }
      const next = this.peek();
      if (next.t !== "sep" && next.t !== "eof") {
        throw new ParseError(
          next,
          `expected a new line or \`;\` after the statement, found ${describe(next)}; wrap multi-line expressions in brackets`
        );
      }
      return statement;
    },
    /** Counts one level of AST nesting; callers restore `depth` when their subtree is done. */
    nest(at2) {
      if (++this.depth > MAX_NESTING) throw new ParseError(at2, "expression is nested too deeply; split it into named values");
    },
    expr() {
      const saved = this.depth;
      this.nest(this.peek());
      const expr = this.isArrowStart() ? this.arrow() : this.conditional();
      this.depth = saved;
      return expr;
    },
    /** `x =>`, or a bracketed group followed by `=>`. */
    isArrowStart() {
      if (this.peek().t === "ident") return this.isPunct("=>", 1);
      if (!this.isPunct("(")) return false;
      let depth = 0;
      for (let offset = 0; ; offset++) {
        const token = this.peek(offset);
        if (token.t === "eof" || token.t === "sep") return false;
        if (token.t !== "punct") continue;
        if (token.value === "(" || token.value === "[" || token.value === "{") depth++;
        if ((token.value === ")" || token.value === "]" || token.value === "}") && --depth === 0) {
          return this.isPunct("=>", offset + 1);
        }
      }
    },
    arrow() {
      const start = this.peek();
      const patterns = [];
      if (this.eat("(")) {
        while (!this.eat(")")) {
          patterns.push(this.pattern());
          if (!this.eat(",")) {
            this.close(")", start, "`,` or ");
            break;
          }
        }
      } else {
        patterns.push(this.pattern());
      }
      this.i++;
      let body = this.isBlockStart() ? this.block() : this.expr();
      const params = patterns.map((pattern, index) => pattern.kind === "name" ? pattern.name : `#p${index}`);
      for (let index = patterns.length - 1; index >= 0; index--) {
        if (patterns[index].kind !== "name") body = this.bind(patterns[index], { type: "ident", name: params[index], pos: start }, body);
      }
      return { type: "arrow", params, body, pos: start };
    },
    pattern() {
      const open = this.peek();
      if (this.eat("{")) {
        const props = [];
        while (!this.eat("}")) {
          const key = this.peek();
          if (key.t !== "ident" && key.t !== "str") {
            throw new ParseError(key, `expected a property name to destructure, found ${describe(key)}`);
          }
          this.i++;
          const target = this.eat(":") ? this.pattern() : this.patternName(key);
          props.push({ key: key.value, target, fallback: this.eat("=") ? this.expr() : null });
          if (!this.eat(",")) {
            this.close("}", open, "`,` or ");
            break;
          }
        }
        return { kind: "object", props, pos: open };
      }
      if (this.eat("[")) {
        const items = [];
        while (!this.eat("]")) {
          if (this.eat(",")) {
            items.push(null);
            continue;
          }
          const target = this.pattern();
          items.push({ target, fallback: this.eat("=") ? this.expr() : null });
          if (!this.eat(",")) {
            this.close("]", open, "`,` or ");
            break;
          }
        }
        return { kind: "array", items, pos: open };
      }
      return this.patternName(this.ident("a parameter name"));
    },
    patternName(token) {
      if (Object.hasOwn(KEYWORDS, token.value) || Object.hasOwn(BLOCK_WORDS, token.value)) {
        throw new ParseError(token, `\`${token.value}\` cannot be a parameter name`);
      }
      return { kind: "name", name: token.value, pos: token };
    },
    /** `body` with `pattern`'s names bound from `source`; a missing value is null, or its fallback. */
    bind(pattern, source, body) {
      if (pattern.kind === "name") return { type: "let", name: pattern.name, value: source, body, pos: pattern.pos };
      const holder = `#d${this.hidden++}`;
      const from = { type: "ident", name: holder, pos: pattern.pos };
      const parts = pattern.kind === "object" ? pattern.props.map((prop) => ({ ...prop, key: prop.key })) : pattern.items.flatMap((item, index) => item === null ? [] : [{ ...item, key: index }]);
      let inner = body;
      for (let index = parts.length - 1; index >= 0; index--) {
        const { key, target, fallback } = parts[index];
        let value = { type: "index", object: from, index: { type: "literal", value: key, pos: pattern.pos }, pos: pattern.pos };
        if (fallback !== null) value = { type: "binary", op: "??", left: value, right: fallback, pos: pattern.pos };
        inner = this.bind(target, value, inner);
      }
      return { type: "let", name: holder, value: source, body: inner, pos: pattern.pos };
    },
    isBlockStart() {
      const next = this.peek(1);
      return this.isPunct("{") && next.t === "ident" && (Object.hasOwn(BLOCK_WORDS, next.value) || next.value === "if");
    },
    /** `{ const a = ...; return ... }`: declarations, then one return. */
    block() {
      const open = this.tokens[this.i++];
      const decls = [];
      for (; ; ) {
        while (this.peek().t === "sep") this.i++;
        const word = this.peek();
        if (word.t === "ident" && (word.value === "const" || word.value === "let" || word.value === "var")) {
          this.i++;
          const pattern = this.pattern();
          if (!this.eat("=")) throw new ParseError(this.peek(), `expected \`=\` after the \`${word.value}\` name, found ${describe(this.peek())}`);
          decls.push({ pattern, value: this.expr() });
          continue;
        }
        if (word.t === "ident" && word.value === "return") {
          this.i++;
          let body = this.expr();
          while (this.peek().t === "sep") this.i++;
          this.close("}", open);
          for (let index = decls.length - 1; index >= 0; index--) body = this.bind(decls[index].pattern, decls[index].value, body);
          return body;
        }
        throw new ParseError(
          word,
          `a \`{ }\` function body holds \`const name = ...\` lines and one \`return ...\`; found ${describe(word)}. Use \`?:\` for conditions`
        );
      }
    },
    conditional() {
      const test = this.binary(1);
      const question = this.peek();
      if (!this.eat("?")) return test;
      const then = this.expr();
      if (!this.eat(":")) {
        throw new ParseError(this.peek(), `expected \`:\` for the \`?\` at ${question.line}:${question.column}, found ${describe(this.peek())}`);
      }
      return { type: "conditional", test, then, else: this.expr(), pos: question };
    },
    binary(minPrecedence) {
      const saved = this.depth;
      let left = this.unary();
      for (; ; ) {
        const token = this.peek();
        const op = token.t === "punct" || token.t === "ident" && token.value === "in" ? token.value : null;
        if (op === null || !Object.hasOwn(PRECEDENCE, op)) break;
        const precedence = PRECEDENCE[op];
        if (precedence < minPrecedence) break;
        this.nest(token);
        this.i++;
        const right = this.binary(precedence + 1);
        left = { type: "binary", op, left, right, pos: token };
      }
      this.depth = saved;
      return left;
    },
    unary() {
      const saved = this.depth;
      const operators = [];
      while (this.isPunct("!") || this.isPunct("-") || this.isTypeof()) {
        this.nest(this.peek());
        operators.push(this.tokens[this.i++]);
      }
      let expr = this.postfix();
      if (this.isPunct("**")) {
        const token = this.peek();
        this.nest(token);
        this.i++;
        expr = { type: "binary", op: "**", left: expr, right: this.unary(), pos: token };
      }
      for (let k = operators.length - 1; k >= 0; k--) {
        const token = operators[k];
        const op = token.t === "ident" ? "typeof" : token.t === "punct" && token.value === "!" ? "!" : "-";
        expr = { type: "unary", op, operand: expr, pos: token };
      }
      this.depth = saved;
      return expr;
    },
    /** `typeof` followed by something that starts an expression. */
    isTypeof() {
      const token = this.peek();
      if (token.t !== "ident" || token.value !== "typeof") return false;
      const next = this.peek(1);
      if (next.t === "punct") return ["(", "[", "{", "!", "-"].includes(next.value);
      return next.t !== "sep" && next.t !== "eof";
    },
    postfix() {
      let expr = this.primary();
      let optional = false;
      for (; ; ) {
        if (this.isPunct(".") || this.isPunct("?.") || this.isPunct("[") || this.isPunct("(")) this.nest(this.peek());
        if (this.eat("?.")) {
          optional = true;
          if (!this.isPunct("[")) {
            expr = this.property(expr, optional);
            continue;
          }
        } else if (this.eat(".")) {
          expr = this.property(expr, optional);
          continue;
        }
        if (this.isPunct("[")) {
          const open = this.tokens[this.i++];
          const index = this.expr();
          this.close("]", open);
          expr = { type: "index", object: expr, index, pos: open };
        } else if (this.isPunct("(")) {
          if (expr.type !== "ident") {
            throw new ParseError(this.peek(), "only components, actions, functions and methods can be called");
          }
          expr = { type: "call", name: expr.name, ...this.args(), pos: expr.pos };
        } else {
          return expr;
        }
      }
    },
    /** `.name` or `.name(...)` after `object`. */
    property(object, optional) {
      const name2 = this.ident("a property or method name after `.`");
      if (!this.isPunct("(")) return { type: "member", object, name: name2.value, pos: name2 };
      if (object.type === "ident" && Object.hasOwn(NAMESPACES, object.name)) {
        return { type: "call", name: NAMESPACES[object.name] + name2.value, ...this.args(), pos: name2 };
      }
      return { type: "method", object, name: name2.value, ...this.args(), optional, pos: name2 };
    },
    /** An expression, or `...expr` where a list item or argument may spread. */
    item() {
      const token = this.peek();
      if (!this.eat("...")) return this.expr();
      return { type: "spread", value: this.expr(), pos: token };
    },
    args() {
      const open = this.tokens[this.i++];
      const args = [];
      const named = [];
      while (!this.eat(")")) {
        const token = this.peek();
        if (token.t === "ident" && this.isPunct(":", 1)) {
          this.i += 2;
          named.push({ name: token.value, value: this.expr(), pos: token });
        } else {
          if (named.length > 0) {
            throw new ParseError(token, "positional arguments must come before named ones");
          }
          args.push(this.item());
        }
        if (!this.eat(",")) {
          this.close(")", open, "`,` or ");
          break;
        }
      }
      return { args, named };
    },
    primary() {
      const token = this.peek();
      switch (token.t) {
        case "num":
        case "str":
          this.i++;
          return { type: "literal", value: token.value, pos: token };
        case "tpl": {
          this.i++;
          const parts = token.parts.map((tokens) => {
            const sub = new Parser(tokens, this.depth);
            const part = sub.expr();
            const end = sub.peek();
            if (end.t !== "eof") {
              throw new ParseError(end, `expected \`}\` to end the template expression, found ${describe(end)}`);
            }
            return part;
          });
          return { type: "template", quasis: token.quasis, parts, pos: token };
        }
        case "ident":
          this.i++;
          if (Object.hasOwn(KEYWORDS, token.value)) return { type: "literal", value: KEYWORDS[token.value], pos: token };
          return { type: "ident", name: token.value, pos: token };
        case "state":
          this.i++;
          return { type: "state", name: token.value, pos: token };
        case "punct":
          if (token.value === "(") {
            this.i++;
            const inner = this.expr();
            this.close(")", token);
            return inner;
          }
          if (token.value === "[") {
            this.i++;
            const items = [];
            while (!this.eat("]")) {
              items.push(this.item());
              if (!this.eat(",")) {
                this.close("]", token, "`,` or ");
                break;
              }
            }
            return { type: "list", items, pos: token };
          }
          if (token.value === "{") return this.object(token);
          break;
      }
      throw new ParseError(token, `expected an expression, found ${describe(token)}`);
    },
    object(open) {
      this.i++;
      const entries2 = [];
      while (!this.eat("}")) {
        const key = this.peek();
        if (this.eat("...")) {
          entries2.push({ key: null, value: this.expr(), pos: key });
          if (!this.eat(",")) {
            this.close("}", open, "`,` or ");
            break;
          }
          continue;
        }
        if (this.eat("[")) {
          const computed = this.expr();
          this.close("]", key);
          if (!this.eat(":")) throw new ParseError(this.peek(), `expected \`:\` after the object key, found ${describe(this.peek())}`);
          entries2.push({ key: computed, value: this.expr(), pos: key });
          if (!this.eat(",")) {
            this.close("}", open, "`,` or ");
            break;
          }
          continue;
        }
        if (key.t !== "ident" && key.t !== "str") {
          throw new ParseError(key, `expected an object key (a name, a string or [expression]), found ${describe(key)}`);
        }
        this.i++;
        if (key.t === "ident" && (this.isPunct(",") || this.isPunct("}"))) {
          entries2.push({ key: key.value, value: { type: "ident", name: key.value, pos: key }, pos: key });
          if (!this.eat(",")) {
            this.close("}", open, "`,` or ");
            break;
          }
          continue;
        }
        let name2 = key.value;
        if (key.t === "ident") {
          for (let next = this.peek(); next.t === "ident" || next.t === "num"; next = this.peek()) {
            name2 += ` ${next.value}`;
            this.i++;
          }
        }
        if (!this.eat(":")) throw new ParseError(this.peek(), `expected \`:\` after the object key, found ${describe(this.peek())}`);
        entries2.push({ key: name2, value: this.expr(), pos: key });
        if (!this.eat(",")) {
          this.close("}", open, "`,` or ");
          break;
        }
      }
      return { type: "object", entries: entries2, pos: open };
    }
  }
);

// shared/core/junit.ts
var JUnitError = defineClass(
  function(message) {
    this.message = message;
  },
  void 0,
  Error
);

// shared/core/data.ts
function dataKey(request) {
  return `${request.raw ? "raw" : "load"}:${request.path}`;
}
var MAX_SNIPPET_LINES = 400;
function loadPath(arg) {
  if (arg?.type === "literal" && typeof arg.value === "string") return arg.value;
  if (arg?.type === "template" && arg.parts.length === 0) return arg.quasis[0];
  return null;
}
function collectLoads(program) {
  const found = [];
  const visit = (expr) => {
    switch (expr.type) {
      case "literal":
      case "state":
      case "ident":
        return;
      case "template":
        expr.parts.forEach(visit);
        return;
      case "list":
        expr.items.forEach(visit);
        return;
      case "object":
        for (const entry of expr.entries) {
          if (entry.key !== null && typeof entry.key !== "string") visit(entry.key);
          visit(entry.value);
        }
        return;
      case "spread":
        visit(expr.value);
        return;
      case "let":
        visit(expr.value);
        visit(expr.body);
        return;
      case "unary":
        visit(expr.operand);
        return;
      case "binary":
        visit(expr.left);
        visit(expr.right);
        return;
      case "conditional":
        visit(expr.test);
        visit(expr.then);
        visit(expr.else);
        return;
      case "member":
        visit(expr.object);
        return;
      case "index":
        visit(expr.object);
        visit(expr.index);
        return;
      case "arrow":
        visit(expr.body);
        return;
      case "method":
        visit(expr.object);
        expr.args.forEach(visit);
        for (const arg of expr.named) visit(arg.value);
        return;
      case "call": {
        if (expr.name === "Load") {
          const path = loadPath(expr.args[0]);
          if (path) found.push({ request: { path, raw: false }, pos: expr.pos });
        } else if (expr.name === "Snippet") {
          const path = loadPath(expr.args[0] ?? expr.named.find((arg) => arg.name === "path")?.value);
          if (path) found.push({ request: { path, raw: true }, pos: expr.pos });
        }
        expr.args.forEach(visit);
        for (const arg of expr.named) visit(arg.value);
        return;
      }
    }
  };
  for (const decl of program.states) visit(decl.value);
  for (const decl of program.named.values()) visit(decl.value);
  program.roots.forEach(visit);
  found.sort((a, b) => a.pos.line - b.pos.line || a.pos.column - b.pos.column);
  const requests = /* @__PURE__ */ new Map();
  for (const { request } of found) if (!requests.has(dataKey(request))) requests.set(dataKey(request), request);
  return [...requests.values()];
}
function snippetRangeError(from, to) {
  for (const [name2, line] of [["from", from], ["to", to]]) {
    if (line !== null && (!Number.isInteger(line) || line < 1)) return `\`${name2}\` must be a line number (1 or more), got ${line}`;
  }
  if (from !== null && to !== null && from > to) return `\`from\` (${from}) is after \`to\` (${to})`;
  return null;
}
function snippetLines(text4, from, to) {
  const rangeError = snippetRangeError(from, to);
  if (rangeError !== null) return { code: null, error: rangeError };
  const lines = text4.split(/\r?\n/);
  if (lines[lines.length - 1] === "") lines.pop();
  if (lines.length === 0) return { code: null, error: "the file is empty" };
  const start = from ?? 1;
  if (start > lines.length) {
    return { code: null, error: `the file has ${lines.length} line${lines.length === 1 ? "" : "s"}; \`from\` is ${start}` };
  }
  const end = Math.min(to ?? lines.length, lines.length, start + MAX_SNIPPET_LINES - 1);
  return { code: lines.slice(start - 1, end).join("\n"), error: null };
}
var LANGUAGES = {
  ts: "typescript",
  mts: "typescript",
  cts: "typescript",
  tsx: "tsx",
  js: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  jsx: "jsx",
  py: "python",
  rb: "ruby",
  rs: "rust",
  go: "go",
  java: "java",
  kt: "kotlin",
  kts: "kotlin",
  swift: "swift",
  m: "objective-c",
  c: "c",
  h: "c",
  cc: "cpp",
  cpp: "cpp",
  cxx: "cpp",
  hpp: "cpp",
  cs: "csharp",
  php: "php",
  scala: "scala",
  dart: "dart",
  lua: "lua",
  ex: "elixir",
  exs: "elixir",
  erl: "erlang",
  hs: "haskell",
  clj: "clojure",
  zig: "zig",
  r: "r",
  jl: "julia",
  pl: "perl",
  sh: "bash",
  bash: "bash",
  zsh: "bash",
  fish: "fish",
  ps1: "powershell",
  json: "json",
  jsonc: "jsonc",
  jsonl: "json",
  yaml: "yaml",
  yml: "yaml",
  toml: "toml",
  ini: "ini",
  xml: "xml",
  html: "html",
  htm: "html",
  css: "css",
  scss: "scss",
  less: "less",
  vue: "vue",
  svelte: "svelte",
  astro: "astro",
  md: "markdown",
  mdx: "mdx",
  sql: "sql",
  graphql: "graphql",
  gql: "graphql",
  proto: "protobuf",
  tf: "hcl",
  hcl: "hcl",
  nix: "nix",
  diff: "diff",
  patch: "diff",
  csv: "csv",
  txt: "text"
};
var FILE_NAMES = {
  dockerfile: "dockerfile",
  makefile: "makefile",
  gemfile: "ruby",
  rakefile: "ruby"
};
function languageOf(path) {
  const name2 = path.split(/[/\\]/).pop()?.toLowerCase() ?? "";
  if (Object.hasOwn(FILE_NAMES, name2)) return FILE_NAMES[name2];
  const extension = /\.([^.]+)$/.exec(name2)?.[1];
  return extension !== void 0 && Object.hasOwn(LANGUAGES, extension) ? LANGUAGES[extension] : null;
}
var DataError = defineClass(
  function(message) {
    this.message = message;
  },
  void 0,
  Error
);

// shared/core/validate.ts
var COMPONENT_SPECS = new Map(Object.entries(COMPONENTS));
var ACTION_SPECS = new Map(Object.entries(ACTIONS));
var LAMBDA_METHODS = /* @__PURE__ */ new Set(["map", "filter", "find", "some", "every", "findIndex", "flatMap"]);
var FUNCTION_PARAMS = new Map([
  ...[...LAMBDA_METHODS].map((name2) => [name2, ["item", "index"]]),
  ["sort", ["a", "b"]],
  ["reduce", ["total", "item", "index"]]
]);
function functionArg(arg, named, method, params = []) {
  if (arg.type !== "ident" || params.includes(arg.name)) return arg;
  const own = named.get(arg.name)?.value;
  if (own?.type !== "arrow") return arg;
  const names = own.params.slice(0, FUNCTION_PARAMS.get(method)?.length ?? 2).map((_, index) => `#${index}`);
  const args = names.map((name2) => ({ type: "ident", name: name2, pos: arg.pos }));
  return { type: "arrow", params: names, body: { type: "call", name: arg.name, args, named: [], pos: arg.pos }, pos: arg.pos };
}
var METHOD_ARITY = new Map(
  Object.entries({
    map: [1, 1],
    filter: [1, 1],
    find: [1, 1],
    some: [1, 1],
    every: [1, 1],
    join: [0, 1],
    slice: [0, 2],
    includes: [1, 1],
    indexOf: [1, 1],
    concat: [1, Infinity],
    sort: [0, 1],
    reduce: [1, 2],
    flatMap: [1, 1],
    flat: [0, 1],
    at: [1, 1],
    findIndex: [1, 1],
    lastIndexOf: [1, 1],
    reverse: [0, 0],
    split: [1, 1],
    trim: [0, 0],
    toUpperCase: [0, 0],
    toLowerCase: [0, 0],
    startsWith: [1, 1],
    endsWith: [1, 1],
    replace: [2, 2],
    replaceAll: [2, 2],
    charAt: [1, 1],
    substring: [1, 2],
    padStart: [1, 2],
    padEnd: [1, 2],
    repeat: [1, 1],
    trimStart: [0, 0],
    trimEnd: [0, 0],
    toFixed: [0, 1],
    toLocaleString: [0, 0],
    toString: [0, 1]
  })
);
var FUNCTION_ARITY = new Map(
  Object.entries({
    round: [1, 2],
    fmt: [1, 2],
    sum: [1, 1],
    min: [1, Infinity],
    max: [1, Infinity],
    abs: [1, 1],
    Load: [1, 1],
    keys: [1, 1],
    values: [1, 1],
    entries: [1, 1],
    floor: [1, 1],
    ceil: [1, 1],
    sqrt: [1, 1],
    pow: [2, 2],
    Number: [1, 1],
    String: [1, 1],
    parseInt: [1, 2],
    parseFloat: [1, 1],
    "JSON.stringify": [1, 3],
    "Date.now": [0, 0]
  })
);
function isUnknownComponentName(name2) {
  return /^[A-Z][A-Za-z0-9]*$/.test(name2) && !COMPONENT_SPECS.has(name2) && !ACTION_SPECS.has(name2) && !FUNCTION_ARITY.has(name2);
}
var ACTION_LIST = [...ACTION_SPECS].map(([name2, spec]) => signature(name2, spec)).join(", ");
var ARROW_ONLY = "arrow functions can only be declared as a named function (`share = p => ...`) or passed to a list method such as map, filter, reduce or sort";
var DESCRIPTIONS = {
  null: "null",
  boolean: "a boolean",
  number: "a number",
  string: "text",
  list: "a list",
  object: "an object",
  node: "a component",
  action: "an action",
  binding: "a state binding"
};
var EXPECTED = {
  string: "text",
  text: "text",
  number: "a number",
  boolean: "true or false",
  enum: "one of its allowed values",
  nodes: "components or text",
  list: "a list",
  series: "a list of numbers or {name: [numbers] | {values: [numbers], tone}}",
  binding: "a `$state`",
  actions: "actions",
  any: "a value"
};
var STATE_KINDS = {
  text: { fits: ["string"], needs: "a text", example: '""' },
  number: { fits: ["number"], needs: "a number", example: "0" },
  boolean: { fits: ["boolean"], needs: "a boolean", example: "false" },
  scalar: { fits: ["string", "number", "boolean"], needs: "a text, number or boolean", example: '""' },
  list: { fits: ["list"], needs: "a list", example: "[]" }
};
function stateMismatch(label5, param, state, kind, verb) {
  const holds = param.holds;
  if (holds === void 0 || kind === "null" || STATE_KINDS[holds].fits.includes(kind)) return null;
  const { needs, example } = STATE_KINDS[holds];
  return `${label5} needs ${needs} state, but \`$${state}\` ${verb} ${DESCRIPTIONS[kind]}; declare it as \`$${state} = ${example}\``;
}
function coerceState(holds, value) {
  const scalar = typeof value === "string" || typeof value === "number" || typeof value === "boolean";
  if (holds === "list" && scalar) return value === "" ? [] : [value];
  if (holds === "number" && typeof value === "string" && /^\s*-?\d+(\.\d+)?\s*$/.test(value)) return Number(value);
  if (holds === "text" && (typeof value === "number" || typeof value === "boolean")) return String(value);
  return void 0;
}
function emptyState(holds) {
  return holds === "list" ? [] : holds === "number" ? 0 : holds === "boolean" ? false : "";
}
function children2(expr) {
  switch (expr.type) {
    case "literal":
    case "state":
    case "ident":
      return [];
    case "template":
      return expr.parts;
    case "list":
      return expr.items;
    case "object":
      return expr.entries.flatMap((entry) => typeof entry.key === "object" && entry.key !== null ? [entry.key, entry.value] : [entry.value]);
    case "spread":
      return [expr.value];
    case "unary":
      return [expr.operand];
    case "binary":
      return [expr.left, expr.right];
    case "conditional":
      return [expr.test, expr.then, expr.else];
    case "member":
      return [expr.object];
    case "index":
      return [expr.object, expr.index];
    case "call":
      return [...expr.args, ...expr.named.map((arg) => arg.value)];
    case "method":
      return [expr.object, ...expr.args, ...expr.named.map((arg) => arg.value)];
    case "arrow":
      return [expr.body];
    case "let":
      return [expr.value, expr.body];
  }
}
function inputBindings(expr) {
  const found = [];
  const spec = expr.type === "call" ? COMPONENT_SPECS.get(expr.name) : void 0;
  if (expr.type === "call" && spec !== void 0) {
    spec.params.forEach((param, index) => {
      if (param.kind !== "binding") return;
      const slot = expr.named.find((arg) => arg.name === param.name)?.value ?? expr.args[index];
      if (slot?.type === "state") found.push({ state: slot, holds: param.holds });
    });
  }
  for (const child2 of children2(expr)) found.push(...inputBindings(child2));
  return found;
}
var LITERAL_KINDS = { list: "list", number: "number", boolean: "boolean" };
function staticKind(expr) {
  switch (expr.type) {
    case "literal":
      return expr.value === null ? "null" : typeof expr.value;
    case "template":
      return "string";
    case "list":
      return "list";
    case "object":
      return "object";
    case "unary":
      return expr.op === "!" ? "boolean" : "number";
    default:
      return void 0;
  }
}
function signature(name2, spec) {
  const params = spec.params.map(
    (param) => `${param.kind === "binding" ? "$" : ""}${param.name}${param.optional ? "?" : ""}`
  );
  return `${name2}(${params.join(", ")})`;
}
function isSpread(arg) {
  return arg.type === "spread";
}
function arityText([min, max]) {
  if (max === Infinity) return `at least ${min} argument${min === 1 ? "" : "s"}`;
  if (min === max) return `${min} argument${min === 1 ? "" : "s"}`;
  return `${min} to ${max} arguments`;
}
function editDistance(a, b) {
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
    }
    previous = current;
  }
  return previous[b.length];
}
function didYouMean(name2, candidates, render = (candidate) => candidate) {
  let best;
  let bestDistance = 3;
  for (const candidate of candidates) {
    const distance = editDistance(name2.toLowerCase(), candidate.toLowerCase());
    if (distance < bestDistance && distance < name2.length) {
      best = candidate;
      bestDistance = distance;
    }
  }
  return best === void 0 ? "" : ` Did you mean \`${render(best)}\`?`;
}
function validate(statements, diagnostics) {
  return new Validator(diagnostics).run(statements);
}
var Validator = defineClass(
  function(diagnostics) {
    this.diagnostics = diagnostics;
    this.states = /* @__PURE__ */ new Map();
    this.named = /* @__PURE__ */ new Map();
  },
  {
    run(statements) {
      const stateDecls = [];
      const roots = [];
      for (const statement of statements) {
        if (statement.kind === "root") {
          roots.push(statement.value);
          continue;
        }
        this.forbidden(statement.name, statement.pos);
        const isState = statement.kind === "state";
        const previous = isState ? this.states.get(statement.name)?.decl : this.named.get(statement.name);
        if (previous !== void 0) {
          const label5 = isState ? `$${statement.name}` : statement.name;
          this.diagnostics.report(statement.pos, `\`${label5}\` is already declared on line ${previous.pos.line}`);
        } else if (isState) {
          this.states.set(statement.name, { index: stateDecls.length, decl: statement });
          stateDecls.push(statement);
        } else {
          this.named.set(statement.name, statement);
        }
      }
      const exprs = [...roots, ...[...this.named.values()].map((decl) => decl.value), ...stateDecls.map((decl) => decl.value)];
      for (const slot of exprs.flatMap(inputBindings)) {
        if (this.states.has(slot.state.name) || this.named.has(slot.state.name)) continue;
        const empty = emptyState(slot.holds);
        const { name: name2, pos } = slot.state;
        const value = typeof empty === "object" ? { type: "list", items: [], pos } : { type: "literal", value: empty, pos };
        const decl = { name: name2, value, pos };
        this.states.set(decl.name, { index: stateDecls.length, decl });
        stateDecls.push(decl);
        const initial = JSON.stringify(empty);
        this.diagnostics.report(
          slot.state.pos,
          `\`$${decl.name}\` was not declared, so it starts as ${initial}. Declare it first, as in \`$${decl.name} = ${initial}\`.`,
          "warning"
        );
      }
      const used = /* @__PURE__ */ new Set();
      const namedRefs = /* @__PURE__ */ new Map();
      for (const [name2, decl] of this.named) {
        const refs = this.declRefs(decl);
        namedRefs.set(name2, refs);
        for (const ref of refs.named) if (ref.name !== name2) used.add(ref.name);
      }
      for (const root of roots) for (const ref of this.refs(root).named) used.add(ref.name);
      const rootDecl = this.named.get("root");
      if (roots.length === 0) {
        if (rootDecl === void 0) {
          this.diagnostics.report(
            { line: 1, column: 1 },
            "Nothing to render: add a bare component expression such as Card(...)"
          );
        } else {
          roots.push({ type: "ident", name: "root", pos: rootDecl.pos });
          used.add("root");
        }
      }
      this.checkCycles(namedRefs);
      const statesOf = this.transitiveStates(namedRefs);
      stateDecls.forEach((decl, index) => {
        const refs = this.refs(decl.value);
        for (const ref of refs.named) used.add(ref.name);
        for (const ref of refs.states) {
          const target = this.states.get(ref.name);
          if (target === void 0 || target.index < index) continue;
          this.diagnostics.report(
            ref.pos,
            target.index === index ? `\`$${decl.name}\` cannot use itself in its initial value` : `\`$${ref.name}\` is declared after \`$${decl.name}\`; initial values can only use earlier state`
          );
        }
        for (const ref of refs.named) {
          const late = [...statesOf(ref.name)].find((name2) => (this.states.get(name2)?.index ?? -1) >= index);
          if (late !== void 0) {
            this.diagnostics.report(
              ref.pos,
              `\`${ref.name}\` reads \`$${late}\`, which is not initialized before \`$${decl.name}\``
            );
          }
        }
      });
      for (const [name2, decl] of this.named) {
        if (!used.has(name2)) this.diagnostics.report(decl.pos, `\`${name2}\` is never used`, "warning");
      }
      return { states: stateDecls, named: this.named, roots };
    },
    refs(expr) {
      const refs = { named: [], states: [] };
      this.check(expr, [], refs);
      return refs;
    },
    /** A named value's refs; a named function (`share = p => ...`) is checked with its parameters in scope. */
    declRefs(decl) {
      if (decl.value.type !== "arrow") return this.refs(decl.value);
      if (COMPONENT_SPECS.has(decl.name) || ACTION_SPECS.has(decl.name) || FUNCTION_ARITY.has(decl.name)) {
        this.diagnostics.report(decl.pos, `\`${decl.name}\` is a built-in name; give your function another name`);
      }
      const refs = { named: [], states: [] };
      this.check(decl.value.body, decl.value.params, refs);
      return refs;
    },
    checkCycles(namedRefs) {
      const status = /* @__PURE__ */ new Map();
      const path = [];
      const visit = (name2) => {
        const current = status.get(name2);
        if (current === "done") return;
        if (current === "visiting") {
          const cycle = [...path.slice(path.indexOf(name2)), name2];
          this.diagnostics.report(this.named.get(name2).pos, `\`${name2}\` depends on itself: ${cycle.join(" \u2192 ")}`);
          return;
        }
        status.set(name2, "visiting");
        path.push(name2);
        for (const ref of namedRefs.get(name2)?.named ?? []) if (this.named.has(ref.name)) visit(ref.name);
        path.pop();
        status.set(name2, "done");
      };
      for (const name2 of this.named.keys()) visit(name2);
    },
    /** State names each named value reads, directly or through other named values. */
    transitiveStates(namedRefs) {
      const memo = /* @__PURE__ */ new Map();
      const statesOf = (name2) => {
        const cached = memo.get(name2);
        if (cached !== void 0) return cached;
        const result = /* @__PURE__ */ new Set();
        memo.set(name2, result);
        const refs = namedRefs.get(name2);
        for (const ref of refs?.states ?? []) result.add(ref.name);
        for (const ref of refs?.named ?? []) for (const state of statesOf(ref.name)) result.add(state);
        return result;
      };
      return statesOf;
    },
    forbidden(name2, pos) {
      if (FORBIDDEN_PROPERTIES.includes(name2)) {
        this.diagnostics.report(pos, `\`${name2}\` is not accessible`);
      }
    },
    check(expr, params, refs) {
      switch (expr.type) {
        case "literal":
          return;
        case "template":
          for (const part of expr.parts) this.check(part, params, refs);
          return;
        case "state":
          if (!this.states.has(expr.name)) {
            const hint = this.named.has(expr.name) ? ` \`${expr.name}\` is a named value; write it without \`$\`.` : didYouMean(expr.name, this.states.keys(), (name2) => `$${name2}`) || ` Declare it first, as in \`$${expr.name} = 0\`.`;
            this.diagnostics.report(expr.pos, `unknown state \`$${expr.name}\`.${hint}`);
          }
          refs.states.push(expr);
          return;
        case "ident":
          if (params.includes(expr.name)) return;
          if (this.named.has(expr.name)) {
            if (this.named.get(expr.name).value.type === "arrow") {
              this.diagnostics.report(expr.pos, `\`${expr.name}\` is a function; call it, as in \`${expr.name}(...)\``);
            }
            refs.named.push(expr);
            return;
          }
          this.diagnostics.report(expr.pos, this.unknownName(expr.name, params));
          return;
        case "list":
          for (const item of expr.items) this.check(item, params, refs);
          return;
        case "object":
          for (const entry of expr.entries) {
            if (typeof entry.key === "string") this.forbidden(entry.key, entry.pos);
            else if (entry.key !== null) this.check(entry.key, params, refs);
            this.check(entry.value, params, refs);
          }
          return;
        case "spread":
          this.check(expr.value, params, refs);
          return;
        case "let":
          this.check(expr.value, params, refs);
          this.check(expr.body, [...params, expr.name], refs);
          return;
        case "unary":
          this.check(expr.operand, params, refs);
          return;
        case "binary":
          this.check(expr.left, params, refs);
          this.check(expr.right, params, refs);
          return;
        case "conditional":
          this.check(expr.test, params, refs);
          this.check(expr.then, params, refs);
          this.check(expr.else, params, refs);
          return;
        case "member":
          this.forbidden(expr.name, expr.pos);
          this.check(expr.object, params, refs);
          return;
        case "index":
          if (expr.index.type === "literal" && typeof expr.index.value === "string") {
            this.forbidden(expr.index.value, expr.index.pos);
          }
          this.check(expr.object, params, refs);
          this.check(expr.index, params, refs);
          return;
        case "arrow":
          this.diagnostics.report(expr.pos, ARROW_ONLY);
          this.check(expr.body, [...params, ...expr.params], refs);
          return;
        case "method":
          this.method(expr, params, refs);
          return;
        case "call":
          this.call(expr, params, refs);
          return;
      }
    },
    unknownName(name2, params) {
      if (this.states.has(name2)) return `\`${name2}\` is not defined. Did you mean \`$${name2}\`?`;
      if (COMPONENT_SPECS.has(name2) || ACTION_SPECS.has(name2) || FUNCTION_ARITY.has(name2)) {
        return `\`${name2}\` must be called, as in \`${name2}(...)\``;
      }
      const hint = didYouMean(name2, [...params, ...this.named.keys()]);
      return `\`${name2}\` is not defined.${hint || ` Declare it first, as in \`${name2} = ...\`.`}`;
    },
    method(expr, params, refs) {
      this.check(expr.object, params, refs);
      for (const arg of expr.named) {
        this.diagnostics.report(arg.pos, "methods take positional arguments only");
        this.check(arg.value, params, refs);
      }
      const arity = METHOD_ARITY.get(expr.name);
      if (arity === void 0) {
        const hint = didYouMean(expr.name, METHOD_ARITY.keys(), (name2) => `.${name2}()`);
        this.diagnostics.report(
          expr.pos,
          `\`.${expr.name}()\` is not an allowed method.${hint} Lists: ${METHODS.list.join(", ")}. Text: ${METHODS.string.join(", ")}. Numbers: ${METHODS.number.join(", ")}.`
        );
      } else if (!expr.args.some(isSpread) && (expr.args.length < arity[0] || expr.args.length > arity[1])) {
        this.diagnostics.report(expr.pos, `\`.${expr.name}()\` takes ${arityText(arity)}`);
      }
      const [written, ...rest] = expr.args;
      const passes = FUNCTION_PARAMS.get(expr.name);
      const first3 = written !== void 0 && passes !== void 0 ? functionArg(written, this.named, expr.name, params) : written;
      if (passes !== void 0 && first3 !== void 0) {
        if (first3.type !== "arrow") {
          const example = expr.name === "sort" ? "(a, b) => a.price - b.price" : expr.name === "reduce" ? "(total, x) => total + x.price, 0" : "x => x.price";
          this.diagnostics.report(first3.pos, `\`.${expr.name}()\` takes a function, as in \`${example}\``);
          this.check(first3, params, refs);
        } else {
          if (first3.params.length > passes.length) {
            this.diagnostics.report(
              first3.pos,
              `\`.${expr.name}()\` passes (${passes.join(", ")}); use at most ${passes.length} parameters`
            );
          }
          this.check(first3.body, [...params, ...first3.params], refs);
        }
      } else if (first3 !== void 0) {
        this.check(first3, params, refs);
      }
      for (const arg of rest) this.check(arg, params, refs);
    },
    call(expr, params, refs) {
      const spec = COMPONENT_SPECS.get(expr.name) ?? ACTION_SPECS.get(expr.name);
      const own = this.named.get(expr.name)?.value;
      if (spec !== void 0) {
        this.catalogCall(expr, spec);
      } else if (own?.type === "arrow" && !params.includes(expr.name)) {
        if (expr.named.length > 0) {
          this.diagnostics.report(expr.named[0].pos, `\`${expr.name}\` takes positional arguments only`);
        }
        if (!expr.args.some(isSpread) && expr.args.length > own.params.length) {
          const count2 = own.params.length;
          this.diagnostics.report(expr.pos, `\`${expr.name}\` takes ${count2} argument${count2 === 1 ? "" : "s"}`);
        }
        refs.named.push(expr);
      } else {
        const arity = FUNCTION_ARITY.get(expr.name);
        if (arity === void 0) {
          const component = this.unknownComponent(expr.name, params);
          this.diagnostics.report(expr.pos, this.unknownCallee(expr.name, params), component ? "warning" : "error");
        } else {
          if (expr.named.length > 0) {
            this.diagnostics.report(expr.named[0].pos, `\`${expr.name}\` takes positional arguments only`);
          }
          if (!expr.args.some(isSpread) && (expr.args.length < arity[0] || expr.args.length > arity[1])) {
            this.diagnostics.report(expr.pos, `\`${expr.name}\` takes ${arityText(arity)}: ${FUNCTIONS[expr.name]}`);
          } else if (expr.name === "Load") {
            this.literalPath(expr.args[0], "Load");
          }
        }
      }
      for (const arg of expr.args) this.check(arg, params, refs);
      for (const arg of expr.named) this.check(arg.value, params, refs);
    },
    unknownComponent(name2, params) {
      return isUnknownComponentName(name2) && !this.named.has(name2) && !params.includes(name2) && !this.states.has(name2);
    },
    unknownCallee(name2, params) {
      if (this.named.has(name2) || params.includes(name2) || this.states.has(name2)) {
        return `\`${name2}\` is a value and cannot be called; only components, actions and functions can`;
      }
      const isFunctionLike = name2[0] === name2[0].toLowerCase();
      const candidates = [...COMPONENT_SPECS.keys(), ...ACTION_SPECS.keys(), ...FUNCTION_ARITY.keys()];
      const fallback = isFunctionLike ? ` Functions: ${[...FUNCTION_ARITY.keys()].join(", ")}.` : ` Components: ${[...COMPONENT_SPECS.keys()].join(", ")}.`;
      return `\`${name2}\` is not a component, action or function.${didYouMean(name2, candidates) || fallback}`;
    },
    /** The host fetches files before evaluating, so the path must be readable from the source alone. */
    literalPath(arg, owner) {
      const path = loadPath(arg);
      if (path === null) {
        const usage = owner === "Load" ? '`Load` takes a plain string path, as in Load("data/sales.csv")' : '`Snippet` takes its path as a literal string, as in Snippet("src/app.ts", 10, 40)';
        this.diagnostics.report(
          arg.pos,
          `${usage}; the file is read before the UI runs, so the path cannot be computed or use \`\${}\``
        );
      } else if (path.trim() === "") {
        this.diagnostics.report(arg.pos, `\`${owner}\` needs a file path`);
      }
    },
    /** Maps arguments onto catalog params and checks what is knowable before evaluation. */
    catalogCall(expr, spec) {
      const sig = signature(expr.name, spec);
      for (const arg of expr.args.filter(isSpread)) {
        this.diagnostics.report(arg.pos, `\`...\` cannot spread into ${expr.name}; pass the list or object itself`);
      }
      const slots = spec.params.map((_, index) => expr.args[index]);
      if (expr.args.length > spec.params.length) {
        this.diagnostics.report(expr.args[spec.params.length].pos, `too many arguments: ${sig}`);
      }
      for (const arg of expr.named) {
        const index = spec.params.findIndex((param) => param.name === arg.name);
        if (index < 0) {
          const hint = didYouMean(arg.name, spec.params.map((param) => param.name));
          this.diagnostics.report(arg.pos, `\`${expr.name}\` has no parameter \`${arg.name}\`.${hint} ${sig}`);
        } else if (slots[index] !== void 0) {
          this.diagnostics.report(arg.pos, `\`${arg.name}\` is given twice: ${sig}`);
        } else {
          slots[index] = arg.value;
        }
      }
      spec.params.forEach((param, index) => {
        const slot = slots[index];
        if (slot === void 0) {
          if (!param.optional) this.diagnostics.report(expr.pos, `\`${expr.name}\` is missing \`${param.name}\`: ${sig}`);
        } else {
          this.checkParam(expr.name, param, slot);
        }
      });
    },
    checkParam(owner, param, slot) {
      const label5 = `\`${owner}\` ${param.name}`;
      if (owner === "Snippet" && param.name === "path") this.literalPath(slot, "Snippet");
      const isBareState = slot.type === "ident" && this.states.has(slot.name);
      if (param.kind === "binding" && slot.type !== "state" && !isBareState) {
        this.diagnostics.report(slot.pos, `${label5} must be a state variable written as \`$name\``);
      }
      if (param.kind === "binding" && slot.type === "state") {
        const initial = this.states.get(slot.name)?.decl.value;
        const kind = initial === void 0 ? void 0 : staticKind(initial);
        const mismatch = kind === void 0 ? null : stateMismatch(label5, param, slot.name, kind, "starts as");
        const coercible = initial?.type === "literal" && coerceState(param.holds, initial.value) !== void 0;
        if (mismatch !== null) this.diagnostics.report(slot.pos, mismatch, coercible ? "warning" : "error");
      }
      const wanted = LITERAL_KINDS[param.kind];
      const got = staticKind(slot);
      if (wanted !== void 0 && got !== void 0 && got !== wanted && !(got === "null" && (param.optional || param.nullable))) {
        this.diagnostics.report(slot.pos, `${label5} needs ${EXPECTED[param.kind]}, got ${DESCRIPTIONS[got]}`);
      }
      if (param.kind === "enum" && slot.type === "literal" && !(slot.value === null && param.optional)) {
        const values = param.values ?? [];
        if (typeof slot.value !== "string" || !values.includes(slot.value)) {
          this.diagnostics.report(slot.pos, `${label5} must be one of ${values.join(", ")}; got ${JSON.stringify(slot.value)}`);
        }
      }
      if (param.kind === "actions") {
        for (const item of slot.type === "list" ? slot.items : [slot]) {
          let got2;
          if (item.type === "call" && (COMPONENT_SPECS.has(item.name) || FUNCTION_ARITY.has(item.name))) {
            got2 = `\`${item.name}(...)\``;
          } else if (item.type === "literal" && item.value !== null) {
            got2 = JSON.stringify(item.value);
          }
          if (got2 !== void 0) {
            this.diagnostics.report(item.pos, `${label5} takes actions: ${ACTION_LIST}; got ${got2}`);
          }
        }
      }
    }
  }
);

// shared/core/evaluate.ts
var MAX_STRING_LENGTH = 1e5;
var MAX_EVAL_DEPTH = 1e3;
var NO_DATA = /* @__PURE__ */ new Map();
var EvalFailure = defineClass(
  function(pos, message) {
    this.pos = pos;
    this.message = message;
  },
  void 0,
  Error
);
var RuntimeError = defineClass(
  function(pos, message) {
    this.pos = pos;
    this.message = message;
  },
  void 0,
  EvalFailure
);
var LimitError = defineClass(
  function(pos, message) {
    this.pos = pos;
    this.message = message;
  },
  void 0,
  EvalFailure
);
var LoadPending = defineClass(
  function(pos, path) {
    this.pos = pos;
    this.message = `Loading ${path}\u2026`;
    this.path = path;
  },
  void 0,
  RuntimeError
);
function kindOf(value) {
  if (value === null) return "null";
  if (typeof value === "boolean") return "boolean";
  if (typeof value === "number") return "number";
  if (typeof value === "string") return "string";
  if (Array.isArray(value)) return "list";
  if ("kind" in value && (value.kind === "node" || value.kind === "action" || value.kind === "binding")) {
    return value.kind;
  }
  return "object";
}
function describe2(value) {
  return DESCRIPTIONS[kindOf(value)];
}
function isList(value) {
  return Array.isArray(value);
}
function isPlainObject(value) {
  return kindOf(value) === "object";
}
function isNode(value) {
  return kindOf(value) === "node";
}
function isAction(value) {
  return kindOf(value) === "action";
}
function truthy(value) {
  return value !== null && value !== false && value !== 0 && value !== "";
}
function finite(value) {
  return Number.isFinite(value) ? value : null;
}
var NUMERIC_TEXT_RE = /^\s*-?\d+(?:\.\d+)?\s*$/;
function coerceSeriesNumbers(value) {
  if (!isList(value)) return { ok: false, detail: describe2(value) };
  const out = [];
  for (let i = 0; i < value.length; i++) {
    const item = value[i];
    if (item === null) {
      out.push(null);
    } else if (typeof item === "number") {
      out.push(finite(item));
    } else if (typeof item === "string" && NUMERIC_TEXT_RE.test(item)) {
      const parsed = Number(item);
      if (Number.isFinite(parsed)) {
        out.push(parsed);
      } else {
        return { ok: false, detail: `a list (item ${i} is ${describe2(item)})` };
      }
    } else {
      return { ok: false, detail: `a list (item ${i} is ${describe2(item)})` };
    }
  }
  return { ok: true, values: out };
}
function normalizeChartSeries(value) {
  if (isList(value)) {
    if (value.length > 0 && value.every((entry) => isPlainObject(entry) && "name" in entry && typeof entry.name === "string" && "values" in entry)) {
      const mapped = {};
      for (let i = 0; i < value.length; i++) {
        const entry = value[i];
        const seriesName = entry.name;
        const parsed2 = coerceSeriesNumbers(entry.values);
        if (!parsed2.ok) return { ok: false, detail: `a list (series "${seriesName}" values: ${parsed2.detail})` };
        if (entry.tone !== void 0 && entry.tone !== null && typeof entry.tone !== "string") {
          return { ok: false, detail: `a list (series "${seriesName}" tone is ${describe2(entry.tone)})` };
        }
        mapped[seriesName] = entry.tone === void 0 || entry.tone === null ? parsed2.values : { values: parsed2.values, tone: entry.tone };
      }
      return { ok: true, value: mapped };
    }
    const parsed = coerceSeriesNumbers(value);
    return parsed.ok ? { ok: true, value: parsed.values } : parsed;
  }
  if (isPlainObject(value)) {
    const mapped = {};
    for (const [name2, entry] of Object.entries(value)) {
      if (isList(entry)) {
        const parsed = coerceSeriesNumbers(entry);
        if (!parsed.ok) return { ok: false, detail: `an object (series "${name2}": ${parsed.detail})` };
        mapped[name2] = parsed.values;
      } else if (isPlainObject(entry) && "values" in entry && (entry.tone === void 0 || entry.tone === null || typeof entry.tone === "string")) {
        const parsed = coerceSeriesNumbers(entry.values);
        if (!parsed.ok) return { ok: false, detail: `an object (series "${name2}" values: ${parsed.detail})` };
        mapped[name2] = entry.tone === void 0 || entry.tone === null ? { values: parsed.values } : { values: parsed.values, tone: entry.tone };
      } else {
        return { ok: false, detail: `an object (series "${name2}" is ${describe2(entry)})` };
      }
    }
    return { ok: true, value: mapped };
  }
  return { ok: false, detail: describe2(value) };
}
function checkString(text4, pos) {
  if (text4.length > MAX_STRING_LENGTH) {
    throw new RuntimeError(pos, `text longer than ${MAX_STRING_LENGTH} characters`);
  }
  return text4;
}
function checkLength(list2, pos) {
  if (list2.length > LIMITS.listLength) {
    throw new RuntimeError(pos, `lists are limited to ${LIMITS.listLength} items (got ${list2.length})`);
  }
  return list2;
}
function toText(value, pos) {
  if (value === null) return "";
  if (typeof value === "object") {
    throw new RuntimeError(pos, `cannot turn ${describe2(value)} into text${isList(value) ? '; use .join(", ")' : ""}`);
  }
  return String(value);
}
function compare(op, left, right) {
  switch (op) {
    case "<":
      return left < right;
    case "<=":
      return left <= right;
    case ">":
      return left > right;
    default:
      return left >= right;
  }
}
function roundTo(value, digits) {
  const magnitude = Math.abs(value);
  let rounded = Number(`${Math.round(Number(`${magnitude}e${digits}`))}e${-digits}`);
  if (!Number.isFinite(rounded)) rounded = Math.round(magnitude * 10 ** digits) / 10 ** digits;
  return value < 0 ? -rounded : rounded;
}
function fmt(value, digits, most = 2) {
  let fixed = roundTo(value, digits ?? most).toFixed(digits ?? most);
  if (digits === void 0) fixed = fixed.replace(/\.0+$|(\.\d*?)0+$/, "$1");
  const [whole, fraction] = fixed.split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fraction === void 0 ? grouped : `${grouped}.${fraction}`;
}
function at(list2, index) {
  const from = Math.trunc(index) < 0 ? list2.length + Math.trunc(index) : Math.trunc(index);
  return from >= 0 && from < list2.length ? list2[from] : null;
}
function typeOf(value) {
  if (typeof value === "number" || typeof value === "string" || typeof value === "boolean") return typeof value;
  return "object";
}
function argument(call, params, index) {
  return index < call.args.length ? call.args[index] : call.named.find((arg) => arg.name === params[index].name)?.value;
}
var Interpreter = defineClass(
  function(program, state, data) {
    this.program = program;
    this.state = state;
    this.data = data;
    this.diagnostics = new DiagnosticList();
    this.steps = 0;
    this.nodes = 0;
    this.depth = 0;
    this.suffix = "";
    this.cache = /* @__PURE__ */ new Map();
  },
  {
    /** Reports a failure (a load still in flight is none) and restores the evaluation context saved before it; rethrows anything else. */
    recover(error, depth, suffix) {
      if (!(error instanceof EvalFailure)) throw error;
      this.depth = depth;
      this.suffix = suffix;
      if (!(error instanceof LoadPending)) this.diagnostics.report(error.pos, error.message);
      return error;
    },
    expr(expr, scope) {
      if (++this.steps > LIMITS.steps) {
        throw new LimitError(expr.pos, `the UI needs more than ${LIMITS.steps} evaluation steps; simplify it`);
      }
      if (++this.depth > MAX_EVAL_DEPTH) throw new LimitError(expr.pos, "expressions are nested too deeply");
      const value = this.compute(expr, scope);
      this.depth--;
      return value;
    },
    compute(expr, scope) {
      switch (expr.type) {
        case "literal":
          return expr.value;
        case "template": {
          let text4 = expr.quasis[0];
          expr.parts.forEach((part, index) => {
            text4 += toText(this.expr(part, scope), part.pos) + expr.quasis[index + 1];
          });
          return checkString(text4, expr.pos);
        }
        case "state":
          return Object.hasOwn(this.state, expr.name) ? this.state[expr.name] : null;
        case "ident":
          for (let current = scope; current !== null; current = current.parent) {
            if (current.name === expr.name) return current.value;
          }
          return this.named(expr.name, expr.pos);
        case "list":
          return checkLength(this.spread(expr.items, scope).values, expr.pos);
        case "object": {
          const object = {};
          for (const entry of expr.entries) {
            const value = this.expr(entry.value, scope);
            if (entry.key === null) {
              if (value === null) continue;
              if (!isPlainObject(value)) throw new RuntimeError(entry.pos, `\`...\` in an object needs an object, got ${describe2(value)}`);
              for (const [key2, item] of Object.entries(value)) {
                if (!FORBIDDEN_PROPERTIES.includes(key2)) object[key2] = item;
              }
              continue;
            }
            const key = typeof entry.key === "string" ? entry.key : toText(this.expr(entry.key, scope), entry.key.pos);
            if (FORBIDDEN_PROPERTIES.includes(key)) throw new RuntimeError(entry.pos, `\`${key}\` is not accessible`);
            if (key === "kind" && (value === "node" || value === "action" || value === "binding")) {
              throw new RuntimeError(entry.pos, `\`kind: "${value}"\` is reserved; use another key or value`);
            }
            object[key] = value;
          }
          return object;
        }
        case "spread":
          throw new RuntimeError(expr.pos, "`...` works only inside [ ], { } and function arguments");
        case "let":
          return this.expr(expr.body, { name: expr.name, value: this.expr(expr.value, scope), parent: scope });
        case "unary": {
          const operand = this.expr(expr.operand, scope);
          if (expr.op === "typeof") return typeOf(operand);
          return expr.op === "!" ? !truthy(operand) : finite(-this.number(operand, expr.pos, "`-`"));
        }
        case "binary":
          return this.binary(expr, scope);
        case "conditional":
          return truthy(this.expr(expr.test, scope)) ? this.expr(expr.then, scope) : this.expr(expr.else, scope);
        case "member":
          return this.member(this.expr(expr.object, scope), expr.name, expr.pos);
        case "index":
          return this.index(this.expr(expr.object, scope), this.expr(expr.index, scope), expr.pos);
        case "call": {
          const component = COMPONENT_SPECS.get(expr.name);
          if (component !== void 0) return this.component(expr, component, scope);
          const action = ACTION_SPECS.get(expr.name);
          if (action !== void 0) return this.action(expr, action, scope);
          const own = this.program.named.get(expr.name)?.value;
          if (own?.type === "arrow") return this.callOwn(expr, own, scope);
          if (own === void 0 && isUnknownComponentName(expr.name)) {
            const key = `${expr.pos.line}:${expr.pos.column}${this.suffix}`;
            const message = `\`${expr.name}\` is not a component`;
            this.diagnostics.report(expr.pos, message);
            return this.node("Error", key, { message }, expr.pos);
          }
          return this.callFunction(expr, scope);
        }
        case "method":
          return this.method(expr, scope);
        case "arrow":
          throw new RuntimeError(
            expr.pos,
            "arrow functions can only be declared as a named function (`share = p => ...`) or passed to map, filter, find, some, every or sort"
          );
      }
    },
    named(name2, pos) {
      const cached = this.cache.get(name2);
      if (cached !== void 0) {
        if ("error" in cached) throw cached.error;
        return cached.value;
      }
      const decl = this.program.named.get(name2);
      if (decl === void 0) throw new RuntimeError(pos, `\`${name2}\` is not defined`);
      if (decl.value.type === "arrow") throw new RuntimeError(pos, `\`${name2}\` is a function; call it, as in \`${name2}(...)\``);
      const suffix = this.suffix;
      this.suffix = "";
      try {
        const value = this.expr(decl.value, null);
        this.cache.set(name2, { value });
        this.suffix = suffix;
        return value;
      } catch (error) {
        if (error instanceof RuntimeError) this.cache.set(name2, { error });
        throw error;
      }
    },
    number(value, pos, label5) {
      if (typeof value !== "number") throw new RuntimeError(pos, `${label5} needs a number, got ${describe2(value)}`);
      return value;
    },
    text(value, pos, label5) {
      if (typeof value !== "string") throw new RuntimeError(pos, `${label5} needs text, got ${describe2(value)}`);
      return value;
    },
    digits(value, pos, label5) {
      if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 20) {
        throw new RuntimeError(pos, `${label5} digits must be a whole number from 0 to 20`);
      }
      return value;
    },
    binary(expr, scope) {
      const op = expr.op;
      const left = this.expr(expr.left, scope);
      if (op === "&&") return truthy(left) ? this.expr(expr.right, scope) : left;
      if (op === "||") return truthy(left) ? left : this.expr(expr.right, scope);
      if (op === "??") return left === null ? this.expr(expr.right, scope) : left;
      const right = this.expr(expr.right, scope);
      switch (op) {
        case "==":
        case "===":
          return left === right;
        case "!=":
        case "!==":
          return left !== right;
        case "+":
          if (typeof left === "string" || typeof right === "string") {
            return checkString(toText(left, expr.left.pos) + toText(right, expr.right.pos), expr.pos);
          }
          if (typeof left === "number" && typeof right === "number") return finite(left + right);
          throw new RuntimeError(expr.pos, `\`+\` needs numbers or text, got ${describe2(left)} and ${describe2(right)}`);
        case "in":
          if (isList(right)) return typeof left === "number" && Number.isInteger(left) && left >= 0 && left < right.length;
          if (isPlainObject(right)) return Object.hasOwn(right, this.text(left, expr.left.pos, "`in`"));
          throw new RuntimeError(expr.pos, `\`in\` needs an object or a list on its right, got ${describe2(right)}`);
        case "<":
        case "<=":
        case ">":
        case ">=":
          if (typeof left === "number" && typeof right === "number") return compare(op, left, right);
          if (typeof left === "string" && typeof right === "string") return compare(op, left, right);
          throw new RuntimeError(expr.pos, `\`${op}\` compares two numbers or two texts, got ${describe2(left)} and ${describe2(right)}`);
      }
      const a = this.number(left, expr.left.pos, `\`${op}\``);
      const b = this.number(right, expr.right.pos, `\`${op}\``);
      switch (op) {
        case "-":
          return finite(a - b);
        case "*":
          return finite(a * b);
        case "/":
          return finite(a / b);
        case "%":
          return finite(a % b);
        case "**":
          return finite(a ** b);
      }
    },
    member(object, name2, pos) {
      if (object === null) return null;
      if (isPlainObject(object)) {
        const record3 = object;
        return Object.hasOwn(record3, name2) ? record3[name2] : null;
      }
      if (isList(object) || typeof object === "string") {
        if (name2 === "length") return object.length;
        throw new RuntimeError(pos, `${describe2(object)} only has \`.length\`; \`.${name2}\` does not exist`);
      }
      throw new RuntimeError(pos, `cannot read \`.${name2}\` of ${describe2(object)}`);
    },
    index(object, index, pos) {
      if (object === null) return null;
      if (isList(object) || typeof object === "string") {
        const at2 = this.number(index, pos, "an index");
        return Number.isInteger(at2) && at2 >= 0 && at2 < object.length ? object[at2] : null;
      }
      if (isPlainObject(object)) {
        const record3 = object;
        const key = this.text(index, pos, "an object key");
        if (FORBIDDEN_PROPERTIES.includes(key)) {
          throw new RuntimeError(pos, `\`${key}\` is not accessible`);
        }
        return Object.hasOwn(record3, key) ? record3[key] : null;
      }
      throw new RuntimeError(pos, `cannot index ${describe2(object)}`);
    },
    node(type, key, props, pos) {
      if (++this.nodes > LIMITS.nodes) throw new LimitError(pos, `the UI has more than ${LIMITS.nodes} components`);
      return { kind: "node", type, key, props };
    },
    component(call, spec, scope) {
      const key = `${call.pos.line}:${call.pos.column}${this.suffix}`;
      const type = call.name;
      const depth = this.depth;
      const suffix = this.suffix;
      try {
        const props = {};
        spec.params.forEach((param, index) => {
          const arg = argument(call, spec.params, index);
          if (arg === void 0) return;
          const value = this.param(param, arg, scope, `${call.name} ${param.name}`, key);
          if (value !== void 0) props[param.name] = value;
        });
        return this.node(type, key, type === "Snippet" ? this.snippet(props) : props, call.pos);
      } catch (error) {
        if (!(error instanceof RuntimeError)) throw error;
        const failure = this.recover(error, depth, suffix);
        return failure instanceof LoadPending ? this.node("Loading", key, { path: failure.path, component: type }, call.pos) : this.node("Error", key, { message: failure.message }, call.pos);
      }
    },
    /**
     * Snippet props: the requested range plus its lines from the raw file. A file
     * still loading is `code: null` (the renderer shows a placeholder), and a
     * file or range problem is `error`, never an Error node.
     */
    snippet(props) {
      const path = typeof props.path === "string" ? props.path : "";
      const from = typeof props.from === "number" ? props.from : null;
      const to = typeof props.to === "number" ? props.to : null;
      const loaded = this.data.get(dataKey({ path, raw: true }));
      const rangeError = snippetRangeError(from, to);
      let shown;
      if (rangeError !== null) shown = { code: null, error: rangeError };
      else if (loaded === void 0) shown = { code: null, error: null };
      else if (!loaded.ok) shown = { code: null, error: loaded.error };
      else if (typeof loaded.value !== "string") shown = { code: null, error: "not a text file" };
      else shown = snippetLines(loaded.value, from, to);
      return { path, from, to, code: shown.code, error: shown.error, language: languageOf(path) };
    },
    /** Evaluates and normalizes one argument; `undefined` means an optional param passed as null. */
    param(param, arg, scope, label5, key) {
      if (param.kind === "binding") {
        if (arg.type !== "state") throw new RuntimeError(arg.pos, `${label5} must be a state variable written as \`$name\``);
        const value2 = Object.hasOwn(this.state, arg.name) ? this.state[arg.name] : null;
        const mismatch = stateMismatch(label5, param, arg.name, kindOf(value2), "holds");
        const coerced = mismatch === null ? value2 : coerceState(param.holds, value2);
        if (coerced === void 0) throw new RuntimeError(arg.pos, mismatch);
        const binding = { kind: "binding", name: arg.name, value: coerced };
        return binding;
      }
      const value = this.expr(arg, scope);
      if (param.kind === "nodes") return this.children(value, arg.pos, label5, key);
      if (param.kind === "actions") return this.actions(value, arg.pos, label5);
      if (value === null) {
        if (param.optional) return void 0;
        if (param.nullable || param.kind === "any") return null;
      }
      switch (param.kind) {
        case "string":
        case "text":
          if (value !== null && typeof value !== "object") return String(value);
          break;
        case "number":
          if (typeof value === "number") return value;
          break;
        case "boolean":
          if (typeof value === "boolean") return value;
          break;
        case "enum": {
          const values = param.values ?? [];
          if (typeof value === "string" && values.includes(value)) return value;
          const got = typeof value === "string" ? JSON.stringify(value) : describe2(value);
          throw new RuntimeError(arg.pos, `${label5} must be one of ${values.join(", ")}; got ${got}`);
        }
        case "list":
          if (isList(value)) return value;
          break;
        case "series": {
          const normalized = normalizeChartSeries(value);
          if (normalized.ok) return normalized.value;
          throw new RuntimeError(arg.pos, `${label5} needs ${EXPECTED[param.kind]}, got ${normalized.detail}`);
        }
        case "any":
          return value;
      }
      throw new RuntimeError(arg.pos, `${label5} needs ${EXPECTED[param.kind]}, got ${describe2(value)}`);
    },
    /** Flattens children: strings/numbers become Text nodes, null/false are dropped. */
    children(value, pos, label5, key) {
      const out = [];
      const visit = (item) => {
        if (item === null || item === false) return;
        if (typeof item === "string" || typeof item === "number") {
          out.push(this.node("Text", `${key}.${out.length}`, { text: String(item) }, pos));
        } else if (isList(item)) {
          for (const child2 of item) visit(child2);
        } else if (isNode(item)) {
          out.push(item);
        } else if (isAction(item) && item.type !== "set") {
          const text4 = item.type === "openUrl" ? `Open ${new URL(item.url).host}` : item.type === "copy" ? "Copy" : item.text;
          out.push(this.node("Button", `${key}.${out.length}`, { label: text4, action: [item], variant: null, icon: null }, pos));
        } else {
          throw new RuntimeError(pos, `${label5} must be components or text, got ${describe2(item)}`);
        }
      };
      visit(value);
      return out;
    },
    actions(value, pos, label5) {
      const out = [];
      const visit = (item) => {
        if (item === null || item === false) return;
        if (isList(item)) {
          for (const child2 of item) visit(child2);
        } else if (isAction(item)) {
          out.push(item);
        } else {
          throw new RuntimeError(pos, `${label5} takes actions such as Send("..."), got ${describe2(item)}`);
        }
      };
      visit(value);
      return out;
    },
    action(call, spec, scope) {
      const first3 = argument(call, spec.params, 0);
      if (call.name === "Set") {
        if (first3.type !== "state") throw new RuntimeError(first3.pos, "Set needs a state variable written as `$name`");
        const second = argument(call, spec.params, 1);
        return { kind: "action", type: "set", name: first3.name, value: this.expr(second, scope) };
      }
      const value = this.expr(first3, scope);
      if (value === null || typeof value === "object") {
        throw new RuntimeError(first3.pos, `${call.name} needs text, got ${describe2(value)}`);
      }
      const text4 = String(value);
      switch (call.name) {
        case "Send":
          return { kind: "action", type: "send", text: text4 };
        case "Copy":
          return { kind: "action", type: "copy", text: text4 };
        case "Queue":
          return { kind: "action", type: "queue", text: text4 };
        case "OpenUrl":
          if (!/^https?:\/\//i.test(text4)) throw new RuntimeError(first3.pos, "OpenUrl needs an http:// or https:// URL");
          return { kind: "action", type: "openUrl", url: text4 };
      }
      throw new RuntimeError(call.pos, `unknown action \`${call.name}\``);
    },
    /** Evaluated items or arguments with `...list` spread in place, and the position each came from. */
    spread(exprs, scope) {
      const values = [];
      const positions = [];
      for (const expr of exprs) {
        if (expr.type !== "spread") {
          values.push(this.expr(expr, scope));
          positions.push(expr.pos);
          continue;
        }
        const list2 = this.expr(expr.value, scope);
        if (!isList(list2)) throw new RuntimeError(expr.pos, `\`...\` needs a list here, got ${describe2(list2)}`);
        checkLength(list2, expr.pos);
        for (const item of list2) {
          values.push(item);
          positions.push(expr.pos);
        }
      }
      return { values, positions };
    },
    /** Numbers in a list; nulls are skipped. */
    numbers(value, pos, label5) {
      if (!isList(value)) throw new RuntimeError(pos, `${label5} needs a list of numbers, got ${describe2(value)}`);
      const out = [];
      for (const item of value) if (item !== null) out.push(this.number(item, pos, label5));
      return out;
    },
    callFunction(call, scope) {
      const { values: args, positions } = this.spread(call.args, scope);
      const posAt = (index) => positions[index] ?? call.pos;
      const name2 = call.name;
      const numberAt = (index) => this.number(args[index] ?? null, posAt(index), `${name2}()`);
      const digitsAt = (index) => index < args.length ? this.digits(args[index], posAt(index), `${name2}()`) : void 0;
      switch (name2) {
        case "round":
          return finite(roundTo(numberAt(0), digitsAt(1) ?? 0));
        case "fmt":
          return fmt(numberAt(0), digitsAt(1));
        case "abs":
          return Math.abs(numberAt(0));
        case "floor":
          return Math.floor(numberAt(0));
        case "ceil":
          return Math.ceil(numberAt(0));
        case "sqrt":
          return finite(Math.sqrt(numberAt(0)));
        case "pow":
          return finite(numberAt(0) ** numberAt(1));
        case "sum":
          return finite(this.numbers(args[0] ?? null, posAt(0), "sum()").reduce((total, n) => total + n, 0));
        case "min":
        case "max": {
          const values = args.length === 1 && isList(args[0]) ? this.numbers(args[0], posAt(0), `${name2}()`) : args.map((_, index) => numberAt(index));
          if (values.length === 0) return null;
          return name2 === "min" ? Math.min(...values) : Math.max(...values);
        }
        case "keys":
        case "values":
        case "entries": {
          const object = args[0] ?? null;
          if (!isPlainObject(object)) throw new RuntimeError(posAt(0), `${name2}() needs an object, got ${describe2(object)}`);
          const pairs = Object.entries(object);
          return checkLength(
            name2 === "keys" ? pairs.map(([key]) => key) : name2 === "values" ? pairs.map(([, value]) => value) : pairs,
            call.pos
          );
        }
        case "Load": {
          const path = this.text(args[0], posAt(0), "Load()");
          const loaded = this.data.get(dataKey({ path, raw: false }));
          if (loaded === void 0) throw new LoadPending(call.pos, path);
          if (!loaded.ok) throw new RuntimeError(call.pos, `Couldn't load ${path}: ${loaded.error}`);
          return loaded.value;
        }
        case "Number": {
          const value = args[0] ?? null;
          if (value === null) return 0;
          if (typeof value === "boolean") return value ? 1 : 0;
          if (typeof value === "number") return value;
          if (typeof value === "string") return finite(Number(value.trim().replaceAll(",", "")));
          throw new RuntimeError(posAt(0), `Number() needs text or a number, got ${describe2(value)}`);
        }
        case "String":
          return toText(args[0] ?? null, posAt(0));
        case "parseInt":
          return finite(parseInt(toText(args[0] ?? null, posAt(0)), args.length > 1 ? numberAt(1) : 10));
        case "parseFloat":
          return finite(parseFloat(toText(args[0] ?? null, posAt(0))));
        case "JSON.stringify": {
          const indent = args[2] ?? null;
          if (indent !== null && typeof indent !== "number" && typeof indent !== "string") {
            throw new RuntimeError(posAt(2), `JSON.stringify() indent must be a number or text, got ${describe2(indent)}`);
          }
          return checkString(JSON.stringify(args[0] ?? null, null, indent ?? void 0), call.pos);
        }
        case "Date.now":
          return Date.now();
      }
      throw new RuntimeError(call.pos, `\`${name2}\` is not a function`);
    },
    /**
     * A named function (`share = p => ...`). Its body sees its parameters and
     * top-level names only; missing arguments are null. Nodes it makes are keyed
     * by the call site too, so two calls never share component state.
     */
    callOwn(call, fn, scope) {
      const args = this.spread(call.args, scope).values;
      let inner = null;
      for (const [index, name2] of fn.params.entries()) {
        inner = { name: name2, value: index < args.length ? args[index] : null, parent: inner };
      }
      const base = this.suffix;
      this.suffix = `${base}@${call.pos.line}:${call.pos.column}`;
      try {
        return this.expr(fn.body, inner);
      } finally {
        this.suffix = base;
      }
    },
    method(call, scope) {
      const receiver = this.expr(call.object, scope);
      if (receiver === null && call.optional) return null;
      if (isList(receiver) && LAMBDA_METHODS.has(call.name)) return this.lambdaMethod(receiver, call, scope);
      if (isList(receiver) && call.name === "sort") return this.sort(receiver, call, scope);
      if (isList(receiver) && call.name === "reduce") return this.reduce(receiver, call, scope);
      const { values: args, positions } = this.spread(call.args, scope);
      const posAt = (index) => positions[index] ?? call.pos;
      const label5 = `.${call.name}()`;
      const textAt = (index) => this.text(args[index] ?? null, posAt(index), label5);
      const numberAt = (index) => this.number(args[index] ?? null, posAt(index), label5);
      const bounds = () => args.map((arg, index) => this.number(arg, posAt(index), label5));
      const sizeAt = (index, per) => {
        const count2 = numberAt(index);
        if (!Number.isInteger(count2) || count2 < 0) throw new RuntimeError(posAt(index), `${label5} needs a whole number of 0 or more`);
        if (count2 * per > MAX_STRING_LENGTH) throw new RuntimeError(call.pos, `text longer than ${MAX_STRING_LENGTH} characters`);
        return count2;
      };
      if (isList(receiver)) {
        switch (call.name) {
          case "join":
            return checkString(
              receiver.map((item) => toText(item, call.pos)).join(args.length > 0 ? textAt(0) : ","),
              call.pos
            );
          case "slice":
            return receiver.slice(...bounds());
          case "includes":
            return receiver.includes(args[0]);
          case "indexOf":
            return receiver.indexOf(args[0]);
          case "concat":
            return checkLength(receiver.concat(...args), call.pos);
          case "at":
            return at(receiver, numberAt(0));
          case "lastIndexOf":
            return receiver.lastIndexOf(args[0] ?? null);
          case "reverse":
            return [...receiver].reverse();
          case "flat": {
            const depth = args.length > 0 ? numberAt(0) : 1;
            const flatten = (list2, level) => checkLength(list2.flatMap((item) => isList(item) && level > 0 ? flatten(item, level - 1) : [item]), call.pos);
            return flatten(receiver, depth);
          }
        }
      } else if (typeof receiver === "string") {
        switch (call.name) {
          case "includes":
            return receiver.includes(textAt(0));
          case "startsWith":
            return receiver.startsWith(textAt(0));
          case "endsWith":
            return receiver.endsWith(textAt(0));
          case "slice":
            return receiver.slice(...bounds());
          case "split":
            return checkLength(receiver.split(textAt(0)), call.pos);
          case "trim":
            return receiver.trim();
          case "toUpperCase":
            return receiver.toUpperCase();
          case "toLowerCase":
            return receiver.toLowerCase();
          // A function replacement keeps `$&` and similar patterns literal.
          case "replace":
            return checkString(receiver.replace(textAt(0), () => textAt(1)), call.pos);
          case "replaceAll":
            return checkString(receiver.replaceAll(textAt(0), () => textAt(1)), call.pos);
          case "indexOf":
            return receiver.indexOf(textAt(0));
          case "lastIndexOf":
            return receiver.lastIndexOf(textAt(0));
          case "at":
            return at(receiver, numberAt(0));
          case "charAt":
            return receiver.charAt(numberAt(0));
          case "substring":
            return receiver.substring(...bounds());
          case "padStart":
          case "padEnd": {
            const width = sizeAt(0, 1);
            const fill = args.length > 1 ? textAt(1) : " ";
            return call.name === "padStart" ? receiver.padStart(width, fill) : receiver.padEnd(width, fill);
          }
          case "repeat":
            return receiver.repeat(sizeAt(0, receiver.length));
          case "trimStart":
            return receiver.trimStart();
          case "trimEnd":
            return receiver.trimEnd();
        }
      } else if (typeof receiver === "number" && call.name === "toFixed") {
        const digits = args.length > 0 ? this.digits(args[0], posAt(0), label5) : 0;
        return roundTo(receiver, digits).toFixed(digits);
      } else if (typeof receiver === "number" && call.name === "toLocaleString") {
        return fmt(receiver, void 0, 3);
      }
      if (call.name === "toString" && (typeof receiver === "number" || typeof receiver === "string" || typeof receiver === "boolean")) {
        if (args.length === 0 || typeof receiver !== "number") return String(receiver);
        const radix = numberAt(0);
        if (!Number.isInteger(radix) || radix < 2 || radix > 36) throw new RuntimeError(posAt(0), `${label5} radix must be a whole number from 2 to 36`);
        return receiver.toString(radix);
      }
      throw new RuntimeError(call.pos, `\`${label5}\` is not available on ${describe2(receiver)}`);
    },
    /** A sorted copy; without a comparator, numbers sort numerically and anything else as text. */
    sort(list2, call, scope) {
      checkLength(list2, call.pos);
      const fn = call.args[0] && functionArg(call.args[0], this.program.named, "sort");
      if (fn === void 0) {
        return [...list2].sort(
          (a, b) => typeof a === "number" && typeof b === "number" ? a - b : toText(a, call.pos).localeCompare(toText(b, call.pos))
        );
      }
      if (fn.type !== "arrow") throw new RuntimeError(call.pos, "`.sort()` takes a function, as in `(a, b) => a.price - b.price`");
      const [aName, bName] = fn.params;
      return [...list2].sort((a, b) => {
        let inner = scope;
        if (aName !== void 0) inner = { name: aName, value: a, parent: inner };
        if (bName !== void 0) inner = { name: bName, value: b, parent: inner };
        return this.number(this.expr(fn.body, inner), fn.body.pos, ".sort()");
      });
    },
    /** `.reduce(fn, start?)`; without `start` the first item starts the total. */
    reduce(list2, call, scope) {
      checkLength(list2, call.pos);
      const fn = call.args[0] && functionArg(call.args[0], this.program.named, "reduce");
      if (fn?.type !== "arrow") throw new RuntimeError(call.pos, "`.reduce()` takes a function, as in `(total, x) => total + x.price, 0`");
      if (call.args.length < 2 && list2.length === 0) {
        throw new RuntimeError(call.pos, "`.reduce()` on an empty list needs a starting value, as in `.reduce(f, 0)`");
      }
      const [totalName, itemName, indexName] = fn.params;
      let total = call.args.length > 1 ? this.expr(call.args[1], scope) : list2[0];
      for (let index = call.args.length > 1 ? 0 : 1; index < list2.length; index++) {
        let inner = scope;
        if (totalName !== void 0) inner = { name: totalName, value: total, parent: inner };
        if (itemName !== void 0) inner = { name: itemName, value: list2[index], parent: inner };
        if (indexName !== void 0) inner = { name: indexName, value: index, parent: inner };
        total = this.expr(fn.body, inner);
      }
      return total;
    },
    lambdaMethod(list2, call, scope) {
      checkLength(list2, call.pos);
      const fn = call.args[0] && functionArg(call.args[0], this.program.named, call.name);
      if (fn?.type !== "arrow") throw new RuntimeError(call.pos, `\`.${call.name}()\` takes a function, as in \`x => x.price\``);
      const [itemName, indexName] = fn.params;
      const apply2 = (item, index) => {
        let inner = scope;
        if (itemName !== void 0) inner = { name: itemName, value: item, parent: inner };
        if (indexName !== void 0) inner = { name: indexName, value: index, parent: inner };
        return this.expr(fn.body, inner);
      };
      switch (call.name) {
        case "map":
        case "flatMap": {
          const base = this.suffix;
          const out = list2.map((item, index) => {
            this.suffix = `${base}#${index}`;
            return apply2(item, index);
          });
          this.suffix = base;
          return call.name === "map" ? out : checkLength(out.flatMap((item) => isList(item) ? item : [item]), call.pos);
        }
        case "findIndex":
          return list2.findIndex((item, index) => truthy(apply2(item, index)));
        case "filter":
          return list2.filter((item, index) => truthy(apply2(item, index)));
        case "find":
          return list2.find((item, index) => truthy(apply2(item, index))) ?? null;
        case "some":
          return list2.some((item, index) => truthy(apply2(item, index)));
        default:
          return list2.every((item, index) => truthy(apply2(item, index)));
      }
    }
  }
);
function initialState(program, data = NO_DATA) {
  const values = {};
  const interpreter = new Interpreter(program, values, data);
  for (const decl of program.states) {
    try {
      values[decl.name] = interpreter.expr(decl.value, null);
    } catch (error) {
      interpreter.recover(error, 0, "");
      values[decl.name] = null;
    }
  }
  return values;
}
function evaluate(program, state, data = NO_DATA) {
  const interpreter = new Interpreter(program, state, data);
  const roots = [];
  for (const expr of program.roots) {
    const key = `${expr.pos.line}:${expr.pos.column}`;
    try {
      roots.push(...interpreter.children(interpreter.expr(expr, null), expr.pos, "a bare expression", key));
    } catch (error) {
      const failure = interpreter.recover(error, 0, "");
      roots.push(
        failure instanceof LoadPending ? { kind: "node", type: "Loading", key, props: { path: failure.path, component: null } } : { kind: "node", type: "Error", key, props: { message: failure.message } }
      );
      if (failure instanceof LimitError) break;
    }
  }
  return { roots, diagnostics: interpreter.diagnostics.items };
}

// shared/logic/values.ts
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function asRecord(value) {
  if (!isObject(value)) return null;
  if ("kind" in value && (value.kind === "node" || value.kind === "action" || value.kind === "binding")) {
    return null;
  }
  return value;
}
function isNode2(value) {
  return isObject(value) && value.kind === "node" && typeof value.type === "string" && typeof value.key === "string" && isObject(value.props);
}
function isBinding(value) {
  return isObject(value) && value.kind === "binding" && typeof value.name === "string" && "value" in value;
}
function isAction2(value) {
  if (!isObject(value) || value.kind !== "action") return false;
  switch (value.type) {
    case "send":
    case "copy":
    case "queue":
      return typeof value.text === "string";
    case "openUrl":
      return typeof value.url === "string";
    case "set":
      return typeof value.name === "string" && "value" in value;
    default:
      return false;
  }
}
function isScalar(value) {
  return value === null || typeof value === "string" || typeof value === "number" || typeof value === "boolean";
}
function text(value) {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}
function optionalText(value) {
  return value === void 0 || value === null ? null : text(value);
}
function finiteNumber(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
function list(value) {
  return Array.isArray(value) ? value : [];
}
function nodes(value) {
  return list(value).filter(isNode2);
}
var TONE_TEXT = {
  neutral: "",
  good: "text-success",
  warn: "text-warning-text",
  bad: "text-destructive",
  info: "text-[var(--color-timeline-accent,var(--primary))]"
};
function tone2(value) {
  return typeof value === "string" && Object.hasOwn(TONE_TEXT, value) ? value : "neutral";
}
var NUMBER_FORMAT = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2
});
function formatNumber(value) {
  return NUMBER_FORMAT.format(value);
}

// shared/logic/fieldLogic.ts
function decimals(value) {
  if (!Number.isFinite(value)) return 0;
  const [mantissa = "", exponent = "0"] = String(value).split("e");
  const fraction = mantissa.split(".")[1]?.length ?? 0;
  return Math.max(0, fraction - Number(exponent));
}
var MAX_DECIMALS = 10;
function stepRange(min, max, step) {
  const low = finiteNumber(min);
  const high = finiteNumber(max);
  const size = finiteNumber(step);
  return {
    min: low,
    max: high === null || low === null ? high : Math.max(low, high),
    step: size !== null && size > 0 ? size : 1
  };
}
function clampToRange(value, range) {
  const floor = range.min ?? -Infinity;
  const ceiling = range.max ?? Infinity;
  return Math.min(ceiling, Math.max(floor, value));
}
function stepPrecision(value, range) {
  return Math.min(
    MAX_DECIMALS,
    Math.max(decimals(range.step), decimals(range.min ?? 0), decimals(range.max ?? 0), decimals(value))
  );
}
function stepBy(value, count2, range) {
  const moved = clampToRange(Number((value + count2 * range.step).toFixed(stepPrecision(value, range))), range);
  return Number.isFinite(moved) ? moved : value;
}
function stepperValue(state, range) {
  return clampToRange(finiteNumber(state) ?? range.min ?? 0, range);
}
function radioOptions(options) {
  return list(options).flatMap((option) => {
    if (isScalar(option)) return [{ value: option, detail: null }];
    if (!isObject(option) || !isScalar(option.value)) return [];
    const detail = isScalar(option.detail) ? optionalText(option.detail) : null;
    return [{ value: option.value, detail: detail === "" ? null : detail }];
  });
}
function checklistField(value) {
  const shown = optionalText(value);
  return shown === null || shown.trim() === "" ? null : shown.trim();
}
function checklistOptions(options) {
  if (!Array.isArray(options)) return null;
  return list(options).flatMap((option) => {
    if (isScalar(option)) {
      if (option === null) return [];
      return [{
        value: option,
        label: String(option),
        detail: null,
        meta: null,
        icon: null,
        recommended: false,
        disabled: false,
        reason: null
      }];
    }
    if (!isObject(option)) return [];
    const entry = option;
    const label5 = checklistField(entry.label) ?? checklistField(entry.title);
    const value = isScalar(entry.value) && entry.value !== null ? entry.value : label5;
    if (value === null || value === void 0) return [];
    const detail = checklistField(entry.detail) ?? checklistField(entry.hint);
    return [{
      value,
      label: label5 ?? String(value),
      detail: detail === "" ? null : detail,
      meta: checklistField(entry.meta),
      icon: checklistField(entry.icon),
      recommended: entry.recommended === true,
      disabled: entry.disabled === true,
      reason: checklistField(entry.reason)
    }];
  });
}
function checklistNeed(props, optionCount) {
  const explicit = finiteNumber(props.min);
  const fromMin = explicit === null ? 0 : Math.max(0, Math.ceil(explicit));
  const fromRequired = props.required === true ? 1 : 0;
  return Math.min(Math.max(fromMin, fromRequired), Math.max(0, optionCount));
}
function itemText(value) {
  if (value === null) return "None";
  return isScalar(value) ? String(value) : JSON.stringify(value);
}
function itemProblem(items, draft4, except = -1) {
  const item = draft4.trim();
  if (item === "") return "empty";
  return items.some((existing, index) => index !== except && itemText(existing) === item) ? "duplicate" : null;
}
function addItem(items, draft4) {
  return itemProblem(items, draft4) === null ? [...items, draft4.trim()] : null;
}

// shared/core/form.ts
var FIELDS = {
  Slider: true,
  Stepper: true,
  Toggle: true,
  Choice: true,
  Radio: true,
  Select: true,
  Checklist: true,
  ListEditor: true,
  Input: true,
  TextArea: true,
  DateInput: true,
  Rating: true,
  OptionCards: true,
  // Only a bound Swatches is a field; a palette has no value to send.
  Swatches: true
};
var NUMBER2 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
function isNode3(value) {
  return typeof value === "object" && value !== null && "kind" in value && value.kind === "node";
}
function isBinding2(value) {
  return typeof value === "object" && value !== null && "kind" in value && value.kind === "binding";
}
function answer(value) {
  if (value === null) return "";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return Number.isFinite(value) ? NUMBER2.format(value) : "";
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) return value.map(answer).filter((item) => item !== "").join(", ");
  return JSON.stringify(value);
}
function checklistAnswer(node, value) {
  if (node.type !== "Checklist" || !Array.isArray(value)) return value;
  const labels3 = /* @__PURE__ */ new Map();
  for (const option of checklistOptions(node.props.options) ?? []) labels3.set(option.value, option.label);
  return value.map((picked) => labels3.get(picked) ?? picked);
}
function isFieldNode(value) {
  return isNode3(value) && value.type !== "Error" && value.type !== "Loading" && Boolean(FIELDS[value.type]) && isBinding2(value.props.value);
}
function fieldLabel(node) {
  const label5 = typeof node.props.label === "string" ? node.props.label.trim() : "";
  if (label5 !== "") return label5;
  const binding = node.props.value;
  return isBinding2(binding) ? binding.name : "";
}
function collectFieldNodes(value, out) {
  if (Array.isArray(value)) {
    for (const item of value) collectFieldNodes(item, out);
    return;
  }
  if (!isNode3(value)) return;
  if (isFieldNode(value)) {
    out.push(value);
    return;
  }
  for (const prop of Object.values(value.props)) collectFieldNodes(prop, out);
}
function collect(value, lines) {
  if (Array.isArray(value)) {
    for (const item of value) collect(item, lines);
    return;
  }
  if (!isNode3(value)) return;
  if (isFieldNode(value)) {
    const binding = value.props.value;
    const label5 = typeof value.props.label === "string" ? value.props.label.trim() : "";
    const given = value.type === "Rating" && binding.value === 0 ? null : binding.value;
    const readable = checklistAnswer(value, given);
    const name2 = label5 || binding.name;
    lines.push(`${name2}${/[?:]$/.test(name2) ? "" : ":"} ${answer(readable) || "\u2014"}`);
    return;
  }
  for (const prop of Object.values(value.props)) collect(prop, lines);
}
function formMessage(form) {
  const lines = [];
  collect(form.props.children ?? null, lines);
  return lines.join("\n");
}
function fieldAnswered(node) {
  const binding = node.props.value;
  const value = binding.value;
  if (node.type === "Rating") return typeof value === "number" && value > 0;
  if (node.type === "Checklist") return Array.isArray(value) && value.length > 0;
  if (typeof value === "string") return value.trim() !== "";
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value === "boolean") return true;
  return answer(value) !== "";
}
function formProgress(form) {
  const fields = [];
  collectFieldNodes(form.props.children ?? null, fields);
  let answered = 0;
  const blockers = [];
  for (const field3 of fields) {
    const binding = field3.props.value;
    if (field3.type === "Checklist") {
      const selected = Array.isArray(binding.value) ? binding.value.length : 0;
      const need = checklistNeed(field3.props, checklistOptions(field3.props.options)?.length ?? 0);
      if (need > 0 && selected < need) {
        blockers.push({ label: fieldLabel(field3), need, selected });
      }
      if (need > 0 ? selected >= need : selected > 0) answered += 1;
    } else if (fieldAnswered(field3)) {
      answered += 1;
    }
  }
  return { answered, total: fields.length, blockers };
}

// shared/core/acceptance.ts
var STATUS_ORDER = ["failed", "blocked", "untested", "skipped", "claimed", "passed"];
function record(value) {
  return value !== void 0 && isPlainObject(value) ? value : null;
}
function str(value) {
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}
function pick(item, keys) {
  for (const key of keys) {
    const value = str(item[key]);
    if (value !== null) return value;
  }
  return null;
}
function strings(value) {
  const items = Array.isArray(value) ? value : value === void 0 ? [] : [value];
  return items.flatMap((item) => {
    const text4 = str(item) ?? pick(record(item) ?? {}, ["text", "title", "name", "issue", "detail", "message"]);
    return text4 === null ? [] : [text4];
  });
}
var STATUS_WORDS = (() => {
  const table2 = {};
  const add = (word, ...keys) => keys.forEach((key) => table2[key] = word);
  add({ status: "passed", plain: true }, "pass", "passed", "passes", "passing", "ok", "success", "succeeded", "successful", "green", "yes", "y", "\u2713", "\u2714", "\u2714\uFE0F", "\u2705", "true");
  add({ status: "passed", plain: true }, "met", "verified", "accepted", "proven", "confirmed");
  add({ status: "failed", plain: true }, "fail", "failed", "fails", "failing", "failure", "red", "no", "n", "\u2717", "\u2718", "\u274C", "false");
  add({ status: "failed" }, "not met", "unmet", "error", "errored", "broken", "regressed", "rejected");
  add({ status: "blocked", plain: true }, "blocked");
  add({ status: "blocked" }, "blocker", "capture blocked", "captureblocked", "on hold", "waiting", "stuck");
  add({ status: "blocked", needsYou: true, plain: true }, "needs you", "needs user", "needs input", "needs decision", "needs approval", "waiting on you", "waiting on user", "waiting for you", "waiting for user", "awaiting user", "awaiting input", "awaiting you");
  add({ status: "untested", plain: true }, "untested", "not tested");
  add({ status: "untested" }, "not exercised", "unexercised", "not run", "pending", "unknown", "todo", "to do", "not started", "open", "missing", "no result", "unmeasured", "not measured", "?");
  add({ status: "untested", notApplicable: true, plain: true }, "n a", "na", "not applicable", "inapplicable", "\u2014", "-");
  add({ status: "claimed", plain: true }, "claimed");
  add({ status: "claimed" }, "reported", "unverified", "not verified", "self reported", "agent reported", "done", "complete", "completed", "implemented", "fixed", "ready", "says done");
  add({ status: "claimed", owner: true, plain: true }, "owner reported", "owner says", "owner says done", "owner claimed", "owner verified");
  add({ status: "skipped", plain: true }, "skipped", "skip", "skips");
  add({ status: "skipped" }, "no match", "no matches", "zero tests", "0 tests", "no tests", "ignored", "excluded");
  return table2;
})();
function statusWord(value) {
  if (value === true || value === false) return { status: value ? "passed" : "failed", plain: true };
  const raw = str(value);
  if (raw === null) return null;
  const key = raw.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  if (Object.hasOwn(STATUS_WORDS, key)) return STATUS_WORDS[key];
  return Object.hasOwn(STATUS_WORDS, raw) ? STATUS_WORDS[raw] : null;
}
var IMAGE_EXTENSION = /\.(png|jpe?g|gif|webp|svg|avif)$/i;
function fileLocation(raw) {
  const hash = /^(.*?)#L(\d+)(?:-L?(\d+))?$/.exec(raw);
  if (hash !== null) return { path: hash[1], line: Number(hash[2]), endLine: hash[3] === void 0 ? null : Number(hash[3]) };
  const colon = /^(.*?\.[A-Za-z][\w]{0,9}):(\d+)(?:(?::\d+)|(?:-(\d+)))?$/.exec(raw);
  if (colon !== null) return { path: colon[1], line: Number(colon[2]), endLine: colon[3] === void 0 ? null : Number(colon[3]) };
  return { path: raw, line: null, endLine: null };
}
function looksLikePath(raw) {
  if (/\s/.test(raw.replace(/\\ /g, ""))) return false;
  if (/^(\/|\.{1,2}\/|~\/|\$[A-Z_]+|[a-z]:[\\/])/i.test(raw)) return true;
  const location = fileLocation(raw).path;
  return /\.[A-Za-z][\w]{0,9}$/.test(location) && /[A-Za-z]/.test(location.replace(/\.[^.]*$/, ""));
}
function evidenceFromString(raw, label5) {
  if (/^https?:\/\//i.test(raw)) {
    let path = raw;
    try {
      path = new URL(raw).pathname;
    } catch {
      return { kind: "text", text: raw, label: label5 };
    }
    return /^https:/i.test(raw) && IMAGE_EXTENSION.test(path) ? { kind: "image", src: raw, label: label5 } : { kind: "url", url: raw, label: label5 };
  }
  if (looksLikePath(raw)) {
    const location = fileLocation(raw);
    if (location.line === null && IMAGE_EXTENSION.test(location.path)) return { kind: "image", src: location.path, label: label5 };
    return { kind: "file", path: location.path, line: location.line, endLine: location.endLine !== null && location.line !== null && location.endLine >= location.line ? location.endLine : null, label: label5 };
  }
  return { kind: "text", text: raw, label: label5 };
}
function readEvidence(value) {
  if (value === void 0 || value === null) return [];
  if (Array.isArray(value)) return value.flatMap((item2) => readEvidence(item2));
  const one = str(value);
  if (one !== null) return [evidenceFromString(one, null)];
  const item = record(value);
  if (item === null) return [];
  const label5 = pick(item, ["label", "title", "name", "caption", "kind"]);
  const url = pick(item, ["url", "href", "link"]);
  if (url !== null) return [evidenceFromString(url, label5)];
  const image = pick(item, ["image", "src", "screenshot"]);
  if (image !== null) return [{ kind: "image", src: image, label: label5 }];
  const path = pick(item, ["path", "file", "artifact"]);
  if (path !== null) {
    const location = fileLocation(path);
    const line = typeof item.line === "number" && Number.isSafeInteger(item.line) && item.line > 0 ? item.line : location.line;
    const end = typeof item.endLine === "number" && Number.isSafeInteger(item.endLine) ? item.endLine : location.endLine;
    if (line === null && IMAGE_EXTENSION.test(location.path)) return [{ kind: "image", src: location.path, label: label5 }];
    return [{ kind: "file", path: location.path, line, endLine: end !== null && line !== null && end >= line ? end : null, label: label5 }];
  }
  const text4 = pick(item, ["text", "output", "excerpt", "value", "summary"]);
  return text4 === null ? [] : [{ kind: "text", text: text4, label: label5 }];
}
var NAME_KEYS = ["name", "criterion", "title", "requirement", "check", "label", "item"];
var STATUS_KEYS = ["status", "state", "result", "outcome"];
var NOTE_KEYS = ["note", "reason", "why", "notes", "comment", "message"];
var BY_KEYS = ["by", "checkedBy", "verifiedBy", "checker", "reviewer", "verifier"];
var RUN_KEYS = ["run", "revision", "rev", "sha", "commit", "build", "job"];
var AT_KEYS = ["at", "time", "checkedAt", "date", "timestamp"];
var EVIDENCE_KEYS = ["evidence", "proof", "artifact", "artifacts", "receipt", "receipts", "screenshot"];
var CELL_COLUMN_KEYS = ["column", "condition", "platform", "device", "viewport", "env", "environment", "name"];
var ROW_KEYS = Object.fromEntries(
  [
    ...NAME_KEYS,
    ...STATUS_KEYS,
    ...NOTE_KEYS,
    ...BY_KEYS,
    ...RUN_KEYS,
    ...AT_KEYS,
    ...EVIDENCE_KEYS,
    "detail",
    "description",
    "required",
    "optional",
    "needs",
    "method",
    "id",
    "key",
    "cells",
    "owner",
    "area"
  ].map((key) => [key, true])
);
var NO_RESULT = {
  status: "untested",
  given: null,
  known: true,
  notApplicable: false,
  recorded: false,
  needs: null,
  note: null,
  by: null,
  method: null,
  run: null,
  at: null,
  evidence: []
};
function readCheck(value, fallback, owner = null) {
  if (value === void 0 || value === null) return NO_RESULT;
  const item = record(value);
  const statusValue = item === null ? value : STATUS_KEYS.map((key) => item[key]).find((field3) => field3 !== void 0 && field3 !== null);
  const word = statusWord(statusValue);
  const written = typeof statusValue === "boolean" ? null : str(statusValue);
  const needsField = item === null ? null : str(item.needs);
  let status;
  let notApplicable = false;
  let needs = null;
  let given = null;
  let known = true;
  if (word !== null) {
    status = word.status;
    notApplicable = word.notApplicable === true;
    if (word.needsYou === true) needs = "";
    if (written !== null && word.plain !== true) given = written;
  } else if (written !== null) {
    status = "untested";
    given = written;
    known = false;
  } else if (needsField !== null) {
    status = "blocked";
  } else if (fallback !== null) {
    status = fallback;
  } else {
    status = "untested";
  }
  if (needsField !== null && status !== "passed" && !notApplicable) needs = needsField;
  const fields = item ?? {};
  const by = pick(fields, BY_KEYS) ?? (status === "claimed" ? owner ?? (word?.owner === true ? "owner" : null) : null);
  const note = pick(fields, NOTE_KEYS);
  const method = pick(fields, ["method", "how", "tool", "via"]);
  const run = pick(fields, RUN_KEYS);
  const at2 = pick(fields, AT_KEYS);
  const evidence = EVIDENCE_KEYS.flatMap((key) => readEvidence(fields[key]));
  return {
    status,
    given,
    known,
    notApplicable,
    // A bare name, or a row with nothing but its name, records no result.
    recorded: word !== null || written !== null || needsField !== null || fallback !== null || [note, by, method, run, at2].some((part) => part !== null) || evidence.length > 0,
    needs,
    note,
    by,
    method,
    run,
    at: at2,
    evidence
  };
}
function worstStatus(checks) {
  let worst = null;
  for (const check of checks) {
    if (check.notApplicable) continue;
    const rank2 = STATUS_ORDER.indexOf(check.status);
    if (worst === null || rank2 < worst) worst = rank2;
  }
  return worst === null ? null : STATUS_ORDER[worst];
}
var LIST_KEYS = ["criteria", "rows", "items", "checks", "acceptance", "requirements", "results", "gates"];
function mapItems(value) {
  const entries2 = Object.entries(value);
  if (entries2.length === 0) return null;
  const items = [];
  for (const [name2, entry] of entries2) {
    const item = record(entry);
    if (item !== null) {
      const isCheck2 = STATUS_KEYS.some((key) => item[key] !== void 0) || item.cells !== void 0 || item.needs !== void 0;
      if (isCheck2) {
        items.push({ ...item, name: name2 });
        continue;
      }
      const isRow = Object.values(item).every((cell) => statusWord(cell) !== null || STATUS_KEYS.some((key) => record(cell)?.[key] !== void 0));
      if (!isRow) return null;
      items.push({ name: name2, cells: item });
    } else if (typeof entry === "string" || typeof entry === "boolean") {
      if (statusWord(entry) === null) return null;
      items.push({ name: name2, status: entry });
    } else return null;
  }
  return items;
}
function findSource(value) {
  const base = { columns: void 0, title: null, ownerComplete: null, statedVerdict: null, limitations: [], fallback: null, owner: null };
  if (Array.isArray(value)) return { ...base, items: value };
  const object = record(value);
  if (object === null) return "Acceptance needs a list of criteria [{name, status}] or [{name, cells: {column: status}}]";
  const title = pick(object, ["title", "subject", "feature", "game", "name", "goal"]);
  const ownerComplete = typeof object.complete === "boolean" ? object.complete : null;
  const statedVerdict = pick(object, ["verdict", "decision"]);
  const limitations = strings(object.limitations ?? object.caveats);
  const wrapper = { ...base, columns: object.columns, title, ownerComplete, statedVerdict, limitations };
  const blockers = strings(object.blockers).map((text4) => ({ name: text4, status: "blocked" }));
  for (const key of LIST_KEYS) {
    const items = object[key];
    if (Array.isArray(items)) return { ...wrapper, items: [...items, ...blockers] };
    const map = record(items);
    const mapped2 = map === null ? null : mapItems(map);
    if (mapped2 !== null) return { ...wrapper, items: [...mapped2, ...blockers] };
  }
  const matrix = record(object.matrix);
  if (matrix !== null) {
    const mapped2 = mapItems(matrix);
    if (mapped2 !== null) return { ...wrapper, items: [...mapped2, ...blockers] };
  }
  if (Array.isArray(object.matrix)) return { ...wrapper, items: [...object.matrix, ...blockers] };
  if (Array.isArray(object.contract)) {
    const owner = pick(object, ["owner", "by", "author"]) ?? "owner";
    return { ...wrapper, items: [...object.contract, ...blockers], fallback: "claimed", owner };
  }
  if (blockers.length > 0) return { ...wrapper, items: blockers };
  const mapped = mapItems(object);
  if (mapped !== null) return { ...base, items: mapped };
  return "Acceptance needs a list of criteria [{name, status}], {criteria: [...]}, a gate {matrix} or an owner result {contract}";
}
function readColumns(value) {
  if (!Array.isArray(value)) return null;
  const columns = [];
  for (const item of value) {
    const name2 = str(item) ?? pick(record(item) ?? {}, ["name", "key", "label", "title"]);
    if (name2 !== null && !columns.includes(name2)) columns.push(name2);
  }
  return columns;
}
function rowCells(item, given) {
  const cells = item.cells ?? item.conditions;
  const object = record(cells);
  if (object !== null) return new Map(Object.entries(object).map(([key, cell]) => [key.trim(), cell]));
  if (Array.isArray(cells)) {
    const map = /* @__PURE__ */ new Map();
    cells.forEach((cell, position) => {
      const named = pick(record(cell) ?? {}, CELL_COLUMN_KEYS);
      map.set(named ?? given?.[position] ?? `#${position + 1}`, cell);
    });
    return map;
  }
  return null;
}
function flatColumns(items) {
  const columns = [];
  for (const item of items) {
    for (const [key, value] of Object.entries(item)) {
      if (Object.hasOwn(ROW_KEYS, key) || columns.includes(key)) continue;
      const cell = record(value);
      if (statusWord(value) !== null || cell !== null && STATUS_KEYS.some((status) => cell[status] !== void 0)) columns.push(key);
    }
  }
  return columns;
}
function readAcceptance(value, columnsParam) {
  const source = findSource(value);
  if (typeof source === "string") return { ok: false, error: source };
  const rows = [];
  let unnamed = 0;
  for (const item of source.items) {
    const fields = record(item) ?? (str(item) !== null ? { name: str(item) } : null);
    if (fields === null || pick(fields, NAME_KEYS) === null) {
      unnamed++;
      continue;
    }
    rows.push(fields);
  }
  const given = readColumns(columnsParam) ?? readColumns(source.columns);
  const cellMaps = rows.map((row) => rowCells(row, given));
  const hasCells = cellMaps.some((cells) => cells !== null);
  const hasStatus = rows.some((row) => STATUS_KEYS.some((key) => row[key] !== void 0) || row.needs !== void 0);
  let dataColumns = [];
  if (hasCells) {
    for (const cells of cellMaps) for (const key of cells?.keys() ?? []) if (!dataColumns.includes(key)) dataColumns.push(key);
  } else if (given !== null || !hasStatus) {
    dataColumns = flatColumns(rows);
  }
  const flat = !hasCells && (given !== null ? given.length > 0 : dataColumns.length > 0);
  const columns = hasCells || flat ? given ?? dataColumns : [];
  const hiddenColumns = given === null ? 0 : dataColumns.filter((column) => !given.includes(column)).length;
  const matrix = columns.length > 0;
  const criteria = rows.map((row, index) => {
    const name2 = pick(row, NAME_KEYS);
    const optional = row.optional === true || row.required === false || str(row.required)?.toLowerCase() === "optional";
    const detail = pick(row, ["detail", "description"]);
    if (!matrix) {
      return { index, name: name2, detail, required: !optional, own: readCheck(row, source.fallback, source.owner), cells: null, stated: null };
    }
    const cells = cellMaps[index];
    const checks = columns.map((column) => readCheck(cells === null || cells === void 0 ? flat ? row[column] : void 0 : cells.get(column), source.fallback, source.owner));
    const ownCheck = readCheck({ ...row, status: null }, null, source.owner);
    const worst = worstStatus(checks);
    const statedWord = STATUS_KEYS.map((key) => statusWord(row[key])).find((word) => word !== null) ?? null;
    const status = worst ?? "untested";
    const stated = statedWord !== null && !statedWord.notApplicable && worst !== null && statedWord.status !== worst ? statedWord.status : null;
    const own = {
      ...ownCheck,
      status,
      given: null,
      known: true,
      notApplicable: worst === null && checks.length > 0,
      recorded: checks.some((check) => check.recorded),
      needs: ownCheck.needs
    };
    return { index, name: name2, detail, required: !optional, own, cells: checks, stated };
  });
  return {
    ok: true,
    report: {
      title: source.title,
      columns,
      hiddenColumns,
      criteria,
      unnamed,
      ownerComplete: source.ownerComplete,
      statedVerdict: source.statedVerdict,
      limitations: source.limitations
    }
  };
}
var STATUS_LABEL = {
  passed: "Passed",
  failed: "Failed",
  blocked: "Blocked",
  untested: "Not tested",
  claimed: "Claimed",
  skipped: "Skipped"
};
var COUNT_WORD = {
  passed: "proven",
  failed: "failing",
  blocked: "blocked",
  untested: "not tested",
  claimed: "only claimed",
  skipped: "skipped"
};
function checkLabel(check) {
  if (check.notApplicable) return "Not applicable";
  if (!check.recorded) return "No result recorded";
  const given = check.given === null ? "" : ` (${check.given})`;
  switch (check.status) {
    case "passed":
      return check.by === null ? `Passed${given}` : `Verified by ${check.by}${given}`;
    case "claimed":
      return `Claimed${check.by === null ? "" : ` by ${check.by}`}${given}, not independently checked`;
    case "untested":
      return check.known ? `Not tested${given}` : `Not tested: \u201C${check.given}\u201D is not a known status`;
    case "blocked":
      return check.needs !== null ? `Blocked, needs you${check.needs === "" ? "" : `: ${check.needs}`}` : `Blocked${given}`;
    default:
      return `${STATUS_LABEL[check.status]}${given}`;
  }
}
function emptyCounts() {
  return { passed: 0, failed: 0, blocked: 0, untested: 0, claimed: 0, skipped: 0 };
}
function plural(count2, one, many) {
  return `${count2} ${count2 === 1 ? one : many}`;
}
function acceptanceVerdict(report) {
  const counts = emptyCounts();
  let required = 0;
  let notApplicable = 0;
  let optionalTotal = 0;
  let optionalProven = 0;
  const needsYou = /* @__PURE__ */ new Map();
  const addNeed = (check, criterion, column) => {
    const what = check.needs || (check.note ?? "");
    const key = what.toLowerCase();
    let group = needsYou.get(key);
    if (group === void 0) needsYou.set(key, group = { what, where: [] });
    let place = group.where.find((entry) => entry.criterion === criterion);
    if (place === void 0) group.where.push(place = { criterion, columns: [] });
    if (column !== null) place.columns.push(column);
  };
  let cells = null;
  if (report.columns.length > 0) cells = { total: 0, counts: emptyCounts(), notApplicable: 0 };
  for (const criterion of report.criteria) {
    if (criterion.own.needs !== null && criterion.own.status !== "passed") addNeed(criterion.own, criterion.name, null);
    criterion.cells?.forEach((check, position) => {
      if (check.needs !== null) addNeed(check, criterion.name, report.columns[position] ?? "");
      if (cells === null || !criterion.required) return;
      if (check.notApplicable) cells.notApplicable++;
      else {
        cells.total++;
        cells.counts[check.status]++;
      }
    });
    if (criterion.own.notApplicable) {
      if (criterion.required) notApplicable++;
      continue;
    }
    if (!criterion.required) {
      optionalTotal++;
      if (criterion.own.status === "passed") optionalProven++;
      continue;
    }
    required++;
    counts[criterion.own.status]++;
  }
  const noun = optionalTotal > 0 ? ["required criterion", "required criteria"] : ["criterion", "criteria"];
  const parts = STATUS_ORDER.filter((status) => status !== "passed" && counts[status] > 0).map((status) => `${counts[status]} ${COUNT_WORD[status]}`);
  const proven = required === 0 ? plural(0, noun[0], noun[1]) : `${counts.passed} of ${plural(required, noun[0], noun[1])} proven`;
  let headline2;
  let tone3;
  if (report.criteria.length === 0) {
    headline2 = "No criteria";
    tone3 = "neutral";
  } else if (required === 0) {
    headline2 = optionalTotal > 0 ? "Nothing required" : "Not applicable";
    tone3 = "neutral";
  } else if (counts.passed === required) {
    headline2 = "Done";
    tone3 = "good";
  } else if (counts.failed + counts.blocked + counts.untested > 0) {
    headline2 = "Not done";
    tone3 = counts.failed > 0 ? "bad" : "warn";
  } else {
    headline2 = "Not proven";
    tone3 = "warn";
  }
  return {
    headline: headline2,
    tone: tone3,
    proven: headline2 === "Done" ? `all ${plural(required, noun[0], noun[1])} proven` : proven,
    counts,
    parts,
    cells,
    required,
    optional: { total: optionalTotal, proven: optionalProven },
    notApplicable,
    needsYou: [...needsYou.values()]
  };
}
function verdictLine(verdict) {
  if (verdict.headline === "No criteria") return "No criteria yet";
  return [`${verdict.headline}: ${verdict.proven}`, ...verdict.parts].join(" \xB7 ");
}

// shared/core/compare.ts
var LABEL_KEYS = ["label", "name", "title", "caption", "alt"];
var SRC_KEYS = ["src", "path", "url", "image"];
var ENTRY_KEYS = {
  src: true,
  path: true,
  url: true,
  image: true,
  note: true,
  detail: true,
  meta: true,
  label: true,
  name: true,
  title: true,
  caption: true,
  alt: true
};
function scalarText(value) {
  if (typeof value === "string") return value.trim() === "" ? null : value.trim();
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : null;
  if (typeof value === "boolean") return value ? "yes" : "no";
  return null;
}
function fileName(src) {
  const path = src.replace(/[?#].*$/, "");
  const name2 = path.split(/[\\/]/).filter((part) => part !== "").pop();
  try {
    return name2 === void 0 ? src : decodeURIComponent(name2);
  } catch {
    return name2 ?? src;
  }
}
function readMeta(entry) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (key, value) => {
    const text4 = scalarText(value);
    const id = metaKey(key);
    if (text4 === null || id === "" || seen.has(id)) return;
    seen.add(id);
    out.push([key.trim(), text4]);
  };
  if (entry.meta !== void 0 && isPlainObject(entry.meta)) for (const [key, value] of Object.entries(entry.meta)) add(key, value);
  for (const [key, value] of Object.entries(entry)) if (!Object.hasOwn(ENTRY_KEYS, key)) add(key, value);
  return out;
}
function readCompare(value) {
  if (!Array.isArray(value)) return { ok: false, error: "Compare needs a list of images: the reference first, then what to compare with it" };
  const images = [];
  let ignored = 0;
  for (const item of value) {
    const entry = isPlainObject(item) ? item : null;
    const raw = entry === null ? item : SRC_KEYS.map((key) => entry[key]).find((field3) => typeof field3 === "string" && field3.trim() !== "");
    if (typeof raw !== "string" || raw.trim() === "") {
      ignored++;
      continue;
    }
    const src = raw.trim();
    const given = entry === null ? null : LABEL_KEYS.map((key) => scalarText(entry[key])).find((label5) => label5 !== null) ?? null;
    images.push({
      src,
      label: given ?? (images.length === 0 ? "Reference" : fileName(src)),
      named: given !== null,
      note: entry === null ? null : scalarText(entry.note ?? entry.detail),
      meta: entry === null ? [] : readMeta(entry)
    });
  }
  return { ok: true, images, ignored };
}
function metaKey(key) {
  return key.toLowerCase().replace(/[\s_-]+/g, "");
}

// shared/core/perf-units.ts
function objectFields(value) {
  return value !== void 0 && isPlainObject(value) ? value : null;
}
var TIME = {
  ns: 1e-9,
  nanosecond: 1e-9,
  nanoseconds: 1e-9,
  us: 1e-6,
  "\xB5s": 1e-6,
  "\u03BCs": 1e-6,
  microsecond: 1e-6,
  microseconds: 1e-6,
  ms: 1e-3,
  millisecond: 1e-3,
  milliseconds: 1e-3,
  s: 1,
  sec: 1,
  secs: 1,
  second: 1,
  seconds: 1,
  min: 60,
  mins: 60,
  minute: 60,
  minutes: 60,
  h: 3600,
  hr: 3600,
  hrs: 3600,
  hour: 3600,
  hours: 3600
};
var BYTES = {
  b: 1,
  byte: 1,
  bytes: 1,
  kb: 1024,
  kib: 1024,
  mb: 1024 ** 2,
  mib: 1024 ** 2,
  gb: 1024 ** 3,
  gib: 1024 ** 3,
  tb: 1024 ** 4,
  tib: 1024 ** 4
};
var RATE = /^(?:ops?|req|requests|queries|it|iterations|runs|frames|events)\s*\/\s*(?:s|sec|second)$|^(?:hz|rps|qps|fps)$/i;
function unitInfo(unit) {
  const raw = (unit ?? "").trim();
  if (raw === "") return { kind: "count", factor: 1, label: null };
  if (raw === "%") return { kind: "percent", factor: 1, label: "%" };
  const lower = raw.toLowerCase();
  if (Object.hasOwn(TIME, raw)) return { kind: "time", factor: TIME[raw], label: raw };
  if (Object.hasOwn(TIME, lower) && lower !== "m") return { kind: "time", factor: TIME[lower], label: raw };
  if (Object.hasOwn(BYTES, lower)) return { kind: "bytes", factor: BYTES[lower], label: raw };
  if (RATE.test(raw)) return { kind: "rate", factor: 1, label: /^hz$/i.test(raw) ? "ops/s" : raw };
  return { kind: "count", factor: 1, label: raw };
}
function significant(value, digits = 3) {
  if (!Number.isFinite(value)) return "\u2014";
  if (value === 0) return "0";
  const magnitude = Math.floor(Math.log10(Math.abs(value)));
  const decimals2 = Math.min(6, Math.max(0, digits - 1 - magnitude));
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: decimals2, minimumFractionDigits: 0 }).format(
    Number(value.toFixed(decimals2))
  );
}
function attach(number, unit) {
  if (unit === null || unit === "") return number;
  if (/^[$€£¥]$/.test(unit)) return number.startsWith("-") || number.startsWith("\u2212") ? `${number[0]}${unit}${number.slice(1)}` : `${unit}${number}`;
  if (unit === "%") return `${number}%`;
  return `${number} ${unit}`;
}
function timeScale(seconds) {
  const size = Math.abs(seconds);
  if (size === 0) return [1e-3, "ms"];
  if (size < 1e-6) return [1e-9, "ns"];
  if (size < 1e-3) return [1e-6, "\xB5s"];
  if (size < 1) return [1e-3, "ms"];
  if (size < 120) return [1, "s"];
  if (size < 7200) return [60, "min"];
  return [3600, "h"];
}
function byteScale(bytes) {
  const size = Math.abs(bytes);
  if (size < 1024) return [1, "B"];
  if (size < 1024 ** 2) return [1024, "KB"];
  if (size < 1024 ** 3) return [1024 ** 2, "MB"];
  if (size < 1024 ** 4) return [1024 ** 3, "GB"];
  return [1024 ** 4, "TB"];
}
function countScale(value) {
  const size = Math.abs(value);
  if (size < 1e4) return [1, ""];
  if (size < 1e6) return [1e3, "K"];
  if (size < 1e9) return [1e6, "M"];
  return [1e9, "B"];
}
function formatAmount(value, unit, digits = 3, scaleBy = value) {
  if (!Number.isFinite(value)) return "\u2014";
  const info = unitInfo(unit);
  switch (info.kind) {
    case "time": {
      const [divisor, label5] = timeScale((Number.isFinite(scaleBy) ? scaleBy : value) * info.factor);
      return `${significant(value * info.factor / divisor, digits)} ${label5}`;
    }
    case "bytes": {
      const [divisor, label5] = byteScale((Number.isFinite(scaleBy) ? scaleBy : value) * info.factor);
      const scaled = value * info.factor / divisor;
      return `${label5 === "B" ? significant(Math.round(scaled), Math.max(digits, 4)) : significant(scaled, digits)} ${label5}`;
    }
    case "rate": {
      const [divisor, suffix] = countScale(Number.isFinite(scaleBy) ? scaleBy : value);
      return `${significant(value / divisor, digits)}${suffix} ${info.label}`;
    }
    case "percent":
      return `${significant(value, digits)}%`;
    case "count": {
      const [divisor, suffix] = countScale(Number.isFinite(scaleBy) ? scaleBy : value);
      const number = suffix === "" && Number.isInteger(value) ? significant(value, 12) : `${significant(value / divisor, digits)}${suffix}`;
      return attach(number, info.label);
    }
  }
}
function formatPercent(percent4) {
  if (!Number.isFinite(percent4)) return "\u2014";
  if (percent4 === 0) return "\xB10%";
  const sign = percent4 > 0 ? "+" : "\u2212";
  const size = Math.abs(percent4);
  if (size < 0.1) return `${sign}<0.1%`;
  return `${sign}${size >= 100 ? significant(size, 4) : size.toFixed(1)}%`;
}
function formatMs(ms, digits = 3) {
  return formatAmount(ms, "ms", digits);
}

// shared/core/transcript.ts
var MAX_WORDS = 6e4;
var TEXT_KEYS = ["punctuated_word", "word", "text", "content", "token"];
var SPEAKER_KEYS = ["speaker", "speaker_label", "spk", "speakerId", "speaker_id"];
var CONFIDENCE_KEYS = ["confidence", "probability", "score", "p"];
function str2(value) {
  return typeof value === "string" ? value : typeof value === "number" && Number.isFinite(value) ? String(value) : null;
}
function num(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string" && /^\s*-?\d+(\.\d+)?\s*$/.test(value)) return Number(value);
  return null;
}
function first(fields, keys, read) {
  for (const key of keys) {
    const value = read(fields[key]);
    if (value !== null) return value;
  }
  return null;
}
function speakerName(value) {
  if (value === null) return null;
  const text4 = String(value).trim();
  if (text4 === "") return null;
  return /^\d+$/.test(text4) || /^[A-Z]$/.test(text4) ? `Speaker ${text4}` : text4;
}
function rawWord(item, inherited) {
  if (typeof item === "string") {
    const text5 = item.trim();
    return text5 === "" ? null : { text: text5, start: null, end: null, speaker: inherited, confidence: null };
  }
  const fields = objectFields(item);
  if (fields === null) return null;
  const text4 = first(fields, TEXT_KEYS, str2)?.trim() ?? "";
  if (text4 === "") return null;
  const start = num(fields.start) ?? num(fields.start_time) ?? num(fields.from);
  const end = num(fields.end) ?? num(fields.end_time) ?? num(fields.to);
  const confidence = first(fields, CONFIDENCE_KEYS, num);
  return {
    text: text4,
    start,
    end,
    speaker: speakerName(first(fields, SPEAKER_KEYS, str2)) ?? inherited,
    confidence: confidence !== null && confidence >= 0 && confidence <= 1 ? confidence : null
  };
}
function inMilliseconds(times, unit) {
  if (unit !== null) return /^(ms|milliseconds?)$/i.test(unit.trim());
  return times.length > 0 && times.every(Number.isInteger) && Math.max(...times) >= 1e3;
}
function timedWords(raws, unit) {
  const times = raws.flatMap((raw) => [raw.start, raw.end]).filter((time) => time !== null);
  const scale = inMilliseconds(times, unit) ? 1 / 1e3 : 1;
  let untimed = 0;
  const words = raws.map((raw) => {
    const start = raw.start === null ? null : raw.start * scale;
    const end = raw.end === null ? start : raw.end * scale;
    const usable = start !== null && end !== null && start >= 0 && end >= start;
    if (!usable && (raw.start !== null || raw.end !== null)) untimed++;
    return {
      text: raw.text,
      start: usable ? start : null,
      end: usable ? end : null,
      timing: usable ? "word" : "none",
      window: null,
      speaker: raw.speaker,
      confidence: raw.confidence
    };
  });
  return { words, untimed };
}
function segmentWords(text4, start, end, speaker) {
  const pieces2 = text4.split(/\s+/).filter((piece) => piece !== "");
  if (start === null || end === null || !(end >= start) || start < 0) {
    return pieces2.map((piece) => ({ text: piece, start: null, end: null, timing: "none", window: null, speaker, confidence: null }));
  }
  if (pieces2.length === 1) return [{ text: pieces2[0], start, end, timing: "word", window: null, speaker, confidence: null }];
  const total = pieces2.reduce((sum2, piece) => sum2 + piece.length + 1, 0);
  let at2 = 0;
  return pieces2.map((piece) => {
    const from = start + (end - start) * at2 / total;
    at2 += piece.length + 1;
    const to = start + (end - start) * at2 / total;
    return { text: piece, start: from, end: to, timing: "segment", window: { start, end }, speaker, confidence: null };
  });
}
function bestTiming(words) {
  if (words.some((word) => word.timing === "word")) return "word";
  if (words.some((word) => word.timing === "segment")) return "segment";
  return "none";
}
var CUE_TIME = /^\s*((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})\s*-->\s*((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})/;
function cueSeconds(text4) {
  const parts = text4.replace(",", ".").split(":").map(Number);
  return parts.reduce((sum2, part) => sum2 * 60 + part, 0);
}
function subtitleWords(text4) {
  const words = [];
  const lines = text4.split(/\r?\n/);
  for (let index = 0; index < lines.length; index++) {
    const match = CUE_TIME.exec(lines[index]);
    if (match === null) continue;
    const start = cueSeconds(match[1]);
    const end = cueSeconds(match[2]);
    const body = [];
    while (index + 1 < lines.length && lines[index + 1].trim() !== "" && !CUE_TIME.test(lines[index + 1])) body.push(lines[++index]);
    let cue = body.join(" ");
    const voice = /<v(?:\.[^\s>]*)?\s+([^>]+)>/.exec(cue);
    cue = cue.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
    words.push(...segmentWords(cue, start, end, voice === null ? null : voice[1].trim()));
  }
  return words;
}
function details(...parts) {
  const kept = parts.filter((part) => typeof part === "string" && part.trim() !== "");
  return kept.length === 0 ? null : kept.join(" \xB7 ");
}
function whisperCpp(fields, list2) {
  const words = [];
  for (const entry of list2) {
    const segment = objectFields(entry);
    if (segment === null) continue;
    const offsets = objectFields(segment.offsets);
    const from = offsets === null ? null : num(offsets.from);
    const to = offsets === null ? null : num(offsets.to);
    const tokens = Array.isArray(segment.tokens) ? segment.tokens : [];
    const built = [];
    for (const token of tokens) {
      const item = objectFields(token);
      const text5 = item === null ? null : str2(item.text);
      if (item === null || text5 === null || /^\[_[A-Z]+_?.*\]$/.test(text5.trim()) || text5.trim() === "") continue;
      const tokenOffsets = objectFields(item.offsets);
      const start = tokenOffsets === null ? null : num(tokenOffsets.from);
      const end = tokenOffsets === null ? null : num(tokenOffsets.to);
      const p = num(item.p);
      const current = built[built.length - 1];
      if (current === void 0 || /^\s/.test(text5)) built.push({ text: text5.trim(), start, end, p: p === null ? [] : [p] });
      else {
        current.text += text5;
        current.end = end ?? current.end;
        if (p !== null) current.p.push(p);
      }
    }
    if (built.length > 0) {
      for (const word of built) {
        const usable = word.start !== null && word.end !== null && word.end >= word.start;
        words.push({
          text: word.text,
          start: usable ? word.start / 1e3 : null,
          end: usable ? word.end / 1e3 : null,
          timing: usable ? "word" : "none",
          window: null,
          speaker: null,
          confidence: word.p.length === 0 ? null : word.p.reduce((sum2, p) => sum2 + p, 0) / word.p.length
        });
      }
      continue;
    }
    const text4 = str2(segment.text) ?? "";
    const speaker = speakerName(str2(segment.speaker));
    words.push(...segmentWords(text4, from === null ? null : from / 1e3, to === null ? null : to / 1e3, speaker));
  }
  const params = objectFields(fields.params);
  const model = params === null ? null : str2(params.model);
  const result = objectFields(fields.result);
  const name2 = model === null ? "whisper.cpp" : `whisper.cpp ${model.replace(/^.*[\\/]/, "").replace(/^ggml-/, "").replace(/\.bin$/, "")}`;
  return { words, source: "whisper.cpp", detail: details(result === null ? null : str2(result.language)), name: name2, untimed: 0 };
}
function whisperSegments(fields, list2, unit) {
  const raws = [];
  const segmentOnly = [];
  let timedByWords = false;
  for (const entry of list2) {
    const segment = objectFields(entry);
    if (segment === null) continue;
    const speaker = speakerName(first(segment, SPEAKER_KEYS, str2));
    if (Array.isArray(segment.words) && segment.words.length > 0) {
      timedByWords = true;
      for (const word of segment.words) {
        const raw = rawWord(word, speaker);
        if (raw !== null) raws.push(raw);
      }
    } else {
      const start = num(segment.start);
      const end = num(segment.end);
      for (const word of segmentWords(str2(segment.text) ?? "", start, end, speaker)) {
        segmentOnly.push(word);
        raws.push({ text: word.text, start: null, end: null, speaker, confidence: null });
      }
    }
  }
  if (!timedByWords) {
    const scale = inMilliseconds(segmentOnly.flatMap((word) => word.window === null ? [] : [word.window.start, word.window.end]), unit) ? 1 / 1e3 : 1;
    const words2 = scale === 1 ? segmentOnly : segmentOnly.map((word) => scaleWord(word, scale));
    return { words: words2, source: "whisper", detail: details(str2(fields.language), str2(fields.model)), name: str2(fields.model), untimed: 0 };
  }
  const { words, untimed } = timedWords(raws, unit);
  return { words, source: "whisper", detail: details(str2(fields.language), str2(fields.model)), name: str2(fields.model), untimed };
}
function scaleWord(word, scale) {
  return {
    ...word,
    start: word.start === null ? null : word.start * scale,
    end: word.end === null ? null : word.end * scale,
    window: word.window === null ? null : { start: word.window.start * scale, end: word.window.end * scale }
  };
}
function wordList(list2, unit) {
  const rows = list2.map((item) => objectFields(item));
  const multiWord = rows.some((row) => row !== null && typeof row.text === "string" && /\S\s+\S/.test(row.text.trim()) && row.word === void 0);
  if (multiWord) {
    const times = rows.flatMap((row) => row === null ? [] : [num(row.start), num(row.end)]).filter((time) => time !== null);
    const scale = inMilliseconds(times, unit) ? 1 / 1e3 : 1;
    const words2 = rows.flatMap((row) => {
      if (row === null) return [];
      const start = num(row.start);
      const end = num(row.end);
      return segmentWords(str2(row.text) ?? "", start === null ? null : start * scale, end === null ? null : end * scale, speakerName(first(row, SPEAKER_KEYS, str2)));
    });
    return { words: words2, source: "rows", detail: null, name: null, untimed: 0 };
  }
  const raws = list2.map((item) => rawWord(item, null)).filter((raw) => raw !== null);
  const { words, untimed } = timedWords(raws, unit);
  return { words, source: "words", detail: null, name: null, untimed };
}
function textContent(text4) {
  if (text4.split(/\r?\n/, 40).some((line) => CUE_TIME.test(line))) return { words: subtitleWords(text4), source: "subtitles", detail: null, name: null, untimed: 0 };
  const words = text4.replace(/^WEBVTT.*$/m, "").split(/\s+/).filter((piece) => piece !== "").map((piece) => ({ text: piece, start: null, end: null, timing: "none", window: null, speaker: null, confidence: null }));
  return { words, source: "text", detail: null, name: null, untimed: 0 };
}
function content(value, unit) {
  if (typeof value === "string") return textContent(value);
  if (Array.isArray(value)) return wordList(value, unit);
  const fields = objectFields(value);
  if (fields === null) return null;
  const ownUnit = str2(fields.unit) ?? unit;
  if (Array.isArray(fields.transcription)) return whisperCpp(fields, fields.transcription);
  const results = objectFields(fields.results);
  if (results !== null && Array.isArray(results.channels)) {
    const channel = objectFields(results.channels[0]);
    const alternative = channel !== null && Array.isArray(channel.alternatives) ? objectFields(channel.alternatives[0]) : null;
    if (alternative !== null && Array.isArray(alternative.words)) {
      const metadata = objectFields(fields.metadata);
      const models = metadata === null ? null : objectFields(metadata.model_info);
      const model = models === null ? null : objectFields(Object.values(models)[0]);
      const read = wordList(alternative.words, ownUnit ?? "s");
      return { ...read, source: "deepgram", name: model === null ? "Deepgram" : `Deepgram ${str2(model.name) ?? ""}`.trim(), detail: details(str2(channel?.detected_language)) };
    }
  }
  if (Array.isArray(fields.segments) && fields.segments.some((segment) => objectFields(segment) !== null)) {
    return whisperSegments(fields, fields.segments, ownUnit);
  }
  if (Array.isArray(fields.words)) {
    const assembly = typeof fields.audio_duration === "number" || typeof fields.acoustic_model === "string" || typeof fields.speech_model === "string";
    const read = wordList(fields.words, ownUnit ?? (assembly ? "ms" : null));
    return { ...read, source: assembly ? "assemblyai" : read.source, name: assembly ? "AssemblyAI" : null, detail: details(str2(fields.language), str2(fields.language_code), str2(fields.model)) };
  }
  if (Array.isArray(fields.word_segments)) return { ...wordList(fields.word_segments, ownUnit), source: "whisper" };
  if (typeof fields.text === "string") return textContent(fields.text);
  return null;
}
function trackOf(value, position) {
  const fields = typeof value === "string" || Array.isArray(value) ? null : objectFields(value);
  const unit = fields === null ? null : str2(fields.unit);
  const inner = fields !== null && fields.words !== void 0 && !Array.isArray(fields.words) ? fields.words : value;
  const read = content(inner, unit);
  if (read === null) return `track ${position + 1} has no words, text or segments`;
  if (read.words.length > MAX_WORDS) return `track ${position + 1} has ${read.words.length.toLocaleString("en-US")} words; at most ${MAX_WORDS.toLocaleString("en-US")} can be compared`;
  const given = fields === null ? null : str2(fields.name) ?? str2(fields.label) ?? str2(fields.title);
  const name2 = given?.trim() || read.name || (position === 0 ? "Reference" : `Transcript ${position + 1}`);
  const detail = details(fields === null ? null : str2(fields.model) === name2 ? null : str2(fields.model), fields === null ? null : str2(fields.detail), read.detail);
  return { name: name2, words: read.words, source: read.source, detail, timing: bestTiming(read.words), untimed: read.untimed };
}
function looksLikeWord(item) {
  const fields = objectFields(item);
  if (fields === null) return false;
  if (fields.words !== void 0 || fields.segments !== void 0 || fields.transcription !== void 0 || fields.name !== void 0) return false;
  return (num(fields.start) !== null || num(fields.end) !== null) && (typeof fields.word === "string" || typeof fields.text === "string");
}
function readTracks(value) {
  if (value === void 0 || value === null) return { ok: false, error: "Transcript needs tracks: [{name, words: [{text, start, end}]} | {name, text}]" };
  if (Array.isArray(value) && value.length === 0) return { ok: true, tracks: [] };
  const fields = objectFields(value);
  let items;
  if (fields !== null && Array.isArray(fields.tracks)) items = fields.tracks;
  else if (Array.isArray(value) && !looksLikeWord(value[0]) && !value.every((item) => typeof item === "string" && !/\s/.test(item.trim()))) items = value;
  else items = [value];
  const tracks = [];
  for (const [position, item] of items.entries()) {
    const track = trackOf(item, position);
    if (typeof track === "string") return { ok: false, error: track };
    tracks.push(track);
  }
  return { ok: true, tracks };
}
var UNITS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 };
var TEENS = {
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  sixteen: 16,
  seventeen: 17,
  eighteen: 18,
  nineteen: 19
};
var TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
var SCALES = { thousand: 1e3, million: 1e6, billion: 1e9 };
var ORDINALS = {
  first: "one",
  second: "two",
  third: "three",
  fifth: "five",
  eighth: "eight",
  ninth: "nine",
  twelfth: "twelve"
};
function cardinalOf(word) {
  if (Object.hasOwn(ORDINALS, word)) return ORDINALS[word];
  if (word.endsWith("ieth")) {
    const base = `${word.slice(0, -4)}y`;
    return Object.hasOwn(TENS, base) ? base : null;
  }
  if (word.endsWith("th")) {
    const base = word.slice(0, -2);
    return Object.hasOwn(UNITS, base) || Object.hasOwn(TEENS, base) || Object.hasOwn(SCALES, base) || base === "hundred" ? base : null;
  }
  return null;
}
function numberKind(word) {
  if (word === "zero") return "zero";
  if (Object.hasOwn(UNITS, word)) return "unit";
  if (Object.hasOwn(TEENS, word)) return "teen";
  if (Object.hasOwn(TENS, word)) return "ten";
  if (word === "hundred") return "hundred";
  if (Object.hasOwn(SCALES, word)) return "scale";
  return null;
}
function pieces(text4) {
  return text4.normalize("NFKC").toLowerCase().replace(/[\u2018\u2019\u02bc]/g, "'").replace(/(\d),(?=\d{3}\b)/g, "$1").replace(/(\d):(?=\d{2}\b)/g, "$1").replace(/(\d)\s*%/g, "$1 percent").replace(/&/g, " and ").replace(/'/g, "").replace(/(\d)\.(?=\d)/g, "$1\0").replace(/[^\p{L}\p{N}\p{M}\u0000]+/gu, " ").replace(/\u0000/g, ".").split(" ").filter((piece) => piece !== "");
}
function spokenNumber(list2, at2) {
  const group = numberGroup(list2, at2);
  if (group === null) return null;
  if (!group.ordinal && !group.scaled && group.value > 0 && group.value < 100 && group.next < list2.length) {
    const word = list2[group.next].text;
    if (word === "oh" && group.next + 1 < list2.length && Object.hasOwn(UNITS, list2[group.next + 1].text)) {
      const unit = UNITS[list2[group.next + 1].text];
      return { key: `${group.value}0${unit}`, next: group.next + 2 };
    }
    const kind = numberKind(word) ?? numberKind(cardinalOf(word) ?? "");
    if (kind === "teen" || kind === "ten") {
      const second = numberGroup(list2, group.next);
      if (second !== null && !second.scaled && second.value >= 10 && second.value < 100) {
        return { key: `${group.value}${second.value}${second.ordinal ? "th" : ""}`, next: second.next };
      }
    }
  }
  return { key: `${group.value}${group.ordinal ? "th" : ""}`, next: group.next };
}
function numberGroup(list2, at2) {
  let total = 0;
  let current = 0;
  let last = null;
  let lastScale = Infinity;
  let index = at2;
  let ordinal = false;
  let scaled = false;
  while (index < list2.length) {
    let word = list2[index].text;
    if (word === "and" && (last === "hundred" || last === "scale") && index + 1 < list2.length) {
      const after = numberKind(list2[index + 1].text) ?? numberKind(cardinalOf(list2[index + 1].text) ?? "");
      if (after === "unit" || after === "teen" || after === "ten") {
        index++;
        continue;
      }
      break;
    }
    const cardinal = numberKind(word) === null ? cardinalOf(word) : null;
    if (cardinal !== null) word = cardinal;
    const kind = numberKind(word);
    if (kind === null) break;
    let accepted = true;
    switch (kind) {
      case "zero":
        if (last !== null) accepted = false;
        else {
          index++;
          return { value: 0, next: index, ordinal: false, scaled: false };
        }
        break;
      case "unit":
        if (last === null || last === "ten" || last === "hundred" || last === "scale") current += UNITS[word];
        else accepted = false;
        break;
      case "teen":
      case "ten":
        if (last === null || last === "hundred" || last === "scale") current += kind === "teen" ? TEENS[word] : TENS[word];
        else accepted = false;
        break;
      case "hundred":
        if ((last === "unit" || last === "teen") && current < 100) {
          current *= 100;
          scaled = true;
        } else accepted = false;
        break;
      case "scale": {
        const scale = SCALES[word];
        if (last !== null && last !== "scale" && last !== "zero" && scale < lastScale) {
          total += current * scale;
          current = 0;
          lastScale = scale;
          scaled = true;
        } else accepted = false;
        break;
      }
    }
    if (!accepted) break;
    last = kind;
    index++;
    if (cardinal !== null) {
      ordinal = true;
      break;
    }
  }
  if (last === null) return null;
  return { value: total + current, next: index, ordinal, scaled };
}
function digitKey(text4) {
  const ordinal = /^(\d+)(st|nd|rd|th)$/.exec(text4);
  return ordinal === null ? text4 : `${Number(ordinal[1])}th`;
}
function tokenize2(words) {
  const list2 = [];
  words.forEach((word, index2) => {
    for (const text4 of pieces(word.text)) list2.push({ text: text4, word: index2 });
  });
  const tokens = [];
  let index = 0;
  while (index < list2.length) {
    const piece = list2[index];
    const spoken = spokenNumber(list2, index);
    if (spoken !== null) {
      tokens.push({ key: spoken.key, from: piece.word, to: list2[spoken.next - 1].word });
      index = spoken.next;
      continue;
    }
    tokens.push({ key: /^\d/.test(piece.text) ? digitKey(piece.text) : piece.text, from: piece.word, to: piece.word });
    index++;
  }
  return tokens;
}
var MAX_CELLS = 4e6;
var DIAGONAL = 0;
var UP = 1;
var LEFT = 2;
function align(ref, hyp, penalty = null) {
  const ops = [];
  alignRange(ref, hyp, 0, ref.length, 0, hyp.length, penalty, ops, 0);
  return ops;
}
function alignRange(ref, hyp, r0, r1, h0, h1, penalty, out, depth) {
  while (r0 < r1 && h0 < h1 && ref[r0].key === hyp[h0].key && (penalty === null || penalty(r0, h0) < 0.5)) {
    out.push({ kind: "match", ref: r0++, hyp: h0++ });
  }
  const tail = [];
  while (r1 > r0 && h1 > h0 && ref[r1 - 1].key === hyp[h1 - 1].key && (penalty === null || penalty(r1 - 1, h1 - 1) < 0.5)) {
    tail.push({ kind: "match", ref: --r1, hyp: --h1 });
  }
  const n = r1 - r0;
  const m = h1 - h0;
  if (n === 0 || m === 0) {
    for (let index = r0; index < r1; index++) out.push({ kind: "del", ref: index, hyp: null });
    for (let index = h0; index < h1; index++) out.push({ kind: "ins", ref: null, hyp: index });
  } else if ((n + 1) * (m + 1) <= MAX_CELLS) {
    table(ref, hyp, r0, r1, h0, h1, penalty, out, Infinity);
  } else {
    const anchors = depth < 8 ? uniqueAnchors(ref, hyp, r0, r1, h0, h1) : [];
    if (anchors.length === 0) {
      table(ref, hyp, r0, r1, h0, h1, penalty, out, Math.max(Math.abs(n - m) + 64, Math.floor(MAX_CELLS / (n + 1) / 2)));
    } else {
      let r = r0;
      let h = h0;
      for (const [ra, ha] of anchors) {
        alignRange(ref, hyp, r, ra, h, ha, penalty, out, depth + 1);
        out.push({ kind: "match", ref: ra, hyp: ha });
        r = ra + 1;
        h = ha + 1;
      }
      alignRange(ref, hyp, r, r1, h, h1, penalty, out, depth + 1);
    }
  }
  for (let index = tail.length - 1; index >= 0; index--) out.push(tail[index]);
}
function uniqueAnchors(ref, hyp, r0, r1, h0, h1) {
  const count2 = (tokens, from, to) => {
    const seen = /* @__PURE__ */ new Map();
    for (let index = from; index < to; index++) seen.set(tokens[index].key, seen.has(tokens[index].key) ? -1 : index);
    return seen;
  };
  const inRef = count2(ref, r0, r1);
  const inHyp = count2(hyp, h0, h1);
  const pairs = [];
  for (let index = r0; index < r1; index++) {
    const key = ref[index].key;
    const there = inHyp.get(key);
    if (inRef.get(key) === index && there !== void 0 && there >= 0) pairs.push([index, there]);
  }
  const tails = [];
  const previous = new Array(pairs.length).fill(-1);
  for (let index = 0; index < pairs.length; index++) {
    let low = 0;
    let high = tails.length;
    while (low < high) {
      const middle = low + high >> 1;
      if (pairs[tails[middle]][1] < pairs[index][1]) low = middle + 1;
      else high = middle;
    }
    if (low > 0) previous[index] = tails[low - 1];
    tails[low] = index;
  }
  const chain = [];
  for (let index = tails.length === 0 ? -1 : tails[tails.length - 1]; index >= 0; index = previous[index]) chain.push(pairs[index]);
  return chain.reverse();
}
function table(ref, hyp, r0, r1, h0, h1, penalty, out, band) {
  const n = r1 - r0;
  const m = h1 - h0;
  const epsilon = 0.5 / (n + m + 1);
  const width = m + 1;
  const moves = new Uint8Array((n + 1) * width);
  let previous = new Float64Array(width);
  let current = new Float64Array(width);
  for (let j2 = 0; j2 <= m; j2++) {
    previous[j2] = j2;
    moves[j2] = LEFT;
  }
  for (let i2 = 1; i2 <= n; i2++) {
    const centre = Math.round(i2 * m / n);
    const low = Math.max(1, centre - band);
    const high = Math.min(m, centre + band);
    current.fill(Infinity);
    current[0] = i2;
    moves[i2 * width] = UP;
    const key = ref[r0 + i2 - 1].key;
    for (let j2 = low; j2 <= high; j2++) {
      const same = key === hyp[h0 + j2 - 1].key;
      const tie = penalty === null ? same ? 0 : 0.5 : penalty(r0 + i2 - 1, h0 + j2 - 1);
      const diagonal = previous[j2 - 1] + (same ? 0 : 1) + epsilon * tie;
      const up = previous[j2] + 1 + epsilon * 0.75;
      const left = current[j2 - 1] + 1 + epsilon * 0.75;
      let best = diagonal;
      let move = DIAGONAL;
      if (up < best) {
        best = up;
        move = UP;
      }
      if (left < best) {
        best = left;
        move = LEFT;
      }
      current[j2] = best;
      moves[i2 * width + j2] = move;
    }
    [previous, current] = [current, previous];
  }
  const steps = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    const move = i === 0 ? LEFT : j === 0 ? UP : moves[i * width + j];
    if (move === DIAGONAL) {
      const kind = ref[r0 + i - 1].key === hyp[h0 + j - 1].key ? "match" : "sub";
      steps.push({ kind, ref: r0 + i - 1, hyp: h0 + j - 1 });
      i--;
      j--;
    } else if (move === UP) {
      steps.push({ kind: "del", ref: r0 + i - 1, hyp: null });
      i--;
    } else {
      steps.push({ kind: "ins", ref: null, hyp: h0 + j - 1 });
      j--;
    }
  }
  for (let index = steps.length - 1; index >= 0; index--) out.push(steps[index]);
}
function midpoint(words, token) {
  const start = words[token.from].start;
  const end = words[token.to].end;
  return start === null || end === null ? null : (start + end) / 2;
}
function mapSpeakers(pairs) {
  const tally = /* @__PURE__ */ new Map();
  for (const [hyp, ref] of pairs) tally.set(`${hyp}\0${ref}`, (tally.get(`${hyp}\0${ref}`) ?? 0) + 1);
  const ranked = [...tally.entries()].map(([key, count2]) => {
    const [hyp, ref] = key.split("\0");
    return { hyp, ref, count: count2, same: hyp === ref };
  }).sort((a, b) => b.count - a.count || Number(b.same) - Number(a.same) || a.hyp.localeCompare(b.hyp));
  const map = /* @__PURE__ */ new Map();
  const taken = /* @__PURE__ */ new Set();
  for (const { hyp, ref } of ranked) {
    if (map.has(hyp) || taken.has(ref)) continue;
    map.set(hyp, ref);
    taken.add(ref);
  }
  for (const [hyp] of pairs) if (!map.has(hyp)) map.set(hyp, null);
  return map;
}
function wordsText(words, range) {
  return range === null ? "" : words.slice(range[0], range[1] + 1).map((word) => word.text).join(" ");
}
function span(words, range) {
  if (range === null) return null;
  let start = null;
  let end = null;
  for (let index = range[0]; index <= range[1]; index++) {
    const word = words[index];
    if (word.start !== null) start = start === null ? word.start : Math.min(start, word.start);
    if (word.end !== null) end = end === null ? word.end : Math.max(end, word.end);
  }
  return start === null || end === null ? null : [start, end];
}
function extend(range, from, to) {
  return range === null ? [from, to] : [Math.min(range[0], from), Math.max(range[1], to)];
}
function compare2(reference, refTokens, track, index) {
  const hypTokens = tokenize2(track.words);
  const timed = reference.timing !== "none" && track.timing !== "none";
  const refMid = timed ? refTokens.map((token) => midpoint(reference.words, token)) : [];
  const hypMid = timed ? hypTokens.map((token) => midpoint(track.words, token)) : [];
  const penalty = timed ? (r, h) => {
    const a = refMid[r];
    const b = hypMid[h];
    if (a === null || b === null) return refTokens[r].key === hypTokens[h].key ? 0 : 0.5;
    return Math.min(1, Math.abs(a - b) / 2);
  } : null;
  const ops = align(refTokens, hypTokens, penalty);
  const hypStatus = track.words.map(() => "ok");
  const refStatus = reference.words.map(() => "ok");
  const pairedRef = track.words.map(() => null);
  let hits = 0;
  let substitutions = 0;
  let deletions = 0;
  let insertions = 0;
  const worse = (current, next, order) => order.indexOf(next) > order.indexOf(current) ? next : current;
  for (const op of ops) {
    const refToken = op.ref === null ? null : refTokens[op.ref];
    const hypToken = op.hyp === null ? null : hypTokens[op.hyp];
    if (op.kind === "match") hits++;
    else if (op.kind === "sub") substitutions++;
    else if (op.kind === "del") deletions++;
    else insertions++;
    if (refToken !== null) {
      const status = op.kind === "match" ? "ok" : op.kind === "sub" ? "sub" : "del";
      for (let word = refToken.from; word <= refToken.to; word++) refStatus[word] = worse(refStatus[word], status, ["ok", "sub", "del"]);
    }
    if (hypToken !== null) {
      const status = op.kind === "match" ? "ok" : op.kind === "sub" ? "sub" : "ins";
      for (let word = hypToken.from; word <= hypToken.to; word++) {
        hypStatus[word] = worse(hypStatus[word], status, ["ok", "ins", "sub"]);
        if (refToken !== null && pairedRef[word] === null) pairedRef[word] = refToken.from;
      }
    }
  }
  const bothSpeak = reference.words.some((word) => word.speaker !== null) && track.words.some((word) => word.speaker !== null);
  const pairs = [];
  if (bothSpeak) {
    track.words.forEach((word, position) => {
      const paired = pairedRef[position];
      const other = paired === null ? null : reference.words[paired].speaker;
      if (word.speaker !== null && other !== null && other !== void 0) pairs.push([word.speaker, other]);
    });
  }
  const speakerMap = mapSpeakers(pairs);
  const speakerWrong = track.words.map((word, position) => {
    const paired = pairedRef[position];
    if (!bothSpeak || paired === null || word.speaker === null) return false;
    const other = reference.words[paired].speaker;
    return other !== null && speakerMap.get(word.speaker) !== other;
  });
  const speakerErrors = bothSpeak ? speakerWrong.filter(Boolean).length : null;
  const counts = { words: refTokens.length, hits, substitutions, deletions, insertions, speaker: speakerErrors };
  const wer = refTokens.length === 0 ? null : (substitutions + deletions + insertions) / refTokens.length;
  return {
    track: index,
    ops,
    counts,
    wer,
    hypStatus,
    refStatus,
    pairedRef,
    speakerWrong,
    speakerMap,
    regions: regionsOf(index, ops, refTokens, hypTokens, reference, track, speakerWrong, speakerMap)
  };
}
function regionsOf(index, ops, refTokens, hypTokens, reference, track, speakerWrong, speakerMap) {
  const regions = [];
  let run = null;
  const close = () => {
    if (run === null) return;
    const kinds = [...run.kinds];
    const kind = kinds.length === 1 ? kinds[0] : kinds.every((kind2) => kind2 === "sub" || kind2 === "del") || kinds.every((kind2) => kind2 === "sub" || kind2 === "ins") ? "sub" : "mixed";
    const timing = span(reference.words, run.ref) ?? span(track.words, run.hyp) ?? nearTime(run, ops, refTokens, reference);
    regions.push({
      track: index,
      kind,
      ref: run.ref,
      hyp: run.hyp,
      start: timing === null ? null : timing[0],
      end: timing === null ? null : timing[1],
      refText: wordsText(reference.words, run.ref),
      hypText: wordsText(track.words, run.hyp),
      speakers: null
    });
    run = null;
  };
  for (const op of ops) {
    if (op.kind === "match") {
      close();
      continue;
    }
    run ??= { kinds: /* @__PURE__ */ new Set(), ref: null, hyp: null };
    run.kinds.add(op.kind);
    if (op.ref !== null) run.ref = extend(run.ref, refTokens[op.ref].from, refTokens[op.ref].to);
    if (op.hyp !== null) run.hyp = extend(run.hyp, hypTokens[op.hyp].from, hypTokens[op.hyp].to);
  }
  close();
  let from = -1;
  for (let position = 0; position <= track.words.length; position++) {
    const wrong = position < track.words.length && speakerWrong[position];
    if (wrong && from < 0) from = position;
    const breaks = from >= 0 && (!wrong || track.words[position].speaker !== track.words[from].speaker);
    if (breaks) {
      const hyp = [from, position - 1];
      const words = track.words.slice(from, position);
      const pairedRefs = ops.filter((op) => op.hyp !== null && op.ref !== null && hypTokens[op.hyp].from >= from && hypTokens[op.hyp].to <= position - 1).map((op) => refTokens[op.ref]);
      const ref = pairedRefs.length === 0 ? null : [pairedRefs[0].from, pairedRefs[pairedRefs.length - 1].to];
      const timing = span(reference.words, ref) ?? span(track.words, hyp);
      const given = words[0].speaker ?? "";
      const expected = ref === null ? null : reference.words[ref[0]].speaker;
      regions.push({
        track: index,
        kind: "speaker",
        ref,
        hyp,
        start: timing === null ? null : timing[0],
        end: timing === null ? null : timing[1],
        refText: wordsText(reference.words, ref),
        hypText: wordsText(track.words, hyp),
        speakers: [expected ?? "another speaker", speakerMap.get(given) ?? given]
      });
      from = wrong ? position : -1;
    }
  }
  return regions;
}
function nearTime(run, ops, refTokens, reference) {
  if (run.hyp === null) return null;
  let before = null;
  for (const op of ops) {
    if (op.ref !== null) before = refTokens[op.ref].to;
    if (op.hyp !== null && op.kind === "ins") break;
  }
  const word = before === null ? reference.words.find((item) => item.start !== null) : reference.words[before];
  if (word === void 0 || word.end === null || word.start === null) return null;
  const at2 = before === null ? word.start : word.end;
  return [at2, at2];
}
function byTime(a, b) {
  if (a.start === null || b.start === null) return a.start === null ? b.start === null ? 0 : 1 : -1;
  return a.start - b.start || a.track - b.track;
}
function analyse(tracks) {
  if (tracks.length === 0) return null;
  const reference = tracks[0];
  const refTokens = tokenize2(reference.words);
  const comparisons = tracks.slice(1).map((track, position) => compare2(reference, refTokens, track, position + 1));
  const regions = comparisons.flatMap((comparison) => comparison.regions).sort(byTime);
  return { tracks, reference, refTokens, comparisons, regions };
}
function formatWer(wer) {
  const percent4 = wer * 100;
  return `${percent4 >= 10 || percent4 === 0 ? percent4.toFixed(percent4 % 1 === 0 ? 0 : 1) : percent4.toFixed(1)}%`;
}
function countsText(counts) {
  const parts = [
    counts.substitutions > 0 ? `${counts.substitutions} misheard` : null,
    counts.deletions > 0 ? `${counts.deletions} missing` : null,
    counts.insertions > 0 ? `${counts.insertions} extra` : null,
    counts.speaker !== null && counts.speaker > 0 ? `${counts.speaker} with the wrong speaker` : null
  ].filter((part) => part !== null);
  return parts.length === 0 ? "no errors" : parts.join(" \xB7 ");
}

// shared/core/benchmark.ts
var NOISE_PERCENT = 1;
var USAGE = "Benchmark needs [{name, before, after}], hyperfine --export-json or vitest bench --outputJson output";
function numeric(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string" && /^\s*[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?\s*$/i.test(value)) return Number(value);
  return null;
}
function label2(value) {
  return typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : "";
}
function verdictWords(rows) {
  const kinds = new Set(rows.map((row) => `${unitInfo(row.unit).kind}:${row.better}`));
  if (kinds.size === 1) {
    const only = [...kinds][0];
    if (only === "time:lower" || only === "rate:higher") return { better: "faster", worse: "slower" };
    if (only === "bytes:lower") return { better: "smaller", worse: "larger" };
  }
  return { better: "better", worse: "worse" };
}
function verdictOf(before, after, better, noise) {
  const delta = after - before;
  if (delta === 0) return "same";
  if (before !== 0 && Math.abs(delta / before) * 100 < NOISE_PERCENT) return "same";
  if (noise !== null && Math.abs(delta) <= noise) return "same";
  return delta < 0 === (better === "lower") ? "better" : "worse";
}
function readContext(value) {
  const fields = objectFields(value);
  if (fields === null) return null;
  const context = {};
  for (const [key, item] of Object.entries(fields)) {
    const text4 = typeof item === "boolean" ? item ? "yes" : "no" : label2(item);
    if (key.trim() !== "" && text4 !== "") context[key.trim()] = text4;
  }
  return Object.keys(context).length === 0 ? null : context;
}
function sameCondition(a, b) {
  const normal = (text4) => text4.trim().toLowerCase().replace(/\s+/g, " ");
  return normal(a) === normal(b);
}
function mergeContexts(...contexts) {
  const present = contexts.filter((context) => context !== null);
  return present.length === 0 ? null : Object.assign({}, ...present);
}
function compareContexts(before, after, varies = []) {
  if (before === null && after === null) return null;
  const varied = new Set(varies.map((key) => key.trim().toLowerCase()));
  const result = { differing: [], oneSided: [], varied: [], same: {} };
  for (const key of /* @__PURE__ */ new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])) {
    const change = {
      key,
      before: before !== null && Object.hasOwn(before, key) ? before[key] : null,
      after: after !== null && Object.hasOwn(after, key) ? after[key] : null
    };
    if (change.before !== null && change.after !== null && sameCondition(change.before, change.after)) result.same[key] = change.before;
    else if (varied.has(key.toLowerCase())) result.varied.push(change);
    else if (change.before === null || change.after === null) result.oneSided.push(change);
    else result.differing.push(change);
  }
  const state = result.differing.length > 0 ? "differs" : result.oneSided.length > 0 ? "partial" : "matched";
  return { state, ...result };
}
function sharedContext(contexts) {
  const [first3, ...rest] = contexts;
  if (first3 === void 0 || first3 === null || rest.some((context) => context === null)) return {};
  const shared = {};
  for (const [key, value] of Object.entries(first3)) {
    if (rest.every((context) => context !== null && Object.hasOwn(context, key) && sameCondition(context[key], value))) shared[key] = value;
  }
  return shared;
}
function sampleStddev(values) {
  if (values.length < 2) return null;
  const mean = values.reduce((sum2, n) => sum2 + n, 0) / values.length;
  return Math.sqrt(values.reduce((sum2, n) => sum2 + (n - mean) ** 2, 0) / (values.length - 1));
}
function readSide(value) {
  const single = numeric(value);
  if (single !== null) return { value: single, samples: [], spread: null, context: null };
  const fields = objectFields(value);
  const repeats = fields === null ? value : fields.runs ?? fields.times ?? fields.samples ?? fields.values;
  const samples = Array.isArray(repeats) ? repeats.flatMap((item) => numeric(item) ?? []) : [];
  const given = fields === null ? null : numeric(fields.value ?? fields.mean ?? fields.median);
  if (given === null && samples.length === 0) return null;
  return {
    value: given ?? samples.reduce((sum2, n) => sum2 + n, 0) / samples.length,
    samples,
    spread: (fields === null ? null : numeric(fields.stddev ?? fields.sd)) ?? sampleStddev(samples),
    context: fields === null ? null : readContext(fields.context)
  };
}
function labels(value) {
  if (Array.isArray(value)) return value.map(label2).filter((text4) => text4 !== "");
  const one = label2(value);
  return one === "" ? [] : one.split(/\s*,\s*/);
}
function readComparisons(items, unit) {
  const rows = [];
  let ignored = 0;
  for (const item of items) {
    const fields = objectFields(item);
    if (fields === null) {
      ignored++;
      continue;
    }
    const name2 = label2(fields.name ?? fields.label ?? fields.title ?? fields.metric);
    const beforeSide = readSide(fields.before ?? fields.baseline ?? fields.old);
    const afterSide = readSide(fields.after ?? fields.current ?? fields.new);
    if (name2 === "" || beforeSide === null || afterSide === null) {
      ignored++;
      continue;
    }
    const before = beforeSide.value;
    const after = afterSide.value;
    const better = label2(fields.better).toLowerCase() === "higher" ? "higher" : "lower";
    const rowUnit = label2(fields.unit) || unit;
    const spreads = [fields.stddev, fields.sd, fields.noise, fields.beforeStddev, fields.afterStddev].map(numeric).concat(beforeSide.spread, afterSide.spread).filter((n) => n !== null && n >= 0);
    const noise = spreads.length === 0 ? null : Math.max(...spreads);
    const shared = readContext(fields.context ?? fields.conditions);
    const contextBefore = mergeContexts(shared, readContext(fields.contextBefore ?? fields.beforeContext), beforeSide.context);
    const contextAfter = mergeContexts(shared, readContext(fields.contextAfter ?? fields.afterContext), afterSide.context);
    const comparability = compareContexts(contextBefore, contextAfter, labels(fields.varies ?? fields.vary));
    rows.push({
      name: name2,
      before,
      after,
      unit: rowUnit === "" ? null : rowUnit,
      better,
      delta: after - before,
      percent: before === 0 ? null : (after - before) / Math.abs(before) * 100,
      noise,
      verdict: verdictOf(before, after, better, noise),
      note: label2(fields.note ?? fields.detail) || null,
      beforeSamples: beforeSide.samples,
      afterSamples: afterSide.samples,
      contextBefore,
      contextAfter,
      comparability,
      comparable: comparability?.state !== "differs"
    });
  }
  const judged = rows.filter((row) => row.comparable);
  const counts = { better: 0, worse: 0, same: 0 };
  for (const row of judged) counts[row.verdict]++;
  let geomean = null;
  if (judged.length > 1 && judged.every((row) => row.before > 0 && row.after > 0)) {
    const logs = judged.map((row) => Math.log(row.better === "lower" ? row.after / row.before : row.before / row.after));
    geomean = Math.exp(logs.reduce((sum2, n) => sum2 + n, 0) / logs.length);
  }
  const anyContext = rows.some((row) => row.comparability !== null);
  return {
    kind: "compare",
    rows,
    counts,
    incomparable: rows.length - judged.length,
    shared: anyContext ? sharedContext(rows.flatMap((row) => [row.contextBefore, row.contextAfter])) : {},
    words: verdictWords(rows),
    geomean,
    ignored
  };
}
function rankRuns(runs) {
  const sorted = [...runs].sort((a, b) => a.mean - b.mean);
  const fastest = sorted[0];
  return sorted.map((run) => {
    if (fastest === void 0 || !(fastest.mean > 0)) return { ...run, ratio: 1, ratioStddev: null };
    const ratio = run.mean / fastest.mean;
    const ratioStddev = run.error === null || fastest.error === null || !(run.mean > 0) ? null : ratio * Math.sqrt((run.error / run.mean) ** 2 + (fastest.error / fastest.mean) ** 2);
    return { ...run, ratio, ratioStddev };
  });
}
function numbers(value) {
  return Array.isArray(value) ? value.flatMap((item) => typeof item === "number" && Number.isFinite(item) ? [item] : []) : [];
}
function extent(fields, mean, times) {
  const min = numeric(fields.min) ?? (times.length > 0 ? Math.min(...times) : mean);
  const max = numeric(fields.max) ?? (times.length > 0 ? Math.max(...times) : mean);
  return { min, max };
}
function readHyperfine(results) {
  const runs = [];
  let ignored = 0;
  for (const item of results) {
    const fields = objectFields(item);
    const mean = numeric(fields?.mean);
    if (fields === null || mean === null) {
      ignored++;
      continue;
    }
    const times = numbers(fields.times);
    const parameters = Object.entries(objectFields(fields.parameters) ?? {}).map(([key, value]) => `${key}=${label2(value)}`);
    const name2 = label2(fields.command) || parameters.join(" ") || `Command ${runs.length + 1}`;
    const facts = [];
    const user = numeric(fields.user);
    const system = numeric(fields.system);
    if (user !== null) facts.push({ label: "User", value: user, unit: "s" });
    if (system !== null) facts.push({ label: "System", value: system, unit: "s" });
    const memory = numbers(fields.memory_usage_byte);
    if (memory.length > 0) facts.push({ label: "Peak memory", value: Math.max(...memory), unit: "B" });
    facts.push({ label: "Runs", value: times.length > 0 ? times.length : 1, unit: null });
    const exits = numbers(fields.exit_codes);
    runs.push({
      name: name2,
      mean,
      stddev: numeric(fields.stddev),
      error: numeric(fields.stddev),
      p99: null,
      median: numeric(fields.median),
      ...extent(fields, mean, times),
      times,
      facts,
      failed: exits.some((code) => code !== 0)
    });
  }
  return { kind: "runs", tool: "hyperfine", unit: "s", groups: [{ name: null, source: null, runs: rankRuns(runs) }], ignored };
}
function readVitest(files) {
  const groups = [];
  let ignored = 0;
  for (const file of files) {
    const fileFields = objectFields(file);
    if (fileFields === null || !Array.isArray(fileFields.groups)) continue;
    for (const group of fileFields.groups) {
      const groupFields = objectFields(group);
      if (groupFields === null || !Array.isArray(groupFields.benchmarks)) continue;
      const runs = [];
      for (const bench of groupFields.benchmarks) {
        const fields = objectFields(bench);
        const mean = numeric(fields?.mean);
        if (fields === null || mean === null) {
          ignored++;
          continue;
        }
        const times = numbers(fields.samples);
        const facts = [];
        const hz = numeric(fields.hz);
        const rme = numeric(fields.rme);
        const samples = numeric(fields.sampleCount) ?? (times.length > 0 ? times.length : null);
        const p99 = numeric(fields.p99);
        if (hz !== null) facts.push({ label: "Throughput", value: hz, unit: "ops/s" });
        if (rme !== null) facts.push({ label: "\xB1 rme", value: rme, unit: "%" });
        if (p99 !== null) facts.push({ label: "p99", value: p99, unit: "ms" });
        if (samples !== null) facts.push({ label: "Samples", value: samples, unit: null });
        runs.push({
          name: label2(fields.name) || `Benchmark ${runs.length + 1}`,
          mean,
          stddev: numeric(fields.sd),
          error: numeric(fields.sem),
          p99,
          median: numeric(fields.median),
          ...extent(fields, mean, times),
          times,
          facts,
          failed: false
        });
      }
      if (runs.length === 0) continue;
      const parts = label2(groupFields.fullName).split(" > ");
      const fileName2 = label2(fileFields.filepath).split(/[/\\]/).pop() ?? "";
      const source = parts.length > 1 ? parts[0] : fileName2 || null;
      const name2 = parts.length > 1 ? parts.slice(1).join(" \u203A ") : parts[0] || null;
      groups.push({ name: name2, source, runs: rankRuns(runs) });
    }
  }
  return { kind: "runs", tool: "vitest", unit: "ms", groups, ignored };
}
function readRunList(items, unit) {
  const runs = [];
  let ignored = 0;
  for (const item of items) {
    const fields = objectFields(item);
    const mean = numeric(fields?.mean);
    if (fields === null || mean === null) {
      ignored++;
      continue;
    }
    const times = numbers(fields.times);
    runs.push({
      name: label2(fields.name ?? fields.command) || `Run ${runs.length + 1}`,
      mean,
      stddev: numeric(fields.stddev ?? fields.sd),
      error: numeric(fields.stddev ?? fields.sd),
      p99: null,
      median: numeric(fields.median),
      ...extent(fields, mean, times),
      times,
      facts: times.length > 0 ? [{ label: "Runs", value: times.length, unit: null }] : [],
      failed: false
    });
  }
  return { kind: "runs", tool: "list", unit: unit ?? "ms", groups: [{ name: null, source: null, runs: rankRuns(runs) }], ignored };
}
var RUN_STATUS = {
  ok: "ok",
  pass: "ok",
  passed: "ok",
  success: "ok",
  succeeded: "ok",
  done: "ok",
  complete: "ok",
  completed: "ok",
  measured: "ok",
  failed: "failed",
  fail: "failed",
  failure: "failed",
  error: "failed",
  errored: "failed",
  crash: "failed",
  crashed: "failed",
  aborted: "failed",
  killed: "failed",
  timeout: "timeout",
  "timed out": "timeout",
  timedout: "timeout"
};
var KEY_UNIT = /^(.+?)\s*\(([^)]+)\)$|^(.+?)[_\s-](ms|s|us|µs|ns|kb|mb|gb|mib|gib|pct)$/i;
var HIGHER_IS_BETTER = /fps|frame.?rate|throughput|ops|[rq]ps|hz|score|accuracy|hit|speed/i;
function metricColumn(key, spec, unit) {
  const written = KEY_UNIT.exec(key);
  const base = written === null ? key : written[1] ?? written[3];
  const keyUnit = written === null ? /fps/i.test(key) ? "fps" : null : written[2] ?? (written[4].toLowerCase() === "pct" ? "%" : written[4]);
  const metricUnit = label2(spec?.unit) || keyUnit || unit || null;
  const direction = label2(spec?.better).toLowerCase();
  const better = direction === "higher" || direction === "lower" ? direction : HIGHER_IS_BETTER.test(base) || unitInfo(metricUnit).kind === "rate" ? "higher" : "lower";
  const name2 = label2(spec?.label ?? spec?.title) || (/^fps$/i.test(base) ? "FPS" : base.replace(/_/g, " "));
  return { key, label: name2, unit: metricUnit, better };
}
function varyingConditions(runs) {
  const shared = runs.length === 0 ? {} : sharedContext(runs.map((run) => run.context));
  return [...new Set(runs.flatMap((run) => Object.keys(run.context)))].filter((key) => !Object.hasOwn(shared, key));
}
function readAllRuns(items, spec, groupBy, unit) {
  const specs = {};
  const order = [];
  if (Array.isArray(spec)) {
    for (const entry of spec) {
      const fields = objectFields(entry);
      const key = label2(fields?.key ?? fields?.name ?? fields?.metric);
      if (fields === null || key === "" || Object.hasOwn(specs, key)) continue;
      specs[key] = fields;
      order.push(key);
    }
  } else {
    for (const [key, entry] of Object.entries(objectFields(spec) ?? {})) {
      specs[key] = objectFields(entry) ?? { unit: label2(entry) };
      order.push(key);
    }
  }
  const runs = [];
  let ignored = 0;
  for (const item of items) {
    const fields = objectFields(item);
    if (fields === null) {
      ignored++;
      continue;
    }
    const values = {};
    for (const [key, raw] of Object.entries(objectFields(fields.metrics ?? fields.values) ?? {})) {
      const detail = objectFields(raw);
      const value = numeric(detail === null ? raw : detail.value);
      if (!order.includes(key)) order.push(key);
      if (detail !== null && !Object.hasOwn(specs, key)) specs[key] = detail;
      if (value !== null) values[key] = value;
    }
    const written = label2(fields.status ?? fields.outcome).toLowerCase().replace(/[_-]+/g, " ");
    const status = written === "" ? "ok" : RUN_STATUS[written] ?? "other";
    runs.push({
      name: label2(fields.name ?? fields.run ?? fields.label ?? fields.title ?? fields.id) || `Run ${runs.length + 1}`,
      status,
      statusLabel: status === "ok" || written === "" || written === status || written === "fail" ? null : written,
      values,
      context: readContext(fields.context ?? fields.conditions) ?? {},
      note: label2(fields.note ?? fields.detail ?? fields.reason ?? fields.error) || null
    });
  }
  const counts = { ok: 0, failed: 0, timeout: 0, other: 0 };
  for (const run of runs) counts[run.status]++;
  const varying = varyingConditions(runs);
  const wanted = label2(groupBy).toLowerCase();
  return {
    kind: "all-runs",
    metrics: order.map((key) => metricColumn(key, specs[key] ?? null, unit)),
    runs,
    counts,
    shared: runs.length === 0 ? {} : sharedContext(runs.map((run) => run.context)),
    varying,
    groupBy: varying.find((key) => key.toLowerCase() === wanted) ?? null,
    ignored
  };
}
function readBenchmark(value, unit) {
  if (value === void 0 || value === null) return { ok: false, error: USAGE };
  const fields = objectFields(value);
  if (fields !== null) {
    if (Array.isArray(fields.runs)) return { ok: true, report: readAllRuns(fields.runs, fields.metrics, fields.groupBy ?? fields.group, unit) };
    if (Array.isArray(fields.results)) return { ok: true, report: readHyperfine(fields.results) };
    if (Array.isArray(fields.files)) {
      const report = readVitest(fields.files);
      return report.groups.length === 0 && report.ignored === 0 ? { ok: false, error: "This vitest bench report has no benchmarks" } : { ok: true, report };
    }
    return { ok: false, error: USAGE };
  }
  if (!Array.isArray(value)) return { ok: false, error: USAGE };
  if (value.some((item) => objectFields(objectFields(item)?.metrics) !== null)) return { ok: true, report: readAllRuns(value, void 0, void 0, unit) };
  const runList = value.some((item) => {
    const row = objectFields(item);
    return row !== null && numeric(row.mean) !== null && row.before === void 0;
  });
  return { ok: true, report: runList ? readRunList(value, unit) : readComparisons(value, unit) };
}
function formatRatio(ratio, spread) {
  const digits = (n) => n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2);
  return spread === null ? digits(ratio) : `${digits(ratio)} \xB1 ${digits(spread)}`;
}

// shared/core/treemap.ts
var USAGE2 = "Treemap needs [{path, size}], [{name, children}], an esbuild metafile or du -k output";
function draft(name2) {
  return { name: name2, own: 0, total: null, children: /* @__PURE__ */ new Map(), package: false };
}
function child(parent, name2) {
  let found = parent.children.get(name2);
  if (found === void 0) {
    found = draft(name2);
    parent.children.set(name2, found);
  }
  return found;
}
function pathSegments(path) {
  const parts = path.split(/[/\\]+/).filter((part) => part !== "" && part !== ".");
  while (parts[0] === "..") parts.shift();
  return parts;
}
var REST_NAME = "(rest)";
function freeze(node, path) {
  const children3 = [...node.children.values()].map((kid) => freeze(kid, path === "" ? kid.name : `${path}/${kid.name}`));
  let sum2 = children3.reduce((total, kid) => total + kid.value, 0);
  if (children3.length > 0 && node.own > 0) {
    children3.push({ name: REST_NAME, path: `${path}/${REST_NAME}`, value: node.own, children: [], package: false });
    sum2 += node.own;
  } else if (children3.length === 0) {
    sum2 = node.own;
  }
  if (node.total !== null && node.total > sum2) {
    if (children3.length > 0) children3.push({ name: REST_NAME, path: `${path}/${REST_NAME}`, value: node.total - sum2, children: [], package: false });
    sum2 = node.total;
  }
  const merged = [];
  for (const kid of children3) {
    const same = kid.name === REST_NAME ? merged.find((other) => other.name === REST_NAME) : void 0;
    if (same === void 0) merged.push(kid);
    else merged[merged.indexOf(same)] = { ...same, value: same.value + kid.value };
  }
  merged.sort((a, b) => b.value - a.value || a.name.localeCompare(b.name));
  return { name: node.name, path, value: sum2, children: merged, package: node.package };
}
function trimRoot(root) {
  let node = root;
  while (node.children.length === 1 && node.children[0].children.length > 0) node = node.children[0];
  return node;
}
function positive(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
}
function label3(value) {
  return typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : "";
}
function readList(items) {
  const root = draft("");
  let ignored = 0;
  let bytes = false;
  let nested = false;
  const addNested = (parent, fields) => {
    const name2 = label3(fields.name ?? fields.label ?? fields.path);
    const size = positive(fields.size ?? fields.value ?? fields.bytes);
    const kids = Array.isArray(fields.children) ? fields.children : null;
    if (name2 === "" || size === null && (kids === null || kids.length === 0)) return false;
    const node = child(parent, name2);
    if (kids !== null && kids.length > 0) {
      nested = true;
      if (size !== null) node.total = (node.total ?? 0) + size;
      for (const kid of kids) {
        const kidFields = objectFields(kid);
        if (kidFields === null || !addNested(node, kidFields)) ignored++;
      }
    } else if (size !== null) {
      node.own += size;
    }
    return true;
  };
  for (const item of items) {
    const fields = objectFields(item);
    if (fields === null) {
      ignored++;
      continue;
    }
    if (fields.bytes !== void 0) bytes = true;
    if (Array.isArray(fields.children)) {
      if (!addNested(root, fields)) ignored++;
      continue;
    }
    const path = label3(fields.path ?? fields.name ?? fields.label);
    const size = positive(fields.size ?? fields.value ?? fields.bytes);
    const parts = pathSegments(path);
    if (parts.length === 0 || size === null) {
      ignored++;
      continue;
    }
    let node = root;
    for (const part of parts) node = child(node, part);
    node.own += size;
  }
  return { root, ignored, bytes, nested };
}
function packagePath(path) {
  const parts = pathSegments(path);
  const at2 = parts.lastIndexOf("node_modules");
  if (at2 === -1 || at2 + 1 >= parts.length) return null;
  const scoped = parts[at2 + 1].startsWith("@") && at2 + 2 < parts.length;
  const name2 = scoped ? `${parts[at2 + 1]}/${parts[at2 + 2]}` : parts[at2 + 1];
  return { package: name2, rest: parts.slice(at2 + (scoped ? 3 : 2)) };
}
function readMetafile(outputs) {
  const root = draft("");
  let ignored = 0;
  const files = Object.entries(outputs).flatMap(([name2, output]) => {
    const inputs = name2.endsWith(".map") ? null : objectFields(objectFields(output)?.inputs);
    return inputs === null ? [] : [{ name: name2, inputs }];
  });
  for (const { name: outputName, inputs } of files) {
    const base = files.length > 1 ? child(root, pathSegments(outputName).pop() ?? outputName) : root;
    for (const [inputPath, input] of Object.entries(inputs)) {
      const bytes = objectFields(input)?.bytesInOutput;
      const size = positive(bytes);
      if (size === null) {
        if (bytes !== 0) ignored++;
        continue;
      }
      const pkg = packagePath(inputPath);
      let node = base;
      if (pkg !== null) {
        node = child(child(node, "node_modules"), pkg.package);
        node.package = true;
        for (const part of pkg.rest) node = child(node, part);
      } else {
        const parts = pathSegments(inputPath);
        for (const part of parts.length === 0 ? [inputPath] : parts) node = child(node, part);
      }
      node.own += size;
    }
  }
  return { root, ignored };
}
var DU_SUFFIX = { "": 1024, b: 1, k: 1024, m: 1024 ** 2, g: 1024 ** 3, t: 1024 ** 4, p: 1024 ** 5 };
function duLine(line) {
  const match = /^\s*(\d+(?:[.,]\d+)?)\s*([bkmgtp])?i?b?\s+(.+?)\s*$/i.exec(line);
  if (match === null) return null;
  const amount = Number(match[1].replace(",", "."));
  const factor = DU_SUFFIX[(match[2] ?? "").toLowerCase()];
  return { bytes: amount * factor, path: match[3] };
}
function readDu(text4) {
  const root = draft("");
  let ignored = 0;
  let lines = 0;
  for (const raw of text4.split(/\r?\n/)) {
    if (raw.trim() === "") continue;
    const parsed = duLine(raw);
    const parts = parsed === null ? [] : pathSegments(parsed.path);
    if (parsed === null || parts.length === 0) {
      ignored++;
      continue;
    }
    lines++;
    let node = root;
    for (const part of parts) node = child(node, part);
    if (parsed.bytes > 0) node.total = Math.max(node.total ?? 0, parsed.bytes);
  }
  return { root, ignored, lines };
}
function readTreemap(value, unit) {
  if (value === void 0 || value === null) return { ok: false, error: USAGE2 };
  let result = null;
  let source = "list";
  let defaultUnit = null;
  const fields = objectFields(value);
  const outputs = objectFields(fields?.outputs);
  if (typeof value === "string") {
    const du = readDu(value);
    if (du.lines === 0) return { ok: false, error: "No du lines (size<TAB>path) in this text" };
    result = du;
    source = "du";
    defaultUnit = "B";
  } else if (outputs !== null) {
    result = readMetafile(outputs);
    source = "esbuild";
    defaultUnit = "B";
  } else if (fields !== null && Array.isArray(fields.children)) {
    const list2 = readList([value]);
    result = list2;
    source = "tree";
    if (list2.bytes) defaultUnit = "B";
  } else if (Array.isArray(value)) {
    const list2 = readList(value);
    result = list2;
    source = list2.nested ? "tree" : "list";
    if (list2.bytes) defaultUnit = "B";
  }
  if (result === null) return { ok: false, error: USAGE2 };
  const root = trimRoot(freeze(result.root, ""));
  return { ok: true, treemap: { source, root, unit: unit ?? defaultUnit, ignored: result.ignored } };
}
function findNode(root, path) {
  if (path === root.path) return root;
  for (const kid of root.children) {
    if (path === kid.path || path.startsWith(`${kid.path}/`)) return findNode(kid, path);
  }
  return null;
}
function trail(root, path) {
  const chain = [root];
  for (let node = root; node.path !== path; ) {
    const next = node.children.find((kid) => path === kid.path || path.startsWith(`${kid.path}/`));
    if (next === void 0) return [root];
    chain.push(next);
    node = next;
  }
  return chain;
}
var MAX_CHILDREN = 24;
var MIN_SHARE = 4e-3;
function visibleChildren(node, limit = MAX_CHILDREN) {
  const kept = [];
  const rest = [];
  for (const kid of node.children) {
    if (kept.length < limit && kid.value >= node.value * MIN_SHARE) kept.push(kid);
    else rest.push(kid);
  }
  if (rest.length === 1) {
    kept.push(rest[0]);
    rest.length = 0;
  }
  if (rest.length === 0) return { nodes: kept, folded: kept.map(() => 0) };
  const value = rest.reduce((sum2, kid) => sum2 + kid.value, 0);
  const more = { name: `${rest.length} more`, path: `${node.path}/\u2026more`, value, children: [], package: false };
  return { nodes: [...kept, more], folded: [...kept.map(() => 0), rest.length] };
}

// shared/core/waterfall.ts
var PHASES = ["blocked", "dns", "connect", "ssl", "send", "wait", "receive"];
var USAGE3 = "Waterfall needs [{name, start, duration}], a HAR (Load a .har) or Chrome trace events";
function numeric2(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
function label4(value) {
  return typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : "";
}
function spanTone(value) {
  return value === "neutral" || value === "good" || value === "warn" || value === "bad" || value === "info" ? value : null;
}
function draft2(name2, start, end, rest = {}) {
  return { name: name2, start, end, parent: null, tone: null, detail: null, request: null, phases: [], failed: false, track: false, ...rest };
}
function buildWaterfall(source, drafts, markers, ignored, origin) {
  const zero = origin ?? (drafts.length === 0 ? 0 : Math.min(...drafts.map((item) => item.start)));
  const kids = drafts.map(() => []);
  const roots = [];
  drafts.forEach((item, index) => {
    const parent = item.parent;
    if (parent !== null && parent !== index && parent >= 0 && parent < drafts.length) kids[parent].push(index);
    else roots.push(index);
  });
  const byStart = (a, b) => drafts[a].start - drafts[b].start || drafts[b].end - drafts[a].end || a - b;
  const order = [];
  const depthOf = /* @__PURE__ */ new Map();
  const parentOf = /* @__PURE__ */ new Map();
  const childrenOf = /* @__PURE__ */ new Map();
  const visit = (index, depth, parent) => {
    if (depthOf.has(index)) return;
    depthOf.set(index, depth);
    parentOf.set(index, parent);
    childrenOf.set(index, []);
    if (parent !== null) childrenOf.get(parent).push(index);
    order.push(index);
    for (const child2 of [...kids[index]].sort(byStart)) visit(child2, depth + 1, index);
  };
  const rootOrder = (a, b) => drafts[a].track && drafts[b].track ? a - b : byStart(a, b);
  for (const root of [...roots].sort(rootOrder)) visit(root, 0, null);
  drafts.forEach((_, index) => visit(index, 0, null));
  const position = new Map(order.map((original, at2) => [original, at2]));
  const spans = order.map((original, at2) => {
    const item = drafts[original];
    const parent = parentOf.get(original) ?? null;
    return {
      index: at2,
      name: item.name,
      start: item.start - zero,
      end: item.end - zero,
      depth: depthOf.get(original) ?? 0,
      parent: parent === null ? null : position.get(parent),
      children: childrenOf.get(original).map((child2) => position.get(child2)),
      tone: item.tone,
      detail: item.detail,
      request: item.request,
      phases: item.phases.map((phase) => ({ ...phase, start: phase.start - zero })),
      failed: item.failed,
      track: item.track
    };
  });
  const total = spans.reduce((latest, span3) => Math.max(latest, span3.end), 0);
  const { path, busy } = criticalPath(spans, total);
  return {
    source,
    spans,
    total,
    markers: markers.map((marker) => ({ ...marker, at: marker.at - zero })).filter((marker) => marker.at >= 0),
    critical: path,
    criticalMs: busy,
    ignored
  };
}
function criticalPath(spans, total) {
  const slack = total * 2e-3;
  const chain = (candidates) => {
    if (candidates.length === 0) return [];
    let last = candidates[0];
    for (const index of candidates) if (spans[index].end > spans[last].end) last = index;
    const path2 = [last];
    for (let current = last; ; ) {
      let previous = null;
      for (const index of candidates) {
        if (path2.includes(index) || spans[index].end > spans[current].start + slack) continue;
        if (previous === null || spans[index].end > spans[previous].end) previous = index;
      }
      if (previous === null) break;
      path2.unshift(previous);
      current = previous;
    }
    return path2;
  };
  const roots = spans.filter((span3) => span3.parent === null).map((span3) => span3.index);
  const top = chain(roots);
  const path = [];
  const descend = (index) => {
    path.push(index);
    for (const child2 of chain(spans[index].children)) descend(child2);
  };
  for (const index of top) descend(index);
  let level = top;
  while (level.length === 1 && spans[level[0]].children.length > 0) level = chain(spans[level[0]].children);
  let busy = 0;
  let reached = Number.NEGATIVE_INFINITY;
  for (const index of level) {
    const { start, end } = spans[index];
    busy += Math.max(0, end - Math.max(start, reached));
    reached = Math.max(reached, end);
  }
  return { path, busy };
}
function readSpanList(items, unit) {
  const info = unitInfo(unit ?? "ms");
  const scale = info.kind === "time" ? info.factor * 1e3 : 1;
  const drafts = [];
  const ids = /* @__PURE__ */ new Map();
  const parentRefs = [];
  const depths = [];
  let ignored = 0;
  const add = (item, parent) => {
    const fields = objectFields(item);
    if (fields === null) {
      ignored++;
      return;
    }
    const name2 = label4(fields.name ?? fields.label ?? fields.title);
    const start = numeric2(fields.start ?? fields.startTime ?? fields.offset);
    const duration = numeric2(fields.duration ?? fields.dur ?? fields.time);
    const endValue = numeric2(fields.end ?? fields.endTime);
    const end = duration !== null ? (start ?? 0) + duration : endValue;
    if (name2 === "" || start === null || end === null || end < start) {
      ignored++;
      return;
    }
    const index = drafts.length;
    drafts.push(
      draft2(name2, start * scale, end * scale, {
        parent,
        tone: spanTone(fields.tone),
        detail: label4(fields.detail ?? fields.note) || null,
        failed: fields.tone === "bad" || fields.error === true || fields.status === "error"
      })
    );
    const id = label4(fields.id);
    if (id !== "" && !ids.has(id)) ids.set(id, index);
    if (!ids.has(name2)) ids.set(name2, index);
    parentRefs.push(parent === null ? label4(fields.parent) || null : null);
    depths.push(parent === null ? numeric2(fields.depth) : null);
    if (Array.isArray(fields.children)) for (const child2 of fields.children) add(child2, index);
  };
  for (const item of items) add(item, null);
  const stack = [];
  const anyDepth = depths.some((depth) => depth !== null);
  drafts.forEach((item, index) => {
    const ref = parentRefs[index];
    const depth = depths[index] ?? (anyDepth && ref === null && item.parent === null ? 0 : null);
    if (ref !== null) {
      const parent = ids.get(ref);
      if (parent !== void 0 && parent !== index) item.parent = parent;
    } else if (depth !== null && depth > 0 && item.parent === null) {
      while (stack.length > 0 && stack[stack.length - 1].depth >= depth) stack.pop();
      if (stack.length > 0) item.parent = stack[stack.length - 1].index;
    }
    if (depth !== null) {
      while (stack.length > 0 && stack[stack.length - 1].depth >= depth) stack.pop();
      stack.push({ index, depth });
    }
  });
  const first3 = drafts.length === 0 ? 0 : Math.min(...drafts.map((item) => item.start));
  const last = drafts.length === 0 ? 0 : Math.max(...drafts.map((item) => item.end));
  const origin = first3 < 0 || first3 > 10 * (last - first3) ? first3 : 0;
  return buildWaterfall("spans", drafts, [], ignored, origin);
}
function requestLabel(url, pageHost) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "data:") return `data:${parsed.pathname.split(/[;,]/)[0]}`;
    const segments = parsed.pathname.split("/");
    const last = segments.pop() || (segments.length > 1 ? `${segments.pop()}/` : "");
    if (last === "") return `${parsed.host}/${parsed.search}`;
    const name2 = `${last}${parsed.search}`;
    return parsed.host === pageHost ? name2 : `${name2} (${parsed.host})`;
  } catch {
    return url;
  }
}
function readHar(log) {
  const entries2 = Array.isArray(log.entries) ? log.entries : [];
  const drafts = [];
  let ignored = 0;
  let pageHost = null;
  const timed = [];
  for (const entry of entries2) {
    const fields = objectFields(entry);
    const started = fields === null ? Number.NaN : Date.parse(label4(fields.startedDateTime));
    if (fields === null || Number.isNaN(started)) {
      ignored++;
      continue;
    }
    timed.push({ fields, started });
  }
  timed.sort((a, b) => a.started - b.started);
  for (const { fields, started } of timed) {
    const request = objectFields(fields.request) ?? {};
    const response = objectFields(fields.response) ?? {};
    const content2 = objectFields(response.content) ?? {};
    const timings = objectFields(fields.timings) ?? {};
    const url = label4(request.url);
    if (pageHost === null) {
      try {
        pageHost = new URL(url).host;
      } catch {
        pageHost = null;
      }
    }
    const status = numeric2(response.status) ?? 0;
    const failure = label4(response._failureText ?? response._error) || null;
    const raw = (name2) => {
      const value = numeric2(timings[name2]);
      return value === null || value < 0 ? 0 : value;
    };
    const time = numeric2(fields.time);
    const sum2 = PHASES.reduce((total, name2) => total + raw(name2), 0);
    const ssl = raw("ssl");
    const sslInConnect = time !== null && ssl > 0 && Math.abs(sum2 - ssl - time) < Math.abs(sum2 - time);
    const phaseMs = (name2) => name2 === "connect" && sslInConnect ? Math.max(0, raw(name2) - ssl) : raw(name2);
    const phases = [];
    let at2 = started;
    for (const name2 of PHASES) {
      const duration2 = phaseMs(name2);
      if (duration2 > 0) phases.push({ name: name2, start: at2, duration: duration2 });
      at2 += duration2;
    }
    const duration = time !== null && time >= 0 ? time : at2 - started;
    const size = numeric2(content2.size);
    const transfer = numeric2(response._transferSize);
    const failed = status <= 0 || status >= 400 || failure !== null;
    drafts.push(
      draft2(requestLabel(url, pageHost), started, started + duration, {
        request: {
          method: label4(request.method) || "GET",
          url,
          status,
          statusText: label4(response.statusText),
          mime: label4(content2.mimeType) || null,
          size: size !== null && size >= 0 ? size : null,
          transfer: transfer !== null && transfer >= 0 ? transfer : null,
          failure,
          type: label4(fields._resourceType) || null
        },
        phases,
        failed,
        tone: failed ? "bad" : null
      })
    );
  }
  const page = Array.isArray(log.pages) ? objectFields(log.pages[0]) : null;
  const pageStart = page === null ? Number.NaN : Date.parse(label4(page.startedDateTime));
  const origin = Number.isNaN(pageStart) ? void 0 : Math.min(pageStart, ...drafts.map((item) => item.start));
  const markers = [];
  const pageTimings = objectFields(page?.pageTimings);
  if (!Number.isNaN(pageStart) && pageTimings !== null) {
    const contentLoad = numeric2(pageTimings.onContentLoad);
    const load = numeric2(pageTimings.onLoad);
    if (contentLoad !== null && contentLoad >= 0) markers.push({ label: "DOMContentLoaded", at: pageStart + contentLoad });
    if (load !== null && load >= 0) markers.push({ label: "Load", at: pageStart + load });
  }
  return buildWaterfall("har", drafts, markers, ignored, origin);
}
function readTrace(events) {
  const threadNames = /* @__PURE__ */ new Map();
  const tracks = /* @__PURE__ */ new Map();
  const open = /* @__PURE__ */ new Map();
  let ignored = 0;
  const push = (key, item) => {
    const list2 = tracks.get(key);
    if (list2 === void 0) tracks.set(key, [item]);
    else list2.push(item);
  };
  const detailOf = (fields) => {
    const args = objectFields(fields.args);
    const data = objectFields(args?.data);
    const category = label4(fields.cat);
    const parts = [/devtools\.timeline|disabled-by-default/.test(category) ? "" : category];
    if (data !== null) {
      const fn = label4(data.functionName);
      const url = label4(data.url);
      if (fn !== "") parts.push(fn);
      if (url !== "") parts.push(url);
    }
    const text4 = parts.filter((part) => part !== "").join(" \xB7 ");
    return text4 === "" ? null : text4;
  };
  for (const event of events) {
    const fields = objectFields(event);
    if (fields === null) {
      ignored++;
      continue;
    }
    const key = `${label4(fields.pid)}:${label4(fields.tid)}`;
    const ph = label4(fields.ph);
    const ts = numeric2(fields.ts);
    if (ph === "M") {
      const args = objectFields(fields.args);
      if (fields.name === "thread_name" && args !== null) threadNames.set(key, label4(args.name));
      continue;
    }
    if (ts === null) {
      if (ph === "X" || ph === "B" || ph === "E") ignored++;
      continue;
    }
    const name2 = label4(fields.name) || "(unnamed)";
    if (ph === "X") {
      const dur = numeric2(fields.dur) ?? 0;
      push(key, draft2(name2, ts / 1e3, (ts + Math.max(0, dur)) / 1e3, { detail: detailOf(fields) }));
    } else if (ph === "B") {
      const stack = open.get(key) ?? [];
      stack.push({ name: name2, ts, fields });
      open.set(key, stack);
    } else if (ph === "E") {
      const begun = open.get(key)?.pop();
      if (begun === void 0) ignored++;
      else push(key, draft2(begun.name, begun.ts / 1e3, ts / 1e3, { detail: detailOf(begun.fields) }));
    }
  }
  for (const stack of open.values()) ignored += stack.length;
  const main = (key) => /^(?:CrRendererMain|CrBrowserMain|main|main thread)$/i.test(threadNames.get(key) ?? "") ? 0 : 1;
  const ordered = [...tracks.entries()].sort((a, b) => main(a[0]) - main(b[0]) || b[1].length - a[1].length);
  const drafts = [];
  const seen = /* @__PURE__ */ new Map();
  for (const [key, list2] of ordered) {
    list2.sort((a, b) => a.start - b.start || b.end - a.end);
    let trackIndex = null;
    if (ordered.length > 1) {
      trackIndex = drafts.length;
      const start = Math.min(...list2.map((item) => item.start));
      const end = Math.max(...list2.map((item) => item.end));
      const base = threadNames.get(key) || `Thread ${key}`;
      const nth = (seen.get(base) ?? 0) + 1;
      seen.set(base, nth);
      drafts.push(draft2(nth === 1 ? base : `${base} #${nth}`, start, end, { track: true, detail: `${list2.length} ${list2.length === 1 ? "event" : "events"}` }));
    }
    const stack = [];
    for (const item of list2) {
      while (stack.length > 0 && drafts[stack[stack.length - 1]].end <= item.start) stack.pop();
      while (stack.length > 0 && item.end > drafts[stack[stack.length - 1]].end + 1e-9) stack.pop();
      item.parent = stack.length > 0 ? stack[stack.length - 1] : trackIndex;
      stack.push(drafts.length);
      drafts.push(item);
    }
  }
  return buildWaterfall("trace", drafts, [], ignored);
}
function readWaterfall(value, unit) {
  if (value === void 0 || value === null) return { ok: false, error: USAGE3 };
  let waterfall = null;
  const fields = objectFields(value);
  if (fields !== null) {
    const log = objectFields(fields.log);
    const entries2 = fields.entries;
    if (log !== null && Array.isArray(log.entries)) waterfall = readHar(log);
    else if (Array.isArray(entries2) && entries2.some((entry) => objectFields(entry)?.startedDateTime !== void 0)) waterfall = readHar(fields);
    else if (Array.isArray(fields.traceEvents)) waterfall = readTrace(fields.traceEvents);
    else if (Array.isArray(fields.spans)) waterfall = readSpanList(fields.spans, unit);
  } else if (Array.isArray(value)) {
    const trace = value.some((item) => {
      const event = objectFields(item);
      return event !== null && typeof event.ph === "string" && event.ts !== void 0;
    });
    waterfall = trace ? readTrace(value) : readSpanList(value, unit);
  }
  if (waterfall === null) return { ok: false, error: USAGE3 };
  return { ok: true, waterfall };
}

// shared/core/fields.ts
function fieldsOf(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  if ("kind" in value && (value.kind === "node" || value.kind === "action" || value.kind === "binding")) return null;
  return value;
}
function str3(value) {
  if (typeof value === "string") return value.trim() === "" ? null : value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}
function num2(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && /^\s*-?\d+(\.\d+)?\s*$/.test(value)) return Number(value);
  return null;
}
function positiveInteger(value) {
  const n = num2(value);
  return n !== null && Number.isSafeInteger(n) && n > 0 ? n : null;
}
function count(value) {
  const n = num2(value);
  return n !== null && Number.isSafeInteger(n) && n >= 0 ? n : null;
}
function listOf(value) {
  return Array.isArray(value) ? value : [];
}
function plainLines(text4) {
  return text4.replace(/\x1b\[[0-9;?]*[ -/]*[@-~]/g, "").split(/\r?\n/);
}
function reportPath(raw) {
  let path = raw.trim();
  if (path.startsWith("file://")) {
    path = path.slice(7);
    try {
      path = decodeURIComponent(path);
    } catch {
    }
    if (/^\/[A-Za-z]:\//.test(path)) path = path.slice(1);
  }
  if (/^[A-Za-z]:\\/.test(path) || path.includes("\\") && !path.includes("/")) path = path.replace(/\\/g, "/");
  return path;
}

// shared/core/coverage.ts
var SHAPE_HINT = "Coverage needs coverage-summary.json, lcov.info, coverage.py JSON or Go coverage.out";
function percent(ratio) {
  return ratio === null || ratio.total === 0 ? null : ratio.covered / ratio.total * 100;
}
function headline(metrics, unit) {
  return unit === "lines" ? metrics.lines ?? metrics.statements : metrics.statements ?? metrics.lines;
}
function coverageTone(value) {
  return value >= 80 ? "good" : value >= 60 ? "warn" : "bad";
}
function formatPercent2(value) {
  const rounded = Math.min(Math.max(Math.round(value * 10) / 10, value > 0 ? 0.1 : 0), value < 100 ? 99.9 : 100);
  return `${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1)}%`;
}
function sum(ratios) {
  let covered = 0;
  let total = 0;
  let any = false;
  for (const ratio of ratios) {
    if (ratio === null) continue;
    any = true;
    covered += ratio.covered;
    total += ratio.total;
  }
  return any ? { covered, total } : null;
}
function totals(files) {
  return {
    lines: sum(files.map((file) => file.lines)),
    statements: sum(files.map((file) => file.statements)),
    branches: sum(files.map((file) => file.branches)),
    functions: sum(files.map((file) => file.functions))
  };
}
function uncoveredRanges(hits) {
  const lines = [...hits.keys()].sort((a, b) => a - b);
  const ranges = [];
  let open = null;
  for (const line of lines) {
    if (hits.get(line)) {
      if (open !== null) ranges.push(open);
      open = null;
    } else if (open === null) open = { start: line, end: line, missed: [line] };
    else {
      open.end = line;
      open.missed.push(line);
    }
  }
  if (open !== null) ranges.push(open);
  return ranges;
}
function istanbulRatio(value) {
  const fields = fieldsOf(value);
  const total = count(fields?.total);
  const covered = count(fields?.covered);
  return total === null || covered === null ? null : { covered: Math.min(covered, total), total };
}
function istanbulMetrics(fields) {
  return {
    lines: istanbulRatio(fields.lines),
    statements: istanbulRatio(fields.statements),
    branches: istanbulRatio(fields.branches),
    functions: istanbulRatio(fields.functions)
  };
}
function isIstanbulSummary(object) {
  const total = fieldsOf(object.total);
  return total !== null && (istanbulRatio(total.lines) !== null || istanbulRatio(total.statements) !== null);
}
function fromIstanbul(object) {
  const files = [];
  for (const [path, value] of Object.entries(object)) {
    const fields = fieldsOf(value);
    if (path === "total" || fields === null) continue;
    const metrics = istanbulMetrics(fields);
    const lines = metrics.lines ?? metrics.statements;
    files.push({ path: reportPath(path), ...metrics, missed: lines === null ? 0 : lines.total - lines.covered, uncovered: null });
  }
  return { format: "istanbul", unit: "lines", total: istanbulMetrics(fieldsOf(object.total)), files };
}
function isLcov(text4) {
  return /^SF:/m.test(text4) && /^end_of_record/m.test(text4);
}
function fromLcov(text4) {
  const files = [];
  let path = null;
  let hits = /* @__PURE__ */ new Map();
  let found = { LF: null, LH: null, FNF: null, FNH: null, BRF: null, BRH: null };
  let functionHits = /* @__PURE__ */ new Map();
  let branches = { total: 0, covered: 0 };
  const ratio = (covered, total) => total === null ? null : { covered: Math.min(covered ?? 0, total), total };
  for (const raw of plainLines(text4)) {
    const line = raw.trim();
    const colon = line.indexOf(":");
    const tag = colon === -1 ? line : line.slice(0, colon);
    const rest = colon === -1 ? "" : line.slice(colon + 1);
    switch (tag) {
      case "SF":
        path = reportPath(rest);
        hits = /* @__PURE__ */ new Map();
        found = { LF: null, LH: null, FNF: null, FNH: null, BRF: null, BRH: null };
        functionHits = /* @__PURE__ */ new Map();
        branches = { total: 0, covered: 0 };
        break;
      case "DA": {
        const [lineText, hitText] = rest.split(",");
        const number = positiveInteger(lineText);
        if (number !== null) hits.set(number, (hits.get(number) ?? false) || Number(hitText) > 0);
        break;
      }
      case "FNDA": {
        const comma = rest.indexOf(",");
        const name2 = rest.slice(comma + 1);
        functionHits.set(name2, (functionHits.get(name2) ?? false) || Number(rest.slice(0, comma)) > 0);
        break;
      }
      case "BRDA": {
        const taken = rest.split(",")[3];
        branches.total++;
        if (taken !== void 0 && taken !== "-" && Number(taken) > 0) branches.covered++;
        break;
      }
      case "LF":
      case "LH":
      case "FNF":
      case "FNH":
      case "BRF":
      case "BRH":
        found[tag] = count(rest);
        break;
      case "end_of_record": {
        if (path === null) break;
        let covered = 0;
        for (const ran of hits.values()) if (ran) covered++;
        const lines = hits.size > 0 ? { covered, total: hits.size } : ratio(found.LH, found.LF);
        let functionsCovered = 0;
        for (const ran of functionHits.values()) if (ran) functionsCovered++;
        files.push({
          path,
          lines,
          statements: null,
          branches: found.BRF !== null ? ratio(found.BRH, found.BRF) : branches.total > 0 ? branches : null,
          functions: found.FNF !== null ? ratio(found.FNH, found.FNF) : functionHits.size > 0 ? { covered: functionsCovered, total: functionHits.size } : null,
          missed: lines === null ? 0 : lines.total - lines.covered,
          uncovered: hits.size > 0 ? uncoveredRanges(hits) : null
        });
        path = null;
        break;
      }
    }
  }
  return { format: "lcov", unit: "lines", total: totals(files), files };
}
function isCoveragePy(object) {
  const files = fieldsOf(object.files);
  if (files === null) return false;
  const first3 = fieldsOf(Object.values(files)[0]);
  return first3 === null ? fieldsOf(object.totals) !== null : fieldsOf(first3.summary) !== null || Array.isArray(first3.missing_lines);
}
function pyMetrics(summary) {
  const statements = count(summary?.num_statements);
  const covered = count(summary?.covered_lines);
  const branchTotal = count(summary?.num_branches);
  const branchCovered = count(summary?.covered_branches);
  return {
    lines: statements === null || covered === null ? null : { covered: Math.min(covered, statements), total: statements },
    statements: null,
    branches: branchTotal === null || branchCovered === null ? null : { covered: Math.min(branchCovered, branchTotal), total: branchTotal },
    functions: null
  };
}
function fromCoveragePy(object) {
  const files = [];
  for (const [path, value] of Object.entries(fieldsOf(object.files) ?? {})) {
    const fields = fieldsOf(value);
    if (fields === null) continue;
    const hits = /* @__PURE__ */ new Map();
    for (const line of listOf(fields.executed_lines)) {
      const number = positiveInteger(line);
      if (number !== null) hits.set(number, true);
    }
    for (const line of listOf(fields.missing_lines)) {
      const number = positiveInteger(line);
      if (number !== null && !hits.has(number)) hits.set(number, false);
    }
    let metrics = pyMetrics(fieldsOf(fields.summary));
    if (metrics.lines === null && hits.size > 0) {
      let covered = 0;
      for (const ran of hits.values()) if (ran) covered++;
      metrics = { ...metrics, lines: { covered, total: hits.size } };
    }
    const lines = metrics.lines;
    files.push({
      path: reportPath(path),
      ...metrics,
      missed: lines === null ? 0 : lines.total - lines.covered,
      uncovered: Array.isArray(fields.missing_lines) ? uncoveredRanges(hits) : null
    });
  }
  const given = fieldsOf(object.totals);
  return { format: "coverage.py", unit: "lines", total: given === null ? totals(files) : pyMetrics(given), files };
}
var GO_BLOCK = /^(.+):(\d+)\.(\d+),(\d+)\.(\d+) (\d+) (\d+)$/;
function isGoProfile(text4) {
  return /^mode: (?:set|count|atomic)\s*$/m.test(text4);
}
function fromGo(text4) {
  const blocks = /* @__PURE__ */ new Map();
  for (const raw of plainLines(text4)) {
    const match = GO_BLOCK.exec(raw.trim());
    if (match === null) continue;
    const [, file, startLine, startColumn, endLine, endColumn, statements, hits] = match;
    const key = `${file}:${startLine}.${startColumn},${endLine}.${endColumn}`;
    const ran = Number(hits) > 0;
    const known = blocks.get(key);
    if (known !== void 0) known.ran ||= ran;
    else blocks.set(key, { file, startLine: Number(startLine), endLine: Number(endLine), statements: Number(statements), ran });
  }
  const byFile = /* @__PURE__ */ new Map();
  for (const block of blocks.values()) {
    let file = byFile.get(block.file);
    if (file === void 0) byFile.set(block.file, file = { covered: 0, total: 0, ranLines: /* @__PURE__ */ new Set(), missedLines: /* @__PURE__ */ new Set() });
    file.total += block.statements;
    if (block.ran) file.covered += block.statements;
    const lines = block.ran ? file.ranLines : file.missedLines;
    for (let line = block.startLine; line <= block.endLine; line++) lines.add(line);
  }
  const files = [...byFile].map(([path, file]) => {
    const hits = /* @__PURE__ */ new Map();
    for (const line of file.ranLines) hits.set(line, true);
    for (const line of file.missedLines) if (!hits.has(line)) hits.set(line, false);
    return {
      path,
      lines: null,
      statements: { covered: file.covered, total: file.total },
      branches: null,
      functions: null,
      missed: file.total - file.covered,
      uncovered: uncoveredRanges(hits)
    };
  });
  return { format: "go", unit: "statements", total: totals(files), files };
}
function readCoverage(value) {
  if (typeof value === "string") {
    if (isGoProfile(value)) return { ok: true, report: fromGo(value) };
    if (isLcov(value)) return { ok: true, report: fromLcov(value) };
    return { ok: false, error: `${SHAPE_HINT}; this text is neither lcov (SF:\u2026 end_of_record) nor a Go profile (mode: \u2026)` };
  }
  const object = fieldsOf(value);
  if (object === null) return { ok: false, error: SHAPE_HINT };
  if (isIstanbulSummary(object)) return { ok: true, report: fromIstanbul(object) };
  if (isCoveragePy(object)) return { ok: true, report: fromCoveragePy(object) };
  return { ok: false, error: SHAPE_HINT };
}
function rangeLabel(range) {
  return range.start === range.end ? String(range.start) : `${range.start}\u2013${range.end}`;
}

// shared/core/findings.ts
var SEVERITIES = ["critical", "high", "medium", "low", "info"];
var LINT_LABELS = { critical: "fatal", high: "error", medium: "warning", low: "note", info: "info" };
var PRIORITY_LABELS = { critical: "P0", high: "P1", medium: "P2", low: "P3", info: "P4" };
function severityLabel(severity, scale) {
  return scale === "lint" ? LINT_LABELS[severity] : scale === "priority" ? PRIORITY_LABELS[severity] : severity;
}
function severityCount(severity, scale, n) {
  const label5 = severityLabel(severity, scale);
  const plural2 = n !== 1 && scale === "lint" && severity !== "info";
  return `${n} ${label5}${plural2 ? "s" : ""}`;
}
var STATUSES = ["open", "deferred", "fixed", "confirmed", "rejected", "wontfix"];
var SHAPE_HINT2 = "Findings needs a list of {severity, title}, ESLint or Ruff JSON, SARIF, or tsc --pretty false output";
var SEVERITY_WORDS = {
  critical: "critical",
  fatal: "critical",
  blocker: "critical",
  high: "high",
  error: "high",
  err: "high",
  major: "high",
  severe: "high",
  medium: "medium",
  moderate: "medium",
  warning: "medium",
  warn: "medium",
  low: "low",
  minor: "low",
  note: "low",
  hint: "low",
  advice: "low",
  style: "low",
  info: "info",
  information: "info",
  informational: "info",
  none: "info",
  suggestion: "info",
  p0: "critical",
  p1: "high",
  p2: "medium",
  p3: "low",
  p4: "info"
};
var RISK_WORDS = {
  critical: true,
  high: true,
  medium: true,
  low: true,
  moderate: true,
  major: true,
  minor: true,
  blocker: true,
  severe: true
};
function severityOf(value) {
  if (typeof value === "number") return value >= 2 ? "high" : value === 1 ? "medium" : null;
  const word = str3(value)?.trim().toLowerCase();
  return word === void 0 ? null : SEVERITY_WORDS[word] ?? null;
}
var STATUS_WORDS2 = {
  open: "open",
  new: "open",
  todo: "open",
  reopened: "open",
  unresolved: "open",
  "in-progress": "open",
  wip: "open",
  pending: "open",
  fixed: "fixed",
  resolved: "fixed",
  addressed: "fixed",
  done: "fixed",
  "owner-fixed": "fixed",
  "fixed-unconfirmed": "fixed",
  "awaiting-confirmation": "fixed",
  confirmed: "confirmed",
  verified: "confirmed",
  "fix-confirmed": "confirmed",
  closed: "confirmed",
  rejected: "rejected",
  disputed: "rejected",
  invalid: "rejected",
  "not-a-bug": "rejected",
  "false-positive": "rejected",
  deferred: "deferred",
  shared: "deferred",
  "out-of-scope": "deferred",
  "handed-off": "deferred",
  wontfix: "wontfix",
  "wont-fix": "wontfix",
  "accepted-risk": "wontfix",
  ignored: "wontfix"
};
function statusOf(value) {
  const word = str3(value)?.trim().toLowerCase().replace(/['’]/g, "").replace(/[\s_]+/g, "-");
  return word === void 0 ? null : STATUS_WORDS2[word] ?? "open";
}
function securitySeverity(score) {
  if (score >= 9) return "critical";
  if (score >= 7) return "high";
  if (score >= 4) return "medium";
  return score > 0 ? "low" : "info";
}
function finding(fields) {
  return {
    file: null,
    line: null,
    column: null,
    endLine: null,
    endColumn: null,
    detail: null,
    detailIsText: false,
    fix: null,
    fixNote: null,
    rule: null,
    url: null,
    snippet: null,
    evidence: null,
    id: null,
    status: null,
    owner: null,
    by: null,
    round: null,
    revision: null,
    note: null,
    ...fields
  };
}
function looksLikePatch(text4) {
  return /^@@ -\d/m.test(text4) || /^--- /m.test(text4) && /^\+\+\+ /m.test(text4) || /^diff --git /m.test(text4);
}
function splitLocation(raw) {
  const match = /^(.+?)(?::(\d+)(?::(\d+))?|\((\d+),(\d+)\))$/.exec(raw.trim());
  if (match === null || /^[A-Za-z]$/.test(match[1])) return { file: raw.trim(), line: null, column: null };
  const line = Number(match[2] ?? match[4]);
  const column = match[3] ?? match[5];
  return { file: match[1], line, column: column === void 0 ? null : Number(column) };
}
function scaleWord2(word) {
  const key = word?.trim().toLowerCase() ?? "";
  if (/^p[0-4]$/.test(key)) return "priority";
  return Object.hasOwn(RISK_WORDS, key) ? "risk" : null;
}
function listFinding(item) {
  const fields = fieldsOf(item);
  if (fields === null) {
    const title2 = str3(item);
    return title2 === null ? null : { finding: finding({ severity: "medium", title: title2.trim() }), scale: null };
  }
  const title = str3(fields.title) ?? str3(fields.issue) ?? str3(fields.message) ?? str3(fields.name) ?? str3(fields.summary);
  if (title === null) return null;
  const word = str3(fields.severity) ?? str3(fields.level) ?? str3(fields.priority);
  const severity = severityOf(fields.severity ?? fields.level ?? fields.priority) ?? "medium";
  const where = str3(fields.file) ?? str3(fields.path) ?? str3(fields.filename) ?? str3(fields.location);
  const located = where === null ? null : splitLocation(where);
  const fixText = str3(fields.fix) ?? str3(fields.suggestion);
  const patch = fixText !== null && looksLikePatch(fixText);
  const proposal = fixText !== null && !patch && (fields.issue !== void 0 || fields.area !== void 0);
  return {
    finding: finding({
      severity,
      title: title.trim(),
      file: located === null ? null : reportPath(located.file),
      line: positiveInteger(fields.line) ?? located?.line ?? null,
      column: positiveInteger(fields.column ?? fields.col) ?? located?.column ?? null,
      endLine: positiveInteger(fields.endLine),
      endColumn: positiveInteger(fields.endColumn),
      detail: str3(fields.detail) ?? str3(fields.description) ?? str3(fields.body),
      fix: fixText === null ? null : proposal ? { kind: "proposal", text: fixText.trim() } : patch ? { kind: "patch", patch: fixText } : { kind: "code", code: fixText },
      rule: str3(fields.rule) ?? str3(fields.area) ?? str3(fields.category) ?? str3(fields.ruleId) ?? str3(fields.check) ?? str3(fields.code),
      url: str3(fields.url) ?? str3(fields.link) ?? str3(fields.docs),
      evidence: str3(fields.evidence),
      id: str3(fields.id),
      status: statusOf(fields.status ?? fields.state),
      owner: str3(fields.owner) ?? str3(fields.assignee),
      by: str3(fields.by) ?? str3(fields.confirmedBy) ?? str3(fields.verifiedBy) ?? str3(fields.reviewer),
      round: str3(fields.round),
      revision: str3(fields.revision) ?? str3(fields.commit) ?? str3(fields.fixedIn) ?? str3(fields.sha),
      note: str3(fields.note) ?? str3(fields.resolution) ?? str3(fields.reason) ?? str3(fields.counterEvidence)
    }),
    scale: scaleWord2(word)
  };
}
function fromList(items) {
  const findings = [];
  let ignored = 0;
  let scale = "lint";
  for (const item of items) {
    const read = listFinding(item);
    if (read === null) {
      ignored++;
      continue;
    }
    findings.push(read.finding);
    if (read.scale === "priority" || read.scale === "risk" && scale === "lint") scale = read.scale;
  }
  return { tool: null, scale, findings, ignored };
}
function eslintRuleUrl(rule) {
  if (/^[a-z-]+$/.test(rule)) return `https://eslint.org/docs/latest/rules/${rule}`;
  const scoped = /^(@[\w-]+(?:\/[\w-]+)?|[\w-]+)\/([\w-]+)$/.exec(rule);
  if (scoped === null) return null;
  const [, plugin, name2] = scoped;
  switch (plugin) {
    case "@typescript-eslint":
      return `https://typescript-eslint.io/rules/${name2}`;
    case "@stylistic":
      return `https://eslint.style/rules/${name2}`;
    case "react-hooks":
      return `https://react.dev/reference/eslint-plugin-react-hooks/lints/${name2}`;
    case "react":
      return `https://github.com/jsx-eslint/eslint-plugin-react/blob/master/docs/rules/${name2}.md`;
    case "import":
      return `https://github.com/import-js/eslint-plugin-import/blob/main/docs/rules/${name2}.md`;
    case "jsx-a11y":
      return `https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/main/docs/rules/${name2}.md`;
    case "unicorn":
      return `https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/${name2}.md`;
    default:
      return null;
  }
}
function isEslintResults(value) {
  if (!Array.isArray(value)) return false;
  const first3 = fieldsOf(value[0]);
  return first3 !== null && typeof first3.filePath === "string" && Array.isArray(first3.messages);
}
function eslintEdit(fix) {
  const range = listOf(fix?.range);
  const start = count(range[0]);
  const end = count(range[1]);
  const text4 = fix?.text;
  if (start === null || end === null || end < start || typeof text4 !== "string") return null;
  return { start: { offset: start }, end: { offset: end }, text: text4 };
}
function fromEslint(results, docs) {
  const findings = [];
  for (const result of results) {
    const file = fieldsOf(result);
    const path = str3(file?.filePath);
    if (file === null || path === null) continue;
    const source = typeof file.source === "string" ? file.source : null;
    for (const raw of listOf(file.messages)) {
      const message = fieldsOf(raw);
      const title = str3(message?.message);
      if (message === null || title === null) continue;
      const rule = str3(message.ruleId);
      const fatal = message.fatal === true;
      let edit = eslintEdit(fieldsOf(message.fix));
      let fixNote = null;
      if (edit === null) {
        const suggestion = fieldsOf(listOf(message.suggestions)[0]);
        edit = eslintEdit(fieldsOf(suggestion?.fix));
        if (edit !== null) fixNote = str3(suggestion?.desc);
      }
      const shown = path.replace(/\\/g, "/");
      const fix = edit === null ? null : source !== null ? patchFix(source, shown, [edit]) : { kind: "edits", edits: [edit] };
      const meta = rule === null ? null : fieldsOf(docs?.[rule]);
      findings.push(
        finding({
          severity: fatal ? "high" : severityOf(message.severity) ?? "medium",
          title: title.trim(),
          file: reportPath(path),
          line: positiveInteger(message.line),
          column: positiveInteger(message.column),
          endLine: positiveInteger(message.endLine),
          endColumn: positiveInteger(message.endColumn),
          detail: str3(fieldsOf(meta?.docs)?.description),
          fix,
          fixNote,
          rule,
          url: str3(fieldsOf(meta?.docs)?.url) ?? (rule === null ? null : eslintRuleUrl(rule))
        })
      );
    }
  }
  return { tool: "ESLint", scale: "lint", findings, ignored: 0 };
}
function patchFix(source, path, edits) {
  const patch = editsPatch(source, path, edits);
  return patch === null ? { kind: "edits", edits } : { kind: "patch", patch };
}
function sarifText(message, rule) {
  if (message === null) return null;
  let text4 = str3(message.text) ?? str3(message.markdown);
  const id = str3(message.id);
  if (text4 === null && id !== null) text4 = str3(fieldsOf(fieldsOf(rule?.messageStrings)?.[id])?.text);
  if (text4 === null) return null;
  const args = listOf(message.arguments);
  return text4.replace(/\{(\d+)\}/g, (whole, index) => str3(args[Number(index)]) ?? whole).replace(/\[([^\]]+)\]\(\d+\)/g, "$1");
}
function sarifUri(location, run) {
  if (location === null) return null;
  let uri = str3(location.uri);
  const index = count(location.index);
  if (uri === null && index !== null) {
    uri = str3(fieldsOf(fieldsOf(listOf(run.artifacts)[index])?.location)?.uri);
  }
  if (uri === null) return null;
  const base = str3(location.uriBaseId);
  const baseUri = base === null ? null : str3(fieldsOf(fieldsOf(run.originalUriBaseIds)?.[base])?.uri);
  if (baseUri !== null && baseUri.startsWith("file://") && !/^[a-z]+:/i.test(uri)) {
    uri = `${baseUri.endsWith("/") ? baseUri : `${baseUri}/`}${uri}`;
  }
  return reportPath(uri.startsWith("file://") ? uri : safeDecode(uri));
}
function safeDecode(text4) {
  try {
    return decodeURIComponent(text4);
  } catch {
    return text4;
  }
}
function sarifRange(region) {
  if (region === null) return null;
  const startLine = positiveInteger(region.startLine);
  if (startLine !== null) {
    const startColumn = positiveInteger(region.startColumn) ?? 1;
    const endLine = positiveInteger(region.endLine) ?? startLine;
    const endColumn = positiveInteger(region.endColumn);
    return {
      start: { line: startLine, column: startColumn },
      // No end column: the region runs to the end of its last line.
      end: endColumn === null ? { line: endLine + 1, column: 1 } : { line: endLine, column: endColumn }
    };
  }
  const offset = count(region.charOffset);
  if (offset === null) return null;
  return { start: { offset }, end: { offset: offset + (count(region.charLength) ?? 0) } };
}
function sarifFix(fixes) {
  const first3 = fieldsOf(listOf(fixes)[0]);
  if (first3 === null) return { fix: null, note: null };
  const edits = [];
  for (const raw of listOf(fieldsOf(listOf(first3.artifactChanges)[0])?.replacements)) {
    const replacement = fieldsOf(raw);
    const range = sarifRange(fieldsOf(replacement?.deletedRegion));
    if (range === null) continue;
    const inserted = fieldsOf(replacement?.insertedContent)?.text;
    edits.push({ ...range, text: typeof inserted === "string" ? inserted : "" });
  }
  return { fix: edits.length === 0 ? null : { kind: "edits", edits }, note: sarifText(fieldsOf(first3.description), null) };
}
function fromSarif(log) {
  const findings = [];
  const tools = /* @__PURE__ */ new Set();
  let risk = false;
  for (const rawRun of listOf(log.runs)) {
    const run = fieldsOf(rawRun);
    if (run === null) continue;
    const driver = fieldsOf(fieldsOf(run.tool)?.driver);
    const name2 = str3(driver?.name);
    if (name2 !== null) tools.add(name2);
    const rules = listOf(driver?.rules).map(fieldsOf);
    const byId = /* @__PURE__ */ new Map();
    for (const rule of rules) {
      const id = str3(rule?.id);
      if (rule !== null && id !== null) byId.set(id, rule);
    }
    for (const rawResult of listOf(run.results)) {
      const result = fieldsOf(rawResult);
      if (result === null) continue;
      const kind = str3(result.kind) ?? "fail";
      if (kind === "pass" || kind === "notApplicable") continue;
      if (listOf(result.suppressions).length > 0) continue;
      const ruleId = str3(result.ruleId) ?? str3(fieldsOf(result.rule)?.id);
      const ruleIndex = count(result.ruleIndex) ?? count(fieldsOf(result.rule)?.index);
      const rule = (ruleId === null ? null : byId.get(ruleId)) ?? (ruleIndex === null ? null : rules[ruleIndex]) ?? null;
      const text4 = sarifText(fieldsOf(result.message), rule);
      const shortDescription = str3(fieldsOf(rule?.shortDescription)?.text);
      const fullTitle = text4 ?? shortDescription ?? ruleId;
      if (fullTitle === null) continue;
      const [titleLine, ...rest] = fullTitle.trim().split("\n");
      const scoreText = str3(fieldsOf(result.properties)?.["security-severity"]) ?? str3(fieldsOf(rule?.properties)?.["security-severity"]);
      const score = scoreText === null ? null : Number(scoreText);
      const level = str3(result.level) ?? str3(fieldsOf(rule?.defaultConfiguration)?.level) ?? (kind === "informational" ? "note" : "warning");
      let severity = severityOf(level) ?? "medium";
      if (score !== null && Number.isFinite(score)) {
        severity = securitySeverity(score);
        risk = true;
      }
      const physical = fieldsOf(fieldsOf(listOf(result.locations)[0])?.physicalLocation);
      const region = fieldsOf(physical?.region);
      const help = str3(fieldsOf(rule?.help)?.markdown) ?? str3(fieldsOf(rule?.help)?.text) ?? str3(fieldsOf(rule?.fullDescription)?.text);
      const restText = rest.join("\n").trim();
      const detail = [restText, help !== null && help.trim() !== titleLine.trim() ? help.trim() : ""].filter((part) => part !== "").join("\n\n");
      const { fix, note } = sarifFix(result.fixes);
      findings.push(
        finding({
          severity,
          title: titleLine.trim(),
          file: sarifUri(fieldsOf(physical?.artifactLocation), run),
          line: positiveInteger(region?.startLine),
          column: positiveInteger(region?.startColumn),
          endLine: positiveInteger(region?.endLine),
          endColumn: positiveInteger(region?.endColumn),
          detail: detail === "" ? null : detail,
          fix,
          fixNote: note,
          rule: ruleId ?? str3(rule?.id),
          url: str3(rule?.helpUri),
          snippet: str3(fieldsOf(region?.snippet)?.text)
        })
      );
    }
  }
  return { tool: tools.size === 0 ? "SARIF" : [...tools].join(", "), scale: risk ? "risk" : "lint", findings, ignored: 0 };
}
var TSC_LOCATED = /^(.+?)(?:\((\d+),(\d+)\): | ?:(\d+):(\d+) - )(error|warning|message) (TS\d+): ?(.*)$/;
var TSC_GLOBAL = /^(error|warning|message) (TS\d+): ?(.*)$/;
var TSC_NOISE = /^\s*\d+\s{2,}|^\s*~+\s*$|^Found \d+ errors?\b|^\s*$/;
function isTscText(text4) {
  if (text4.trim() === "") return true;
  return plainLines(text4).some((line) => TSC_LOCATED.test(line) || TSC_GLOBAL.test(line));
}
function fromTsc(text4) {
  const findings = [];
  let current = null;
  const flush = () => {
    if (current === null) return;
    const detail = current.detail.join("\n").trimEnd();
    findings.push(detail === "" ? current.finding : { ...current.finding, detail, detailIsText: true });
    current = null;
  };
  for (const line of plainLines(text4)) {
    const located = TSC_LOCATED.exec(line);
    const global = located === null ? TSC_GLOBAL.exec(line) : null;
    if (located !== null) {
      flush();
      current = {
        finding: finding({
          severity: severityOf(located[6]) ?? "high",
          title: located[8].trim(),
          file: reportPath(located[1].trim()),
          line: Number(located[2] ?? located[4]),
          column: Number(located[3] ?? located[5]),
          rule: located[7]
        }),
        detail: []
      };
    } else if (global !== null) {
      flush();
      current = { finding: finding({ severity: severityOf(global[1]) ?? "high", title: global[3].trim(), rule: global[2] }), detail: [] };
    } else if (current !== null && /^\s/.test(line) && !TSC_NOISE.test(line)) {
      current.detail.push(line.replace(/^ {2}/, ""));
    }
  }
  flush();
  return { tool: "tsc", scale: "lint", findings, ignored: 0 };
}
function isRuff(value) {
  const first3 = fieldsOf(value[0]);
  return first3 !== null && typeof first3.filename === "string" && fieldsOf(first3.location) !== null && "code" in first3;
}
function ruffPosition(value) {
  const location = fieldsOf(value);
  const line = positiveInteger(location?.row);
  const column = positiveInteger(location?.column);
  return line === null || column === null ? null : { line, column };
}
function fromRuff(items) {
  const findings = [];
  for (const raw of items) {
    const item = fieldsOf(raw);
    const title = str3(item?.message);
    if (item === null || title === null) continue;
    const start = fieldsOf(item.location);
    const end = fieldsOf(item.end_location);
    const fixFields = fieldsOf(item.fix);
    const edits = [];
    for (const rawEdit of listOf(fixFields?.edits)) {
      const edit = fieldsOf(rawEdit);
      const from = ruffPosition(edit?.location);
      const to = ruffPosition(edit?.end_location);
      if (from !== null && to !== null) edits.push({ start: from, end: to, text: typeof edit?.content === "string" ? edit.content : "" });
    }
    const code = str3(item.code);
    findings.push(
      finding({
        // Ruff reports every violation as an error; syntax errors have no code.
        severity: severityOf(item.severity) ?? "high",
        title: title.trim(),
        file: reportPath(str3(item.filename)),
        line: positiveInteger(start?.row),
        column: positiveInteger(start?.column),
        endLine: positiveInteger(end?.row),
        endColumn: positiveInteger(end?.column),
        fix: edits.length === 0 ? null : { kind: "edits", edits },
        fixNote: str3(fixFields?.message),
        rule: code,
        url: str3(item.url)
      })
    );
  }
  return { tool: "Ruff", scale: "lint", findings, ignored: 0 };
}
function fromOxlint(diagnostics) {
  const findings = [];
  for (const raw of diagnostics) {
    const item = fieldsOf(raw);
    const title = str3(item?.message);
    if (item === null || title === null) continue;
    const span3 = fieldsOf(fieldsOf(listOf(item.labels)[0])?.span);
    const line = positiveInteger(span3?.line);
    const column = positiveInteger(span3?.column);
    const length = count(span3?.length);
    const help = str3(item.help);
    findings.push(
      finding({
        severity: severityOf(item.severity) ?? "medium",
        title: title.trim(),
        file: str3(item.filename) === null ? null : reportPath(str3(item.filename)),
        line,
        column,
        endLine: line,
        endColumn: column !== null && length !== null && length > 0 ? column + length : null,
        detail: help,
        rule: str3(item.code),
        url: str3(item.url)
      })
    );
  }
  return { tool: "oxlint", scale: "lint", findings, ignored: 0 };
}
function fromBiome(diagnostics) {
  const findings = [];
  for (const raw of diagnostics) {
    const item = fieldsOf(raw);
    const title = str3(item?.description) ?? str3(item?.message);
    if (item === null || title === null) continue;
    const location = fieldsOf(item.location);
    const path = str3(location?.path) ?? str3(fieldsOf(location?.path)?.file);
    const start = fieldsOf(location?.start);
    const end = fieldsOf(location?.end);
    const category = str3(item.category);
    const rule = category?.startsWith("lint/") ? category.split("/").pop() : category;
    findings.push(
      finding({
        severity: severityOf(item.severity) ?? "medium",
        title: title.trim(),
        file: path === null ? null : reportPath(path),
        line: positiveInteger(start?.line),
        column: positiveInteger(start?.column),
        endLine: positiveInteger(end?.line),
        endColumn: positiveInteger(end?.column),
        rule,
        // Biome's docs pages are the rule name in kebab case: noExplicitAny → no-explicit-any.
        url: category?.startsWith("lint/") ? `https://biomejs.dev/linter/rules/${rule.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}/` : null
      })
    );
  }
  return { tool: "Biome", scale: "lint", findings, ignored: 0 };
}
function readFindings(value) {
  if (typeof value === "string") {
    if (!isTscText(value)) return { ok: false, error: `${SHAPE_HINT2}; this text has no "file(line,col): error TS\u2026" lines` };
    return { ok: true, report: fromTsc(value) };
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return { ok: true, report: { tool: null, scale: "lint", findings: [], ignored: 0 } };
    if (isEslintResults(value)) return { ok: true, report: fromEslint(value, null) };
    if (isRuff(value)) return { ok: true, report: fromRuff(value) };
    const report = fromList(value);
    if (report.findings.length === 0) return { ok: false, error: "Findings items need a title (and a severity)" };
    return { ok: true, report };
  }
  const object = fieldsOf(value);
  if (object === null) return { ok: false, error: SHAPE_HINT2 };
  if (Array.isArray(object.runs)) return { ok: true, report: fromSarif(object) };
  if (isEslintResults(object.results) || Array.isArray(object.results) && fieldsOf(object.metadata) !== null) {
    return { ok: true, report: fromEslint(listOf(object.results), fieldsOf(fieldsOf(object.metadata)?.rulesMeta)) };
  }
  if (Array.isArray(object.diagnostics)) {
    const first3 = fieldsOf(object.diagnostics[0]);
    if (first3 !== null && ("category" in first3 || fieldsOf(first3.location) !== null)) return { ok: true, report: fromBiome(object.diagnostics) };
    return { ok: true, report: fromOxlint(object.diagnostics) };
  }
  const review = reviewOf(object);
  for (const key of ["findings", "items", "issues"]) {
    const items = object[key];
    if (!Array.isArray(items)) continue;
    const read = readFindings(items);
    return !read.ok || review === null ? read : { ok: true, report: { ...read.report, review } };
  }
  if (review?.verdict != null) return { ok: true, report: { tool: null, scale: "lint", findings: [], ignored: 0, review } };
  return { ok: false, error: SHAPE_HINT2 };
}
var VERDICT_WORDS = {
  ship: "ship",
  "ship-it": "ship",
  approve: "ship",
  approved: "ship",
  pass: "ship",
  passed: "ship",
  lgtm: "ship",
  "fix-required": "fix-required",
  "fixes-required": "fix-required",
  "changes-requested": "fix-required",
  "request-changes": "fix-required",
  "needs-work": "fix-required",
  "needs-fixes": "fix-required",
  block: "blocked",
  blocked: "blocked",
  blocker: "blocked",
  "do-not-ship": "blocked",
  "no-ship": "blocked",
  reject: "blocked",
  rejected: "blocked",
  fail: "blocked",
  failed: "blocked"
};
function textList(value) {
  const items = typeof value === "string" ? [value] : listOf(value);
  return items.flatMap((item) => {
    const fields = fieldsOf(item);
    const text4 = fields === null ? str3(item) : str3(fields.path) ?? str3(fields.file) ?? str3(fields.url) ?? str3(fields.text) ?? str3(fields.description) ?? str3(fields.name);
    return text4 === null ? [] : [text4.trim()];
  });
}
function reviewOf(object) {
  const verdictText = str3(object.verdict)?.trim() ?? null;
  const subject = str3(object.game) ?? str3(object.subject) ?? str3(object.slice) ?? str3(object.component) ?? str3(object.target);
  const evidence = textList(object.evidence);
  const artifacts = textList(object.artifacts);
  if (verdictText === null && subject === null && evidence.length === 0 && artifacts.length === 0) return null;
  const word = verdictText?.toLowerCase().replace(/[\s_]+/g, "-");
  return {
    subject: subject?.trim() ?? null,
    verdict: verdictText === null ? null : { kind: VERDICT_WORDS[word] ?? "other", text: verdictText },
    evidence,
    artifacts
  };
}
function needsFix(item) {
  return item.status === null || item.status === "open" || item.status === "deferred";
}
function isResolved(item) {
  return item.status === "confirmed" || item.status === "rejected" || item.status === "wontfix";
}
function hasLifecycle(findings) {
  return findings.some((item) => item.status !== null);
}
function statusCounts(findings) {
  if (!hasLifecycle(findings)) return [];
  return STATUSES.flatMap((status) => {
    const items = findings.filter((item) => (item.status ?? "open") === status);
    if (items.length === 0) return [];
    const n = items.length;
    const owners = new Set(items.map((item) => item.owner));
    const owner = owners.size === 1 ? [...owners][0] : null;
    const words = {
      open: "open",
      deferred: owner === null ? "deferred" : `deferred to ${owner}`,
      fixed: "fixed, awaiting confirmation",
      confirmed: "confirmed",
      rejected: "rejected",
      wontfix: "won't fix"
    };
    return [{ status, count: n, text: `${n} ${words[status]}` }];
  });
}
function statusSentence(item) {
  const revision = item.revision === null ? "" : ` in ${item.revision}`;
  const checker = item.by ?? item.owner;
  const sentences = {
    open: item.owner === null ? "Open" : `Open, owned by ${item.owner}`,
    deferred: `Deferred to ${item.owner ?? "another owner"}`,
    fixed: `Fixed by ${item.owner ?? "its owner"}${revision}; not yet confirmed by the reviewer`,
    confirmed: `Fix confirmed by ${item.by ?? "the reviewer"}${revision}`,
    rejected: `Rejected by ${checker ?? "its owner"}`,
    wontfix: `Won't fix${checker === null ? "" : ` (${checker})`}`
  };
  const round2 = item.round === null ? "" : ` \xB7 ${/^\d+$/.test(item.round) ? `round ${item.round}` : item.round}`;
  return `${sentences[item.status ?? "open"]}${round2}`;
}
function severityRank(severity) {
  return SEVERITIES.indexOf(severity);
}
function lifecycleRank(item) {
  if (needsFix(item)) return 0;
  return isResolved(item) ? 2 : 1;
}
function sortFindings(findings) {
  return findings.map((item, index) => ({ item, index })).sort(
    (a, b) => lifecycleRank(a.item) - lifecycleRank(b.item) || severityRank(a.item.severity) - severityRank(b.item.severity) || (a.item.file ?? "\uFFFF").localeCompare(b.item.file ?? "\uFFFF") || (a.item.line ?? 0) - (b.item.line ?? 0) || (a.item.column ?? 0) - (b.item.column ?? 0) || a.index - b.index
  ).map(({ item }) => item);
}
function countSeverities(findings) {
  const counts = { critical: 0, high: 0, medium: 0, low: 0, info: 0 };
  for (const item of findings) counts[item.severity]++;
  return counts;
}
function findingLocation(item, path = item.file) {
  if (path === null) return "";
  return item.line === null ? path : `${path}:${item.line}`;
}
function fixThisMessage(item, path = item.file) {
  const title = item.title.replace(/\.\s*$/, "");
  const rule = item.rule === null ? "" : ` (${item.rule})`;
  const where = findingLocation(item, path);
  const deferred = item.status === "deferred" ? ` \u2014 deferred to ${item.owner ?? "another owner"}` : "";
  return `Fix ${title}${rule}${where === "" ? "" : ` at ${where}`}${deferred}`;
}
var FIX_ALL_LINES = 40;
function fixAllMessage(findings, scale, path = (item) => item.file, subject = null) {
  const sorted = sortFindings(findings);
  const counts = countSeverities(sorted);
  const breakdown = SEVERITIES.filter((severity) => counts[severity] > 0).map((severity) => severityCount(severity, scale, counts[severity])).join(", ");
  const lines = sorted.slice(0, FIX_ALL_LINES).map((item) => {
    const where = findingLocation(item, path(item));
    const rule = item.rule === null ? "" : ` (${item.rule})`;
    const deferred = item.status === "deferred" ? ` \u2014 deferred to ${item.owner ?? "another owner"}` : "";
    return `- ${where === "" ? "" : `${where} `}${severityLabel(item.severity, scale)}: ${item.title}${rule}${deferred}`;
  });
  const more = sorted.length - lines.length;
  const open = hasLifecycle(sorted) ? "open " : "";
  const source = subject === null ? "" : ` from the ${subject} review`;
  return [
    `Fix all ${sorted.length} ${open}${sorted.length === 1 ? "finding" : "findings"}${source} (${breakdown}):`,
    ...lines,
    ...more > 0 ? [`\u2026 and ${more} more`] : []
  ].join("\n");
}
function lineStarts(source) {
  const starts = [0];
  for (let index = source.indexOf("\n"); index !== -1; index = source.indexOf("\n", index + 1)) starts.push(index + 1);
  return starts;
}
function toOffset(position, starts, length) {
  if ("offset" in position) return position.offset <= length ? position.offset : null;
  if (position.line === starts.length + 1 && position.column === 1) return length;
  const start = starts[position.line - 1];
  if (start === void 0) return null;
  const next = starts[position.line] ?? length + 1;
  return Math.min(start + position.column - 1, next - 1, length);
}
var PATCH_CONTEXT = 2;
function editsPatch(source, path, edits) {
  const starts = lineStarts(source);
  const resolved = [];
  for (const edit of edits) {
    const start = toOffset(edit.start, starts, source.length);
    const end = toOffset(edit.end, starts, source.length);
    if (start === null || end === null || end < start) return null;
    resolved.push({ start, end, text: edit.text });
  }
  if (resolved.length === 0) return null;
  resolved.sort((a, b) => a.start - b.start);
  for (let index = 1; index < resolved.length; index++) if (resolved[index].start < resolved[index - 1].end) return null;
  const lineOf = (offset) => {
    let low = 0;
    let high = starts.length - 1;
    while (low < high) {
      const middle = low + high + 1 >> 1;
      if (starts[middle] <= offset) low = middle;
      else high = middle - 1;
    }
    return low;
  };
  const oldLines = source.split("\n");
  const clusters = [];
  for (const edit of resolved) {
    const first3 = lineOf(edit.start);
    const last = lineOf(Math.max(edit.start, edit.end - (edit.end > edit.start && source[edit.end - 1] === "\n" ? 1 : 0)));
    const previous = clusters.at(-1);
    if (previous !== void 0 && first3 - previous.last <= PATCH_CONTEXT * 2) {
      previous.last = Math.max(previous.last, last);
      previous.edits.push(edit);
    } else clusters.push({ first: first3, last, edits: [edit] });
  }
  const hunks = [];
  let shift = 0;
  for (const cluster of clusters) {
    const from = Math.max(0, cluster.first - PATCH_CONTEXT);
    const to = Math.min(oldLines.length - 1, cluster.last + PATCH_CONTEXT);
    const regionStart = starts[cluster.first];
    const regionEnd = cluster.last + 1 < starts.length ? starts[cluster.last + 1] - 1 : source.length;
    let changed = "";
    let cursor = regionStart;
    for (const edit of cluster.edits) {
      changed += source.slice(cursor, edit.start) + edit.text;
      cursor = Math.max(cursor, edit.end);
    }
    changed += source.slice(cursor, Math.max(cursor, regionEnd));
    const removed = oldLines.slice(cluster.first, cluster.last + 1);
    const added = changed === "" && removed.length > 0 && cluster.edits.every((edit) => edit.text === "") ? [] : changed.split("\n");
    const before = oldLines.slice(from, cluster.first);
    const after = oldLines.slice(cluster.last + 1, to + 1);
    const oldCount = before.length + removed.length + after.length;
    const newCount = before.length + added.length + after.length;
    hunks.push(
      [
        `@@ -${from + 1},${oldCount} +${from + 1 + shift},${newCount} @@`,
        ...before.map((line) => ` ${line}`),
        ...removed.map((line) => `-${line}`),
        ...added.map((line) => `+${line}`),
        ...after.map((line) => ` ${line}`)
      ].join("\n")
    );
    shift += added.length - removed.length;
  }
  return [`--- a/${path}`, `+++ b/${path}`, ...hunks].join("\n");
}

// shared/core/dependencies.ts
function parseVersion(text4) {
  const match = /^\s*[v=]?(\d+(?:\.\d+)*)(?:[-.]?([0-9a-z][0-9a-z.-]*))?(?:\+[0-9a-z.-]+)?\s*$/i.exec(text4);
  if (match === null) return null;
  const rest = (match[2] ?? "").toLowerCase();
  return { release: match[1].split(".").map(Number), pre: /^post\d*/.test(rest) ? "" : rest, post: /^post\d*/.test(rest) };
}
function comparePre(a, b) {
  if (a === b) return 0;
  if (a === "") return 1;
  if (b === "") return -1;
  const x = a.split(/[.-]|(?<=\d)(?=[a-z])|(?<=[a-z])(?=\d)/);
  const y = b.split(/[.-]|(?<=\d)(?=[a-z])|(?<=[a-z])(?=\d)/);
  for (let index = 0; index < Math.max(x.length, y.length); index++) {
    if (x[index] === void 0) return -1;
    if (y[index] === void 0) return 1;
    const m = /^\d+$/.test(x[index]);
    const n = /^\d+$/.test(y[index]);
    if (m && n && Number(x[index]) !== Number(y[index])) return Number(x[index]) - Number(y[index]);
    if (m !== n) return m ? -1 : 1;
    if (!m && x[index] !== y[index]) return x[index] < y[index] ? -1 : 1;
  }
  return 0;
}
function compareVersions(a, b) {
  const x = parseVersion(a);
  const y = parseVersion(b);
  if (x === null || y === null) return null;
  for (let index = 0; index < Math.max(x.release.length, y.release.length); index++) {
    const difference = (x.release[index] ?? 0) - (y.release[index] ?? 0);
    if (difference !== 0) return difference;
  }
  return comparePre(x.pre, y.pre) || Number(x.post) - Number(y.post);
}
function versionBump(from, to) {
  const x = parseVersion(from);
  const y = parseVersion(to);
  if (x === null || y === null) return null;
  for (let index = 0; index < Math.max(x.release.length, y.release.length); index++) {
    if ((x.release[index] ?? 0) !== (y.release[index] ?? 0)) return index === 0 ? "major" : index === 1 ? "minor" : "patch";
  }
  return x.pre !== y.pre || x.post !== y.post ? "prerelease" : null;
}
var SEVERITIES2 = ["critical", "high", "moderate", "low", "info"];
var SHAPE_HINT3 = "Dependencies needs npm outdated --json, pnpm outdated --format json, npm audit --json, pip list --outdated --format=json, or [{name, current, latest}]";
function fieldsOf2(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  if ("kind" in value && (value.kind === "node" || value.kind === "action" || value.kind === "binding")) return null;
  return value;
}
function str4(value) {
  if (typeof value === "string") return value.trim() === "" ? null : value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}
var TYPE_WORDS = {
  dependencies: "prod",
  dependency: "prod",
  prod: "prod",
  production: "prod",
  runtime: "prod",
  main: "prod",
  devdependencies: "dev",
  devdependency: "dev",
  dev: "dev",
  development: "dev",
  optionaldependencies: "optional",
  optional: "optional",
  peerdependencies: "peer",
  peer: "peer"
};
var SEVERITY_WORDS2 = {
  critical: "critical",
  high: "high",
  moderate: "moderate",
  medium: "moderate",
  low: "low",
  info: "info",
  informational: "info",
  none: "info"
};
function severityOf2(value) {
  const word = str4(value)?.toLowerCase().replace(/[\s_-]+/g, "") ?? "";
  return Object.hasOwn(SEVERITY_WORDS2, word) ? SEVERITY_WORDS2[word] : null;
}
function registryUrl(source, name2) {
  if (source === "pip") return `https://pypi.org/project/${encodeURIComponent(name2)}/`;
  if (source === "list") return null;
  return `https://www.npmjs.com/package/${name2.split("/").map(encodeURIComponent).join("/").replace(/^%40/, "@")}`;
}
function outdatedPackage(source, name2, fields) {
  const { current, wanted, latest } = fields;
  const typeWord = str4(fields.type)?.toLowerCase().replace(/[\s_-]+/g, "") ?? "";
  const bump = current === null || latest === null ? null : versionBump(current, latest);
  const from = current === null ? null : parseVersion(current);
  const order = current === null || latest === null ? null : compareVersions(current, latest);
  return {
    name: name2,
    current,
    wanted,
    latest,
    type: Object.hasOwn(TYPE_WORDS, typeWord) ? TYPE_WORDS[typeWord] : null,
    bump,
    breaking: bump === "minor" && from !== null && from.release[0] === 0,
    ahead: order !== null && order > 0,
    deprecated: fields.deprecated === true,
    dependent: fields.dependent ?? null,
    severity: severityOf2(fields.severity),
    note: fields.note ?? null,
    url: fields.url ?? registryUrl(source, name2)
  };
}
function fromOutdatedObject(report) {
  const entries2 = Object.entries(report);
  const pnpm = entries2.some(([, value]) => {
    const fields = fieldsOf2(value);
    return fields !== null && (fields.dependencyType !== void 0 || fields.isDeprecated !== void 0);
  });
  const source = pnpm ? "pnpm" : "npm";
  const outdated = [];
  for (const [name2, value] of entries2) {
    const records = Array.isArray(value) ? value : [value];
    for (const record3 of records) {
      const fields = fieldsOf2(record3);
      if (fields === null) continue;
      const dependents = Array.isArray(fields.dependentPackages) ? fields.dependentPackages.flatMap((item) => str4(fieldsOf2(item)?.name) ?? []) : [];
      outdated.push(
        outdatedPackage(source, name2, {
          // npm writes no `current` for a package that isn't installed (its table says MISSING).
          current: str4(fields.current),
          wanted: str4(fields.wanted),
          latest: str4(fields.latest),
          type: fields.type ?? fields.dependencyType,
          deprecated: fields.isDeprecated === true,
          dependent: Array.isArray(value) && value.length > 1 ? str4(fields.dependent) : dependents.length > 0 ? dependents.join(", ") : null
        })
      );
    }
  }
  return { source, outdated };
}
function fromNpmAudit(report) {
  const vulnerable = [];
  for (const [key, value] of Object.entries(fieldsOf2(report.vulnerabilities) ?? {})) {
    const fields = fieldsOf2(value);
    const severity = severityOf2(fields?.severity);
    if (fields === null || severity === null) continue;
    const via = Array.isArray(fields.via) ? fields.via : [];
    const advisories = via.flatMap((item) => {
      const advisory = fieldsOf2(item);
      const title = advisory === null ? null : str4(advisory.title);
      if (advisory === null || title === null) return [];
      return [{ title, url: webLink(advisory.url), severity: severityOf2(advisory.severity), range: str4(advisory.range) }];
    });
    const fixAvailable = fields.fixAvailable;
    const fixFields = fieldsOf2(fixAvailable);
    const fix = fixFields !== null ? { name: str4(fixFields.name), version: str4(fixFields.version), major: fixFields.isSemVerMajor === true } : fixAvailable === true ? { name: null, version: null, major: false } : null;
    vulnerable.push({
      name: str4(fields.name) ?? key,
      severity,
      range: str4(fields.range),
      direct: fields.isDirect === true,
      through: via.flatMap((item) => typeof item === "string" ? [item] : []),
      pulledInBy: [],
      advisories,
      fix
    });
  }
  const metadata = fieldsOf2(report.metadata);
  return { vulnerable, severities: severityTotals(fieldsOf2(metadata?.vulnerabilities)), scanned: scannedCount(metadata) };
}
function fromAdvisories(report) {
  const byName = /* @__PURE__ */ new Map();
  for (const value of Object.values(fieldsOf2(report.advisories) ?? {})) {
    const fields = fieldsOf2(value);
    const name2 = fields === null ? null : str4(fields.module_name);
    const severity = severityOf2(fields?.severity);
    const title = fields === null ? null : str4(fields.title);
    if (fields === null || name2 === null || severity === null || title === null) continue;
    const entry = byName.get(name2) ?? { severity, ranges: /* @__PURE__ */ new Set(), direct: false, paths: /* @__PURE__ */ new Set(), advisories: [], patched: /* @__PURE__ */ new Set() };
    if (SEVERITIES2.indexOf(severity) < SEVERITIES2.indexOf(entry.severity)) entry.severity = severity;
    const range = str4(fields.vulnerable_versions);
    if (range !== null) entry.ranges.add(range);
    const patched = str4(fields.patched_versions);
    if (patched !== null) entry.patched.add(patched);
    for (const finding2 of Array.isArray(fields.findings) ? fields.findings : []) {
      for (const path of Array.isArray(fieldsOf2(finding2)?.paths) ? fieldsOf2(finding2).paths : []) {
        const text4 = str4(path);
        if (text4 === null) continue;
        const hops = text4.split(">").filter((hop) => hop !== "" && hop !== ".");
        if (hops.length <= 1) entry.direct = true;
        else entry.paths.add(hops.slice(0, -1).join(" \u203A "));
      }
    }
    entry.advisories.push({ title, url: webLink(fields.url), severity, range });
    byName.set(name2, entry);
  }
  const vulnerable = [...byName].map(([name2, entry]) => {
    const patched = [...entry.patched].filter((range) => range !== "<0.0.0");
    return {
      name: name2,
      severity: entry.severity,
      range: entry.ranges.size === 0 ? null : [...entry.ranges].join(" || "),
      direct: entry.direct,
      through: [],
      pulledInBy: [...entry.paths],
      advisories: entry.advisories,
      fix: patched.length === 0 ? null : { name: name2, version: patched.length === 1 ? patched[0] : null, major: false }
    };
  });
  const metadata = fieldsOf2(report.metadata);
  return { vulnerable, severities: severityTotals(fieldsOf2(metadata?.vulnerabilities)), scanned: scannedCount(metadata) };
}
function webLink(value) {
  const text4 = str4(value);
  return text4 !== null && /^https?:\/\/\S+$/i.test(text4) ? text4 : null;
}
function severityTotals(fields) {
  if (fields === null) return null;
  const totals2 = { critical: 0, high: 0, moderate: 0, low: 0, info: 0 };
  for (const severity of SEVERITIES2) {
    const count2 = fields[severity];
    if (typeof count2 === "number" && Number.isFinite(count2) && count2 >= 0) totals2[severity] = count2;
  }
  return totals2;
}
function scannedCount(metadata) {
  const dependencies = metadata?.dependencies;
  if (typeof dependencies === "number") return dependencies + (typeof metadata.devDependencies === "number" ? metadata.devDependencies : 0);
  const total = fieldsOf2(dependencies)?.total ?? metadata?.totalDependencies;
  return typeof total === "number" && Number.isFinite(total) ? total : null;
}
function isAudit(fields) {
  return fieldsOf2(fields.vulnerabilities) !== null && (fields.auditReportVersion !== void 0 || fields.metadata !== void 0) || fieldsOf2(fields.advisories) !== null;
}
function fromList2(values) {
  const pip = values.some((value) => fieldsOf2(value)?.latest_version !== void 0);
  const source = pip ? "pip" : "list";
  const outdated = [];
  for (const value of values) {
    const fields = fieldsOf2(value);
    const name2 = fields === null ? null : str4(fields.name) ?? str4(fields.package);
    if (fields === null || name2 === null) continue;
    outdated.push(
      outdatedPackage(source, name2, {
        current: str4(fields.current) ?? str4(fields.version) ?? str4(fields.installed),
        wanted: str4(fields.wanted),
        latest: str4(fields.latest) ?? str4(fields.latest_version),
        type: fields.type,
        severity: fields.severity ?? void 0,
        note: str4(fields.note),
        url: webLink(fields.url)
      })
    );
  }
  return { source, outdated };
}
function readOutdated(part) {
  if (Array.isArray(part)) {
    const list2 = fromList2(part);
    return list2.outdated.length === 0 && part.length > 0 ? "Dependencies items need a name" : list2;
  }
  const object = fieldsOf2(part);
  return object === null ? SHAPE_HINT3 : fromOutdatedObject(object);
}
function readDependencies(value) {
  const fields = fieldsOf2(value);
  const combined = fields !== null && (fields.outdated !== void 0 || fields.audit !== void 0) && !isPackageMap(fields);
  const auditFields = combined ? fieldsOf2(fields.audit) : fields !== null && isAudit(fields) ? fields : null;
  if (combined && fields.audit !== void 0 && (auditFields === null || !isAudit(auditFields))) {
    return { ok: false, error: "Dependencies' audit needs npm audit --json or pnpm audit --json" };
  }
  const outdated = combined ? fields.outdated === void 0 ? null : readOutdated(fields.outdated) : auditFields === null ? readOutdated(value) : null;
  if (typeof outdated === "string") return { ok: false, error: outdated };
  const npmAudit = auditFields !== null && fieldsOf2(auditFields.vulnerabilities) !== null;
  const audit = auditFields === null ? null : npmAudit ? fromNpmAudit(auditFields) : fromAdvisories(auditFields);
  const packages = outdated?.outdated ?? [];
  const listed = packages.flatMap(
    (item) => item.severity === null ? [] : [
      {
        name: item.name,
        severity: item.severity,
        range: null,
        direct: null,
        through: [],
        pulledInBy: [],
        advisories: item.note === null ? [] : [{ title: item.note, url: null, severity: item.severity, range: null }],
        fix: item.latest === null || item.ahead ? null : { name: item.name, version: item.latest, major: item.bump === "major" || item.breaking }
      }
    ]
  );
  const vulnerable = audit?.vulnerable ?? listed;
  const counted2 = { critical: 0, high: 0, moderate: 0, low: 0, info: 0 };
  for (const item of vulnerable) counted2[item.severity]++;
  return {
    ok: true,
    report: {
      source: outdated?.source ?? null,
      auditSource: audit === null ? null : npmAudit ? "npm audit" : "pnpm audit",
      outdated: packages,
      vulnerable: [...vulnerable].sort(
        (a, b) => SEVERITIES2.indexOf(a.severity) - SEVERITIES2.indexOf(b.severity) || Number(b.direct === true) - Number(a.direct === true) || a.name.localeCompare(b.name)
      ),
      severities: audit?.severities ?? counted2,
      scanned: audit?.scanned ?? null
    }
  };
}
function isPackageMap(fields) {
  return Object.values(fields).every((value) => {
    const record3 = fieldsOf2(Array.isArray(value) ? value[0] : value);
    return record3 !== null && (record3.latest !== void 0 || record3.wanted !== void 0);
  });
}
var GROUP_ORDER = ["major", "minor", "patch", "prerelease", "missing", "other"];
function groupOutdated(packages) {
  const groups = new Map(GROUP_ORDER.map((key) => [key, []]));
  for (const item of packages) groups.get(item.current === null ? "missing" : item.bump ?? "other").push(item);
  return GROUP_ORDER.flatMap((key) => {
    const list2 = groups.get(key);
    return list2.length === 0 ? [] : [{ key, packages: [...list2].sort((a, b) => a.name.localeCompare(b.name)) }];
  });
}

// shared/core/pipeline.ts
var SHAPE_HINT4 = "Pipeline needs gh run view --json \u2026,jobs, gh pr checks --json name,state,bucket,\u2026, or a list of stages [{name, status, jobs?}]";
var MAX_INFERRED_STAGES = 8;
function fieldsOf3(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  if ("kind" in value && (value.kind === "node" || value.kind === "action" || value.kind === "binding")) return null;
  return value;
}
function str5(value) {
  if (typeof value === "string") return value.trim() === "" ? null : value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}
function webUrl(value) {
  const text4 = str5(value);
  return text4 !== null && /^https?:\/\/\S+$/i.test(text4) ? text4 : null;
}
function timestamp(value) {
  const text4 = str5(value);
  if (text4 === null) return null;
  const ms = Date.parse(text4);
  return Number.isFinite(ms) && ms > 0 ? ms : null;
}
var STATUS_WORDS3 = {
  success: ["success", null],
  succeeded: ["success", null],
  successful: ["success", null],
  pass: ["success", null],
  passed: ["success", null],
  passing: ["success", null],
  ok: ["success", null],
  done: ["success", null],
  completed: ["success", null],
  complete: ["success", null],
  green: ["success", null],
  failure: ["failure", null],
  failed: ["failure", null],
  fail: ["failure", null],
  failing: ["failure", null],
  error: ["failure", "error"],
  errored: ["failure", "error"],
  broken: ["failure", null],
  red: ["failure", null],
  timedout: ["failure", "timed out"],
  timeout: ["failure", "timed out"],
  startupfailure: ["failure", "startup failure"],
  actionrequired: ["failure", "action required"],
  inprogress: ["in_progress", null],
  running: ["in_progress", null],
  active: ["in_progress", null],
  started: ["in_progress", null],
  building: ["in_progress", null],
  deploying: ["in_progress", null],
  queued: ["queued", null],
  pending: ["queued", null],
  waiting: ["queued", "waiting"],
  requested: ["queued", null],
  scheduled: ["queued", null],
  expected: ["queued", "expected"],
  blocked: ["queued", "blocked"],
  cancelled: ["cancelled", null],
  canceled: ["cancelled", null],
  cancel: ["cancelled", null],
  aborted: ["cancelled", null],
  stopped: ["cancelled", null],
  skipped: ["skipped", null],
  skipping: ["skipped", null],
  skip: ["skipped", null],
  neutral: ["neutral", null],
  stale: ["neutral", "stale"]
};
function pipelineStatus(value) {
  if (typeof value === "boolean") return { status: value ? "success" : "failure", detail: null };
  if (typeof value !== "string") return null;
  const word = value.trim().toLowerCase().replace(/[\s_-]+/g, "");
  if (!Object.hasOwn(STATUS_WORDS3, word)) return null;
  const [status, detail] = STATUS_WORDS3[word];
  return { status, detail };
}
function ghStatus(fields) {
  const state = str5(fields.status)?.toLowerCase() ?? null;
  if (state === "completed" || state === null) {
    const conclusion = pipelineStatus(fields.conclusion ?? void 0);
    if (conclusion !== null) return conclusion;
    return state === "completed" ? { status: "neutral", detail: null } : { status: "queued", detail: null };
  }
  return pipelineStatus(state) ?? { status: "queued", detail: state };
}
function overallStatus(statuses) {
  if (statuses.length === 0) return "neutral";
  const has = (status) => statuses.includes(status);
  if (has("failure")) return "failure";
  if (has("in_progress")) return "in_progress";
  if (has("queued")) return statuses.every((status) => status === "queued") || !has("success") ? "queued" : "in_progress";
  if (has("cancelled")) return "cancelled";
  if (has("success")) return "success";
  if (statuses.every((status) => status === "skipped")) return "skipped";
  return "neutral";
}
function byAttention(items) {
  return items.map((item, index) => ({ item, index })).sort((a, b) => STATUS_ORDER2.indexOf(a.item.status) - STATUS_ORDER2.indexOf(b.item.status) || a.index - b.index).map(({ item }) => item);
}
function parseDuration(value) {
  if (typeof value === "number") return Number.isFinite(value) && value >= 0 ? value * 1e3 : null;
  if (typeof value !== "string") return null;
  const text4 = value.trim().toLowerCase();
  if (text4 === "") return null;
  const clock = /^(?:(\d+):)?(\d{1,2}):(\d{2})(?:\.(\d+))?$/.exec(text4);
  if (clock !== null) {
    const [, h, m, s] = clock;
    return ((Number(h ?? 0) * 60 + Number(m)) * 60 + Number(s)) * 1e3;
  }
  if (/^\d+(\.\d+)?$/.test(text4)) return Number(text4) * 1e3;
  const unit = /(\d+(?:\.\d+)?)\s*(ms|milliseconds?|s|secs?|seconds?|m|mins?|minutes?|h|hrs?|hours?)\b/g;
  let total = 0;
  let matched = "";
  for (const match of text4.matchAll(unit)) {
    const amount = Number(match[1]);
    const word = match[2];
    total += word.startsWith("ms") || word.startsWith("milli") ? amount : word.startsWith("s") ? amount * 1e3 : word.startsWith("m") ? amount * 6e4 : amount * 36e5;
    matched += match[0];
  }
  return matched !== "" && matched.replace(/\s/g, "").length === text4.replace(/[\s,]/g, "").length ? total : null;
}
function formatElapsed(ms) {
  if (!(ms > 0)) return "0s";
  if (ms < 1e3) return ms < 950 ? "<1s" : "1s";
  const seconds = Math.round(ms / 1e3);
  if (seconds < 60) return `${seconds}s`;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  if (hours > 0) return `${hours}h ${String(minutes).padStart(2, "0")}m`;
  return `${minutes}m ${String(seconds % 60).padStart(2, "0")}s`;
}
function ghStep(value) {
  const fields = fieldsOf3(value);
  const name2 = fields === null ? null : str5(fields.name);
  if (fields === null || name2 === null) return null;
  const { status, detail } = ghStatus(fields);
  const start = timestamp(fields.startedAt);
  const end = timestamp(fields.completedAt);
  const number = typeof fields.number === "number" && Number.isSafeInteger(fields.number) ? fields.number : null;
  return { name: name2, number, status, detail, ms: start !== null && end !== null ? Math.max(0, end - start) : null, message: null };
}
function ghJob(value, asOf) {
  const fields = fieldsOf3(value);
  const name2 = fields === null ? null : str5(fields.name);
  if (fields === null || name2 === null) return null;
  const { status, detail } = ghStatus(fields);
  const steps = Array.isArray(fields.steps) ? fields.steps.flatMap((step) => ghStep(step) ?? []) : [];
  const startedAt = timestamp(fields.startedAt);
  const completedAt = startedAt === null ? null : (() => {
    const end2 = timestamp(fields.completedAt);
    return end2 === null ? null : Math.max(end2, startedAt);
  })();
  const end = completedAt ?? (status === "in_progress" ? asOf : null);
  const ms = startedAt !== null && end !== null ? Math.max(0, end - startedAt) : null;
  return {
    job: { name: name2, status, detail, url: webUrl(fields.url), startedAt, ms, steps, failedStep: steps.findIndex((step) => step.status === "failure"), message: null },
    startedAt,
    completedAt
  };
}
function inferStages(jobs) {
  const started = jobs.map((job, index) => ({ job, index })).filter(({ job }) => job.startedAt !== null).sort((a, b) => a.job.startedAt - b.job.startedAt || a.index - b.index);
  const level = /* @__PURE__ */ new Map();
  let deepest = 0;
  for (const { job } of started) {
    let stage = 0;
    for (const [other, otherStage] of level) {
      if (other.job.status === "skipped" || other.completedAt === null || other.completedAt > job.startedAt) continue;
      stage = Math.max(stage, otherStage + 1);
    }
    level.set(job, stage);
    deepest = Math.max(deepest, stage);
  }
  const waiting = jobs.filter((job) => job.startedAt === null);
  const count2 = deepest + 1 + (waiting.length > 0 && started.length > 0 ? 1 : 0);
  if (count2 > MAX_INFERRED_STAGES) return [[...jobs]];
  const stages = Array.from({ length: deepest + 1 }, () => []);
  for (const job of jobs) if (job.startedAt !== null) stages[level.get(job)].push(job);
  if (waiting.length > 0) stages.push(waiting);
  return stages.filter((stage) => stage.length > 0);
}
function counted(jobs) {
  const counts = { failure: 0, in_progress: 0, queued: 0, cancelled: 0, success: 0, neutral: 0, skipped: 0 };
  for (const job of jobs) counts[job.status]++;
  return counts;
}
function placed(jobs) {
  const starts = jobs.flatMap((job) => job.startedAt === null ? [] : [job.startedAt]);
  const start = starts.length === 0 ? null : Math.min(...starts);
  let end = start;
  const out = /* @__PURE__ */ new Map();
  for (const timed of jobs) {
    const offset = start !== null && timed.startedAt !== null ? timed.startedAt - start : null;
    if (offset !== null && timed.job.ms !== null) end = Math.max(end, start + offset + timed.job.ms);
    out.set(timed, { ...timed.job, offset });
  }
  return { jobs: out, start, span: start === null || end === null || end <= start ? null : end - start };
}
function stageOf(name2, jobs, url = null, ms = null) {
  const timed = jobs.filter((job) => job.offset !== null && job.ms !== null);
  const wall = timed.length === 0 ? null : Math.max(...timed.map((job) => job.offset + job.ms)) - Math.min(...timed.map((job) => job.offset));
  return { name: name2, status: overallStatus(jobs.map((job) => job.status)), url, ms: ms ?? wall, jobs: byAttention(jobs) };
}
function newestTime(values) {
  const times = values.filter((value) => value !== null);
  return times.length === 0 ? null : Math.max(...times);
}
function ghTimes(run, jobs) {
  const times = [timestamp(run.createdAt), timestamp(run.updatedAt)];
  for (const value of jobs) {
    const job = fieldsOf3(value);
    if (job === null) continue;
    times.push(timestamp(job.startedAt), timestamp(job.completedAt));
    if (Array.isArray(job.steps)) {
      for (const step of job.steps) {
        const fields = fieldsOf3(step);
        if (fields !== null) times.push(timestamp(fields.startedAt), timestamp(fields.completedAt));
      }
    }
  }
  return times;
}
function fromGhRun(run) {
  const values = Array.isArray(run.jobs) ? run.jobs : [];
  const asOf = newestTime(ghTimes(run, values));
  const timed = values.flatMap((value) => ghJob(value, asOf) ?? []);
  const { jobs, start, span: span3 } = placed(timed);
  const stages = inferStages(timed).map((stage) => stageOf(null, stage.map((job) => jobs.get(job))));
  const all = [...jobs.values()];
  const own = str5(run.status) === null && str5(run.conclusion) === null ? null : ghStatus(run);
  const { status, detail } = own ?? { status: overallStatus(all.map((job) => job.status)), detail: null };
  const created = timestamp(run.createdAt);
  const updated = timestamp(run.updatedAt);
  const finished = status !== "in_progress" && status !== "queued";
  const ms = finished && created !== null && updated !== null && updated >= created ? updated - created : finished && span3 !== null ? span3 : null;
  return {
    source: "run",
    name: str5(run.name) ?? str5(run.workflowName),
    title: str5(run.displayTitle),
    status,
    detail,
    branch: str5(run.headBranch),
    sha: str5(run.headSha),
    event: str5(run.event),
    url: webUrl(run.url),
    startedAt: created ?? start,
    asOf,
    ms,
    span: span3,
    layout: "stages",
    stages,
    counts: counted(all),
    jobCount: all.length
  };
}
function runIdOf(link) {
  return link === null ? null : /\/actions\/runs\/(\d+)/.exec(link)?.[1] ?? null;
}
function isCheck(value) {
  const fields = fieldsOf3(value);
  return fields !== null && (fields.bucket !== void 0 || fields.state !== void 0 && (fields.link !== void 0 || fields.workflow !== void 0));
}
function fromChecks(values) {
  const timed = [];
  for (const value of values) {
    const fields = fieldsOf3(value);
    const name2 = fields === null ? null : str5(fields.name);
    if (fields === null || name2 === null) continue;
    const read = pipelineStatus(fields.state ?? void 0) ?? pipelineStatus(fields.bucket ?? void 0) ?? { status: "neutral", detail: null };
    const startedAt = timestamp(fields.startedAt);
    const end = timestamp(fields.completedAt);
    const completedAt = startedAt !== null && end !== null ? Math.max(end, startedAt) : null;
    const ms = startedAt !== null && completedAt !== null && read.status !== "in_progress" && read.status !== "queued" ? completedAt - startedAt : null;
    const link = webUrl(fields.link);
    const workflow = str5(fields.workflow);
    timed.push({
      group: `${workflow ?? ""}\0${workflow === null ? "" : runIdOf(link) ?? ""}`,
      workflow,
      timed: {
        job: { name: name2, status: read.status, detail: read.detail, url: link, startedAt, ms, steps: [], failedStep: -1, message: null },
        startedAt,
        completedAt
      }
    });
  }
  const { jobs, start, span: span3 } = placed(timed.map(({ timed: timed2 }) => timed2));
  const groups = /* @__PURE__ */ new Map();
  for (const { group, workflow, timed: job } of timed) {
    const entry = groups.get(group) ?? { workflow, jobs: [] };
    entry.jobs.push(jobs.get(job));
    groups.set(group, entry);
  }
  const entries2 = [...groups.values()];
  const firstStart = (jobs2) => Math.min(...jobs2.map((job) => job.startedAt ?? Number.POSITIVE_INFINITY));
  const stages = entries2.map(({ workflow, jobs: groupJobs }) => {
    const runs = entries2.filter((entry) => entry.workflow === workflow);
    const nth = 1 + runs.filter((entry) => firstStart(entry.jobs) < firstStart(groupJobs)).length;
    const name2 = workflow === null ? "Other checks" : runs.length > 1 ? `${workflow} \xB7 run ${nth} of ${runs.length}` : workflow;
    const runUrl = groupJobs.map((job) => job.url).find((url) => url !== null && runIdOf(url) !== null);
    return stageOf(name2, groupJobs, workflow === null || runUrl === void 0 ? null : runUrl.replace(/\/job\/\d+.*$/, ""));
  });
  const all = [...jobs.values()];
  const status = overallStatus(all.map((job) => job.status));
  const finished = status !== "in_progress" && status !== "queued";
  return {
    source: "checks",
    name: null,
    title: null,
    status,
    detail: null,
    branch: null,
    sha: null,
    event: null,
    url: null,
    startedAt: start,
    asOf: newestTime(timed.flatMap(({ timed: job }) => [job.startedAt, job.completedAt])),
    ms: finished ? span3 : null,
    span: span3,
    layout: "groups",
    stages: byAttention(stages),
    counts: counted(all),
    jobCount: all.length
  };
}
function listStep(value, jobStatus, index) {
  if (typeof value === "string") {
    const name3 = value.trim();
    return name3 === "" ? null : { name: name3, number: index + 1, status: jobStatus === "success" ? "success" : "neutral", detail: null, ms: null, message: null };
  }
  const fields = fieldsOf3(value);
  const name2 = fields === null ? null : str5(fields.name) ?? str5(fields.title);
  if (fields === null || name2 === null) return null;
  const read = pipelineStatus(fields.status ?? fields.conclusion ?? fields.state ?? void 0);
  return {
    name: name2,
    number: index + 1,
    status: read?.status ?? (jobStatus === "success" ? "success" : "neutral"),
    detail: read?.detail ?? null,
    ms: listDuration(fields),
    message: str5(fields.message) ?? str5(fields.error)
  };
}
function listDuration(fields) {
  const given = parseDuration(fields.duration ?? fields.time ?? fields.elapsed ?? void 0);
  if (given !== null) return given;
  const start = timestamp(fields.startedAt ?? fields.start ?? void 0);
  const end = timestamp(fields.completedAt ?? fields.end ?? void 0);
  return start !== null && end !== null && end >= start ? end - start : null;
}
function listJob(value) {
  const fields = fieldsOf3(value);
  const name2 = typeof value === "string" ? value.trim() || null : fields === null ? null : str5(fields.name) ?? str5(fields.title);
  if (name2 === null) return null;
  if (fields === null) return { name: name2, status: "neutral", detail: null, url: null, startedAt: null, ms: null, steps: [], failedStep: -1, message: null };
  const read = pipelineStatus(fields.status ?? fields.conclusion ?? fields.state ?? void 0);
  const status = read?.status ?? "neutral";
  const steps = Array.isArray(fields.steps) ? fields.steps.flatMap((step, index) => listStep(step, status, index) ?? []) : [];
  return {
    name: name2,
    status,
    detail: read?.detail ?? null,
    url: webUrl(fields.url ?? fields.link ?? void 0),
    startedAt: timestamp(fields.startedAt ?? fields.start ?? void 0),
    ms: listDuration(fields),
    steps,
    failedStep: steps.findIndex((step) => step.status === "failure"),
    message: str5(fields.message) ?? str5(fields.error)
  };
}
function fromList3(values, header) {
  const raw = values.flatMap((value) => {
    const fields = fieldsOf3(value);
    const self = listJob(value);
    if (self === null) return [];
    const nested = fields !== null && Array.isArray(fields.jobs) ? fields.jobs.flatMap((job) => listJob(job) ?? []) : [];
    const own = nested.length > 0 && fields !== null && pipelineStatus(fields.status ?? fields.conclusion ?? fields.state ?? void 0) !== null;
    return [{ self, jobs: nested.length > 0 ? nested : [self], own }];
  });
  const stageMs = raw.map(({ self, jobs }) => self.ms ?? (jobs.every((job) => job.ms !== null) ? Math.max(...jobs.map((job) => job.ms)) : null));
  const sequential = raw.length > 0 && stageMs.every((ms) => ms !== null);
  const longest = Math.max(0, ...raw.flatMap(({ jobs }) => jobs.map((job) => job.ms ?? 0)));
  let cursor = 0;
  const stages = raw.map(({ self, jobs, own }, index) => {
    const at2 = cursor;
    if (sequential) cursor += stageMs[index];
    const stage = stageOf(
      self.name,
      jobs.map((job) => ({ ...job, offset: job.ms === null ? null : sequential ? at2 : 0 })),
      self.url,
      stageMs[index]
    );
    return own ? { ...stage, status: self.status } : stage;
  });
  const all = stages.flatMap((stage) => stage.jobs);
  const span3 = sequential ? cursor : longest;
  const headerStatus = header === null ? null : pipelineStatus(header.status ?? header.conclusion ?? void 0);
  return {
    source: "list",
    name: header === null ? null : str5(header.name) ?? str5(header.workflow),
    title: header === null ? null : str5(header.title) ?? str5(header.displayTitle),
    status: headerStatus?.status ?? overallStatus(stages.map((stage) => stage.status)),
    detail: headerStatus?.detail ?? null,
    branch: header === null ? null : str5(header.branch) ?? str5(header.headBranch),
    sha: header === null ? null : str5(header.sha) ?? str5(header.commit) ?? str5(header.headSha),
    event: header === null ? null : str5(header.event),
    url: header === null ? null : webUrl(header.url),
    startedAt: header === null ? null : timestamp(header.startedAt ?? header.createdAt ?? void 0),
    asOf: null,
    ms: (header === null ? null : parseDuration(header.duration ?? void 0)) ?? (sequential && cursor > 0 ? cursor : null),
    span: span3 > 0 ? span3 : null,
    layout: "stages",
    stages,
    counts: counted(all),
    jobCount: all.length
  };
}
function readPipeline(value) {
  const fields = fieldsOf3(value);
  if (Array.isArray(value) && value.some(isCheck)) return { ok: true, run: fromChecks(value) };
  if (fields !== null && Array.isArray(fields.jobs) && (fields.headSha !== void 0 || fields.databaseId !== void 0 || fields.conclusion !== void 0 || isGhJobList(fields.jobs))) {
    return { ok: true, run: fromGhRun(fields) };
  }
  const stages = Array.isArray(value) ? value : fields === null ? null : Array.isArray(fields.stages) ? fields.stages : Array.isArray(fields.jobs) ? fields.jobs : null;
  if (stages !== null) {
    const run = fromList3(stages, Array.isArray(value) ? null : fields);
    return stages.length > 0 && run.jobCount === 0 ? { ok: false, error: "Pipeline stages need a name and a status" } : { ok: true, run };
  }
  if (fields !== null && (fields.headSha !== void 0 || fields.displayTitle !== void 0)) return { ok: true, run: fromGhRun(fields) };
  return { ok: false, error: SHAPE_HINT4 };
}
function isGhJobList(jobs) {
  return jobs.some((job) => {
    const fields = fieldsOf3(job);
    return fields !== null && (fields.databaseId !== void 0 || fields.conclusion !== void 0 && fields.startedAt !== void 0);
  });
}
var STATUS_ORDER2 = ["failure", "in_progress", "queued", "cancelled", "success", "neutral", "skipped"];
var COUNT_WORD2 = {
  failure: "failed",
  in_progress: "running",
  queued: "queued",
  cancelled: "cancelled",
  success: "passed",
  neutral: "neutral",
  skipped: "skipped"
};
function jobCountsText(counts, separator = ", ") {
  const parts = STATUS_ORDER2.filter((status) => counts[status] > 0).map((status) => `${counts[status]} ${COUNT_WORD2[status]}`);
  return parts.length === 0 ? "no jobs" : parts.join(separator);
}

// shared/core/decisions.ts
function str6(value) {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value === "boolean") return String(value);
  return "";
}
function readNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string" && /^\s*-?(\d+(\.\d*)?|\.\d+)\s*$/.test(value)) return Number(value);
  return null;
}
function round(value, digits = 2) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}
var NUMBER3 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
function formatAmount2(value) {
  return NUMBER3.format(value === 0 ? 0 : value);
}
function numberList(numbers2) {
  const parts = [];
  for (let index = 0; index < numbers2.length; ) {
    let end = index;
    while (end + 1 < numbers2.length && numbers2[end + 1] === numbers2[end] + 1) end++;
    if (end - index >= 2) {
      parts.push(`${numbers2[index]}\u2013${numbers2[end]}`);
      index = end + 1;
    } else {
      parts.push(String(numbers2[index]));
      index++;
    }
  }
  return joinAnd(parts);
}
function joinAnd(parts) {
  if (parts.length <= 1) return parts.join("");
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}
var RISKS = { low: "low", medium: "medium", med: "medium", moderate: "medium", high: "high" };
function planFile(value) {
  if (isPlainObject(value)) {
    const fields = value;
    const path = str6(fields.path ?? fields.file);
    if (path === "") return null;
    const line = readNumber(fields.line);
    return { path, line: line !== null && line >= 1 ? Math.floor(line) : null };
  }
  const raw = str6(value);
  if (raw === "") return null;
  const match = /^(.*?):(\d+)(?::\d+)?$/.exec(raw);
  return match !== null && match[1] !== "" ? { path: match[1], line: Number(match[2]) } : { path: raw, line: null };
}
var TIME_MINUTES = { m: 1, h: 60, d: 8 * 60, w: 5 * 8 * 60 };
var UNIT_ALIASES = [
  [/^(m|min|mins|minutes?)$/i, "m"],
  [/^(h|hr|hrs|hours?)$/i, "h"],
  [/^(d|days?)$/i, "d"],
  [/^(w|wk|wks|weeks?)$/i, "w"],
  [/^(pts?|points?|sp)$/i, "pts"]
];
function normalizeUnit(unit) {
  const trimmed = unit.trim();
  for (const [pattern, name2] of UNIT_ALIASES) if (pattern.test(trimmed)) return name2;
  return trimmed;
}
function parseQuantity(value) {
  if (typeof value === "number") return Number.isFinite(value) && value >= 0 ? { value, unit: "" } : null;
  if (typeof value !== "string") return null;
  const match = /^\s*~?\s*(\d+(?:\.\d+)?|\.\d+)\s*([a-z]*)\s*$/i.exec(value);
  if (match === null) return null;
  const unit = normalizeUnit(match[2]);
  if (match[2] !== "" && !(unit in TIME_MINUTES) && unit !== "pts") return null;
  return { value: Number(match[1]), unit };
}
function formatQuantity(quantity) {
  const amount = formatAmount2(quantity.value);
  if (quantity.unit === "") return amount;
  if (quantity.unit === "pts") return `${amount} ${quantity.value === 1 ? "pt" : "pts"}`;
  return `${amount} ${quantity.unit === "m" ? "min" : quantity.unit}`;
}
function readPlan(value) {
  if (!Array.isArray(value)) return { steps: [], error: "Plan needs a list of steps" };
  const steps = value.flatMap((item) => {
    const fields = isPlainObject(item) ? item : { title: item };
    const title = str6(fields.title ?? fields.name ?? fields.step);
    if (title === "") return [];
    const files = (Array.isArray(fields.files) ? fields.files : fields.files === void 0 ? [] : [fields.files]).map(planFile).filter((file) => file !== null);
    const estimate = str6(fields.estimate) || null;
    return [
      {
        title,
        detail: str6(fields.detail ?? fields.description) || null,
        files,
        risk: RISKS[str6(fields.risk).toLowerCase()] ?? null,
        estimate,
        amount: estimate === null ? null : parseQuantity(fields.estimate),
        optional: fields.optional === true
      }
    ];
  });
  return { steps, error: null };
}
function initialChecks(steps) {
  return steps.map((step) => !step.optional);
}
function planTotal(steps, included) {
  const counted2 = steps.filter((step, index) => included[index] !== false && step.estimate !== null);
  const amounts = counted2.flatMap((step) => step.amount === null ? [] : [step.amount]);
  const unparsed = counted2.length - amounts.length;
  if (amounts.length === 0) return { total: null, unparsed, mixed: false };
  const timed = amounts.every((amount) => amount.unit in TIME_MINUTES);
  const units = new Set(amounts.map((amount) => amount.unit));
  if (!timed && units.size > 1) return { total: null, unparsed, mixed: true };
  if (!timed) {
    return { total: { value: round(amounts.reduce((sum2, a) => sum2 + a.value, 0)), unit: amounts[0].unit }, unparsed, mixed: false };
  }
  const largest = ["w", "d", "h", "m"].find((unit) => units.has(unit)) ?? "h";
  const minutes = amounts.reduce((sum2, a) => sum2 + a.value * TIME_MINUTES[a.unit], 0);
  return { total: { value: round(minutes / TIME_MINUTES[largest]), unit: largest }, unparsed, mixed: false };
}
function planMessage(steps, checked, note) {
  const trimmed = note.trim();
  const noteText = trimmed === "" ? "" : ` Note: ${trimmed}`;
  const kept = steps.flatMap((_, index) => checked[index] !== false ? [index + 1] : []);
  const skipped = steps.flatMap((step, index) => checked[index] === false ? [{ number: index + 1, title: step.title }] : []);
  if (kept.length === 0) return trimmed === "" ? "" : `Don't start the plan yet.${noteText}`;
  if (skipped.length === 0) return `Go ahead with the plan.${noteText}`;
  const go = `Go ahead with ${kept.length === 1 ? "step" : "steps"} ${numberList(kept)}.`;
  const skip = `Skip ${joinAnd(skipped.map((step) => `${step.number} (${step.title})`))}.`;
  return `${go} ${skip}${noteText}`;
}
function textList2(value) {
  if (typeof value === "string") return value.trim() === "" ? [] : [value.trim()];
  return (Array.isArray(value) ? value : []).map(str6).filter((item) => item !== "");
}
function readDecision(options, criteria) {
  if (!Array.isArray(criteria)) return { ok: false, error: "Decision needs a list of criteria" };
  if (!Array.isArray(options)) return { ok: false, error: "Decision needs a list of options" };
  const issues = [];
  const readCriteria = criteria.flatMap((item) => {
    const fields = isPlainObject(item) ? item : { name: item };
    const name2 = str6(fields.name ?? fields.label);
    if (name2 === "") return [];
    const raw = fields.weight;
    const weight = raw === void 0 || raw === null ? 1 : readNumber(raw);
    if (weight === null || weight < 0) issues.push(`Weight ${str6(raw) || "?"} for ${name2} isn't a number of 0 or more; using 1.`);
    return [{ name: name2, weight: weight === null || weight < 0 ? 1 : weight, note: str6(fields.note) || null }];
  });
  if (readCriteria.length === 0) return { ok: false, error: "Decision needs at least one criterion" };
  const byName = new Map(readCriteria.map((criterion, index) => [criterion.name.toLowerCase(), index]));
  const raws = [];
  for (const item of options) {
    const fields = isPlainObject(item) ? item : { name: item };
    const name2 = str6(fields.name ?? fields.title ?? fields.label);
    if (name2 === "") continue;
    const scores = readCriteria.map(() => null);
    const given = fields.scores;
    const take = (index, value) => {
      if (value === void 0 || value === null) return;
      const score = readNumber(value);
      if (score === null || score < 0) issues.push(`${name2}: score ${str6(value) || "?"} for ${readCriteria[index].name} isn't a number of 0 or more.`);
      else scores[index] = score;
    };
    if (Array.isArray(given)) {
      given.slice(0, readCriteria.length).forEach((value, index) => take(index, value));
      if (given.length > readCriteria.length) issues.push(`${name2} has ${given.length} scores for ${readCriteria.length} criteria; the extra ones are ignored.`);
    } else if (given !== void 0 && isPlainObject(given)) {
      for (const [key, value] of Object.entries(given)) {
        const index = byName.get(key.trim().toLowerCase());
        if (index === void 0) issues.push(`${name2} scores \u201C${key}\u201D, which isn't a criterion.`);
        else take(index, value);
      }
    }
    raws.push({
      option: { name: name2, pros: textList2(fields.pros), cons: textList2(fields.cons), note: str6(fields.note) || null },
      scores
    });
  }
  const top = Math.max(0, ...raws.flatMap((raw) => raw.scores.filter((score) => score !== null)));
  const scale = top <= 5 ? 5 : top <= 10 ? 10 : 100;
  if (top > 100) issues.push("Scores above 100 are counted as 100.");
  const missing = raws.reduce((count2, raw) => count2 + raw.scores.filter((score) => score === null).length, 0);
  if (missing > 0) issues.push(`${missing === 1 ? "One score is" : `${missing} scores are`} missing and ${missing === 1 ? "counts" : "count"} as 0.`);
  return {
    ok: true,
    model: {
      criteria: readCriteria,
      options: raws.map(({ option, scores }) => ({ ...option, scores: scores.map((score) => score === null ? null : Math.min(score, scale)) })),
      scale,
      issues
    }
  };
}
function rankOptions(model, weights) {
  const sum2 = weights.reduce((total, weight) => total + Math.max(0, weight), 0);
  return model.options.map((option, index) => ({
    index,
    total: sum2 === 0 ? 0 : option.scores.reduce((total, score, criterion) => total + Math.max(0, weights[criterion] ?? 0) * (score ?? 0), 0) / sum2
  })).sort((a, b) => b.total - a.total || a.index - b.index);
}
function weightStep(weights) {
  const top = Math.max(0, ...weights);
  if (weights.every(Number.isInteger)) return top <= 10 ? 1 : top <= 50 ? 5 : 10;
  return top <= 1 ? 0.05 : 0.5;
}
function weightMax(weights) {
  const step = weightStep(weights);
  return Math.max(step * 10, round(Math.max(0, ...weights) * 2, 4));
}
function nudgeWeight(weight, steps, step, max) {
  return round(Math.min(max, Math.max(0, Math.round(weight / step + steps) * step)), 4);
}
function decisionMessage(model, option, weights) {
  const go = `Go with ${model.options[option]?.name ?? ""}.`;
  const changed = model.criteria.some((criterion, index) => weights[index] !== criterion.weight);
  if (!changed) return go;
  return `${go} My weights: ${model.criteria.map((criterion, index) => `${criterion.name} ${round(weights[index] ?? 0, 4)}`).join(", ")}.`;
}
var Z80 = 0.8416212335729143;
var Z90 = 1.2815515655446004;
function readEstimate(value) {
  if (!Array.isArray(value)) return { tasks: [], error: "Estimate needs a list of tasks" };
  const tasks = value.flatMap((item, index) => {
    if (!isPlainObject(item)) {
      const title = str6(item);
      return title === "" ? [] : [{ title, low: null, likely: null, high: null }];
    }
    return [
      {
        title: str6(item.title ?? item.name ?? item.task) || `Task ${index + 1}`,
        low: readNumber(item.low ?? item.min ?? item.optimistic),
        likely: readNumber(item.likely ?? item.mostLikely ?? item.expected),
        high: readNumber(item.high ?? item.max ?? item.pessimistic)
      }
    ];
  });
  return { tasks, error: null };
}
function estimateTask(task) {
  const { low, high } = task;
  const fail = (error) => ({ task, error, likely: 0, mean: 0, sd: 0 });
  if (low === null && high === null) return fail("needs low and high");
  if (low === null) return fail("needs low");
  if (high === null) return fail("needs high");
  if (low < 0 || high < 0 || task.likely !== null && task.likely < 0) return fail("estimates can't be negative");
  if (low > high) return fail(`low ${formatAmount2(low)} is above high ${formatAmount2(high)}`);
  const likely = task.likely ?? (low + high) / 2;
  if (likely < low || likely > high) return fail(`likely ${formatAmount2(likely)} is outside ${formatAmount2(low)}\u2013${formatAmount2(high)}`);
  return { task, error: null, likely, mean: (low + 4 * likely + high) / 6, sd: (high - low) / 6 };
}
function estimateTotals(estimates) {
  const valid = estimates.filter((estimate) => estimate.error === null);
  const low = valid.reduce((sum2, e) => sum2 + (e.task.low ?? 0), 0);
  const high = valid.reduce((sum2, e) => sum2 + (e.task.high ?? 0), 0);
  const mean = valid.reduce((sum2, e) => sum2 + e.mean, 0);
  const sd = Math.sqrt(valid.reduce((sum2, e) => sum2 + e.sd * e.sd, 0));
  const clamp2 = (value) => Math.min(high, Math.max(low, value));
  return {
    count: valid.length,
    excluded: estimates.length - valid.length,
    low,
    high,
    mean,
    sd,
    p50: clamp2(mean),
    p80: clamp2(mean + Z80 * sd),
    p90: clamp2(mean + Z90 * sd)
  };
}
var UNIT_LABELS = { m: "min", h: "h", d: "d", w: "w", pts: "pts" };
function estimateUnit(value) {
  const raw = str6(value);
  if (raw === "") return "d";
  const unit = normalizeUnit(raw);
  return UNIT_LABELS[unit] ?? unit;
}
function formatWithUnit(value, unit) {
  if (unit === "pts") return `${formatAmount2(value)} ${round(value, 1) === 1 ? "pt" : "pts"}`;
  return `${formatAmount2(value)} ${unit}`;
}

// shared/core/test-results.ts
function isList2(value) {
  return Array.isArray(value);
}
function fieldsOf4(value) {
  if (typeof value !== "object" || value === null || isList2(value)) return null;
  if ("kind" in value && (value.kind === "node" || value.kind === "action" || value.kind === "binding")) return null;
  const fields = value;
  return fields;
}
function str7(value) {
  if (typeof value === "string") return value.trim() === "" ? null : value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}
function num3(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && /^\s*-?\d+(\.\d+)?\s*$/.test(value)) return Number(value);
  return null;
}
function positiveInteger2(value) {
  const n = num3(value);
  return n !== null && Number.isSafeInteger(n) && n > 0 ? n : null;
}
var STATUS_WORDS4 = {
  pass: ["passed", null],
  passed: ["passed", null],
  passing: ["passed", null],
  ok: ["passed", null],
  success: ["passed", null],
  succeeded: ["passed", null],
  successful: ["passed", null],
  xpass: ["passed", "xpass"],
  xpassed: ["passed", "xpass"],
  // jest: a `.only` test, which ran and passed.
  focused: ["passed", null],
  fail: ["failed", null],
  failed: ["failed", null],
  failing: ["failed", null],
  failure: ["failed", null],
  error: ["failed", "error"],
  errored: ["failed", "error"],
  broken: ["failed", "broken"],
  crashed: ["failed", "crashed"],
  timedout: ["failed", "timed out"],
  timeout: ["failed", "timed out"],
  skip: ["skipped", null],
  skipped: ["skipped", null],
  pending: ["skipped", "pending"],
  todo: ["skipped", "todo"],
  disabled: ["skipped", "disabled"],
  ignored: ["skipped", "ignored"],
  excluded: ["skipped", "excluded"],
  xfail: ["skipped", "xfail"],
  xfailed: ["skipped", "xfail"]
};
function testStatus(value) {
  if (typeof value === "boolean") return { status: value ? "passed" : "failed", detail: null };
  if (typeof value !== "string") return null;
  const word = value.trim().toLowerCase().replace(/[\s_-]+/g, "");
  if (!Object.hasOwn(STATUS_WORDS4, word)) return null;
  const [status, detail] = STATUS_WORDS4[word];
  return { status, detail };
}
function splitLocation2(raw) {
  const match = /^(.*?):(\d+)(?::\d+)?$/.exec(raw);
  return match === null || match[1] === "" ? { file: raw, line: null } : { file: match[1], line: Number(match[2]) };
}
function errorText(value) {
  if (typeof value === "string") return str7(value);
  if (Array.isArray(value)) {
    const parts = value.map(errorText).filter((part) => part !== null);
    return parts.length === 0 ? null : parts.join("\n\n");
  }
  const error = fieldsOf4(value);
  return error === null ? null : str7(error.stack) ?? str7(error.message);
}
function listTest(value, group) {
  const item = fieldsOf4(value);
  if (item === null) return null;
  const name2 = str7(item.name) ?? str7(item.title) ?? str7(item.fullName) ?? str7(item.test);
  const status = testStatus(item.status ?? item.state ?? item.outcome ?? item.result ?? item.ok ?? item.passed);
  if (name2 === null || status === null) return null;
  const location = str7(item.file) ?? str7(item.path) ?? (typeof item.location === "string" ? str7(item.location) : null);
  const split = location === null ? null : splitLocation2(location);
  const locationLine = positiveInteger2(fieldsOf4(item.location)?.line);
  return {
    name: name2,
    status: status.status,
    detail: status.detail,
    suite: str7(item.suite) ?? str7(item.classname) ?? str7(item.describe) ?? group.suite,
    file: split?.file ?? group.file,
    line: positiveInteger2(item.line) ?? split?.line ?? locationLine,
    ms: num3(item.ms) ?? num3(item.duration) ?? num3(item.durationMs),
    message: errorText(item.message) ?? errorText(item.error) ?? errorText(item.failureMessages) ?? errorText(item.failureMessage),
    output: str7(item.output) ?? str7(item.stdout)
  };
}
function fromList4(items) {
  const tests = [];
  let ignored = 0;
  for (const item of items) {
    const fields = fieldsOf4(item);
    if (fields !== null && Array.isArray(fields.tests)) {
      const file = str7(fields.file);
      const group = { suite: str7(fields.suite) ?? str7(fields.name) ?? file, file };
      for (const test of fields.tests) {
        const read2 = listTest(test, group);
        if (read2 === null) ignored++;
        else tests.push(read2);
      }
      continue;
    }
    const read = listTest(item, { suite: null, file: null });
    if (read === null) ignored++;
    else tests.push(read);
  }
  return { tests, ignored };
}
function fromJestReport(report) {
  const tests = [];
  let earliest = num3(report.startTime);
  let latest = null;
  let fileTime = 0;
  for (const entry of Array.isArray(report.testResults) ? report.testResults : []) {
    const result = fieldsOf4(entry);
    if (result === null) continue;
    const file = str7(result.name) ?? str7(result.testFilePath);
    const start = num3(result.startTime);
    const end = num3(result.endTime);
    if (start !== null && end !== null && end >= start) {
      fileTime += end - start;
      earliest = earliest === null ? start : Math.min(earliest, start);
      latest = latest === null ? end : Math.max(latest, end);
    }
    const assertions = Array.isArray(result.assertionResults) ? result.assertionResults : [];
    let failed = false;
    for (const entry2 of assertions) {
      const assertion = fieldsOf4(entry2);
      if (assertion === null) continue;
      const status = testStatus(assertion.status);
      const title = str7(assertion.title);
      const ancestors = Array.isArray(assertion.ancestorTitles) ? assertion.ancestorTitles.map(str7).filter((t) => t !== null) : [];
      const name2 = title !== null && ancestors.length > 0 ? [...ancestors, title].join(" \u203A ") : title ?? str7(assertion.fullName);
      if (status === null || name2 === null) continue;
      failed ||= status.status === "failed";
      tests.push({
        name: name2,
        status: status.status,
        detail: status.detail,
        suite: file,
        file,
        line: positiveInteger2(fieldsOf4(assertion.location)?.line),
        ms: num3(assertion.duration),
        message: errorText(assertion.failureMessages) ?? errorText(assertion.failureDetails),
        output: null
      });
    }
    const message = str7(result.message) ?? str7(result.failureMessage);
    if (!failed && message !== null && (result.status === "failed" || assertions.length === 0)) {
      tests.push({ name: "(the file failed to run)", status: "failed", detail: null, suite: file, file, line: null, ms: null, message, output: null });
    }
  }
  const wall = earliest !== null && latest !== null && latest >= earliest ? latest - earliest : null;
  return { tests, ms: wall ?? (fileTime > 0 ? fileTime : null) };
}
var SHAPE_HINT5 = "Tests needs a list of {name, status}, a vitest/jest JSON report or a JUnit XML report";
function readTestRun(value) {
  let tests;
  let ms = null;
  let ignored = 0;
  if (Array.isArray(value)) {
    ({ tests, ignored } = fromList4(value));
    if (tests.length === 0 && value.length > 0) return { ok: false, error: "Tests items need a name and a status (passed, failed or skipped)" };
  } else {
    const report = fieldsOf4(value);
    if (report !== null && Array.isArray(report.testResults)) ({ tests, ms } = fromJestReport(report));
    else if (report !== null && Array.isArray(report.tests)) ({ tests, ignored } = fromList4(report.tests));
    else return { ok: false, error: SHAPE_HINT5 };
  }
  const located = tests.map(locate);
  const counts = { passed: 0, failed: 0, skipped: 0 };
  let sum2 = 0;
  let timed = false;
  for (const test of located) {
    counts[test.status]++;
    if (test.ms !== null) {
      sum2 += test.ms;
      timed = true;
    }
  }
  return { ok: true, run: { tests: located, counts, ms: ms ?? (timed ? sum2 : null), ignored } };
}
function locate(test) {
  if (test.status !== "failed" || test.line !== null || test.message === null) return test;
  const frame2 = firstAppFrame(stripAnsi(test.message).split("\n"));
  if (frame2 === null || !frame2.linkable) return test;
  if (test.file === null) return { ...test, file: frame2.path, line: frame2.line };
  return samePath(test.file, frame2.path) ? { ...test, line: frame2.line } : test;
}
function samePath(a, b) {
  const x = a.replace(/^file:\/\//, "").replace(/^\.\//, "");
  const y = b.replace(/^file:\/\//, "").replace(/^\.\//, "");
  return x === y || x.endsWith(`/${y}`) || y.endsWith(`/${x}`);
}
function countsText2(counts) {
  const parts = ["failed", "passed", "skipped"].filter((status) => counts[status] > 0).map((status) => `${counts[status]} ${status}`);
  return parts.length === 0 ? "no tests" : parts.join(", ");
}
function formatDuration(ms) {
  if (ms < 1) return ms <= 0 ? "0 ms" : `${Math.round(ms * 10) / 10} ms`;
  if (ms < 1e3) return `${Math.round(ms)} ms`;
  if (ms < 1e4) return `${(ms / 1e3).toFixed(2)} s`;
  if (ms < 6e4) return `${(ms / 1e3).toFixed(1)} s`;
  const seconds = Math.round(ms / 1e3);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  const rest = String(seconds % 60).padStart(2, "0");
  return hours > 0 ? `${hours}h ${String(minutes).padStart(2, "0")}m` : `${minutes}m ${rest}s`;
}
var ESCAPE = /(?:\x1b\[|\x9b)([0-?]*)[ -/]*([@-~])|\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)?|\x1b[@-Z\\-_]?/g;
var BASIC = ["dim", "red", "green", "yellow", "blue", "magenta", "cyan", null];
function stripAnsi(text4) {
  return text4.includes("\x1B") || text4.includes("\x9B") ? text4.replace(ESCAPE, "") : text4;
}
function ansiSegments(text4) {
  const segments = [];
  let color = null;
  let bold = false;
  let inverse = false;
  let dim = false;
  let last = 0;
  const push = (end) => {
    if (end > last) {
      const piece = text4.slice(last, end);
      const style = { color: color ?? (dim ? "dim" : null), bold, inverse };
      const previous = segments[segments.length - 1];
      if (previous !== void 0 && previous.color === style.color && previous.bold === bold && previous.inverse === inverse) {
        segments[segments.length - 1] = { ...previous, text: previous.text + piece };
      } else {
        segments.push({ text: piece, ...style });
      }
    }
  };
  for (const match of text4.matchAll(ESCAPE)) {
    push(match.index);
    last = match.index + match[0].length;
    if (match[2] !== "m") continue;
    const codes = (match[1] ?? "").split(";").map((code) => code === "" ? 0 : Number(code));
    for (let at2 = 0; at2 < codes.length; at2++) {
      const code = codes[at2];
      if (code === 0) {
        color = null;
        bold = dim = inverse = false;
      } else if (code === 1) bold = true;
      else if (code === 2) dim = true;
      else if (code === 22) bold = dim = false;
      else if (code === 7) inverse = true;
      else if (code === 27) inverse = false;
      else if (code >= 30 && code <= 37) color = BASIC[code - 30];
      else if (code >= 90 && code <= 97) color = BASIC[code - 90];
      else if (code === 39) color = null;
      else if (code === 38 || code === 48) {
        const mode = codes[at2 + 1];
        if (code === 38 && mode === 5) {
          const index = codes[at2 + 2];
          color = index !== void 0 && index < 16 ? BASIC[index % 8] : null;
        } else if (code === 38) {
          color = null;
        }
        at2 += mode === 5 ? 2 : mode === 2 ? 4 : 1;
      }
    }
  }
  push(text4.length);
  return segments;
}
function ansiLines(text4) {
  const lines = [[]];
  for (const segment of ansiSegments(text4)) {
    const parts = segment.text.split("\n");
    parts.forEach((part, index) => {
      if (index > 0) lines.push([]);
      if (part !== "") lines[lines.length - 1].push({ ...segment, text: part.replace(/\r$/, "") });
    });
  }
  return lines;
}
var CODE_EXTENSIONS = "[cm]?[jt]sx?|py|go|rs|rb|php|cs|swift|kt|kts|java|scala|ex|exs|erl|c|cc|cpp|cxx|h|hpp|m|mm|dart|lua|vue|svelte|astro";
var FRAME_PATTERNS = [
  // V8 `at fn (path:1:2)` / `at path:1:2`; vitest's ` ❯ path:1:2`
  new RegExp(`^\\s*(?:at|\u276F)\\s+(?:.*?\\s\\(|.*?\\s)?((?:file:\\/\\/)?[^\\s()]+?\\.(?:${CODE_EXTENSIONS})):(\\d+)(?::(\\d+))?\\)?\\s*$`),
  // Python `File "path", line 12, in fn`
  /^\s*File "([^"]+)", line (\d+)()/,
  // C# `at Ns.Type.Method() in /path/File.cs:line 42`
  /\sin\s(\S.*?\.cs):line (\d+)()/,
  // Rust `--> src/lib.rs:12:5`, `panicked at src/lib.rs:12:5:`
  /(?:-->|panicked at)\s+(\S+?\.rs):(\d+)(?::(\d+))?/,
  // Firefox and Safari `fn@/abs/a.js:1:2` / `fn@file:///abs/a.js:1:2`
  new RegExp(`^\\s*[^\\s@]*@((?:file:\\/\\/)?\\/[^\\s@]*?\\.(?:${CODE_EXTENSIONS})):(\\d+)(?::(\\d+))?\\s*$`),
  // pytest `tests/test_api.py:22: AssertionError`, go `  foo_test.go:12: msg`, go frames, ruby `from app.rb:3:in 'm'`, `path:1:2` lines
  new RegExp(`^\\s*(?:from\\s+)?((?:file:\\/\\/)?[^\\s:"'()]+\\.(?:${CODE_EXTENSIONS})):(\\d+)(?::(\\d+))?(?=$|[:\\s])`)
];
var URL_FRAME = new RegExp(
  `(?:^\\s*at\\s+(?:.*?\\s\\()?|^\\s*[^\\s@]*@)(?:https?:\\/\\/[^\\s/()]+|webpack(?:-internal)?:\\/\\/[^\\s/()]*)(\\/[^\\s()?#]*?\\.(?:${CODE_EXTENSIONS}))(?:[?#][^\\s()]*?)?:(\\d+)(?::(\\d+))?\\)?\\s*$`
);
function servedPath(urlPath) {
  const path = decodeURIComponentSafe(urlPath);
  return path.startsWith("/@fs/") ? path.slice(4) : path.slice(1);
}
var JVM_FRAME = /^\s*at\s+([\w$.<>/]+)\(([\w$.-]+\.(?:java|kt|kts|scala|groovy|clj)):(\d+)\)/;
var JVM_LIBRARY = /^(?:[\w.]+\/)?(?:java|javax|jakarta|jdk|sun|com\.sun|kotlin|kotlinx|scala|org\.junit|junit|org\.testng|org\.opentest4j|org\.apache|org\.gradle|org\.spockframework|io\.kotest|org\.springframework|org\.hibernate|org\.postgresql|com\.mysql|com\.zaxxer|io\.netty|io\.micrometer|reactor|okhttp3|retrofit2|com\.fasterxml|com\.google|org\.eclipse|org\.jboss|io\.undertow|android|androidx|dalvik|com\.android)\./;
var LIBRARY_PATH = /node_modules\/|^node:|^internal\/|\(internal\/|<anonymous>|<frozen |\/site-packages\/|\/dist-packages\/|\/lib\/python\d|(?:^|\/)_pytest\/|(?:^|\/)pluggy\/|^\/rustc\/|\/rustlib\/|\/\.cargo\/registry\/|\/\.rustup\/|\/go\/src\/|\/libexec\/src\/|\/pkg\/mod\/|^\/usr\/(?:lib|local\/lib|share)\/|\/gems\/|\/lib\/ruby\/|^Swift\//;
function stackFrame(line) {
  const jvm = JVM_FRAME.exec(line);
  if (jvm !== null) {
    return { path: jvm[2], line: Number(jvm[3]), column: null, app: !JVM_LIBRARY.test(jvm[1]), linkable: false };
  }
  const served = URL_FRAME.exec(line);
  const match = served ?? FRAME_PATTERNS.reduce((found, pattern) => found ?? pattern.exec(line), null);
  if (match === null) return null;
  const lineNumber = Number(match[2]);
  if (!Number.isSafeInteger(lineNumber) || lineNumber < 1) return null;
  const path = served === null ? match[1] : servedPath(match[1]);
  return {
    path,
    line: lineNumber,
    column: match[3] ? Number(match[3]) : null,
    app: !LIBRARY_PATH.test(path),
    linkable: true
  };
}
function firstAppFrame(lines) {
  for (let index = 0; index < lines.length; index++) {
    const frame2 = stackFrame(lines[index]);
    if (frame2?.app) return { ...frame2, index };
  }
  return null;
}
function decodeURIComponentSafe(text4) {
  try {
    return decodeURIComponent(text4);
  } catch {
    return text4;
  }
}

// shared/core/logs.ts
var MAX_LOG_LINES = 2e4;
var SHAPE_HINT6 = "Logs needs text, a list of lines, or a list of JSON log records";
var LEVEL_WORDS = {
  fatal: "fatal",
  panic: "fatal",
  crit: "fatal",
  critical: "fatal",
  emerg: "fatal",
  emergency: "fatal",
  alert: "fatal",
  f: "fatal",
  a: "fatal",
  error: "error",
  err: "error",
  e: "error",
  severe: "error",
  warn: "warn",
  warning: "warn",
  w: "warn",
  info: "info",
  information: "info",
  informational: "info",
  notice: "info",
  i: "info",
  debug: "debug",
  dbg: "debug",
  d: "debug",
  verbose: "debug",
  v: "debug",
  fine: "debug",
  config: "debug",
  trace: "trace",
  trc: "trace",
  finer: "trace",
  finest: "trace",
  silly: "trace"
};
function levelOf(value, scale = "pino") {
  if (typeof value === "string") {
    const word = value.trim().toLowerCase();
    if (/^\d+$/.test(word)) return levelOf(Number(word), scale);
    return Object.hasOwn(LEVEL_WORDS, word) ? LEVEL_WORDS[word] : null;
  }
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  if (scale === "python") return value >= 50 ? "fatal" : value >= 40 ? "error" : value >= 30 ? "warn" : value >= 20 ? "info" : value >= 10 ? "debug" : "trace";
  if (value >= 0 && value <= 7 && Number.isInteger(value)) return value <= 2 ? "fatal" : value === 3 ? "error" : value === 4 ? "warn" : value <= 6 ? "info" : "debug";
  return value >= 60 ? "fatal" : value >= 50 ? "error" : value >= 40 ? "warn" : value >= 30 ? "info" : value >= 20 ? "debug" : "trace";
}
var LEVEL_TOKEN = "fatal|panic|crit(?:ical)?|emerg(?:ency)?|alert|err(?:or)?|severe|warn(?:ing)?|info(?:rmation)?|notice|debug|dbg|verbose|trace|trc";
var JSON_LEVEL = /"(?:level|severity|lvl|levelname|log\.level)"\s*:\s*"?([\w]+)"?/i;
var LOGFMT_LEVEL = /(?:^|\s)(?:level|lvl|severity|loglevel)=("?)(\w+)\1(?=\s|$)/i;
var BRACKET_LEVEL = new RegExp(`[[<(]\\s*(${LEVEL_TOKEN}|[EWIDVF])\\s*[\\]>)]`, "i");
var UPPER_LEVEL = /(?:^|[\s|:[(])(FATAL|PANIC|CRITICAL|CRIT|EMERG|ALERT|SEVERE|ERROR|ERR|WARNING|WARN|NOTICE|INFO|DEBUG|DBG|TRACE|VERBOSE|FINEST|FINER|FINE)(?=$|[\s|:\]),-])/;
var COMPILER_LEVEL = /(?:^|[\s:)])(fatal error|error|warning)(?:\[[\w-]+\]| TS\d+| [A-Z]{2,}\d+)?:\s/;
var LOGCAT_LEVEL = /^(?:\d+\s+\d+\s+)?([VDIWEFA])[/ ][^\s:]*(?:\s*\(\s*\d+\))?:/;
var KLOG_LEVEL = /^([IWEF])\d{4} \d{2}:\d{2}:\d{2}\.\d+/;
var ERROR_START = /^(?:Uncaught\s+)?(?:[\w$.]*(?:Error|Exception)(?:\s\[[\w-]+\])?(?::\s|$)|Traceback \(most recent call last\):|panic: |FAIL\b|FAILED\b|npm (?:ERR!|error)\s|\s*[×✗✕✘❌]\s)/;
var WARN_START = /^(?:npm (?:WARN|warn)\s|\s*⚠\s|(?:\(node:\d+\) )?\[?[\w]*Warning\]?:\s)/;
function textLevel(text4) {
  const json = text4.trimStart().startsWith("{") ? JSON_LEVEL.exec(text4) : null;
  if (json !== null) return levelOf(json[1]);
  const logfmt = LOGFMT_LEVEL.exec(text4);
  if (logfmt !== null) return levelOf(logfmt[2]);
  const syslog = /^<(\d{1,3})>/.exec(text4);
  if (syslog !== null) return levelOf(Number(syslog[1]) % 8);
  const klog = KLOG_LEVEL.exec(text4);
  if (klog !== null) return LEVEL_WORDS[klog[1].toLowerCase()];
  const logcat = LOGCAT_LEVEL.exec(text4);
  if (logcat !== null) return LEVEL_WORDS[logcat[1].toLowerCase()];
  if (ERROR_START.test(text4)) return "error";
  if (WARN_START.test(text4)) return "warn";
  const head = text4.slice(0, 64);
  const bracket = BRACKET_LEVEL.exec(head);
  if (bracket !== null && (bracket[1].length > 1 || /[A-Z]/.test(bracket[1]))) return levelOf(bracket[1]);
  const upper = UPPER_LEVEL.exec(head);
  if (upper !== null) return levelOf(upper[1]);
  const compiler = COMPILER_LEVEL.exec(text4);
  if (compiler !== null) return compiler[1] === "warning" ? "warn" : "error";
  const leading = /^(Error|Fatal|Panic|Warning|Warn|Info|Debug|Trace)\b:?\s/.exec(text4);
  if (leading !== null) return levelOf(leading[1]);
  return null;
}
var STAMP = /^\[?(?:\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:[.,]\d{1,9})?)?(?:Z|[+-]\d{2}:?\d{2}|\sUTC)?|\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}:\d{2}(?:[.,]\d{1,9})?|[A-Z][a-z]{2} [ \d]\d \d{2}:\d{2}:\d{2}(?:\.\d+)?|\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d{3}|\d{2}:\d{2}:\d{2}(?:[.,]\d{1,9})?)\]?(?=\s|$)/;
function stampLength(text4) {
  return STAMP.exec(text4)?.[0].length ?? 0;
}
var LINKS = new RegExp(
  [
    // Python `File "path", line 12`
    `File "([^"]+\\.(?:${CODE_EXTENSIONS}))", line (\\d+)()`,
    // TypeScript and MSBuild `path(12,5)`
    `(?<![\\w./@-])((?:[A-Za-z]:)?[\\w./@+-]*[\\w@+-]\\.(?:${CODE_EXTENSIONS}))\\((\\d+),(\\d+)\\)`,
    // `path:12`, `path:12:5`, `file:///abs/path:12:5`
    `(?<![\\w.:/@-])(?:file:\\/\\/)?((?:[A-Za-z]:)?[\\w./@+-]*[\\w@+-]\\.(?:${CODE_EXTENSIONS})):(\\d+)(?::(\\d+))?(?![\\w.])`
  ].join("|"),
  "g"
);
function findLinks(text4) {
  const links = [];
  for (const match of text4.matchAll(LINKS)) {
    const group = match[1] !== void 0 ? 1 : match[4] !== void 0 ? 4 : 7;
    const line = Number(match[group + 1]);
    if (!Number.isSafeInteger(line) || line < 1) continue;
    const column = match[group + 2] ? Number(match[group + 2]) : null;
    links.push({ start: match.index, end: match.index + match[0].length, path: match[group], line, column });
  }
  return links;
}
var CONTROL = /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g;
function emptyCounts2() {
  return { fatal: 0, error: 0, warn: 0, info: 0, debug: 0, trace: 0 };
}
function readLogs(value) {
  if (typeof value === "string") return { ok: true, output: fromText(value) };
  if (!Array.isArray(value)) {
    if (value !== void 0 && value !== null && isPlainObject(value)) {
      for (const key of ["logs", "entries", "records", "lines", "events"]) {
        const inner = value[key];
        if (Array.isArray(inner)) return readLogs(inner);
      }
    }
    return { ok: false, error: SHAPE_HINT6 };
  }
  const items = value;
  if (items.length === 0) return { ok: true, output: fromText("") };
  const records = items.filter((item) => isPlainObject(item) && isLogRecord(item)).length;
  if (records > 0 && records >= items.length / 2) return { ok: true, output: fromRecords(items) };
  const lines = items.map((item) => typeof item === "string" ? item : typeof item === "number" || typeof item === "boolean" ? String(item) : JSON.stringify(item));
  return { ok: true, output: fromText(lines.join("\n")) };
}
var MESSAGE_KEYS = ["msg", "message", "event", "@message", "text", "log", "MESSAGE"];
var LEVEL_KEYS = ["level", "severity", "lvl", "levelname", "level_name", "loglevel", "log.level", "@level", "PRIORITY"];
var TIME_KEYS = ["time", "timestamp", "ts", "@timestamp", "t", "datetime", "asctime", "date", "__REALTIME_TIMESTAMP"];
var ERROR_KEYS = ["err", "error", "exception", "exc_info", "stack", "stack_trace", "stacktrace"];
function isLogRecord(item) {
  return [...MESSAGE_KEYS, ...LEVEL_KEYS, "levelno"].some((key) => Object.hasOwn(item, key));
}
function first2(record3, keys) {
  for (const key of keys) if (Object.hasOwn(record3, key) && record3[key] !== null && record3[key] !== "") return [key, record3[key]];
  return null;
}
function recordTime(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value > 1e15 ? value / 1e3 : value < 1e11 ? value * 1e3 : value;
  }
  if (typeof value === "string" && /\d{4}-\d{2}-\d{2}|\d{2}:\d{2}/.test(value)) {
    const parsed = Date.parse(/^\d{4}-\d{2}-\d{2} \d/.test(value) ? value.replace(" ", "T").replace(",", ".") : value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}
function valueText(value) {
  if (typeof value === "string") return /[\s"=]/.test(value) || value === "" ? JSON.stringify(value) : value;
  const json = JSON.stringify(value) ?? "null";
  return json.length > 160 ? `${json.slice(0, 159)}\u2026` : json;
}
function fromRecords(items) {
  const records = items.map((item) => isPlainObject(item) ? item : null);
  const objects = records.filter((record3) => record3 !== null);
  const context = [];
  if (objects.length >= 2) {
    const skip = /* @__PURE__ */ new Set([...MESSAGE_KEYS, ...LEVEL_KEYS, ...TIME_KEYS, ...ERROR_KEYS, "levelno"]);
    for (const [key, value] of Object.entries(objects[0])) {
      if (skip.has(key) || typeof value === "object" && value !== null) continue;
      if (objects.every((record3) => Object.hasOwn(record3, key) && record3[key] === value)) context.push([key, valueText(value)]);
    }
  }
  const shared = new Set(context.map(([key]) => key));
  const times = objects.map((record3) => {
    const found = first2(record3, TIME_KEYS);
    return found === null ? null : recordTime(found[1]);
  });
  const known = times.filter((time) => time !== null);
  const oneDay = known.length > 0 && known.every((time) => new Date(time).toISOString().slice(0, 10) === new Date(known[0]).toISOString().slice(0, 10));
  const lines = [];
  const counts = emptyCounts2();
  let objectIndex = 0;
  for (const record3 of records) {
    if (record3 === null) continue;
    const time = times[objectIndex++];
    const levelField = first2(record3, LEVEL_KEYS);
    const level = levelField !== null ? levelOf(levelField[1]) : Object.hasOwn(record3, "levelno") ? levelOf(record3.levelno, "python") : null;
    if (level !== null) counts[level]++;
    const message = first2(record3, MESSAGE_KEYS);
    const used = /* @__PURE__ */ new Set([levelField?.[0], message?.[0], first2(record3, TIME_KEYS)?.[0], "levelno"]);
    const continuation = [];
    const fields = [];
    for (const [key, value] of Object.entries(record3)) {
      if (used.has(key) || shared.has(key)) continue;
      if (ERROR_KEYS.includes(key)) {
        const stack = typeof value === "string" ? value : isPlainObject(value) && typeof value.stack === "string" ? value.stack : null;
        if (stack !== null && stack.includes("\n")) {
          continuation.push(...stack.replace(/\s+$/, "").split("\n"));
          continue;
        }
      }
      fields.push(`${key}=${valueText(value)}`);
    }
    const stamp = time === null ? "" : formatStamp(time, oneDay);
    const body = message === null ? "" : typeof message[1] === "string" ? message[1] : JSON.stringify(message[1]);
    const [head, ...wrapped] = body.replace(/\s+$/, "").split("\n");
    const prefix = stamp === "" ? "" : `${stamp} `;
    const tail = fields.length === 0 ? "" : `${head === "" ? "" : "  "}${fields.join(" ")}`;
    const text4 = `${prefix}${head}${tail}`.replace(CONTROL, "");
    const quiet = [];
    if (stamp !== "") quiet.push([0, stamp.length]);
    if (tail !== "") quiet.push([text4.length - tail.length, text4.length]);
    lines.push(makeLine(lines.length + 1, text4, null, level, false, quiet, stamp.length));
    for (const extra of [...wrapped, ...continuation]) {
      const plain = extra.replace(CONTROL, "");
      lines.push(makeLine(lines.length + 1, plain, null, level, true, [], 0));
    }
  }
  return { lines, format: "records", counts, context, dropped: 0, utc: known.length > 0 };
}
function pad(n, width = 2) {
  return String(n).padStart(width, "0");
}
function formatStamp(ms, oneDay) {
  const date = new Date(ms);
  const clock = `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}.${pad(date.getUTCMilliseconds(), 3)}`;
  return oneDay ? clock : `${date.toISOString().slice(0, 10)} ${clock}`;
}
function makeLine(number, text4, segments, level, continued, quiet, stamp) {
  return { number, text: text4, segments, level, continued, quiet, stamp, links: findLinks(text4) };
}
function lastDraw(line) {
  const trimmed = line.endsWith("\r") ? line.slice(0, -1) : line;
  const at2 = trimmed.lastIndexOf("\r");
  return at2 === -1 ? trimmed : trimmed.slice(at2 + 1);
}
function jsonLines(lines) {
  const filled = lines.filter((line) => line.trim() !== "");
  if (filled.length < 2 || !filled.every((line, index) => index >= 20 || line.trimStart().startsWith("{"))) return null;
  const parsed = [];
  for (const line of filled) {
    try {
      parsed.push(JSON.parse(line));
    } catch {
      parsed.push(line);
    }
  }
  const records = parsed.filter((item) => isPlainObject(item) && isLogRecord(item)).length;
  return records >= filled.length * 0.8 ? parsed : null;
}
function fromText(input) {
  const all = input.replace(/\r\n/g, "\n").split("\n").map(lastDraw);
  while (all.length > 0 && all[all.length - 1].trim() === "") all.pop();
  const blank = all.findIndex((line) => line.trim() !== "");
  if (blank > 0) all.splice(0, blank);
  const dropped = Math.max(0, all.length - MAX_LOG_LINES);
  const kept = dropped > 0 ? all.slice(dropped) : all;
  if (!input.includes("\x1B")) {
    const records = jsonLines(kept);
    if (records !== null) return { ...fromRecords(records), dropped };
  }
  const styled = input.includes("\x1B") || input.includes("\x9B") ? ansiLines(kept.join("\n")) : null;
  const texts = styled === null ? kept.map((line) => line.replace(CONTROL, "")) : [];
  const segments = [];
  if (styled !== null) {
    for (const line of styled) {
      const clean2 = line.map((segment) => ({ ...segment, text: segment.text.replace(CONTROL, "") })).filter((segment) => segment.text !== "");
      segments.push(clean2);
      texts.push(clean2.map((segment) => segment.text).join(""));
    }
  }
  const stamps = texts.map(stampLength);
  const own = texts.map((text4, index) => text4.trim() === "" ? null : textLevel(text4.slice(stamps[index]).trimStart()));
  const filled = texts.filter((text4) => text4.trim() !== "").length;
  const timestamped = filled > 0 && stamps.filter((stamp) => stamp > 0).length >= filled * 0.5;
  const leveled = !timestamped && filled > 0 && own.filter((level) => level !== null).length >= filled * 0.5;
  const counts = emptyCounts2();
  const lines = [];
  let entryLevel = null;
  texts.forEach((text4, index) => {
    const stamp = stamps[index];
    const continued = lines.length > 0 && (timestamped ? stamp === 0 : leveled && own[index] === null);
    let level;
    if (continued) level = entryLevel;
    else {
      level = own[index];
      if (level !== null) counts[level]++;
      entryLevel = level;
    }
    lines.push(makeLine(index + 1, text4, styled === null ? null : segments[index], level, continued, stamp > 0 ? [[0, stamp]] : [], stamp));
  });
  return { lines, format: "text", counts, context: [], dropped, utc: false };
}

// shared/core/stack-trace.ts
var SHAPE_HINT7 = "StackTrace needs an error's text with its stack, or {name, message, stack}";
function section(header, relation, depth, indent = 0) {
  const { type, message } = splitHeader(header);
  return { type, message, frames: [], omitted: 0, fields: [], relation, depth, indent, braces: false };
}
function splitHeader(text4) {
  const trimmed = text4.trim();
  const match = /^((?:[A-Za-z_$][\w$]*[.:/]{1,2})*[A-Za-z_$][\w$]*(?: ?\[[\w-]+\])?)(?::(?:\s+|$)([\s\S]*))?$/.exec(trimmed);
  if (match !== null && (match[2] !== void 0 || /(?:Error|Exception|Throwable|Panic|Warning|Interrupt|Exit)$/.test(match[1]))) {
    return { type: match[1], message: (match[2] ?? "").trim() };
  }
  return { type: "", message: trimmed };
}
function appendMessage(target, line) {
  target.message = target.message === "" ? line : `${target.message}
${line}`;
}
function frame(text4, fn, location, app, source = null) {
  return { text: text4.trim(), fn: fn === null || fn.trim() === "" ? null : fn.trim(), location, app, source };
}
function readTrace2(value) {
  if (value !== void 0 && value !== null && typeof value === "object" && !Array.isArray(value)) {
    if (!isPlainObject(value)) return { ok: false, error: SHAPE_HINT7 };
    const parsed = fromObject(value, null, 0, 0);
    if (parsed === null) return { ok: false, error: SHAPE_HINT7 };
    return { ok: true, trace: finish(parsed.parsed, parsed.raw) };
  }
  const text4 = Array.isArray(value) ? value.every((line) => typeof line === "string") ? value.join("\n") : null : typeof value === "string" ? value : null;
  if (text4 === null) return { ok: false, error: SHAPE_HINT7 };
  const raw = clean(text4);
  if (raw === "") return { ok: false, error: "The trace is empty" };
  return { ok: true, trace: finish(parse2(raw), raw) };
}
function clean(text4) {
  return stripAnsi(text4).replace(/\r\n?/g, "\n").replace(/^(?:[ \t]*\n)+/, "").trimEnd();
}
function finish(parsed, raw) {
  const sections = parsed.sections.filter((s, index) => index === 0 || s.type !== "" || s.message !== "" || s.frames.length > 0).map(({ type, message, frames, omitted, fields, relation, depth }) => ({ type, message, frames, omitted, fields, relation, depth }));
  return { language: parsed.language, sections, notes: parsed.notes, reversed: parsed.reversed, raw };
}
function field(record3, keys) {
  for (const key of keys) if (Object.hasOwn(record3, key) && record3[key] !== null) return record3[key];
  return void 0;
}
function fieldText(value) {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && value.every((line) => typeof line === "string")) return value.join("\n");
  return null;
}
function fromObject(record3, relation, depth, level) {
  const name2 = fieldText(field(record3, ["name", "type", "errorType", "class"]))?.trim() ?? "";
  const message = fieldText(field(record3, ["message", "msg", "reason", "value"])) ?? "";
  const stack = fieldText(field(record3, ["stack", "stacktrace", "traceback", "backtrace"]));
  if (name2 === "" && message === "" && stack === null) return null;
  const header = name2 === "" ? message : message === "" ? name2 : `${name2}: ${message}`;
  let text4 = clean(stack ?? header);
  if (stack !== null) {
    const first3 = text4.split("\n", 1)[0].trim();
    const framesOnly = first3 === "" || stackFrame(first3) !== null || /^at\s|@/.test(first3) || /^\s/.test(text4);
    if (framesOnly && header !== "" && !(message !== "" && first3.includes(message.split("\n", 1)[0]))) text4 = `${header}
${text4}`;
  }
  const parsed = parse2(text4);
  const sections = parsed.sections;
  if (sections.length > 0) {
    sections[0].relation = relation;
    for (const each of sections) each.depth += depth;
  }
  let raw = text4;
  if (level < 8) {
    const cause = field(record3, ["cause"]);
    if (cause !== void 0 && isPlainObject(cause)) {
      const read = fromObject(cause, "cause", depth, level + 1);
      if (read !== null) {
        sections.push(...read.parsed.sections);
        raw += `
Caused by: ${read.raw}`;
      }
    }
    const errors = field(record3, ["errors"]);
    if (Array.isArray(errors)) {
      for (const item of errors.slice(0, 50)) {
        if (!isPlainObject(item)) continue;
        const read = fromObject(item, "member", depth + 1, level + 1);
        if (read !== null) {
          sections.push(...read.parsed.sections);
          raw += `
  ${read.raw.split("\n").join("\n  ")}`;
        }
      }
    }
  }
  return { parsed, raw };
}
var PYTHON = /^\s*Traceback \(most recent call last\):\s*$/m;
var GO = /^(?:panic|fatal error): /m;
var RUST = /^thread '[^']*'(?: \(\d+\))? panicked at /m;
var DOTNET = /^\s*at \S.*\) in \S.*:line \d+\s*$|^\s*---> \S|^Unhandled exception\. /m;
var JAVA = /^\s*at [\w$.<>/-]+\((?:[\w$.-]+\.(?:java|kt|kts|scala|groovy|clj)(?::\d+)?|Native Method|Unknown Source)\)\s*$/m;
var RUBY = /^\S+?:\d+:in [`'].*?': [\s\S]*?\([\w:]+\)\s*$|^\s+from \S+?:\d+:in [`']/m;
var SWIFT = /^\S+?\.swift:\d+: Fatal error: /m;
function parse2(text4) {
  if (PYTHON.test(text4)) return parsePython(text4);
  if (GO.test(text4) && /\.go:\d+/.test(text4)) return parseGo(text4);
  if (RUST.test(text4)) return parseRust(text4);
  if (DOTNET.test(text4)) return parseDotnet(text4);
  if (JAVA.test(text4)) return parseJava(text4);
  if (RUBY.test(text4)) return parseRuby(text4);
  if (SWIFT.test(text4)) return parseSwift(text4);
  return parseJavaScript(text4);
}
var V8_FRAME = /^at\s+(?:(.+?)\s+\((.*)\)|(.+))$/;
var AT_SIGN_FRAME = /^([^\s@]*)@(\S.*?)$/;
var RUNTIME_NOTE = /^(?:Node\.js|Deno|Bun) v\d[\w.-]*$/;
var OMITTED = /^\.\.\. (\d+) lines? matching cause stack trace \.\.\.$/;
var PROPERTY = /^((?:[\w$]+|'[^']*'|"[^"]*"|\[[\w$.]+\])):\s(.*?),?$/;
function parseJavaScript(text4) {
  const lines = text4.split("\n");
  const sections = [];
  const notes = [];
  const lists = [];
  let browser = false;
  let start = 0;
  if (/^(?:file:\/\/)?\S+:\d+$/.test(lines[0].trim()) && lines.slice(1, 4).some((line) => /^\s*\^+\s*$/.test(line))) {
    const blank = lines.findIndex((line, index) => index > 0 && line.trim() === "");
    start = blank === -1 ? 1 : blank + 1;
  }
  const current = () => sections[sections.length - 1];
  const open = (header, relation, indent) => {
    let depth = 0;
    if (relation === "member") depth = (lists[lists.length - 1]?.depth ?? 0) + 1;
    else if (relation !== null) {
      const before = [...sections].reverse();
      const owner = before.find((s) => s.indent < indent) ?? before.find((s) => s.indent <= indent);
      depth = owner?.depth ?? 0;
    }
    let body = header.trim();
    let braces = false;
    if (body.endsWith(" {")) {
      body = body.slice(0, -2).trimEnd();
      braces = true;
    }
    const bracketed = /^\[(.*)\]$/.exec(body);
    if (bracketed !== null) body = bracketed[1];
    const made = section(body.replace(/^Uncaught (?:\(in promise\) )?/, ""), relation, depth, indent);
    made.braces = braces;
    sections.push(made);
    return made;
  };
  for (let index = start; index < lines.length; index++) {
    const line = lines[index];
    const trimmed = line.trim();
    const indent = line.length - line.trimStart().length;
    if (trimmed === "") continue;
    if (RUNTIME_NOTE.test(trimmed)) {
      notes.push(trimmed);
      continue;
    }
    const omitted = OMITTED.exec(trimmed);
    if (omitted !== null) {
      if (current() !== void 0) current().omitted += Number(omitted[1]);
      continue;
    }
    let body = trimmed;
    let braces = false;
    if (/^at\s/.test(body)) {
      body = body.replace(/,$/, "");
      if (body.endsWith(" {")) {
        body = body.slice(0, -2);
        braces = true;
      }
    }
    const v8 = V8_FRAME.exec(body);
    const atSign = v8 === null && (!body.includes(" ") || body.endsWith("@[native code]")) ? AT_SIGN_FRAME.exec(body) : null;
    if (v8 !== null || atSign !== null && (stackFrame(body) !== null || /@\[native code\]$|@(?:https?|file|webpack[\w-]*|blob|chrome-extension|moz-extension):/.test(body))) {
      if (atSign !== null) browser = true;
      const target2 = current() ?? open("", null, indent);
      const location2 = stackFrame(body);
      const fn = v8 !== null ? v8[1] ?? null : atSign[1];
      target2.frames.push(frame(body, fn, location2, location2?.app ?? false));
      if (braces) target2.braces = true;
      continue;
    }
    if (/^\[errors\]: \[$/.test(trimmed)) {
      lists.push({ indent, members: null, depth: current()?.depth ?? 0 });
      continue;
    }
    if (/^[\]}],?$/.test(trimmed)) {
      if (trimmed.startsWith("]") && lists.length > 0) lists.pop();
      else if (current() !== void 0) current().braces = false;
      continue;
    }
    const cause = /^(?:\[cause\]:|Caused by:)\s*(.*)$/.exec(trimmed);
    if (cause !== null) {
      open(cause[1], "cause", indent);
      continue;
    }
    const list2 = lists[lists.length - 1];
    if (list2 !== void 0 && (list2.members === null ? indent > list2.indent : indent === list2.members)) {
      list2.members = indent;
      open(trimmed.replace(/,$/, ""), "member", indent);
      continue;
    }
    const target = current();
    if (target === void 0) {
      open(trimmed, null, indent);
      continue;
    }
    if (target.braces) {
      const property = PROPERTY.exec(trimmed);
      if (property !== null) {
        target.fields.push([property[1].replace(/^['"[]|['"\]]$/g, ""), property[2].replace(/^'(.*)'$/, "$1")]);
        if (property[2].endsWith("{") || property[2].endsWith("[")) target.braces = true;
        continue;
      }
    }
    if (target.frames.length === 0) {
      appendMessage(target, trimmed);
      continue;
    }
    const location = stackFrame(line);
    if (location !== null) target.frames.push(frame(trimmed, null, location, location.app));
  }
  const hasV8 = sections.some((s) => s.frames.some((f) => f.text.startsWith("at ")));
  return { language: browser || hasV8 ? "javascript" : "text", sections: sections.length > 0 ? sections : [section(text4, null, 0)], notes, reversed: false };
}
var PYTHON_FRAME = /^(\s*)File "([^"]+)", line (\d+)(?:, in (.+))?$/;
var PYTHON_CHAIN = {
  "The above exception was the direct cause of the following exception:": "cause",
  "During handling of the above exception, another exception occurred:": "context"
};
function parsePython(text4) {
  const chunks = [{ lines: [], joined: null }];
  for (const line of text4.split("\n")) {
    const relation = PYTHON_CHAIN[line.trim()];
    if (relation !== void 0) chunks.push({ lines: [], joined: relation });
    else chunks[chunks.length - 1].lines.push(line);
  }
  const read = chunks.map((chunk) => {
    const lines = chunk.lines;
    const begin = lines.findIndex((line) => PYTHON.test(line));
    const frames = [];
    let exception = [];
    for (let index = begin + 1; index < lines.length; index++) {
      const line = lines[index];
      const match = PYTHON_FRAME.exec(line);
      if (match !== null) {
        const depth = match[1].length;
        let source = null;
        while (index + 1 < lines.length) {
          const next = lines[index + 1];
          if (next.trim() !== "" && next.length - next.trimStart().length <= depth) break;
          index++;
          if (source === null && next.trim() !== "" && !/^\s*[~^]+\s*$/.test(next)) source = next.trim();
        }
        const location = stackFrame(line);
        frames.push(frame(line, match[4] ?? null, location, location?.app ?? false, source));
        continue;
      }
      if (line.trim() !== "") {
        exception = lines.slice(index).filter((rest, at2, all) => rest.trim() !== "" || at2 < all.length - 1);
        break;
      }
    }
    const header = exception.join("\n").trim();
    const made = section(header, null, 0);
    if (begin === -1) made.message = lines.join("\n").trim();
    made.frames = frames.reverse();
    return { made, joined: chunk.joined };
  });
  const sections = [];
  for (let index = read.length - 1; index >= 0; index--) {
    const made = read[index].made;
    made.relation = index === read.length - 1 ? null : read[index + 1].joined;
    sections.push(made);
  }
  return { language: "python", sections, notes: [], reversed: true };
}
function parseGo(text4) {
  const lines = text4.split("\n");
  const notes = [];
  const head = lines.findIndex((line) => GO.test(line));
  const match = /^(panic|fatal error): ([\s\S]*)$/.exec(lines[head]);
  const made = section("", null, 0);
  made.type = match?.[1] ?? "panic";
  made.message = (match?.[2] ?? "").replace(/ \[recovered\]$/, "");
  let index = head + 1;
  for (; index < lines.length && !/^goroutine \d+ \[/.test(lines[index]); index++) {
    const trimmed = lines[index].trim();
    if (trimmed === "") continue;
    if (/^\[signal /.test(trimmed)) notes.push(trimmed);
    else appendMessage(made, trimmed);
  }
  let goroutines = 0;
  for (; index < lines.length; index++) {
    const line = lines[index];
    if (/^goroutine \d+ \[/.test(line)) {
      goroutines++;
      if (goroutines === 1) notes.push(line.replace(/:$/, ""));
      continue;
    }
    if (/^exit status \d+$/.test(line.trim())) {
      notes.push(line.trim());
      continue;
    }
    if (goroutines !== 1 || line.trim() === "" || /^\s/.test(line)) continue;
    const next = lines[index + 1] ?? "";
    const location = /^\s+\S+:\d+/.test(next) ? stackFrame(next) : null;
    if (location !== null) index++;
    const fn = line.replace(/\((?:[^()]|\([^()]*\))*\)$/, "").replace(/ in goroutine \d+$/, "");
    const library = location === null || !location.app || /^runtime\./.test(fn);
    made.frames.push(frame(location === null ? line : `${line.trim()} ${next.trim()}`, fn, location, !library));
  }
  if (goroutines > 1) notes.push(`${goroutines - 1} other ${goroutines === 2 ? "goroutine" : "goroutines"}`);
  return { language: "go", sections: [made], notes, reversed: false };
}
var RUST_HEAD = /^thread '([^']*)'(?: \(\d+\))? panicked at (?:'([\s\S]*?)', )?(\S+?:\d+:\d+):?\s*$/;
var RUST_RUNTIME = /^(?:<?(?:std|core|alloc|test|tokio|futures)::|<[^>]*\b(?:std|core|alloc)::|__rustc::|rust_begin_unwind|__rust_|_?start$|__libc_start|start_thread|_?main$|<unknown>$)/;
function parseRust(text4) {
  const lines = text4.split("\n");
  const notes = [];
  const head = lines.findIndex((line) => RUST.test(line));
  const match = RUST_HEAD.exec(lines[head]);
  const made = section("", null, 0);
  made.type = "panic";
  if (match !== null) {
    notes.push(`thread '${match[1]}'`);
    if (match[2] !== void 0) made.message = match[2];
  }
  let index = head + 1;
  for (; index < lines.length; index++) {
    const trimmed = lines[index].trim();
    if (trimmed === "stack backtrace:") break;
    if (trimmed.startsWith("note: ")) notes.push(trimmed.slice(6));
    else if (trimmed !== "" && match?.[2] === void 0) appendMessage(made, trimmed);
  }
  for (index++; index < lines.length; index++) {
    const numbered = /^\s*\d+:\s+(.+)$/.exec(lines[index]);
    if (numbered === null) continue;
    const next = lines[index + 1] ?? "";
    const location = /^\s+at\s/.test(next) ? stackFrame(next) : null;
    if (location !== null) index++;
    const fn = numbered[1].trim();
    const app = !RUST_RUNTIME.test(fn) && (location === null || location.app);
    made.frames.push(frame(location === null ? fn : `${fn} ${next.trim()}`, fn, location, app));
  }
  if (made.frames.length === 0 && match !== null) {
    const location = stackFrame(`panicked at ${match[3]}`);
    made.frames.push(frame(match[3], null, location, location?.app ?? false));
  }
  return { language: "rust", sections: [made], notes, reversed: false };
}
var DOTNET_FRAME = /^at\s+(.+?)(?:\s+in\s+(.+):line\s+(\d+))?$/;
var DOTNET_RUNTIME = /^(?:System|Microsoft|Xunit|NUnit|Internal)\./;
function parseDotnet(text4) {
  const sections = [];
  const open = [];
  for (const line of text4.split("\n")) {
    const trimmed = line.trim();
    if (trimmed === "" || /^--- End of stack trace from previous location/.test(trimmed)) continue;
    if (/^--- End of inner exception stack trace ---$/.test(trimmed)) {
      if (open.length > 1) open.pop();
      continue;
    }
    const inner = /^---> (.*)$/.exec(trimmed);
    if (inner !== null && open.length > 0) {
      const made = section(inner[1], "cause", 0);
      sections.push(made);
      open.push(made);
      continue;
    }
    const match = DOTNET_FRAME.exec(trimmed);
    const target = open[open.length - 1];
    if (match !== null && target !== void 0) {
      const location = match[2] === void 0 ? null : stackFrame(line);
      const app = !DOTNET_RUNTIME.test(match[1]) && (location === null || location.app);
      target.frames.push(frame(trimmed, match[1], location, app));
      continue;
    }
    if (target === void 0) {
      const made = section(trimmed.replace(/^Unhandled exception\.\s*/, ""), null, 0);
      sections.push(made);
      open.push(made);
    } else if (target.frames.length === 0) appendMessage(target, trimmed);
  }
  return { language: "dotnet", sections, notes: [], reversed: false };
}
var JVM_AT = /^at\s+([\w$.<>/-]+)\((.*)\)$/;
function parseJava(text4) {
  const sections = [];
  const notes = [];
  for (const line of text4.split("\n")) {
    const trimmed = line.trim();
    if (trimmed === "") continue;
    const tabs = /^\t*/.exec(line)[0].length;
    const target = sections[sections.length - 1];
    const at2 = JVM_AT.exec(trimmed);
    if (at2 !== null && target !== void 0) {
      const location = stackFrame(line);
      const app = location !== null ? location.app : !JVM_LIBRARY.test(at2[1]) && at2[2] !== "Native Method";
      target.frames.push(frame(trimmed, at2[1], location, app));
      continue;
    }
    const more = /^\.\.\. (\d+) (?:more|common frames omitted)$/.exec(trimmed);
    if (more !== null) {
      if (target !== void 0) target.omitted += Number(more[1]);
      continue;
    }
    const linked = /^(Caused by|Suppressed): (.*)$/.exec(trimmed);
    if (linked !== null) {
      sections.push(section(linked[2], linked[1] === "Caused by" ? "cause" : "suppressed", tabs));
      continue;
    }
    if (target === void 0) {
      const thread = /^Exception in thread "([^"]*)" (.*)$/.exec(trimmed);
      if (thread !== null) notes.push(`thread "${thread[1]}"`);
      else if (/^(?:FATAL EXCEPTION|Process): /.test(trimmed)) {
        notes.push(trimmed);
        continue;
      }
      sections.push(section(thread?.[2] ?? trimmed, null, 0));
      continue;
    }
    if (target.frames.length === 0) appendMessage(target, trimmed);
  }
  return { language: "java", sections, notes, reversed: false };
}
var RUBY_FRAME = /^(?:from\s+)?(.+?):(\d+):in [`'](.*?)'(?::\s([\s\S]*))?$/;
function parseRuby(text4) {
  const lines = text4.split("\n");
  let made = null;
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === "") continue;
    const match = RUBY_FRAME.exec(trimmed);
    if (match === null) {
      if (made === null) made = section(trimmed, null, 0);
      else if (made.frames.length <= 1) appendMessage(made, trimmed);
      continue;
    }
    if (made === null) {
      const error = /^([\s\S]*?) \(([\w:]+)\)$/.exec(match[4] ?? "");
      made = section("", null, 0);
      made.type = error?.[2] ?? "";
      made.message = error?.[1] ?? match[4] ?? "";
    }
    const location = stackFrame(`${match[1]}:${match[2]}:in`);
    made.frames.push(frame(trimmed.replace(/:\s[\s\S]*$/, ""), match[3], location, location?.app ?? false));
  }
  return { language: "ruby", sections: made === null ? [] : [made], notes: [], reversed: false };
}
function parseSwift(text4) {
  const sections = [];
  const notes = [];
  for (const line of text4.split("\n")) {
    const match = /^(\S+?\.swift):(\d+): Fatal error: (.*)$/.exec(line.trim());
    if (match === null) {
      if (line.trim() !== "" && sections.length === 0) notes.push(line.trim());
      continue;
    }
    const made = section("", null, 0);
    made.type = "Fatal error";
    made.message = match[3];
    const location = stackFrame(`${match[1]}:${match[2]}`);
    made.frames.push(frame(`${match[1]}:${match[2]}`, null, location, location?.app ?? false));
    sections.push(made);
  }
  return { language: "swift", sections, notes, reversed: false };
}
function sourcePath(f) {
  const location = f.location;
  if (location === null) return null;
  if (location.linkable) {
    if (!location.path.startsWith("file://")) return location.path;
    try {
      return decodeURI(location.path.slice(7));
    } catch {
      return location.path.slice(7);
    }
  }
  const parts = (f.fn ?? "").replace(/^[\w.]+\//, "").split(".");
  const cls = parts.findIndex((part) => /^[A-Z]/.test(part));
  if (cls <= 0) return null;
  return `src/main/${/\.kts?$/.test(location.path) ? "kotlin" : "java"}/${parts.slice(0, cls).join("/")}/${location.path}`;
}

// shared/core/environments.ts
var COUNT = new Intl.NumberFormat("en-US");

// shared/core/tracking.ts
var DAY_MS = 864e5;
function record2(value) {
  return value !== void 0 && isPlainObject(value) ? value : null;
}
function str8(value) {
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}
function parseDay(value) {
  if (typeof value !== "string") return null;
  const match = /^\s*(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[T\s])/.exec(value);
  if (match === null) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return date.getTime() / DAY_MS;
}
function localDay(now) {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS;
}
function utc(day) {
  return new Date(day * DAY_MS);
}
function isoDay(day) {
  return utc(day).toISOString().slice(0, 10);
}
var SHORT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
var LONG = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
var MONTH = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
var MONTH_YEAR = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
var WEEKDAY = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
function formatDay(day, today) {
  return (utc(day).getUTCFullYear() === utc(today).getUTCFullYear() ? SHORT : LONG).format(utc(day));
}
function formatRange(start, end, today) {
  return start === end ? formatDay(start, today) : `${formatDay(start, today)} \u2013 ${formatDay(end, today)}`;
}
function mondayOf(day) {
  return day - (utc(day).getUTCDay() + 6) % 7;
}
function monthStart(day, add = 0) {
  const date = utc(day);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + add, 1) / DAY_MS;
}
function person(value) {
  const fields = record2(value);
  if (fields !== null) return str8(fields.name) ?? str8(fields.login) ?? str8(fields.displayName) ?? str8(fields.email);
  return str8(value)?.replace(/^@/, "") ?? null;
}
function people(value) {
  const all = Array.isArray(value) ? value.map(person) : [person(value)];
  return [...new Set(all.filter((name2) => name2 !== null))];
}
var WORKFLOW = [
  ["triage", "Triage"],
  ["backlog", "Backlog"],
  ["todo", "Todo"],
  ["draft", "Draft"],
  ["open", "Open"],
  ["in_progress", "In progress"],
  ["in_review", "In review"],
  ["blocked", "Blocked"],
  ["done", "Done"],
  ["merged", "Merged"],
  ["closed", "Closed"],
  ["canceled", "Canceled"]
];
var WORKFLOW_LABEL = Object.fromEntries(WORKFLOW);
var WORKFLOW_ORDER = Object.fromEntries(WORKFLOW.map(([status], index) => [status, index]));
var NO_STATUS = "no_status";
var STATUS_ALIASES = {
  to_do: "todo",
  not_started: "todo",
  doing: "in_progress",
  started: "in_progress",
  active: "in_progress",
  wip: "in_progress",
  progress: "in_progress",
  review: "in_review",
  in_code_review: "in_review",
  code_review: "in_review",
  complete: "done",
  completed: "done",
  finished: "done",
  shipped: "done",
  resolved: "done",
  cancelled: "canceled",
  wontfix: "canceled",
  won_t_fix: "canceled",
  duplicate: "canceled"
};
var CLOSED_STATUSES = { done: true, merged: true, closed: true, canceled: true };
function boardStatus(value) {
  const raw = str8(value);
  if (raw === null) return NO_STATUS;
  const slug = raw.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_+|_+$/g, "");
  if (slug === "") return NO_STATUS;
  return STATUS_ALIASES[slug] ?? slug;
}
function statusLabel(status, given) {
  if (status === NO_STATUS) return "No status";
  const known = Object.hasOwn(WORKFLOW_LABEL, status) ? WORKFLOW_LABEL[status] : void 0;
  if (known !== void 0) return known;
  const raw = given.get(status) ?? status.replace(/_/g, " ");
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}
var PRIORITY_ALIASES = {
  urgent: "urgent",
  critical: "urgent",
  p0: "urgent",
  high: "high",
  p1: "high",
  medium: "medium",
  normal: "medium",
  p2: "medium",
  low: "low",
  p3: "low",
  p4: "low",
  none: "none",
  no_priority: "none"
};
function priority(value) {
  if (typeof value === "number") return ["none", "urgent", "high", "medium", "low"][value] ?? null;
  const raw = str8(value);
  if (raw === null) return null;
  return PRIORITY_ALIASES[raw.toLowerCase().replace(/[^a-z0-9]+/g, "_")] ?? null;
}
function hexColor(value) {
  const raw = str8(value);
  if (raw === null) return null;
  const match = /^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(raw);
  return match === null ? null : `#${match[1].toLowerCase()}`;
}
function labels2(value) {
  const all = Array.isArray(value) ? value : value === void 0 || value === null ? [] : [value];
  const out = [];
  for (const item of all) {
    const fields = record2(item);
    const name2 = fields === null ? str8(item) : str8(fields.name);
    if (name2 === null || out.some((label5) => label5.name === name2)) continue;
    out.push({ name: name2, color: fields === null ? null : hexColor(fields.color) });
  }
  return out;
}
function webUrl2(value) {
  const raw = str8(value);
  return raw !== null && /^https?:\/\/\S+$/i.test(raw) ? raw : null;
}
function updatedAt(value) {
  const raw = str8(value);
  if (raw === null) return null;
  const ms = Date.parse(raw);
  return Number.isFinite(ms) ? ms : null;
}
function listCard(value) {
  if (typeof value === "string") {
    const title2 = str8(value);
    return title2 === null ? null : { ...EMPTY_CARD, title: title2 };
  }
  const item = record2(value);
  if (item === null) return null;
  const title = str8(item.title) ?? str8(item.name);
  if (title === null) return null;
  return {
    key: str8(item.key) ?? str8(item.id),
    title,
    status: boardStatus(item.status ?? item.state),
    given: str8(item.status ?? item.state),
    detail: str8(item.detail) ?? str8(item.description) ?? str8(item.note),
    priority: priority(item.priority),
    labels: labels2(item.labels ?? item.tags),
    owners: people(item.owner ?? item.assignee ?? item.assignees),
    due: parseDay(item.due ?? item.dueDate),
    url: webUrl2(item.url),
    agents: typeof item.agentsWorking === "number" && item.agentsWorking > 0 ? item.agentsWorking : 0,
    parent: null,
    updated: null
  };
}
var EMPTY_CARD = {
  key: null,
  title: "",
  status: NO_STATUS,
  given: null,
  detail: null,
  priority: null,
  labels: [],
  owners: [],
  due: null,
  url: null,
  agents: 0,
  parent: null,
  updated: null
};
function taskCard(value, parents) {
  const card = listCard(value);
  const item = record2(value);
  if (card === null || item === null) return card;
  const parentId = str8(item.parentTaskId);
  return { ...card, key: str8(item.key) ?? card.key, parent: parentId === null ? null : parents.get(parentId) ?? null };
}
function githubCard(value, pulls) {
  const item = record2(value);
  if (item === null) return null;
  const title = str8(item.title);
  if (title === null) return null;
  const state = str8(item.state)?.toLowerCase() ?? null;
  const status = pulls && state === "open" && item.isDraft === true ? "draft" : boardStatus(state);
  const assignees = people(item.assignees);
  return {
    ...EMPTY_CARD,
    key: typeof item.number === "number" ? `#${item.number}` : null,
    title,
    status,
    given: state,
    detail: str8(item.body),
    labels: labels2(item.labels),
    // A pull request without assignees is its author's.
    owners: assignees.length === 0 && pulls ? people(item.author) : assignees,
    url: webUrl2(item.url),
    updated: updatedAt(item.updatedAt)
  };
}
function isGithubItem(value) {
  const item = record2(value);
  return item !== null && typeof item.number === "number" && typeof item.state === "string" && typeof item.title === "string";
}
function isPull(value) {
  const item = record2(value);
  return item !== null && ("isDraft" in item || "mergedAt" in item || "headRefName" in item || item.state === "MERGED" || /\/pull\/\d+/.test(String(item.url ?? "")));
}
function readBoard(items, columns) {
  let source = "list";
  let raw;
  let truncated = false;
  const report = record2(items);
  const tasks = report?.tasks;
  if (report !== null && Array.isArray(tasks)) {
    source = "tasks";
    const parents = /* @__PURE__ */ new Map();
    for (const value of tasks) {
      const task = record2(value);
      if (task === null) continue;
      const id = str8(task.id);
      const key = str8(task.key);
      if (id !== null && key !== null) parents.set(id, key);
    }
    raw = tasks.map((task) => taskCard(task, parents));
    truncated = str8(report.nextCursor) !== null;
  } else if (Array.isArray(items)) {
    const github = items.length > 0 && items.every(isGithubItem);
    const pulls = github && items.some(isPull);
    if (github) source = pulls ? "pulls" : "issues";
    raw = items.map((item) => github ? githubCard(item, pulls) : listCard(item));
  } else if (items === void 0 || items === null) {
    return { ok: false, error: "Board needs a list of items, or Load a bb tasks or gh issue/pr list --json file" };
  } else {
    return {
      ok: false,
      error: "Board needs a list of {title, status?} items, bb tasks list --json ({tasks: [\u2026]}) or gh issue/pr list --json"
    };
  }
  const given = /* @__PURE__ */ new Map();
  const cards = [];
  const seen = /* @__PURE__ */ new Map();
  for (const card of raw) {
    if (card === null) continue;
    if (card.given !== null && !given.has(card.status)) given.set(card.status, card.given);
    const base = card.key ?? card.title;
    const repeat = seen.get(base) ?? 0;
    seen.set(base, repeat + 1);
    const { given: _given, ...rest } = card;
    cards.push({ ...rest, id: repeat === 0 ? base : `${base}~${repeat}`, closed: Object.hasOwn(CLOSED_STATUSES, card.status) });
  }
  const skipped = raw.length - cards.length;
  const named = Array.isArray(columns) ? [...new Set(columns.map(boardStatus).filter((status) => status !== NO_STATUS))] : [];
  for (const column of Array.isArray(columns) ? columns : []) {
    const status = boardStatus(column);
    const text4 = str8(column);
    if (text4 !== null && !given.has(status)) given.set(status, text4);
  }
  const byStatus = /* @__PURE__ */ new Map();
  for (const card of cards) {
    const bucket = byStatus.get(card.status);
    if (bucket === void 0) byStatus.set(card.status, [card]);
    else bucket.push(card);
  }
  let order;
  if (named.length > 0) {
    order = named;
  } else {
    const firstSeen = [...byStatus.keys()];
    order = firstSeen.sort((a, b) => rank(a, firstSeen) - rank(b, firstSeen));
  }
  const shown = order.map((status) => ({ status, label: statusLabel(status, given), cards: byStatus.get(status) ?? [] }));
  const total = shown.reduce((sum2, column) => sum2 + column.cards.length, 0);
  return { ok: true, value: { source, columns: shown, total, hidden: cards.length - total, skipped, truncated } };
}
function rank(status, firstSeen) {
  if (status === NO_STATUS) return 1e4;
  return Object.hasOwn(WORKFLOW_ORDER, status) ? WORKFLOW_ORDER[status] : 100 + firstSeen.indexOf(status);
}
var ROADMAP_STATUS = {
  done: "done",
  complete: "done",
  completed: "done",
  shipped: "done",
  active: "active",
  in_progress: "active",
  doing: "active",
  started: "active",
  on_track: "active",
  planned: "planned",
  todo: "planned",
  not_started: "planned",
  upcoming: "planned",
  blocked: "blocked",
  at_risk: "at-risk",
  risk: "at-risk",
  off_track: "at-risk",
  late: "at-risk"
};
function roadmapStatus(value) {
  const raw = str8(value);
  if (raw === null) return null;
  return ROADMAP_STATUS[raw.toLowerCase().replace(/[^a-z0-9]+/g, "_")] ?? null;
}
function percent2(value) {
  let number = null;
  if (typeof value === "number" && Number.isFinite(value)) number = value;
  else if (typeof value === "string" && /^\s*\d+(\.\d+)?\s*%?\s*$/.test(value)) number = Number.parseFloat(value);
  if (number === null) return null;
  if (number > 0 && number < 1 && !(typeof value === "string" && value.includes("%"))) number *= 100;
  return Math.min(100, Math.max(0, number));
}
function axisShare(day, roadmap) {
  return (day - roadmap.from) / (roadmap.to - roadmap.from);
}
function roadmapScale(span3) {
  return span3 <= 31 ? "days" : span3 <= 182 ? "weeks" : "months";
}
function axis(lo, hi, today) {
  const span3 = Math.max(1, hi - lo);
  if (today >= lo - span3 * 0.3 && today < lo) lo = today;
  if (today >= hi && today < hi + span3 * 0.3) hi = today + 1;
  const scale = roadmapScale(hi - lo);
  const ticks = [];
  let from;
  let to;
  if (scale === "days") {
    from = lo - 1;
    to = hi + 1;
    for (let day = from; day < to; day += 1) {
      const first3 = utc(day).getUTCDate() === 1 || day === from;
      ticks.push({ day, label: first3 ? SHORT.format(utc(day)) : String(utc(day).getUTCDate()), major: utc(day).getUTCDate() === 1 });
    }
  } else if (scale === "weeks") {
    from = mondayOf(lo);
    to = mondayOf(hi - 1) + 7;
    let month = -1;
    for (let day = from; day < to; day += 7) {
      const date = utc(day);
      const newMonth = date.getUTCMonth() !== month;
      month = date.getUTCMonth();
      ticks.push({ day, label: newMonth ? SHORT.format(date) : String(date.getUTCDate()), major: newMonth && day !== from });
    }
  } else {
    from = monthStart(lo);
    to = monthStart(hi - 1, 1);
    for (let day = from; day < to; day = monthStart(day, 1)) {
      const january = utc(day).getUTCMonth() === 0;
      ticks.push({ day, label: (january || day === from ? MONTH_YEAR : MONTH).format(utc(day)), major: january });
    }
  }
  return { from, to, scale, ticks };
}
function readRoadmap(items, today) {
  if (!Array.isArray(items)) return { ok: false, error: "Roadmap needs a list of {title, start, end} items" };
  const skipped = [];
  const drafts = [];
  items.forEach((value, index) => {
    const item = record2(value);
    if (item === null) {
      skipped.push({ title: str8(value) ?? `Item ${index + 1}`, reason: "not an item" });
      return;
    }
    const title = str8(item.title) ?? str8(item.name);
    if (title === null) {
      skipped.push({ title: `Item ${index + 1}`, reason: "no title" });
      return;
    }
    const milestoneDay = parseDay(item.milestone);
    const milestone = milestoneDay !== null || item.milestone === true;
    let start = milestoneDay ?? parseDay(item.start ?? item.from ?? item.date);
    let end;
    if (milestone) {
      end = start;
    } else {
      end = parseDay(item.end ?? item.to ?? item.due);
      const days = typeof item.days === "number" && Number.isFinite(item.days) && item.days >= 1 ? Math.round(item.days) : null;
      if (end === null && start !== null && days !== null) end = start + days - 1;
      if (start === null && end !== null && days !== null) start = end - days + 1;
    }
    if (start === null || end === null) {
      skipped.push({ title, reason: start === null ? "no start date (yyyy-mm-dd)" : "no end date or days" });
      return;
    }
    if (end < start) {
      skipped.push({ title, reason: `ends (${isoDay(end)}) before it starts (${isoDay(start)})` });
      return;
    }
    const given = roadmapStatus(item.status);
    const progressGiven = percent2(item.progress);
    const status = given ?? (progressGiven === 100 ? "done" : today >= start && today <= end && !milestone ? "active" : "planned");
    drafts.push({
      index,
      title,
      lane: str8(item.lane) ?? str8(item.group) ?? "",
      start,
      end,
      milestone,
      status,
      owner: person(item.owner ?? item.assignee),
      progress: progressGiven ?? (status === "done" && !milestone ? 100 : null),
      detail: str8(item.detail) ?? str8(item.note) ?? str8(item.description),
      after: str8(item.after) ?? str8(item.dependsOn) ?? str8(item.depends)
    });
  });
  if (drafts.length === 0) {
    return items.length === 0 ? { ok: true, value: { lanes: [], items: [], from: today, to: today + 1, scale: "days", ticks: [], today, skipped } } : { ok: false, error: `No roadmap item has usable dates: ${skipped[0].title} has ${skipped[0].reason}` };
  }
  const byTitle = /* @__PURE__ */ new Map();
  for (const draft4 of drafts) {
    const key = draft4.title.toLowerCase();
    if (!byTitle.has(key)) byTitle.set(key, draft4);
  }
  const resolved = drafts.map((draft4) => {
    const before = draft4.after === null ? void 0 : byTitle.get(draft4.after.toLowerCase());
    const predecessor = before === void 0 || before === draft4 ? null : before;
    return {
      ...draft4,
      afterIndex: predecessor?.index ?? null,
      overlap: predecessor !== null && (predecessor.milestone ? draft4.start < predecessor.end : draft4.start <= predecessor.end),
      late: draft4.status !== "done" && draft4.end < today
    };
  });
  const laneOrder = [];
  const byLane = /* @__PURE__ */ new Map();
  for (const item of resolved) {
    const bucket = byLane.get(item.lane);
    if (bucket === void 0) {
      laneOrder.push(item.lane);
      byLane.set(item.lane, [item]);
    } else bucket.push(item);
  }
  const lo = Math.min(...resolved.map((item) => item.start));
  const hi = Math.max(...resolved.map((item) => item.end)) + 1;
  return {
    ok: true,
    value: {
      lanes: laneOrder.map((name2) => ({ name: name2, items: byLane.get(name2) })),
      items: resolved,
      ...axis(lo, hi, today),
      today,
      skipped
    }
  };
}
var ROADMAP_STATUS_LABEL = {
  done: "Done",
  active: "Active",
  planned: "Planned",
  blocked: "Blocked",
  "at-risk": "At risk"
};
var HEALTH_ALIASES = {
  on_track: "on-track",
  ontrack: "on-track",
  green: "on-track",
  good: "on-track",
  healthy: "on-track",
  active: "on-track",
  in_progress: "on-track",
  at_risk: "at-risk",
  atrisk: "at-risk",
  risk: "at-risk",
  yellow: "at-risk",
  amber: "at-risk",
  warn: "at-risk",
  warning: "at-risk",
  off_track: "off-track",
  offtrack: "off-track",
  red: "off-track",
  behind: "off-track",
  late: "off-track",
  bad: "off-track",
  done: "done",
  complete: "done",
  completed: "done",
  shipped: "done",
  blocked: "blocked",
  not_started: "not-started",
  notstarted: "not-started",
  planned: "not-started",
  todo: "not-started",
  upcoming: "not-started"
};
var HEALTH_ORDER = ["off-track", "blocked", "at-risk", "on-track", "not-started", "done"];
var HEALTH_LABEL = {
  "off-track": "Off track",
  blocked: "Blocked",
  "at-risk": "At risk",
  "on-track": "On track",
  "not-started": "Not started",
  done: "Done"
};
function health(value) {
  const raw = str8(value);
  if (raw === null) return null;
  return HEALTH_ALIASES[raw.toLowerCase().replace(/[^a-z0-9]+/g, "_")] ?? null;
}
var STRIP_ORDER = ["on-track", "at-risk", "off-track", "blocked", "not-started", "done"];
function healthRank(status) {
  return status === null ? HEALTH_ORDER.indexOf("at-risk") + 0.5 : HEALTH_ORDER.indexOf(status);
}
function readStatus(items, today) {
  if (!Array.isArray(items)) return { ok: false, error: "Status needs a list of {name, status} items" };
  const read = [];
  items.forEach((value, index) => {
    const item = record2(value);
    if (item === null) return;
    const name2 = str8(item.name) ?? str8(item.title);
    if (name2 === null) return;
    const status = health(item.status);
    const due = parseDay(item.due ?? item.dueDate);
    read.push({
      index,
      name: name2,
      status,
      given: str8(item.status),
      progress: percent2(item.progress),
      owner: person(item.owner ?? item.assignee),
      due,
      note: str8(item.note) ?? str8(item.detail),
      late: due !== null && due < today && status !== "done"
    });
  });
  const sorted = [...read].sort((a, b) => healthRank(a.status) - healthRank(b.status) || a.index - b.index);
  const counts = STRIP_ORDER.map((status) => ({ status, count: read.filter((item) => item.status === status).length })).filter(
    (entry) => entry.count > 0
  );
  return {
    ok: true,
    value: { items: sorted, counts, unknown: read.filter((item) => item.status === null).length, skipped: items.length - read.length }
  };
}

// shared/core/provenance.ts
var SHAPE_HINT8 = "Provenance needs a list of stages [{name, status, facts?: {branch, sha, build, device\u2026}}], source to live";
var MAX_STAGES = 40;
var MAX_FACTS = 24;
var MAX_EVIDENCE = 12;
function fieldsOf5(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  if ("kind" in value && (value.kind === "node" || value.kind === "action" || value.kind === "binding")) return null;
  return value;
}
function str9(value) {
  if (typeof value === "string") return value.trim() === "" ? null : value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}
var STATUS_WORDS5 = {
  done: ["done", null],
  success: ["done", null],
  succeeded: ["done", null],
  successful: ["done", null],
  ok: ["done", null],
  pass: ["done", null],
  passed: ["done", null],
  completed: ["done", null],
  complete: ["done", null],
  finished: ["done", null],
  built: ["done", null],
  installed: ["done", null],
  deployed: ["done", null],
  launched: ["done", null],
  live: ["done", null],
  verified: ["done", null],
  failed: ["failed", null],
  failure: ["failed", null],
  fail: ["failed", null],
  error: ["failed", "error"],
  errored: ["failed", "error"],
  broken: ["failed", null],
  crashed: ["failed", "crashed"],
  rejected: ["failed", "rejected"],
  running: ["running", null],
  inprogress: ["running", null],
  active: ["running", null],
  started: ["running", null],
  building: ["running", null],
  installing: ["running", null],
  deploying: ["running", null],
  uploading: ["running", null],
  transferring: ["running", null],
  pending: ["pending", null],
  queued: ["pending", "queued"],
  waiting: ["pending", null],
  scheduled: ["pending", null],
  notstarted: ["pending", null],
  todo: ["pending", null],
  skipped: ["skipped", null],
  skip: ["skipped", null],
  notneeded: ["skipped", null],
  na: ["skipped", null],
  unknown: ["unknown", null],
  // A request that timed out says nothing about what happened on the other end.
  timeout: ["unknown", "timed out"],
  timedout: ["unknown", "timed out"],
  noreceipt: ["unknown", null],
  uncertain: ["unknown", null],
  unverified: ["unknown", "unverified"],
  claimed: ["unknown", "claimed, not checked"],
  missing: ["unknown", null]
};
function stageStatus(value) {
  if (typeof value === "boolean") return { status: value ? "done" : "failed", note: null };
  const raw = str9(value);
  if (raw === null) return { status: "unknown", note: null };
  const word = raw.toLowerCase().replace(/[\s_/-]+/g, "");
  if (Object.hasOwn(STATUS_WORDS5, word)) {
    const [status, note] = STATUS_WORDS5[word];
    return { status, note };
  }
  return { status: "unknown", note: raw };
}
var KEY_ALIASES = {
  sha: "sha",
  commit: "sha",
  commitsha: "sha",
  revision: "sha",
  rev: "sha",
  gitsha: "sha",
  githash: "sha",
  gitcommit: "sha",
  headsha: "sha",
  head: "sha",
  branch: "branch",
  ref: "branch",
  gitbranch: "branch",
  headbranch: "branch",
  build: "build",
  buildnumber: "build",
  buildno: "build",
  bundleversion: "build",
  cfbundleversion: "build",
  version: "version",
  versionname: "version",
  appversion: "version",
  marketingversion: "version",
  cfbundleshortversionstring: "version",
  digest: "digest",
  checksum: "digest",
  sha256: "digest",
  hash: "digest",
  artifactdigest: "digest",
  imagedigest: "digest",
  bundle: "bundle",
  bundleid: "bundle",
  bundleidentifier: "bundle",
  artifact: "artifact",
  ipa: "artifact",
  archive: "artifact",
  package: "artifact",
  model: "model",
  host: "host",
  hostname: "host",
  machine: "host",
  device: "device",
  devicename: "device",
  phone: "device",
  udid: "udid",
  deviceid: "udid",
  url: "url",
  link: "url"
};
var IDENTITY_KEYS = { branch: true, sha: true, build: true, version: true, bundle: true, digest: true, model: true };
var KEY_ORDER = ["branch", "sha", "build", "version", "bundle", "digest", "artifact", "model", "host", "device", "udid", "url"];
var KEY_LABEL = { udid: "UDID", url: "URL" };
function shortValue(key, value) {
  if (key === "sha" && /^[0-9a-f]{8,}$/i.test(value)) return value.slice(0, 7);
  if (key === "digest") {
    const match = /^([a-z0-9]+:)?([0-9a-f]{16,})$/i.exec(value);
    if (match !== null) return match[2].slice(0, 12);
  }
  if (key === "url") return value.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  return value;
}
function factText(value) {
  if (typeof value === "boolean") return value ? "yes" : "no";
  const text4 = str9(value);
  if (text4 !== null) return text4;
  if (value === void 0 || value === null || typeof value !== "object") return null;
  try {
    return JSON.stringify(value);
  } catch {
    return null;
  }
}
function sameValue(key, a, b) {
  if (key === "sha" || key === "digest") {
    const clean2 = (value) => value.toLowerCase().replace(/^[a-z0-9]+:(?=[0-9a-f]{16,}$)/, "");
    const x = clean2(a);
    const y = clean2(b);
    if (x === y) return true;
    const [shorter, longer] = x.length <= y.length ? [x, y] : [y, x];
    return /^[0-9a-f]{7,}$/.test(shorter) && /^[0-9a-f]+$/.test(longer) && longer.startsWith(shorter);
  }
  const plain = (value) => value.replace(/^refs\/heads\//, "").replace(/^refs\/remotes\/[^/]+\//, "").replace(/^origin\//, "");
  if (key === "branch") return plain(a) === plain(b);
  const loose = (value) => value.normalize("NFC").replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();
  return loose(a) === loose(b);
}
function rawFacts(value) {
  const fields = fieldsOf5(value);
  const pairs = fields !== null ? Object.entries(fields) : Array.isArray(value) ? value.flatMap((item) => {
    const entry = fieldsOf5(item);
    const given = entry === null ? null : str9(entry.key ?? entry.name ?? entry.label);
    return entry === null || given === null ? [] : [[given, entry.value]];
  }) : [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const [given, raw] of pairs) {
    if (out.length >= MAX_FACTS) break;
    const text4 = factText(raw);
    if (text4 === null) continue;
    const alias = KEY_ALIASES[given.toLowerCase().replace(/[\s_.-]+/g, "")];
    const key = alias ?? given.trim();
    if (key === "" || seen.has(key)) continue;
    seen.add(key);
    out.push({ key, label: alias === void 0 ? key : KEY_LABEL[key] ?? key, value: text4 });
  }
  const rank2 = (key) => {
    const index = KEY_ORDER.indexOf(key);
    return index < 0 ? KEY_ORDER.length : index;
  };
  return out.map((fact, index) => ({ fact, index })).sort((a, b) => rank2(a.fact.key) - rank2(b.fact.key) || a.index - b.index).map(({ fact }) => fact);
}
var IMAGE_EXTENSION2 = /\.(png|jpe?g|gif|webp|avif|heic)(\?.*)?$/i;
function evidenceOf(raw, label5 = null) {
  const text4 = raw.trim();
  if (/^https?:\/\/\S+$/i.test(text4)) {
    return IMAGE_EXTENSION2.test(text4) && /^https:/i.test(text4) ? { kind: "image", src: text4, label: label5 } : { kind: "url", url: text4, label: label5 };
  }
  const pathLike = !/\s/.test(text4) && (/^(\/|\.{1,2}\/|~\/|\$[A-Z_]+)/.test(text4) || text4.includes("/") || /\.[a-z0-9]{1,6}(:\d+)?$/i.test(text4));
  if (pathLike) {
    const located = /^(.*?):(\d+)(?::\d+)?$/.exec(text4);
    const path = located === null ? text4 : located[1];
    const line = located === null ? null : Number(located[2]);
    if (IMAGE_EXTENSION2.test(path)) return { kind: "image", src: path, label: label5 };
    return { kind: "file", path, line, label: label5 };
  }
  return { kind: "text", text: text4, label: label5 };
}
function evidenceItem(value) {
  if (typeof value === "string") return value.trim() === "" ? null : evidenceOf(value);
  const fields = fieldsOf5(value);
  if (fields === null) return null;
  const label5 = str9(fields.label ?? fields.title ?? fields.name);
  const url = str9(fields.url ?? fields.href ?? fields.link);
  if (url !== null && /^https?:\/\//i.test(url)) return { ...evidenceOf(url, label5), label: label5 };
  const image = str9(fields.image ?? fields.src ?? fields.screenshot);
  if (image !== null) {
    const read = evidenceOf(image, label5);
    return read.kind === "file" ? { kind: "image", src: read.path, label: label5 } : read.kind === "url" ? { kind: "image", src: read.url, label: label5 } : read;
  }
  const path = str9(fields.path ?? fields.file ?? fields.log);
  if (path !== null) {
    const line = typeof fields.line === "number" && Number.isInteger(fields.line) && fields.line > 0 ? fields.line : null;
    const read = evidenceOf(path, label5);
    if (read.kind === "file") return { ...read, line: line ?? read.line };
    return read;
  }
  const text4 = str9(fields.text ?? fields.note ?? fields.output ?? fields.message);
  return text4 === null ? null : { kind: "text", text: text4, label: label5 };
}
function evidenceList(fields) {
  const out = [];
  const add = (value) => {
    if (value === void 0 || value === null) return;
    for (const item of Array.isArray(value) ? value : [value]) {
      if (out.length >= MAX_EVIDENCE) return;
      const evidence = evidenceItem(item);
      if (evidence !== null) out.push(evidence);
    }
  };
  add(fields.evidence);
  add(fields.receipt);
  add(fields.log);
  add(fields.screenshot);
  add(fields.artifacts);
  return out;
}
var VERBS = [
  [/\b(re-?)?install/i, "installed"],
  [/\blaunch|\bopen(ed)? on\b|\brun on\b|\bstart(ed)? on\b/i, "launched"],
  [/\bprobe|\blive\b|\bserv(e|ed|ing)\b|\bsmoke\b|\bhealth/i, "live"],
  [/\bdeploy|\bpromot/i, "deployed"],
  [/\bpublish/i, "published"],
  [/\brelease/i, "released"],
  [/\bupload|\bsubmit/i, "uploaded"],
  [/\btransfer|\bcop(y|ied)\b|\bsync|\bscp\b|\bdownload/i, "transferred"],
  [/\bbuil[dt]|\bcompil|\barchiv|\bbundl/i, "built"],
  [/\bcheck(ed)?[\s-]?out|\bsource\b|\bclone|\bfetch|\bworktree/i, "checked out"],
  [/\bmerge/i, "merged"],
  [/\bpush/i, "pushed"],
  [/\bcommit/i, "committed"]
];
function stageVerb(name2) {
  for (const [pattern, verb] of VERBS) if (pattern.test(name2)) return verb;
  return null;
}
var SUBJECT = {
  installed: "Installed build",
  launched: "Launched build",
  live: "Deployed revision",
  deployed: "Deployed revision",
  published: "Published revision",
  released: "Released build",
  uploaded: "Uploaded build",
  transferred: "Transferred build",
  built: "Built artifact",
  "checked out": "Checked-out source",
  merged: "Merged revision",
  pushed: "Pushed revision",
  committed: "Commit"
};
function subjectOf(stage) {
  return stage.verb === null ? stage.name : SUBJECT[stage.verb];
}
function valueAt(stage, value) {
  return stage.verb === null ? `${value} at ${stage.name}` : `${stage.verb} ${value}`;
}
function rawStage(value, index) {
  if (typeof value === "string") {
    const name3 = value.trim();
    return name3 === "" ? null : { name: name3, status: "unknown", note: null, facts: [], at: null, timeText: null, ms: null, detail: null, evidence: [] };
  }
  const fields = fieldsOf5(value);
  if (fields === null) return null;
  const name2 = str9(fields.name ?? fields.stage ?? fields.title ?? fields.step) ?? `Stage ${index + 1}`;
  const { status, note } = stageStatus(fields.status ?? fields.state ?? fields.result ?? fields.conclusion ?? void 0);
  const timeValue = fields.time ?? fields.at ?? fields.completedAt ?? fields.finishedAt ?? fields.startedAt ?? fields.timestamp ?? void 0;
  const at2 = timestamp(timeValue);
  const timeText = at2 === null ? str9(timeValue) : null;
  let ms = parseDuration(fields.duration ?? fields.elapsed ?? void 0);
  if (ms === null) {
    const start = timestamp(fields.startedAt ?? fields.start ?? void 0);
    const end = timestamp(fields.completedAt ?? fields.finishedAt ?? fields.end ?? void 0);
    if (start !== null && end !== null && end >= start) ms = end - start;
  }
  const detail = str9(fields.detail ?? fields.note ?? fields.message ?? fields.error ?? void 0);
  return { name: name2, status, note, facts: rawFacts(fields.facts ?? fields.identity ?? void 0), at: at2, timeText, ms, detail, evidence: evidenceList(fields) };
}
function readProvenance(stages, expected) {
  if (!Array.isArray(stages)) return { ok: false, error: SHAPE_HINT8 };
  if (stages.length > MAX_STAGES) return { ok: false, error: `Provenance shows up to ${MAX_STAGES} stages; this chain has ${stages.length}` };
  const raws = stages.map(rawStage).filter((stage) => stage !== null);
  if (stages.length > 0 && raws.length === 0) return { ok: false, error: SHAPE_HINT8 };
  const wanted = rawFacts(expected);
  const wantedBy = new Map(wanted.map((fact) => [fact.key, fact.value]));
  const reported = raws.map((stage) => stage.status === "done" || stage.status === "failed" || stage.status === "running");
  const lastReceipt = reported.lastIndexOf(true);
  const mismatches = [];
  const checks = raws.map(() => /* @__PURE__ */ new Map());
  const previous = /* @__PURE__ */ new Map();
  raws.forEach((stage, index) => {
    for (const fact of stage.facts) {
      const want = wantedBy.get(fact.key);
      if (want !== void 0) {
        const same2 = sameValue(fact.key, want, fact.value);
        const check2 = same2 ? null : { kind: "expected", expected: want };
        checks[index].set(fact.key, { check: check2, confirmed: same2 && reported[index] });
        if (check2 !== null) mismatches.push({ stage: index, key: fact.key, label: fact.label, actual: fact.value, check: check2 });
        continue;
      }
      if (IDENTITY_KEYS[fact.key] !== true) continue;
      const before = previous.get(fact.key);
      previous.set(fact.key, { stage: index, value: fact.value });
      if (before === void 0) continue;
      const same = sameValue(fact.key, before.value, fact.value);
      const check = same ? null : { kind: "changed", stage: before.stage, previous: before.value };
      const confirmed = same && reported[index] && reported[before.stage];
      checks[index].set(fact.key, { check, confirmed });
      if (confirmed && !checks[before.stage].has(fact.key)) checks[before.stage].set(fact.key, { check: null, confirmed: true });
      if (check !== null) mismatches.push({ stage: index, key: fact.key, label: fact.label, actual: fact.value, check });
    }
  });
  const failedAt = raws.findIndex((stage) => stage.status === "failed");
  const runningAt = raws.findIndex((stage) => stage.status === "running");
  const receiptOf = (stage, index) => {
    if (stage.status === "skipped") return "skipped";
    if (reported[index]) return "receipt";
    if (index > lastReceipt && failedAt >= 0 && failedAt <= lastReceipt) return "not-reached";
    if (index > lastReceipt && runningAt >= 0) return "waiting";
    return "none";
  };
  const receipts = raws.map(receiptOf);
  const gapAfter = receipts.some((receipt, index) => index > lastReceipt && receipt === "none");
  const built = raws.map((stage, index) => ({
    name: stage.name,
    status: stage.status,
    note: stage.note,
    facts: stage.facts.map((fact) => {
      const checked = checks[index].get(fact.key);
      return {
        key: fact.key,
        label: fact.label,
        value: fact.value,
        short: shortValue(fact.key, fact.value),
        identity: IDENTITY_KEYS[fact.key] === true,
        check: checked?.check ?? null,
        confirmed: checked?.confirmed ?? false
      };
    }),
    at: stage.at,
    timeText: stage.timeText,
    ms: stage.ms,
    detail: stage.detail,
    evidence: stage.evidence,
    receipt: receipts[index],
    last: index === lastReceipt && gapAfter,
    verb: stageVerb(stage.name)
  }));
  const timed = built.filter((stage) => stage.ms !== null);
  const expectedFacts = wanted.map((fact) => ({
    key: fact.key,
    label: fact.label,
    value: fact.value,
    short: shortValue(fact.key, fact.value),
    identity: IDENTITY_KEYS[fact.key] === true,
    check: null,
    confirmed: built.some((stage) => stage.receipt === "receipt" && stage.facts.some((candidate) => candidate.key === fact.key && candidate.confirmed))
  }));
  return {
    ok: true,
    provenance: {
      stages: built,
      expected: expectedFacts,
      mismatches,
      lastReceipt,
      totalMs: timed.length === 0 ? null : timed.reduce((sum2, stage) => sum2 + (stage.ms ?? 0), 0),
      timed: timed.length,
      verdict: verdictOf2(built, expectedFacts, mismatches, lastReceipt)
    }
  };
}
function mismatchText(stages, mismatch, firstWrong = mismatch.stage) {
  const stage = stages[mismatch.stage];
  const actual = shortValue(mismatch.key, mismatch.actual);
  if (mismatch.check.kind === "expected") {
    const since = firstWrong < mismatch.stage ? ` (wrong from ${stages[firstWrong].name} on)` : "";
    return `expected ${mismatch.label} ${shortValue(mismatch.key, mismatch.check.expected)} \xB7 ${valueAt(stage, actual)}${since}`;
  }
  const from = stages[mismatch.check.stage];
  return `${mismatch.label} changed: ${valueAt(from, shortValue(mismatch.key, mismatch.check.previous))} \xB7 ${valueAt(stage, actual)}`;
}
function joinNames(names) {
  return names.length <= 1 ? names[0] ?? "" : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
function verdictOf2(stages, expected, mismatches, lastReceipt) {
  const lines = [];
  const expectedWrong = mismatches.filter((mismatch) => mismatch.check.kind === "expected");
  for (const key of new Set(expectedWrong.map((mismatch) => mismatch.key))) {
    const ofKey = expectedWrong.filter((mismatch) => mismatch.key === key);
    lines.push({ text: mismatchText(stages, ofKey[ofKey.length - 1], ofKey[0].stage), tone: "bad" });
  }
  const changed = mismatches.filter((mismatch) => mismatch.check.kind === "changed");
  for (const mismatch of changed) lines.push({ text: mismatchText(stages, mismatch), tone: "bad" });
  for (const fact of expected) {
    if (fact.confirmed || expectedWrong.some((mismatch) => mismatch.key === fact.key)) continue;
    const named = stages.filter((stage) => stage.facts.some((candidate) => candidate.key === fact.key));
    lines.push({
      text: named.length === 0 ? `${fact.label} not confirmed: no stage reports it (expected ${fact.short})` : `${fact.label} ${fact.short} not confirmed: only ${joinNames(named.map((stage) => stage.name))} names it, without a receipt`,
      tone: "warn"
    });
  }
  const missing = stages.filter((stage) => stage.receipt === "none");
  if (missing.length > 0) {
    lines.push({ text: `No receipt: ${missing.map((stage) => stage.note === null ? stage.name : `${stage.name} (${stage.note})`).join(" \xB7 ")}`, tone: "warn" });
  }
  const pick2 = (title, tone3) => ({ tone: tone3, title, lines });
  if (stages.length === 0) return pick2("No stages", "neutral");
  const failed = stages.find((stage) => stage.status === "failed");
  if (failed !== void 0) return pick2(`${failed.name} failed${failed.note === null ? "" : `: ${failed.note}`}`, "bad");
  if (expectedWrong.length > 0) {
    const furthest = expectedWrong[expectedWrong.length - 1];
    const stage = stages[furthest.stage];
    return pick2(
      stage.receipt === "receipt" ? `${subjectOf(stage)} is not the requested one` : `${stage.name}: ${furthest.label} isn't the requested one`,
      "bad"
    );
  }
  if (changed.length > 0) {
    const last = changed[changed.length - 1];
    if (last.check.kind === "changed") {
      const from = last.check.stage;
      return pick2(`${subjectOf(stages[last.stage])} doesn't match ${from === 0 ? "the source" : stages[from].name}`, "bad");
    }
  }
  const running = stages.find((stage) => stage.status === "running");
  if (running !== void 0) return pick2(`${running.name}: in progress`, "info");
  if (lastReceipt < 0) return pick2(`No receipts: none of the ${stages.length === 1 ? "stage" : `${stages.length} stages`} reported an outcome`, "warn");
  if (stages.some((stage, index) => index > lastReceipt && stage.receipt !== "skipped")) {
    return pick2(`Unknown after ${stages[lastReceipt].name}: no receipt`, "warn");
  }
  const compared = stages.map((stage, index) => ({ stage, index })).filter(({ stage }) => stage.receipt === "receipt" && stage.facts.some((fact) => fact.confirmed));
  const subject = compared.length === 0 ? null : compared[compared.length - 1].stage;
  const unconfirmed = expected.filter((fact) => !fact.confirmed);
  if (subject === null) {
    if (expected.length > 0) return pick2(`Done, but no stage confirms the requested ${joinNames(expected.map((fact) => fact.label))}`, "warn");
    lines.push({ text: "No identity fact (branch, sha, build, version, digest) appears in two stages, so nothing was compared", tone: "neutral" });
    return pick2(stages.length === 1 ? `${stages[0].name} done` : `All ${stages.length} stages done`, "good");
  }
  if (unconfirmed.length > 0) return pick2(`${subjectOf(subject)}: ${joinNames(unconfirmed.map((fact) => fact.label))} not confirmed`, "warn");
  const agreed = [...new Set(compared.flatMap(({ stage }) => stage.facts.filter((fact) => fact.confirmed).map((fact) => fact.key)))].map((key) => {
    const holding = compared.filter(({ stage }) => stage.facts.some((fact2) => fact2.key === key && fact2.confirmed));
    const fact = holding[0].stage.facts.find((candidate) => candidate.key === key);
    const where = holding.length === stages.length && stages.length > 2 ? `all ${stages.length} stages` : joinNames(holding.map(({ stage }) => stage.name));
    return { text: `${fact?.label ?? key} ${fact?.short ?? ""} at ${where}`, tone: "good" };
  });
  lines.unshift(...agreed);
  if (expected.length > 0) return pick2(`${subjectOf(subject)} is the requested one`, missing.length > 0 ? "warn" : "good");
  return pick2(`${subjectOf(subject)} matches ${compared[0].index === 0 ? "source" : compared[0].stage.name}`, missing.length > 0 ? "warn" : "good");
}
function chainSummary(provenance) {
  const { stages, totalMs, timed } = provenance;
  const counted2 = stages.filter((stage) => stage.receipt !== "skipped");
  const receipts = counted2.filter((stage) => stage.receipt === "receipt").length;
  const parts = [`${stages.length} ${stages.length === 1 ? "stage" : "stages"}`];
  if (receipts < counted2.length) parts.push(`${receipts} with a receipt`);
  if (totalMs !== null) parts.push(`${formatElapsed(totalMs)}${timed < counted2.length ? ` (${timed} of ${counted2.length} timed)` : ""}`);
  return parts.join(" \xB7 ");
}

// shared/core/markdown.ts
var MONTH_LONG = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

// shared/core/streaming.ts
var MAX_ATTEMPTS = 12;
var CLOSER = { "(": ")", "[": "]", "{": "}" };
function compileStreaming(source) {
  const full = compile(source);
  if (full.program !== null) return { ...full, complete: true };
  const cuts = lastCuts(source);
  for (let k = cuts.length - 1; k >= 0; k--) {
    const { program } = compile(source.slice(0, cuts[k].end) + cuts[k].closers);
    if (program !== null) return { program, diagnostics: full.diagnostics, complete: false };
  }
  return { program: null, diagnostics: full.diagnostics, complete: false };
}
function lastCuts(source) {
  const cuts = [];
  let closers = "";
  let pending = false;
  const record3 = (end) => {
    cuts.push({ end, closers });
    if (cuts.length > MAX_ATTEMPTS) cuts.shift();
    pending = false;
  };
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    const end = skipLiteral(source, i);
    if (end === -1) break;
    if (end > i) {
      pending ||= c !== "/";
      i = end - 1;
    } else if (c === "(" || c === "[" || c === "{") {
      closers = CLOSER[c] + closers;
      record3(i + 1);
    } else if (c === ")" || c === "]" || c === "}") {
      closers = closers.slice(1);
      pending = true;
    } else if (c === ",") {
      record3(i);
    } else if (c === "\n" || c === ";") {
      if (closers === "" && pending) record3(i);
    } else if (c !== " " && c !== "	" && c !== "\r") {
      pending = true;
    }
  }
  return cuts;
}
function skipLiteral(source, i) {
  const c = source[i];
  if (c === "/" && source[i + 1] === "/") return source.indexOf("\n", i);
  if (c === '"' || c === "'") {
    for (let j = i + 1; j < source.length; j++) {
      const d = source[j];
      if (d === c) return j + 1;
      if (d === "\n") return -1;
      if (d === "\\") j++;
    }
    return -1;
  }
  if (c === "`") {
    for (let j = i + 1; j < source.length; j++) {
      const d = source[j];
      if (d === "`") return j + 1;
      if (d === "\\") {
        j++;
      } else if (d === "$" && source[j + 1] === "{") {
        j = skipInterpolation(source, j + 2);
        if (j === -1) return -1;
        j--;
      }
    }
    return -1;
  }
  return i;
}
function skipInterpolation(source, i) {
  let depth = 0;
  for (let j = i; j < source.length; j++) {
    const end = skipLiteral(source, j);
    if (end === -1) return -1;
    if (end > j) {
      j = end - 1;
      continue;
    }
    const c = source[j];
    if (c === "(" || c === "[" || c === "{") depth++;
    else if (c === "}" && depth === 0) return j + 1;
    else if ((c === ")" || c === "]" || c === "}") && depth > 0) depth--;
  }
  return -1;
}

// shared/core/index.ts
function compile(source) {
  const diagnostics = new DiagnosticList();
  if (source.length > LIMITS.sourceChars) {
    diagnostics.report(
      { line: 1, column: 1 },
      `the spec has ${source.length} characters; the limit is ${LIMITS.sourceChars}`
    );
    return { program: null, diagnostics: diagnostics.items };
  }
  const statements = parse(tokenize(source, diagnostics), diagnostics);
  const program = diagnostics.hasErrors ? null : validate(statements, diagnostics);
  const sorted = [...diagnostics.items].sort((a, b) => a.line - b.line || a.column - b.column);
  return { program: diagnostics.hasErrors ? null : program, diagnostics: sorted };
}

// client/loaders.ts
var import_react7 = require("react");
var LOADED_CACHE = /* @__PURE__ */ new Map();
var MAX_LOADED = 200;
function rememberLoaded(key, loaded) {
  if (!loaded.ok) return;
  LOADED_CACHE.delete(key);
  LOADED_CACHE.set(key, loaded);
  if (LOADED_CACHE.size > MAX_LOADED) {
    const first3 = LOADED_CACHE.keys().next().value;
    if (first3 !== void 0) LOADED_CACHE.delete(first3);
  }
}
function useLoaders(scope) {
  const loadData = useRpc(loadDataRpc);
  const loadImage = useRpc(loadImageRpc);
  const loadAudio = useRpc(loadAudioRpc);
  const galleryData = useRpc(galleryDataRpc);
  const galleryImage = useRpc(galleryImageRpc);
  const galleryAudio = useRpc(galleryAudioRpc);
  const webImage = useRpc(webImageRpc);
  const agentId = scope === "gallery" ? null : scope.agentId;
  return (0, import_react7.useMemo)(() => {
    const fileImage = agentId === null ? (path) => galleryImage({ path }) : (path) => loadImage({ agentId, path });
    return {
      data: agentId === null ? (path, raw) => galleryData({ path, raw }) : (path, raw) => loadData({ agentId, path, raw }),
      image: (src) => /^https?:\/\//i.test(src) ? webImage({ url: src }) : fileImage(src),
      audio: agentId === null ? (path) => galleryAudio({ path }) : (path) => loadAudio({ agentId, path })
    };
  }, [agentId, galleryAudio, galleryData, galleryImage, loadAudio, loadData, loadImage, webImage]);
}
function useLoadedData(scope, program) {
  const loaders = useLoaders(scope);
  const scopeKey = scope === "gallery" ? "gallery" : scope.agentId;
  const requestsKey = (0, import_react7.useMemo)(
    () => program === null ? "[]" : JSON.stringify(collectLoads(program)),
    [program]
  );
  const [data, setData] = (0, import_react7.useState)(() => {
    const found = /* @__PURE__ */ new Map();
    for (const request of JSON.parse(requestsKey)) {
      const hit = LOADED_CACHE.get(`${scopeKey}|${dataKey(request)}`);
      if (hit !== void 0) found.set(dataKey(request), hit);
    }
    return found;
  });
  (0, import_react7.useEffect)(() => {
    const requests = JSON.parse(requestsKey);
    const missing = requests.filter((request) => !data.has(dataKey(request)));
    if (missing.length === 0) return;
    let live = true;
    for (const request of missing) {
      const key = dataKey(request);
      loaders.data(request.path, request.raw).then(
        (loaded) => {
          rememberLoaded(`${scopeKey}|${key}`, loaded);
          if (live) setData((previous) => new Map(previous).set(key, loaded));
        },
        (cause) => {
          const error = cause instanceof Error ? cause.message : String(cause);
          if (live) setData((previous) => new Map(previous).set(key, { ok: false, error }));
        }
      );
    }
    return () => {
      live = false;
    };
  }, [loaders, requestsKey, scopeKey]);
  return data;
}
function useImageLoader(scope) {
  const loaders = useLoaders(scope);
  const images = (0, import_react7.useRef)(/* @__PURE__ */ new Map());
  return (0, import_react7.useCallback)(
    (src) => {
      const cached = images.current.get(src);
      if (cached !== void 0) return cached;
      const pending = loaders.image(src).then(
        (loaded) => loaded.ok ? { ok: true, url: loaded.dataUrl } : loaded,
        (cause) => ({
          ok: false,
          error: cause instanceof Error ? cause.message : String(cause)
        })
      );
      images.current.set(src, pending);
      void pending.then((image) => {
        if (!image.ok) images.current.delete(src);
      });
      return pending;
    },
    [loaders]
  );
}
function useAudioLoader(scope) {
  const loaders = useLoaders(scope);
  const audios = (0, import_react7.useRef)(/* @__PURE__ */ new Map());
  return (0, import_react7.useCallback)(
    (src) => {
      const cached = audios.current.get(src);
      if (cached !== void 0) return cached;
      const pending = loaders.audio(src).then(
        (loaded) => loaded.ok ? { ok: true, url: loaded.dataUrl } : loaded,
        (cause) => ({
          ok: false,
          error: cause instanceof Error ? cause.message : String(cause)
        })
      );
      audios.current.set(src, pending);
      void pending.then((audio) => {
        if (!audio.ok) audios.current.delete(src);
      });
      return pending;
    },
    [loaders]
  );
}
function useTextLoader(scope) {
  const loaders = useLoaders(scope);
  const scopeKey = scope === "gallery" ? "gallery" : scope.agentId;
  return (0, import_react7.useCallback)(
    async (path) => {
      const key = `${scopeKey}|${dataKey({ path, raw: true })}`;
      const toText2 = (loaded) => !loaded.ok ? loaded : typeof loaded.value === "string" ? { ok: true, text: loaded.value } : { ok: false, error: `${path} is not a text file` };
      const cached = LOADED_CACHE.get(key);
      if (cached !== void 0) return toText2(cached);
      try {
        const loaded = await loaders.data(path, true);
        rememberLoaded(key, loaded);
        return toText2(loaded);
      } catch (cause) {
        return { ok: false, error: cause instanceof Error ? cause.message : String(cause) };
      }
    },
    [loaders, scopeKey]
  );
}
var searchCache = /* @__PURE__ */ new Map();
function useImageSearch(query) {
  const webSearch = useRpc(webSearchRpc);
  const key = query.trim().replace(/\s+/g, " ").toLowerCase();
  const [result, setResult] = (0, import_react7.useState)(null);
  (0, import_react7.useEffect)(() => {
    if (key === "") return;
    let live = true;
    let pending = searchCache.get(key);
    if (!pending) {
      pending = webSearch({ query: key }).catch((cause) => ({
        ok: false,
        error: cause instanceof Error ? cause.message : String(cause)
      }));
      searchCache.set(key, pending);
      void pending.then((res) => {
        if (!res.ok) searchCache.delete(key);
      });
    }
    void pending.then((found) => {
      if (live) setResult({ key, result: found });
    });
    return () => {
      live = false;
    };
  }, [webSearch, key]);
  return result !== null && result.key === key ? result.result : null;
}
var placeCache = /* @__PURE__ */ new Map();
function useGeocodePlace() {
  const webGeocode = useRpc(webGeocodeRpc);
  return (0, import_react7.useCallback)(
    (name2, near) => {
      const bias = near === null ? "" : `${near.lat.toFixed(1)},${near.lng.toFixed(1)}`;
      const key = `${name2.trim().toLowerCase()}|${bias}`;
      const existing = placeCache.get(key);
      if (existing !== void 0) return existing;
      const pending = webGeocode({ name: name2.trim(), near }).catch((cause) => ({
        ok: false,
        error: cause instanceof Error ? cause.message : String(cause)
      }));
      placeCache.set(key, pending);
      void pending.then((res) => {
        if (!res.ok) placeCache.delete(key);
      });
      return pending;
    },
    [webGeocode]
  );
}
var tileCache = /* @__PURE__ */ new Map();
var tileRequests = /* @__PURE__ */ new Map();
function useMapTileLoader() {
  const webTile = useRpc(webTileRpc);
  return (0, import_react7.useCallback)(
    async (z3, x, y) => {
      const key = `${z3}/${x}/${y}`;
      const known = tileCache.get(key);
      if (known !== void 0) return { ok: true, dataUrl: known };
      let pending = tileRequests.get(key);
      if (!pending) {
        pending = webTile({ z: z3, x, y }).catch((cause) => ({
          ok: false,
          error: cause instanceof Error ? cause.message : String(cause)
        }));
        tileRequests.set(key, pending);
      }
      const res = await pending;
      tileRequests.delete(key);
      if (res.ok) {
        tileCache.set(key, res.dataUrl);
        if (tileCache.size > 400) {
          const oldest = tileCache.keys().next().value;
          if (oldest !== void 0) tileCache.delete(oldest);
        }
      }
      return res;
    },
    [webTile]
  );
}
function useProjectRpc() {
  const changes = useRpc(projectChangesRpc);
  const patches = useRpc(projectPatchesRpc);
  const commits = useRpc(projectCommitsRpc);
  const pullRequest = useRpc(projectPullRequestRpc);
  const threads = useRpc(projectThreadsRpc);
  const environments = useRpc(projectEnvironmentsRpc);
  const environment = useRpc(projectEnvironmentRpc);
  return (0, import_react7.useMemo)(
    () => ({
      changes: (input) => changes(input),
      patches: (input) => patches(input),
      commits: (input) => commits(input),
      pullRequest: (input) => pullRequest(input),
      threads: (input) => threads(input),
      environments: (input) => environments(input),
      environment: (input) => environment(input)
    }),
    [changes, commits, environment, environments, patches, pullRequest, threads]
  );
}

// client/components/image-lightbox.tsx
var import_react8 = require("react");

// shared/logic/lightbox.ts
var MAX_ZOOM = 8;
var LINE_PX = 16;
var PAGE_PX = 800;
function clampZoom(zoom, fit) {
  return Math.min(MAX_ZOOM, Math.max(Math.min(fit, 1), zoom));
}
function zoomAt(view, factor, at2, fit) {
  const zoom = clampZoom(view.zoom * factor, fit);
  if (zoom <= fit) return null;
  const ratio = zoom / view.zoom;
  return { zoom, x: at2.x - (at2.x - view.x) * ratio, y: at2.y - (at2.y - view.y) * ratio };
}
function wheelFactor(deltaY, pinch, deltaMode = 0) {
  const px = deltaY * (deltaMode === 1 ? LINE_PX : deltaMode === 2 ? PAGE_PX : 1);
  return Math.exp(-px * (pinch ? 0.01 : 15e-4));
}

// client/components/image-lightbox.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function ImageLightbox({
  uri,
  title,
  onClose
}) {
  const web = Platform.OS === "web";
  const viewport = useWindowDimensions();
  const [natural, setNatural] = (0, import_react8.useState)(null);
  const [actual, setActual] = (0, import_react8.useState)(false);
  const [stage, setStage] = (0, import_react8.useState)(null);
  const [view, setView] = (0, import_react8.useState)(null);
  const stageRef = (0, import_react8.useRef)(null);
  const moved = (0, import_react8.useRef)(false);
  (0, import_react8.useEffect)(() => {
    let live = true;
    Image.getSize(
      uri,
      (width, height) => {
        if (live) setNatural({ width, height });
      },
      () => void 0
    );
    return () => {
      live = false;
    };
  }, [uri]);
  const stageWidth = stage?.width ?? viewport.width;
  const stageHeight = stage?.height ?? Math.max(200, viewport.height - 96);
  const fit = natural === null ? 1 : Math.min(stageWidth / natural.width, stageHeight / natural.height, 1);
  const zoomable = natural !== null && fit < 1;
  const current = view ?? { zoom: fit, x: 0, y: 0 };
  const scale = web ? current.zoom : actual ? 1 : fit;
  const shown = natural === null ? null : { width: natural.width * scale, height: natural.height * scale };
  const latest = (0, import_react8.useRef)({ current, fit });
  (0, import_react8.useLayoutEffect)(() => {
    latest.current = { current, fit };
  });
  (0, import_react8.useEffect)(() => {
    const node = stageRef.current;
    if (!web || natural === null || node === null) return;
    const fromCentre = (e) => {
      const r = node.getBoundingClientRect();
      return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
    };
    let drag = null;
    const onWheel = (e) => {
      e.preventDefault();
      const { current: now, fit: f } = latest.current;
      setView(zoomAt(now, wheelFactor(e.deltaY, e.ctrlKey, e.deltaMode), fromCentre(e), f));
    };
    const onDown = (e) => {
      if (e.button !== 0) return;
      moved.current = false;
      const { x, y } = latest.current.current;
      drag = { px: e.clientX, py: e.clientY, x, y };
    };
    const onMove = (e) => {
      if (drag === null) return;
      const dx = e.clientX - drag.px;
      const dy = e.clientY - drag.py;
      if (!moved.current && Math.hypot(dx, dy) < 4) return;
      moved.current = true;
      const { current: now, fit: f } = latest.current;
      if (now.zoom > f) setView({ zoom: now.zoom, x: drag.x + dx, y: drag.y + dy });
    };
    const onUp = () => {
      drag = null;
    };
    const noDrag = (e) => e.preventDefault();
    node.addEventListener("wheel", onWheel, { passive: false });
    node.addEventListener("pointerdown", onDown);
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerup", onUp);
    node.addEventListener("pointerleave", onUp);
    node.addEventListener("dragstart", noDrag);
    return () => {
      node.removeEventListener("wheel", onWheel);
      node.removeEventListener("pointerdown", onDown);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerup", onUp);
      node.removeEventListener("pointerleave", onUp);
      node.removeEventListener("dragstart", noDrag);
    };
  }, [web, natural]);
  const closeFromStage = () => {
    if (!moved.current) onClose();
  };
  const toggleWeb = () => {
    if (moved.current || natural === null) return;
    setView(current.zoom > fit + 1e-3 ? null : zoomable ? { zoom: clampZoom(1, fit), x: 0, y: 0 } : view);
  };
  const hint = web ? `Scroll to zoom${current.zoom > fit ? " \xB7 drag to move" : ""}${zoomable ? " \xB7 click for 100%" : ""} \xB7 Esc to close` : zoomable ? actual ? "Tap to fit" : "Tap to zoom" : "";
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Modal, { transparent: true, animationType: "fade", visible: true, onRequestClose: onClose, statusBarTranslucent: true, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(View, { style: styles.backdrop, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(SafeAreaView, { style: styles.safe, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(View, { style: styles.header, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Text, { numberOfLines: 1, style: styles.title, children: [
        title,
        natural !== null ? `   ${natural.width} \xD7 ${natural.height}` : ""
      ] }),
      natural !== null ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Text, { style: styles.percent, children: [
        Math.round(scale * 100),
        "%"
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Pressable, { accessibilityRole: "button", accessibilityLabel: "Close", hitSlop: 16, onPress: onClose, style: styles.close, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Text, { style: styles.closeText, children: "\u2715" }) })
    ] }),
    web ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      View,
      {
        ref: stageRef,
        style: styles.webStage,
        onLayout: (e) => setStage({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height }),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Pressable, { accessibilityRole: "button", accessibilityLabel: "Close", onPress: closeFromStage, style: StyleSheet.absoluteFill }),
          shown !== null ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            Pressable,
            {
              accessibilityRole: "imagebutton",
              accessibilityLabel: title,
              onPress: toggleWeb,
              style: {
                position: "absolute",
                left: (stageWidth - shown.width) / 2 + current.x,
                top: (stageHeight - shown.height) / 2 + current.y,
                cursor: current.zoom > fit ? "grab" : zoomable ? "zoom-in" : "default"
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Image, { source: { uri }, resizeMode: "contain", style: shown })
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Text, { style: [styles.percent, styles.loading], children: "Loading\u2026" })
        ]
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      ScrollView,
      {
        style: styles.stage,
        contentContainerStyle: { minHeight: stageHeight, minWidth: stageWidth, alignItems: "center", justifyContent: "center" },
        horizontal: actual,
        maximumZoomScale: 4,
        centerContent: true,
        children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          Pressable,
          {
            accessibilityRole: "button",
            accessibilityLabel: "Close",
            onPress: onClose,
            style: { minHeight: stageHeight, minWidth: stageWidth },
            children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              ScrollView,
              {
                contentContainerStyle: { minHeight: stageHeight, justifyContent: "center", alignItems: "center" },
                scrollEnabled: actual,
                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  Pressable,
                  {
                    accessibilityRole: "imagebutton",
                    accessibilityLabel: zoomable ? actual ? "Fit to window" : "Show actual size" : title,
                    onPress: () => {
                      if (zoomable) setActual((value) => !value);
                    },
                    children: shown !== null ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Image, { source: { uri }, resizeMode: "contain", style: shown }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Text, { style: styles.percent, children: "Loading\u2026" })
                  }
                )
              }
            )
          }
        )
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Text, { style: styles.hint, children: hint })
  ] }) }) });
}
var styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.94)" },
  safe: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  title: { flex: 1, color: "#f4f4f5", fontSize: 13, fontWeight: "600" },
  percent: { color: "#a1a1aa", fontSize: 12 },
  loading: { textAlign: "center", marginTop: 40 },
  close: { paddingHorizontal: 14, paddingVertical: 8 },
  closeText: { color: "#f4f4f5", fontSize: 24 },
  stage: { flex: 1 },
  webStage: { flex: 1, overflow: "hidden" },
  hint: { color: "#a1a1aa", fontSize: 12, textAlign: "center", paddingVertical: 8 }
});

// client/components/content.tsx
var import_react13 = __toESM(require("react"), 1);

// shared/logic/content-model.ts
function keyValuePairs(pairs) {
  if (pairs === void 0 || pairs === null) return [];
  if (Array.isArray(pairs)) {
    const result = [];
    for (const entry of pairs) {
      if (Array.isArray(entry)) {
        if (entry.length > 0) result.push([text(entry[0]), entry[1] ?? null]);
      } else if (isObject(entry) && !isNode2(entry) && ("label" in entry || "key" in entry)) {
        result.push([text(entry.label ?? entry.key), entry.value ?? null]);
      }
    }
    return result.length > 0 || pairs.length === 0 ? result : null;
  }
  if (isObject(pairs) && !isNode2(pairs)) return Object.entries(pairs);
  return null;
}
function timelineEntries(items) {
  const entries2 = [];
  for (const item of items) {
    if (typeof item === "string" || typeof item === "number") {
      const title2 = text(item);
      if (title2 !== "") entries2.push({ time: null, title: title2, detail: null, tone: "neutral" });
      continue;
    }
    if (!isObject(item) || isNode2(item)) continue;
    const time = optionalText(item.time ?? item.date ?? null);
    const title = text(item.title ?? item.label ?? null);
    const detail = optionalText(item.detail ?? null);
    if (title === "" && !time && !detail) continue;
    entries2.push({ time: time || null, title, detail: detail || null, tone: tone2(item.tone) });
  }
  return entries2;
}
var ID_SEPARATOR = "";
function draft3(id, label5, path, fromPath) {
  return {
    id,
    label: label5,
    path,
    note: null,
    folder: false,
    fromPath,
    children: [],
    byName: /* @__PURE__ */ new Map(),
    labelCounts: /* @__PURE__ */ new Map()
  };
}
function addPath(parent, raw, withPaths) {
  const trimmed = raw.trim();
  const segments = trimmed.split("/").filter((segment) => segment !== "" && segment !== ".");
  const endsAsFolder = trimmed.endsWith("/");
  const lead = trimmed.startsWith("/") ? "/" : "";
  let node = parent;
  segments.forEach((segment, index) => {
    let child2 = node.byName.get(segment);
    if (child2 === void 0) {
      const path = withPaths ? lead + segments.slice(0, index + 1).join("/") : null;
      child2 = draft3(`${node.id}${ID_SEPARATOR}p${segment}`, segment, path, true);
      node.byName.set(segment, child2);
      node.children.push(child2);
    }
    if (index < segments.length - 1 || endsAsFolder) child2.folder = true;
    node = child2;
  });
}
function addItems(parent, items, withPaths) {
  for (const item of items) {
    if (typeof item === "string") {
      addPath(parent, item, withPaths);
      continue;
    }
    if (!isObject(item) || isNode2(item)) continue;
    const label5 = text(item.label ?? item.name ?? null).trim();
    if (label5 === "") continue;
    const seen = parent.labelCounts.get(label5) ?? 0;
    parent.labelCounts.set(label5, seen + 1);
    const child2 = draft3(`${parent.id}${ID_SEPARATOR}o${label5}${seen === 0 ? "" : `#${seen}`}`, label5, null, false);
    child2.note = item.note ?? null;
    if (Array.isArray(item.children)) {
      child2.folder = true;
      addItems(child2, item.children, false);
    }
    parent.children.push(child2);
  }
}
function finish2(children3) {
  const fromPaths = children3.filter((child2) => child2.fromPath);
  const ordered = [...fromPaths.filter((child2) => child2.folder), ...fromPaths.filter((child2) => !child2.folder)];
  let next = 0;
  return children3.map((child2) => {
    const item = child2.fromPath ? ordered[next++] : child2;
    return {
      id: item.id,
      label: item.label,
      path: item.path,
      note: item.note,
      folder: item.folder,
      children: finish2(item.children)
    };
  });
}
function buildTree(items) {
  const root = draft3("", "", null, false);
  addItems(root, items, true);
  return finish2(root.children);
}
function defaultExpanded(roots, maxDepth = 3, maxRows = 50) {
  const open = /* @__PURE__ */ new Set();
  let rows = roots.length;
  let level = roots;
  for (let depth = 0; depth < maxDepth && level.length > 0; depth++) {
    const next = [];
    for (const item of level) {
      if (!item.folder || item.children.length === 0 || rows + item.children.length > maxRows) continue;
      open.add(item.id);
      rows += item.children.length;
      next.push(...item.children);
    }
    level = next;
  }
  return open;
}
function visibleRows(roots, isOpen) {
  const rows = [];
  const walk = (items, depth, parent) => {
    items.forEach((item, index) => {
      rows.push({ item, depth, position: index + 1, siblings: items.length, parent });
      if (item.folder && isOpen(item.id)) walk(item.children, depth + 1, item.id);
    });
  };
  walk(roots, 0, null);
  return rows;
}

// shared/logic/explain-logic.ts
function detailParts(value) {
  if (isNode2(value)) return [value];
  if (isScalar(value)) {
    const body = text(value).trim();
    return body === "" ? [] : [body];
  }
  if (Array.isArray(value)) return value.flatMap((item) => detailParts(item));
  return [];
}
function parseDetails(value) {
  if (value === void 0 || value === null) return [];
  if (!isObject(value) || "kind" in value) return null;
  return Object.entries(value).flatMap(([key, item]) => {
    const parts = detailParts(item);
    return key.trim() === "" || parts.length === 0 ? [] : [{ key, parts }];
  });
}
function detailFor(details2, id, label5) {
  if (id !== null) {
    const byId = details2.find((detail) => detail.key === id);
    if (byId !== void 0) return byId;
  }
  const normalize = (label6) => label6.replace(/\s+/g, " ").trim().toLowerCase();
  const wanted = normalize(label5);
  if (wanted === "") return null;
  return details2.find((detail) => normalize(detail.key) === wanted) ?? null;
}
function parseSteps(value) {
  const steps = [];
  let skipped = 0;
  for (const item of list(value)) {
    if (typeof item === "string" || typeof item === "number") {
      const body2 = String(item).trim();
      if (body2 === "") skipped += 1;
      else steps.push({ title: "", body: body2, code: null, language: null });
      continue;
    }
    if (!isObject(item) || "kind" in item) {
      skipped += 1;
      continue;
    }
    const title = text(item.title).trim();
    const body = text(item.body ?? item.text).trim();
    const rawCode = optionalText(item.code);
    const code = rawCode === null || rawCode.trim() === "" ? null : rawCode.replace(/\n+$/, "");
    if (title === "" && body === "" && code === null) {
      skipped += 1;
      continue;
    }
    steps.push({ title, body, code, language: optionalText(item.language)?.trim() || null });
  }
  return { steps, skipped };
}
function parseListRows(value) {
  return list(value).flatMap((item) => {
    if (typeof item === "string" || typeof item === "number") {
      const title2 = String(item).trim();
      return title2 === "" ? [] : [{ title: title2, detail: null, icon: null, value: null, tone: null, actions: [] }];
    }
    if (!isObject(item) || "kind" in item) return [];
    const title = text(item.title ?? item.label).trim();
    if (title === "") return [];
    const rawValue = item.value ?? null;
    const shown = rawValue === null || typeof rawValue === "string" && rawValue.trim() === "" ? null : rawValue;
    return [
      {
        title,
        detail: optionalText(item.detail)?.trim() || null,
        icon: optionalText(item.icon)?.trim() || null,
        value: shown,
        tone: item.tone === void 0 || item.tone === null ? null : tone2(item.tone),
        actions: Array.isArray(item.action) ? item.action.filter(isAction2) : isAction2(item.action) ? [item.action] : []
      }
    ];
  });
}
function daysInMonth({ year, month }) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}
function parseDay2(value) {
  if (typeof value !== "string") return null;
  const match = /^\s*(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[T\s])/.exec(value);
  if (match === null) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth({ year, month })) return null;
  return { year, month, day };
}
function parseMonth(value) {
  if (typeof value !== "string") return null;
  const match = /^\s*(\d{4})-(\d{1,2})(?:$|-|\s)/.exec(value);
  if (match === null) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  return month >= 1 && month <= 12 ? { year, month } : null;
}
var pad2 = (n) => String(n).padStart(2, "0");
function dayKey({ year, month, day }) {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}
function monthKey({ year, month }) {
  return `${year}-${pad2(month)}`;
}
function monthIndex({ year, month }) {
  return year * 12 + month - 1;
}
function fromMonthIndex(index) {
  return { year: Math.floor(index / 12), month: (index % 12 + 12) % 12 + 1 };
}
function addMonths(month, delta) {
  return fromMonthIndex(monthIndex(month) + delta);
}
function weekday({ year, month, day }) {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}
function localToday(now) {
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}
function monthWeeks(month, firstDay) {
  const lead = (weekday({ ...month, day: 1 }) - firstDay + 7) % 7;
  const cells = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: daysInMonth(month) }, (_, index) => index + 1)
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, week) => cells.slice(week * 7, week * 7 + 7));
}
var SUNDAY_REGIONS = "AG AS BD BR BS BT BW BZ CA CN CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW".split(" ");
var SATURDAY_REGIONS = "AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY".split(" ");
function parseEvents(value) {
  const events = [];
  let skipped = 0;
  for (const item of list(value)) {
    const day = isObject(item) && !("kind" in item) ? parseDay2(item.date) : null;
    if (day === null || !isObject(item) || "kind" in item) {
      skipped += 1;
      continue;
    }
    events.push({
      day,
      key: dayKey(day),
      title: text(item.title ?? item.label).trim(),
      tone: item.tone === void 0 || item.tone === null ? "info" : tone2(item.tone)
    });
  }
  events.sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
  return { events, skipped };
}
function initialMonth(events, requested, today) {
  if (requested !== null) return requested;
  if (events.length === 0) return today;
  const todayKey = dayKey(today);
  const thisMonth = monthKey(today);
  if (events.some((event) => monthKey(event.day) === thisMonth)) return today;
  const upcoming = events.find((event) => event.key >= todayKey) ?? events[events.length - 1];
  return upcoming.day;
}

// shared/logic/icons.ts
var BB_ICON_NAMES = [
  // CORE_ICON_MAP
  "AlertCircle",
  "AlertTriangle",
  "Archive",
  "Bot",
  "Bug",
  "Check",
  "ChevronDown",
  "ChevronLeft",
  "ChevronRight",
  "Circle",
  "CircleCheck",
  "CircleQuestion",
  "CircleX",
  "ClosePluginPane",
  "CloseThreadPane",
  "Code",
  "ComputerTerminal01",
  "Copy",
  "Download",
  "Edit",
  "Filter",
  "FilterHorizontal",
  "Folder",
  "FolderExport",
  "FolderGit",
  "FolderPlus",
  "FolderSync",
  "FolderUnknown",
  "Folder02",
  "Home",
  "Info",
  "ListTodo",
  "Loading",
  "MessageQuestion",
  "MessageCirclePlus",
  "MessageSquarePlus",
  "MessageSquare",
  "MoreHorizontal",
  "PanelLeft",
  "Search",
  "SectionAdd",
  "SectionMove",
  "Settings",
  "SlidersHorizontal",
  "Spinner",
  "Target",
  "Terminal",
  "Toolbox",
  "ToolCase",
  "Trash2",
  "Unavailable",
  "UserRoundPlus",
  "Workflow",
  "X",
  "Zap",
  // EXTENDED_ICON_NAMES
  "AiBrain01",
  "AiBrowser",
  "AiContentGenerator01",
  "AlignLeft",
  "AppWindow",
  "ArchiveRestore",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowReloadHorizontal",
  "ArrowUp",
  "ArrowUpDown",
  "ArrowTurnBackward",
  "ArrowTurnForward",
  "ArrowUpRight",
  "Beaker",
  "BellDot",
  "Browser",
  "Brain",
  "Calendar",
  "CalendarCheckOut02",
  "ChartColumn",
  "ChevronUp",
  "ChevronsDown",
  "ChevronsUp",
  "CircleArrowShrink",
  "Clean",
  "Clock",
  "ClockArrowUp",
  "ClockArrowDown",
  "Cloud",
  "CloudOff",
  "ComputerCloud",
  "Coffee",
  "Columns2",
  "CornerDownLeft",
  "CornerDownRight",
  "DiffAdded",
  "DiffConflict",
  "DiffModified",
  "DiffRemoved",
  "DiffRenamed",
  "Discord",
  "DiscordLogo",
  "DateTime",
  "Github",
  "GithubLogo",
  "DragDropHorizontal",
  "DragDropVertical",
  "EditFile",
  "ElectricPlugs",
  "Eye",
  "EyeOff",
  "Explore",
  "ExternalLink",
  "FileDiff",
  "File",
  "FileAttachment",
  "FileQuestion",
  "FileText",
  "FolderOpen",
  "FolderEdit",
  "FolderMinus",
  "Fork",
  "GitBranch",
  "GitMerge",
  "GitPullRequest",
  "GitPullRequestArrow",
  "GitPullRequestClosed",
  "GitPullRequestDraft",
  "Globe",
  "GridView",
  "Keyboard",
  "Laptop",
  "Layers",
  "Limitation",
  "Link",
  "ListEnd",
  "ListView",
  "Lock",
  "Mail",
  "MailOpen",
  "Maximize2",
  "Mic",
  "Minus",
  "Minimize2",
  "MoveTo",
  "NewTab",
  "News01",
  "PackageReceive",
  "Palette",
  "PanelBottom",
  "PanelRight",
  "Paperclip",
  "Pause",
  "Pin",
  "PinOff",
  "Play",
  "Plug02",
  "Plus",
  "Puzzle",
  "Repeat",
  "RotateCcw",
  "Rows2",
  "SecurityCheck",
  "Sent",
  "SideChat",
  "Smartphone",
  "Sort",
  "SortingAZ02",
  "SortingZA01",
  "SortingOneNine",
  "SortingNineOne",
  "Square",
  "SquareUnlock02",
  "Star",
  "TextWrap",
  "TimeSchedule",
  "UserRound",
  "ZoomIn",
  "ZoomOut"
];
var BY_KEY = new Map(
  BB_ICON_NAMES.map((name2) => [name2.toLowerCase(), name2])
);
var ALIASES = {
  trash: "Trash2",
  trashcan: "Trash2",
  delete: "Trash2",
  bin: "Trash2",
  close: "CircleX",
  cancel: "CircleX",
  xcircle: "CircleX",
  xmark: "X",
  xmarkcircle: "CircleX",
  checkmark: "Check",
  tick: "Check",
  checkcircle: "CircleCheck",
  checkcircle2: "CircleCheck",
  circlecheckbig: "CircleCheck",
  warning: "AlertTriangle",
  alert: "AlertTriangle",
  trianglealert: "AlertTriangle",
  exclamationtriangle: "AlertTriangle",
  circlealert: "AlertCircle",
  exclamationcircle: "AlertCircle",
  information: "Info",
  informationcircle: "Info",
  circleinfo: "Info",
  help: "CircleQuestion",
  helpcircle: "CircleQuestion",
  circlehelp: "CircleQuestion",
  question: "CircleQuestion",
  questionmarkcircle: "CircleQuestion",
  external: "ExternalLink",
  squarearrowoutupright: "ExternalLink",
  arrowtoprightonsquare: "ExternalLink",
  refresh: "ArrowReloadHorizontal",
  reload: "ArrowReloadHorizontal",
  refreshcw: "ArrowReloadHorizontal",
  refreshccw: "ArrowReloadHorizontal",
  rotatecw: "ArrowReloadHorizontal",
  arrowpath: "ArrowReloadHorizontal",
  undo: "ArrowTurnBackward",
  undo2: "ArrowTurnBackward",
  redo: "ArrowTurnForward",
  redo2: "ArrowTurnForward",
  pencil: "Edit",
  pen: "Edit",
  pencilline: "Edit",
  squarepen: "Edit",
  pencilsquare: "Edit",
  cog: "Settings",
  gear: "Settings",
  cog6tooth: "Settings",
  clipboard: "Copy",
  documentduplicate: "Copy",
  arrowdowntray: "Download",
  send: "Sent",
  sendhorizontal: "Sent",
  paperairplane: "Sent",
  add: "Plus",
  pluscircle: "Plus",
  circleplus: "Plus",
  magnifyingglass: "Search",
  branch: "GitBranch",
  merge: "GitMerge",
  pullrequest: "GitPullRequest",
  console: "Terminal",
  commandline: "Terminal",
  squareterminal: "Terminal",
  stop: "Square",
  view: "Eye",
  unlock: "SquareUnlock02",
  lockopen: "SquareUnlock02",
  chain: "Link",
  date: "Calendar",
  time: "Clock",
  email: "Mail",
  envelope: "Mail",
  document: "FileText",
  house: "Home",
  favorite: "Star",
  world: "Globe",
  restore: "ArchiveRestore",
  more: "MoreHorizontal",
  ellipsis: "MoreHorizontal",
  chat: "MessageSquare",
  message: "MessageSquare",
  comment: "MessageSquare",
  user: "UserRound",
  person: "UserRound",
  robot: "Bot",
  loader: "Loading",
  loader2: "Loading",
  phone: "Smartphone",
  mobile: "Smartphone",
  microphone: "Mic",
  grid: "GridView",
  list: "ListView",
  columns: "Columns2",
  rows: "Rows2",
  plug: "Plug02",
  flask: "Beaker",
  bell: "BellDot",
  chart: "ChartColumn",
  barchart: "ChartColumn",
  chartbar: "ChartColumn",
  maximize: "Maximize2",
  expand: "Maximize2",
  minimize: "Minimize2",
  collapse: "Minimize2",
  attachment: "Paperclip",
  bolt: "Zap",
  lightning: "Zap"
};
function resolveIconName(name2) {
  const key = name2.replace(/[-_\s.]+/g, "").toLowerCase();
  if (key === "") return null;
  const found = BY_KEY.get(key) ?? (Object.hasOwn(ALIASES, key) ? ALIASES[key] : void 0);
  if (found !== void 0) return found;
  return key.endsWith("icon") && key.length > 4 ? resolveIconName(key.slice(0, -4)) : null;
}

// shared/logic/references-model.ts
function parseUrl(raw, schemes) {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  let url;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }
  return schemes.includes(url.protocol.slice(0, -1)) && url.hostname !== "" ? url : null;
}
function domainOf(url) {
  return url.host.replace(/^www\./i, "");
}
function pathOf(url) {
  let path;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    path = url.pathname;
  }
  path = path.replace(/^\/+|\/+$/g, "");
  return path === "" ? null : path;
}
function imageRef(src) {
  const trimmed = src.trim();
  if (trimmed === "") return { kind: "none" };
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(trimmed)?.[1]?.toLowerCase();
  if (scheme === void 0 || /^[a-z]:[\\/]/i.test(trimmed)) return { kind: "load", src: trimmed };
  if (scheme !== "https") {
    return { kind: "invalid", error: `Images must be https URLs or file paths; ${scheme}: links can't be shown` };
  }
  const url = parseUrl(trimmed, ["https"]);
  return url === null ? { kind: "invalid", error: `Invalid image URL: ${trimmed}` } : { kind: "load", src: url.href };
}
var ENTITY_KINDS = ["product", "place", "person", "org", "link", "other"];
function entityKind(value) {
  return typeof value === "string" && ENTITY_KINDS.includes(value) ? value : "other";
}
function inlineFacts(pairs, max) {
  const out = [];
  for (const [label5, value] of pairs) {
    if (out.length >= max) break;
    const shown = typeof value === "string" ? value.trim() : typeof value === "number" || typeof value === "boolean" ? String(value) : "";
    if (shown !== "") out.push({ label: label5.trim(), value: shown });
  }
  return out;
}
function sourceLinks(items) {
  const out = [];
  items.forEach((item, index) => {
    const number = index + 1;
    const last = index === items.length - 1;
    const fields = typeof item === "string" ? { url: item } : isObject(item) && !isNode2(item) ? item : null;
    if (fields === null) {
      out.push({ ok: false, number, error: "Each source must be an https URL or {url, title?, note?}" });
      return;
    }
    if (fields.url === void 0 && last) return;
    const raw = text(fields.url).trim();
    const url = parseUrl(raw, ["https"]);
    if (url === null) {
      out.push({
        ok: false,
        number,
        error: raw === "" ? "This source has no url" : `Not an https link: ${raw}`
      });
      return;
    }
    const title = text(fields.title).trim();
    const note = text(fields.note).trim();
    out.push({
      ok: true,
      number,
      href: url.href,
      title: title === "" ? domainOf(url) : title,
      domain: domainOf(url),
      path: title === "" ? pathOf(url) : null,
      note: note === "" ? null : note
    });
  });
  return out;
}
function percent3(value) {
  const number = typeof value === "number" ? value : typeof value === "string" && /^\s*-?\d+(\.\d+)?\s*%?\s*$/.test(value) ? Number.parseFloat(value) : Number.NaN;
  return Number.isFinite(number) ? Math.min(100, Math.max(0, number)) : null;
}
function hotspotPoints(items) {
  const points = [];
  const problems = [];
  items.forEach((item, index) => {
    const last = index === items.length - 1;
    if (!isObject(item) || isNode2(item)) {
      problems.push(`Point ${index + 1} must be {x, y, title, text?}`);
      return;
    }
    const x = percent3(item.x);
    const y = percent3(item.y);
    const title = text(item.title).trim();
    if (last && (x === null || y === null || title === "")) return;
    if (x === null || y === null) {
      problems.push(`Point ${index + 1}${title === "" ? "" : ` (${title})`} needs x and y in % (0\u2013100)`);
      return;
    }
    const body = text(item.text).trim();
    const number = points.length + 1;
    points.push({ number, x, y, title: title === "" ? `Point ${number}` : title, text: body === "" ? null : body });
  });
  return { points, problems };
}

// client/markdown.tsx
var import_react9 = require("react");

// shared/diagram/markdown.ts
var INLINE = /(`[^`]+`|\[[^\]\n]+\]\([^)\s]+\)|https?:\/\/[^\s<>]*[^\s<>.,;:!?'")\]*_]|\*\*[^*]+\*\*|__[^_]+__|\*[^*\n]+\*|_[^_\n]+_)/;
var LINK = /^\[([^\]\n]+)\]\(([^)\s]+)\)$/;
var WORD_CHAR = /[A-Za-z0-9]/;
function intraword(pieces2, index) {
  const before = pieces2[index - 1] ?? "";
  const after = pieces2[index + 1] ?? "";
  return WORD_CHAR.test(before.slice(-1)) || WORD_CHAR.test(after.slice(0, 1));
}
function parseInline(text4) {
  const out = [];
  const pieces2 = text4.split(INLINE);
  for (const [index, piece] of pieces2.entries()) {
    if (piece.length === 0) continue;
    if (piece.startsWith("_") && piece.endsWith("_") && intraword(pieces2, index)) {
      out.push({ kind: "text", text: piece });
      continue;
    }
    const link = LINK.exec(piece);
    if (piece.startsWith("`") && piece.endsWith("`") && piece.length > 1) {
      out.push({ kind: "code", text: piece.slice(1, -1) });
    } else if (link) {
      out.push(/^(https?:|mailto:)/i.test(link[2]) ? { kind: "link", text: link[1], url: link[2] } : { kind: "text", text: link[1] });
    } else if (/^https?:\/\//.test(piece)) {
      out.push({ kind: "link", text: piece, url: piece });
    } else if (piece.startsWith("**") && piece.endsWith("**") || piece.startsWith("__") && piece.endsWith("__")) {
      out.push({ kind: "bold", text: piece.slice(2, -2) });
    } else if (piece.startsWith("*") && piece.endsWith("*") || piece.startsWith("_") && piece.endsWith("_")) {
      out.push({ kind: "italic", text: piece.slice(1, -1) });
    } else {
      out.push({ kind: "text", text: piece });
    }
  }
  return out;
}
var HEADING = /^(#{1,6})\s+(.*)$/;
var BULLET = /^\s*[-*+]\s+(.*)$/;
var ORDERED = /^\s*(\d+)[.)]\s+(.*)$/;
var QUOTE = /^>\s?(.*)$/;
var RULE = /^\s*([-*_])\s*(?:\1\s*){2,}$/;
var FENCE = /^\s*(`{3,}|~{3,})\s*(\S*)\s*$/;
function parseMarkdown(source) {
  const blocks = [];
  const lines = source.split("\n");
  let paragraph = [];
  const flush = () => {
    const text4 = paragraph.join(" ").trim();
    if (text4.length > 0) blocks.push({ kind: "paragraph", content: parseInline(text4) });
    paragraph = [];
  };
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const fence = FENCE.exec(line);
    if (fence) {
      flush();
      const body = [];
      index += 1;
      while (index < lines.length && !FENCE.test(lines[index])) {
        body.push(lines[index]);
        index += 1;
      }
      blocks.push({ kind: "code", language: fence[2], text: body.join("\n") });
      continue;
    }
    if (line.trim().length === 0) {
      flush();
      continue;
    }
    if (RULE.test(line)) {
      flush();
      blocks.push({ kind: "rule" });
      continue;
    }
    const heading = HEADING.exec(line);
    if (heading) {
      flush();
      blocks.push({ kind: "heading", level: heading[1].length, content: parseInline(heading[2]) });
      continue;
    }
    const bullet = BULLET.exec(line);
    if (bullet) {
      flush();
      const items = [parseInline(bullet[1])];
      while (index + 1 < lines.length) {
        const next = BULLET.exec(lines[index + 1]);
        if (!next) break;
        items.push(parseInline(next[1]));
        index += 1;
      }
      blocks.push({ kind: "bullet", items });
      continue;
    }
    const ordered = ORDERED.exec(line);
    if (ordered) {
      flush();
      const items = [parseInline(ordered[2])];
      while (index + 1 < lines.length) {
        const next = ORDERED.exec(lines[index + 1]);
        if (!next) break;
        items.push(parseInline(next[2]));
        index += 1;
      }
      blocks.push({ kind: "ordered", items, start: Number(ordered[1]) });
      continue;
    }
    const quote = QUOTE.exec(line);
    if (quote) {
      flush();
      blocks.push({ kind: "quote", content: parseInline(quote[1]) });
      continue;
    }
    paragraph.push(line.trim());
  }
  flush();
  return blocks;
}

// client/markdown.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function MarkdownText({
  text: text4,
  theme,
  compact = false,
  color
}) {
  const blocks = (0, import_react9.useMemo)(() => parseMarkdown(text4), [text4]);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(View, { style: { gap: compact ? 6 : 8 }, children: blocks.map((block, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(BlockView, { block, theme, color }, index)) });
}
function InlineMarkdown({ text: text4, theme }) {
  const content2 = (0, import_react9.useMemo)(() => parseInline(text4), [text4]);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Spans, { content: content2, theme });
}
function BlockView({
  block,
  theme,
  color
}) {
  const body = {
    color: color ?? theme.colors.foreground,
    fontSize: 13.5,
    lineHeight: 20
  };
  if (block.kind === "rule") {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      View,
      {
        style: {
          height: StyleSheet.hairlineWidth,
          backgroundColor: theme.colors.border,
          marginVertical: 4
        }
      }
    );
  }
  if (block.kind === "code") {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 10
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          Text,
          {
            selectable: true,
            style: {
              color: theme.colors.foreground,
              fontFamily: "monospace",
              fontSize: 12,
              lineHeight: 18
            },
            children: block.text
          }
        )
      }
    );
  }
  if (block.kind === "heading") {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      Text,
      {
        selectable: true,
        style: {
          ...body,
          fontSize: Math.max(14, 20 - block.level),
          fontWeight: "700"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Spans, { content: block.content, theme })
      }
    );
  }
  if (block.kind === "quote") {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      View,
      {
        style: { paddingLeft: 12 },
        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Text, { selectable: true, style: { ...body, color: theme.colors.foregroundMuted }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Spans, { content: block.content, theme }) })
      }
    );
  }
  if (block.kind === "bullet" || block.kind === "ordered") {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(View, { style: { gap: 4 }, children: block.items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(View, { style: { flexDirection: "row", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Text, { style: { ...body, color: theme.colors.foregroundMuted }, children: block.kind === "bullet" ? "\u2022" : `${block.start + index}.` }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Text, { selectable: true, style: { ...body, flex: 1 }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Spans, { content: item, theme }) })
    ] }, index)) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Text, { selectable: true, style: body, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Spans, { content: block.content, theme }) });
}
function Spans({ content: content2, theme }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: content2.map((span3, index) => {
    if (span3.kind === "bold") {
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Text, { style: { fontWeight: "700" }, children: span3.text }, index);
    }
    if (span3.kind === "italic") {
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Text, { style: { fontStyle: "italic" }, children: span3.text }, index);
    }
    if (span3.kind === "code") {
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        Text,
        {
          style: {
            fontFamily: "monospace",
            fontSize: 12,
            color: theme.colors.accent,
            backgroundColor: theme.colors.surface2
          },
          children: span3.text
        },
        index
      );
    }
    if (span3.kind === "link") {
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        Text,
        {
          accessibilityRole: "link",
          onPress: () => void openExternalUrl(span3.url),
          style: { color: theme.colors.accent, textDecorationLine: "underline" },
          children: span3.text
        },
        index
      );
    }
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Text, { children: span3.text }, index);
  }) });
}

// client/node-renderer.tsx
var import_react11 = require("react");

// client/runtime.ts
var import_react10 = require("react");

// client/web.ts
var memoryStore = /* @__PURE__ */ new Map();
function getWeb() {
  if (Platform.OS !== "web") return null;
  return globalThis;
}
function readStorage(key) {
  const web = getWeb();
  if (web?.localStorage) {
    try {
      return web.localStorage.getItem(key);
    } catch {
    }
  }
  return memoryStore.get(key) ?? null;
}
function writeStorage(key, value) {
  memoryStore.set(key, value);
  const web = getWeb();
  if (web?.localStorage) {
    try {
      web.localStorage.setItem(key, value);
    } catch {
    }
  }
}
function canRenderWebIframe() {
  const web = getWeb();
  return Platform.OS === "web" && Boolean(web?.document && web?.window);
}
var CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:";
var BASE_STYLES = `*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0;background:transparent}
html{color:var(--foreground);font-family:ui-sans-serif,system-ui,sans-serif;font-size:14px;line-height:1.5}
code,kbd,pre,samp{font-family:ui-monospace,monospace}
img,video,canvas{max-width:100%}
button,input,select,textarea{font:inherit;color:inherit;margin:0}
button{cursor:pointer;padding:6px 12px;border:1px solid var(--border);border-radius:8px;background:var(--background);line-height:1.25}
input,select,textarea{padding:6px 10px;border:1px solid var(--border);border-radius:8px;background:var(--background)}`;
var BOOTSTRAP = `(function(){
var host=window.parent,last=-1;
function post(m){m.source="genui-app";host.postMessage(m,"*");}
function measure(){
var b=document.body,h=Math.ceil(Math.max(document.documentElement.getBoundingClientRect().height,b?b.scrollHeight:0));
if(h!==last){last=h;post({type:"height",height:h});}
}
var ro=new ResizeObserver(measure);
ro.observe(document.documentElement);
document.addEventListener("DOMContentLoaded",function(){if(document.body)ro.observe(document.body);measure();});
addEventListener("load",measure);
addEventListener("error",function(e){post({type:"error",message:String(e.message||"Script error")});});
})();`;
function buildSrcdoc(html, theme) {
  const c = theme.colors;
  const vars = [
    `--background:${c.surface0}`,
    `--card:${c.surface1}`,
    `--muted:${c.surface2}`,
    `--border:${c.border}`,
    `--foreground:${c.foreground}`,
    `--muted-foreground:${c.foregroundMuted}`,
    `--subtle-foreground:${c.foregroundMuted}`,
    `--primary:${c.accent}`,
    `--primary-foreground:${c.accentForeground}`,
    `--accent:${c.accent}`,
    `--success:${c.statusSuccess}`,
    `--warning:${c.statusWarning}`,
    `--destructive:${c.statusDanger}`
  ].join(";");
  const doctype = "<!doctype html>";
  const metaCsp = '<meta http-equiv="Content-Security-Policy" content="' + CSP + '">';
  const metaVp = '<meta name="viewport" content="width=device-width,initial-scale=1">';
  const styleBase = "<style>" + BASE_STYLES + "</style>";
  const styleTheme = '<style id="genui-theme">:root{' + vars + "}</style>";
  const scriptBoot = "<script>" + BOOTSTRAP + "<\/script>";
  return [doctype, metaCsp, metaVp, styleBase, styleTheme, scriptBoot, html].join("\n");
}
function mountSandboxedAppIframe(hostRef, options) {
  const web = getWeb();
  if (!web?.document || !web.window || !hostRef || typeof hostRef !== "object") {
    return () => {
    };
  }
  const container = hostRef;
  if (typeof container.appendChild !== "function") return () => {
  };
  const iframe = web.document.createElement("iframe");
  iframe.title = "Interactive App";
  iframe.setAttribute("sandbox", "allow-scripts");
  iframe.referrerPolicy = "no-referrer";
  iframe.style.width = "100%";
  iframe.style.height = `${options.height}px`;
  iframe.style.border = "0";
  iframe.style.display = "block";
  iframe.style.borderRadius = "8px";
  iframe.style.backgroundColor = "transparent";
  iframe.srcdoc = buildSrcdoc(options.html, options.theme);
  container.innerHTML = "";
  container.appendChild(iframe);
  const onMessage = (event) => {
    if (event.source !== iframe.contentWindow) return;
    if (typeof event.data !== "object" || event.data === null) return;
    const data = event.data;
    if (data.source !== "genui-app") return;
    if (data.type === "height" && typeof data.height === "number" && Number.isFinite(data.height)) {
      const clamped = Math.min(1400, Math.max(80, Math.ceil(data.height)));
      iframe.style.height = `${clamped}px`;
      options.onHeight(clamped);
    } else if (data.type === "error" && typeof data.message === "string") {
      options.onError(data.message.slice(0, 500));
    }
  };
  web.window.addEventListener("message", onMessage);
  return () => {
    web.window?.removeEventListener("message", onMessage);
    iframe.remove();
  };
}

// client/runtime.ts
var UiRuntimeContext = (0, import_react10.createContext)(null);
function useUiRuntime() {
  const runtime = (0, import_react10.useContext)(UiRuntimeContext);
  if (runtime === null) throw new Error("useUiRuntime used outside a rendered UI");
  return runtime;
}
var CardDepthContext = (0, import_react10.createContext)(0);
var InTableContext = (0, import_react10.createContext)(false);
function toneColor(theme, t) {
  switch (t) {
    case "good":
      return theme.colors.statusSuccess;
    case "warn":
      return theme.colors.statusWarning;
    case "bad":
      return theme.colors.statusDanger;
    case "info":
      return theme.colors.accent;
    default:
      return theme.colors.foreground;
  }
}
function toneMutedColor(theme, t) {
  if (t === "neutral") return theme.colors.foregroundMuted;
  return toneColor(theme, t);
}
function propsKey(value) {
  const json = JSON.stringify(value) ?? "";
  let hash = 2166136261;
  for (let index = 0; index < json.length; index++) {
    hash ^= json.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}
function usePersistedState(id, initial, accept) {
  const { blockKey } = useUiRuntime();
  const key = blockKey === null ? `genui:mem:${id}` : `${blockKey}:local:${id}`;
  const [value, setValue] = (0, import_react10.useState)(() => {
    const raw = readStorage(key);
    if (raw === null) return initial;
    try {
      const parsed = JSON.parse(raw);
      return accept(parsed) ?? initial;
    } catch {
      return initial;
    }
  });
  const update = (0, import_react10.useCallback)(
    (next) => {
      setValue((previous) => {
        const resolved = typeof next === "function" ? next(previous) : next;
        writeStorage(key, JSON.stringify(resolved));
        return resolved;
      });
    },
    [key]
  );
  return [value, update];
}

// client/node-renderer.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var renderersMap = null;
var buttonGroupComponent = null;
function registerRenderers(map, buttonGroup) {
  renderersMap = map;
  buttonGroupComponent = buttonGroup;
}
function ErrorLine({ message }) {
  const { theme } = useUiRuntime();
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.statusDanger,
        backgroundColor: theme.colors.surface1,
        paddingHorizontal: 10,
        paddingVertical: 6
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Text, { selectable: true, style: { color: theme.colors.statusDanger, fontSize: 12 }, children: message })
    }
  );
}
function LoadingPlaceholder({
  path,
  component
}) {
  const { theme } = useUiRuntime();
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface1,
        paddingHorizontal: 12,
        paddingVertical: 10
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: component ? `Loading ${component} (${path})\u2026` : `Loading ${path}\u2026` })
    }
  );
}
function RenderNode({ node }) {
  if (node.type === "Error") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ErrorLine, { message: text(node.props.message) });
  if (node.type === "Loading") {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      LoadingPlaceholder,
      {
        path: text(node.props.path),
        component: typeof node.props.component === "string" ? node.props.component : null
      }
    );
  }
  if (!renderersMap) return null;
  const Renderer = renderersMap[node.type];
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Renderer, { props: node.props });
}
function isButtonLike(node) {
  return node.type === "Button" || node.type === "Other";
}
function RenderNodes({
  nodes: nodes2,
  isolate = false
}) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  let run = null;
  const Group = buttonGroupComponent;
  nodes2.forEach((node, index) => {
    const key = seen.has(node.key) ? `${node.key}@${index}` : node.key;
    seen.add(node.key);
    const element = isolate ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(NodeBoundary, { node, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RenderNode, { node }) }, key) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RenderNode, { node }, key);
    if (!isButtonLike(node) || !Group) {
      run = null;
      out.push(element);
    } else if (run === null) {
      const buttons = [{ key, props: node.props, element }];
      run = buttons;
      out.push(/* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Group, { buttons }, `buttons:${key}`));
    } else {
      run.push({ key, props: node.props, element });
    }
  });
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_jsx_runtime5.Fragment, { children: out });
}
var NodeBoundaryBase = defineClass(
  function(props) {
    import_react11.Component.call(this, props);
    this.state = { error: null };
  },
  {
    componentDidUpdate(previous) {
      if (this.state.error !== null && previous.node !== this.props.node) {
        this.setState({ error: null });
      }
    },
    render() {
      return this.state.error === null ? this.props.children : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ErrorLine, { message: this.state.error });
    }
  },
  import_react11.Component
);
var NodeBoundary = Object.assign(NodeBoundaryBase, {
  getDerivedStateFromError(cause) {
    return { error: cause instanceof Error ? cause.message : String(cause) };
  }
});

// client/components/feedback.tsx
var import_react12 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
function acceptNotes(stored) {
  return typeof stored === "object" && stored !== null && !Array.isArray(stored) ? stored : null;
}
function useItemFeedback(scope, options) {
  const [notes, setNotes] = usePersistedState(`feedback:${scope}`, {}, acceptNotes);
  const { setQueued: setQueued2 } = useUiRuntime();
  const update = (index, label5, original, note) => {
    setNotes((previous) => ({ ...previous, [index]: note }));
    setQueued2(`${scope}:${index}:comment`, note.comment ? commentText(label5, note.comment) : null);
    setQueued2(`${scope}:${index}:edit`, note.edits ? editText(label5, original, note.edits) : null);
  };
  return {
    fields(index, original) {
      return { ...original, ...notes[index]?.edits ?? {} };
    },
    controls(index, label5, original, leading) {
      if (!options.comments && !options.editable) return leading ?? null;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        ItemFeedback,
        {
          note: notes[index] ?? {},
          original,
          comments: options.comments,
          editable: options.editable,
          leading,
          onChange: (note) => update(index, label5, original, note)
        }
      );
    }
  };
}
function ItemFeedback({
  note,
  original,
  comments: comments2,
  editable: editable2,
  leading,
  onChange
}) {
  const { theme, answer: answer2, superseded } = useUiRuntime();
  const [mode, setMode] = (0, import_react12.useState)("idle");
  const [draft4, setDraft] = (0, import_react12.useState)("");
  const [edits, setEdits] = (0, import_react12.useState)({});
  const open = !answer2 && !superseded;
  const edited = note.edits !== void 0 && Object.keys(original).some((field3) => (note.edits?.[field3] ?? original[field3]) !== original[field3]);
  if (mode === "comment") {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      Editor,
      {
        fields: { comment: draft4 },
        multiline: true,
        placeholder: "Comment",
        onChange: (next) => setDraft(next.comment ?? ""),
        onCancel: () => setMode("idle"),
        onSave: () => {
          const comment = draft4.trim();
          onChange({ ...note, comment: comment === "" ? void 0 : comment });
          setMode("idle");
        }
      }
    );
  }
  if (mode === "edit") {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      Editor,
      {
        fields: edits,
        onChange: setEdits,
        onCancel: () => setMode("idle"),
        onSave: () => {
          onChange({ ...note, edits });
          setMode("idle");
        }
      }
    );
  }
  const startComment = () => {
    setDraft(note.comment ?? "");
    setMode("comment");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(View, { style: { gap: 6 }, children: [
    note.comment ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(View, { style: { flexDirection: "row", gap: 6, alignItems: "flex-start" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(View, { style: { paddingTop: 2 }, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon2, { name: "MessageSquare", size: 12, color: theme.colors.foregroundMuted }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Pressable, { disabled: !open, onPress: startComment, style: { flex: 1 }, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12 }, children: note.comment }) }),
      open ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Pressable, { accessibilityRole: "button", accessibilityLabel: "Remove comment", onPress: () => onChange({ ...note, comment: void 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon2, { name: "Trash2", size: 12, color: theme.colors.foregroundMuted }) }) : null
    ] }) : null,
    open ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(View, { style: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 12 }, children: [
      leading,
      comments2 && !note.comment ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(QuietAction, { icon: "MessageSquare", label: "Comment", onPress: startComment }) : null,
      editable2 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        QuietAction,
        {
          icon: "Edit",
          label: "Edit",
          onPress: () => {
            setEdits({ ...original, ...note.edits ?? {} });
            setMode("edit");
          }
        }
      ) : null,
      editable2 && edited ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(QuietAction, { label: "Undo edit", onPress: () => onChange({ ...note, edits: void 0 }) }) : null
    ] }) : leading
  ] });
}
function QuietAction({ icon, label: label5, onPress }) {
  const { theme } = useUiRuntime();
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Pressable, { accessibilityRole: "button", onPress, style: { flexDirection: "row", alignItems: "center", gap: 4 }, children: [
    icon ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon2, { name: icon, size: 12, color: theme.colors.foregroundMuted }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: label5 })
  ] });
}
function Editor({
  fields,
  multiline = false,
  placeholder,
  onChange,
  onSave,
  onCancel
}) {
  const { theme } = useUiRuntime();
  const many = Object.keys(fields).length > 1;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(View, { style: { gap: 6 }, children: [
    Object.entries(fields).map(([field3, value]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      TextInput,
      {
        value,
        multiline: multiline || field3 === "detail",
        autoFocus: !many,
        placeholder: placeholder ?? field3,
        placeholderTextColor: theme.colors.foregroundMuted,
        onChangeText: (next) => onChange({ ...fields, [field3]: next }),
        style: {
          borderRadius: 6,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface1,
          color: theme.colors.foreground,
          paddingHorizontal: 8,
          paddingVertical: 6,
          fontSize: 12.5,
          minHeight: multiline || field3 === "detail" ? 56 : void 0
        }
      },
      field3
    )),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(View, { style: { flexDirection: "row", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SmallButton, { label: "Save", primary: true, onPress: onSave }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SmallButton, { label: "Cancel", onPress: onCancel })
    ] })
  ] });
}
function SmallButton({ label: label5, primary = false, onPress }) {
  const { theme } = useUiRuntime();
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    Pressable,
    {
      accessibilityRole: "button",
      onPress,
      style: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 6,
        backgroundColor: primary ? theme.colors.accent : theme.colors.surface2,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: primary ? theme.colors.accent : theme.colors.border
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Text, { style: { color: primary ? theme.colors.accentForeground : theme.colors.foreground, fontSize: 12, fontWeight: "600" }, children: label5 })
    }
  );
}
function Other({ props }) {
  const { theme, run, setQueued: setQueued2, queued: queuedText, answer: answer2, superseded } = useUiRuntime();
  const label5 = optionalText(props.label) ?? "Other\u2026";
  const placeholder = optionalText(props.placeholder) ?? "Tell the agent something else";
  const [open, setOpen] = (0, import_react12.useState)(false);
  const [draft4, setDraft] = (0, import_react12.useState)("");
  const id = `other:${label5}`;
  const queued = queuedText(id);
  if (answer2 || superseded) return null;
  if (queued !== null && !open) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(View, { style: { width: "100%", flexDirection: "row", gap: 8, alignItems: "flex-start" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(View, { style: { paddingTop: 2 }, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon2, { name: "MessageSquare", size: 12, color: theme.colors.foregroundMuted }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, flex: 1 }, children: queued }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        QuietAction,
        {
          label: "Edit",
          onPress: () => {
            setDraft(queued);
            setOpen(true);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(QuietAction, { label: "Remove", onPress: () => setQueued2(id, null) })
    ] });
  }
  if (!open) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      Pressable,
      {
        accessibilityRole: "button",
        onPress: () => setOpen(true),
        style: {
          alignSelf: "flex-start",
          paddingHorizontal: 12,
          paddingVertical: 7,
          borderRadius: 8,
          backgroundColor: theme.colors.surface2,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: label5 })
      }
    );
  }
  const text4 = draft4.trim();
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(View, { style: { width: "100%", gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      TextInput,
      {
        value: draft4,
        multiline: true,
        autoFocus: true,
        placeholder,
        placeholderTextColor: theme.colors.foregroundMuted,
        onChangeText: setDraft,
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface1,
          color: theme.colors.foreground,
          paddingHorizontal: 10,
          paddingVertical: 8,
          fontSize: 13,
          minHeight: 64
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(View, { style: { flexDirection: "row", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        SmallButton,
        {
          label: "Send",
          primary: true,
          onPress: () => {
            if (text4 === "") return;
            setQueued2(id, null);
            setOpen(false);
            void run([{ kind: "action", type: "send", text: text4 }]);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        SmallButton,
        {
          label: "Add to reply",
          onPress: () => {
            setQueued2(id, text4 === "" ? null : text4);
            setOpen(false);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SmallButton, { label: "Cancel", onPress: () => setOpen(false) })
    ] })
  ] });
}

// client/components/content.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function Text2({ props }) {
  const { theme, compact } = useUiRuntime();
  const content2 = text(props.text);
  const t = tone2(props.tone);
  const color = t === "neutral" ? theme.colors.foreground : toneColor(theme, t);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MarkdownText, { text: content2, theme, compact, color });
}
function Callout({ props }) {
  const { theme, compact } = useUiRuntime();
  const body = text(props.text);
  const title = optionalText(props.title);
  const t = tone2(props.tone);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        paddingHorizontal: 12,
        paddingVertical: 10,
        flexDirection: "row",
        gap: 8
      },
      children: [
        t === "neutral" ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(View, { style: { paddingTop: 2 }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon2, { name: CALLOUT_ICONS[t], size: 14, color: toneColor(theme, t) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(View, { style: { flex: 1, gap: 4 }, children: [
          title ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: title }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MarkdownText, { text: body, theme, compact })
        ] })
      ]
    }
  );
}
var CALLOUT_ICONS = { good: "CircleCheck", warn: "AlertTriangle", bad: "CircleX", info: "Info" };
function Draft({ props }) {
  const { theme, compact } = useUiRuntime();
  const toast = useToast();
  const [source, setSource] = (0, import_react13.useState)(false);
  const body = text(props.markdown);
  const title = optionalText(props.title);
  const action = (label5, onPress, active = false) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Pressable, { accessibilityRole: "button", onPress, hitSlop: 8, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: active ? theme.colors.foreground : theme.colors.foregroundMuted, fontSize: 11.5, fontWeight: "500" }, children: label5 }) });
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { numberOfLines: 1, style: { flex: 1, color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: title ?? "Draft" }),
              action("Source", () => setSource((value) => !value), source),
              action("Copy", () => {
                void copyText(body).then(
                  () => toast.show("Copied", { variant: "success" }),
                  () => toast.error("Could not copy")
                );
              })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(View, { style: { padding: 10 }, children: source ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12, lineHeight: 18 }, children: body }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MarkdownText, { text: body, theme, compact }) })
      ]
    }
  );
}
function Metric({ props }) {
  const { theme } = useUiRuntime();
  const label5 = text(props.label);
  const value = text(props.value);
  const note = optionalText(props.note);
  const t = tone2(props.tone);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        paddingHorizontal: 12,
        paddingVertical: 10,
        gap: 2
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { selectable: true, style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: label5 }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          Text,
          {
            selectable: true,
            style: {
              color: toneColor(theme, t),
              fontSize: 20,
              fontWeight: "700"
            },
            children: value
          }
        ),
        note ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { selectable: true, style: { color: toneMutedColor(theme, t), fontSize: 11.5 }, children: note }) : null
      ]
    }
  );
}
function Badge({ props }) {
  const { theme } = useUiRuntime();
  const inTable = (0, import_react13.useContext)(InTableContext);
  const label5 = text(props.text);
  const t = tone2(props.tone);
  const color = t === "neutral" ? theme.colors.foregroundMuted : toneColor(theme, t);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    View,
    {
      style: {
        alignSelf: "flex-start",
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        paddingHorizontal: inTable ? 6 : 8,
        paddingVertical: 2,
        borderRadius: 999,
        maxWidth: inTable ? "100%" : void 0,
        backgroundColor: theme.colors.surface2,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: t === "neutral" ? theme.colors.border : color
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(View, { style: { width: 6, height: 6, borderRadius: 3, backgroundColor: color, flexShrink: 0 } }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color, fontSize: 11.5, fontWeight: "500", flexShrink: 1 }, children: label5 })
      ]
    }
  );
}
function Icon3({ props }) {
  const { theme } = useUiRuntime();
  const rawName = text(props.name);
  const resolved = resolveIconName(rawName) ?? rawName;
  const t = tone2(props.tone);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon2, { name: resolved, size: 16, color: toneColor(theme, t) });
}
function KeyValue({ props }) {
  const { theme } = useUiRuntime();
  const pairs = keyValuePairs(props.pairs);
  if (pairs === null) return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ErrorLine, { message: "KeyValue expects an object or [[key, value]] list" });
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        overflow: "hidden"
      },
      children: pairs.map(([k, v], idx) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        View,
        {
          style: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
            borderTopColor: theme.colors.border
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12.5, flexShrink: 0 }, children: k }),
            isNode2(v) ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(RenderNode, { node: v }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              Text,
              {
                selectable: true,
                style: { color: theme.colors.foreground, fontSize: 12.5, flex: 1, textAlign: "right" },
                children: text(v)
              }
            )
          ]
        },
        `${k}:${idx}`
      ))
    }
  );
}
function LoadedImageView({
  src,
  alt,
  height = 200,
  zoomable = true
}) {
  const { theme, loadImage } = useUiRuntime();
  const [state, setState] = (0, import_react13.useState)(null);
  const [zoomed, setZoomed] = (0, import_react13.useState)(false);
  (0, import_react13.useEffect)(() => {
    if (!loadImage || !src) return;
    let live = true;
    void loadImage(src).then((res) => {
      if (live) setState(res);
    });
    return () => {
      live = false;
    };
  }, [loadImage, src]);
  if (!src) return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ErrorLine, { message: "Image src is empty" });
  if (state === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      View,
      {
        style: {
          height,
          borderRadius: 8,
          backgroundColor: theme.colors.surface2,
          alignItems: "center",
          justifyContent: "center"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: "Loading image\u2026" })
      }
    );
  }
  if (!state.ok) {
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 10
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
          state.error,
          " (",
          src,
          ")"
        ] })
      }
    );
  }
  const picture = (frameHeight) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    Image,
    {
      source: { uri: state.url },
      accessibilityLabel: alt ?? src,
      resizeMode: "contain",
      style: {
        width: "100%",
        height: frameHeight,
        borderRadius: 8,
        backgroundColor: theme.colors.surface2
      }
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(View, { style: { gap: 4 }, children: [
    zoomable ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Pressable, { accessibilityRole: "imagebutton", accessibilityLabel: `View ${alt ?? src} full size`, onPress: () => setZoomed(true), children: picture(height) }) : picture(height),
    alt ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: alt }) : null,
    zoomed ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ImageLightbox, { uri: state.url, title: alt ?? src, onClose: () => setZoomed(false) }) : null
  ] });
}
function Image2({ props }) {
  const src = text(props.src);
  const alt = optionalText(props.alt);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(LoadedImageView, { src, alt, height: 220 });
}
function File({ props }) {
  const { theme, openFile } = useUiRuntime();
  const filePath2 = text(props.path);
  const line = finiteNumber(props.line);
  const label5 = line !== null ? `${filePath2}:${Math.round(line)}` : filePath2;
  const onWeb = Platform.OS === "web";
  const chip = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    Pressable,
    {
      accessibilityRole: "button",
      onPress: (event) => {
        if (onWeb) event.preventDefault();
        if (openFile) void openFile(filePath2, line ?? void 0);
      },
      style: {
        alignSelf: "flex-start",
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: theme.colors.surface2,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon2, { name: "FileText", size: 13, color: theme.colors.accent }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12 }, children: label5 })
      ]
    }
  );
  if (!onWeb) return chip;
  return import_react13.default.createElement(
    "a",
    {
      href: label5,
      style: { display: "contents" },
      onClick: (event) => {
        event.preventDefault();
        if (openFile) void openFile(filePath2, line ?? void 0);
      }
    },
    chip
  );
}
function Entity({ props }) {
  const { theme } = useUiRuntime();
  const [open, setOpen] = (0, import_react13.useState)(false);
  const name2 = text(props.name);
  const kind = entityKind(props.kind);
  const note = optionalText(props.note);
  const url = optionalText(props.url);
  const imgRef = imageRef(text(props.image));
  const rawPairs = keyValuePairs(props.facts) ?? [];
  const previewFacts = inlineFacts(rawPairs, 4);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    View,
    {
      style: {
        borderRadius: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 12,
        gap: 8
      },
      children: [
        imgRef.kind === "load" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(LoadedImageView, { src: imgRef.src, alt: name2, height: 140 }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontSize: 14, fontWeight: "600", flex: 1 }, children: name2 }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11, textTransform: "uppercase" }, children: kind })
        ] }),
        note ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12.5 }, children: note }) : null,
        previewFacts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(View, { style: { gap: 4 }, children: [
          previewFacts.map((fact, idx) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: fact.label }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontSize: 12, fontWeight: "500" }, children: fact.value })
          ] }, idx)),
          rawPairs.length > 4 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Pressable, { onPress: () => setOpen(true), children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Text, { style: { color: theme.colors.accent, fontSize: 12 }, children: [
            "View all ",
            rawPairs.length,
            " facts"
          ] }) }) : null
        ] }) : null,
        url && /^https?:\/\//i.test(url) ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ExternalLink2, { href: url, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.accent, fontSize: 12 }, children: url }) }) : null,
        open ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Modal, { title: name2, open, onOpenChange: setOpen, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Modal.Content, { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(View, { style: { gap: 8 }, children: rawPairs.map(([label5, val], idx) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", gap: 12 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 13 }, children: label5 }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontSize: 13 }, children: text(val) })
        ] }, idx)) }) }) }) : null
      ]
    }
  );
}
function Sources({ props }) {
  const { theme } = useUiRuntime();
  const links = sourceLinks(list(props.links));
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(View, { style: { gap: 6 }, children: links.map(
    (item, idx) => item.ok ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          paddingHorizontal: 10,
          paddingVertical: 8,
          gap: 2
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ExternalLink2, { href: item.href, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Text, { style: { color: theme.colors.accent, fontSize: 13, fontWeight: "500" }, children: [
            "[",
            item.number,
            "] ",
            item.title
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: item.domain }),
          item.note ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12 }, children: item.note }) : null
        ]
      },
      `${item.href}:${idx}`
    ) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ErrorLine, { message: item.error }, idx)
  ) });
}
function List2({ props }) {
  const { theme, run } = useUiRuntime();
  const rows = parseListRows(props.items);
  const feedback = useItemFeedback(`list:${propsKey(props.items)}`, {
    comments: props.comments === true,
    editable: props.editable === true
  });
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        overflow: "hidden"
      },
      children: rows.map((item, idx) => {
        const iconName = item.icon ? resolveIconName(item.icon) ?? item.icon : null;
        const t = item.tone ?? "neutral";
        const original = { title: item.title, detail: item.detail ?? "" };
        const shown = feedback.fields(idx, original);
        const controls = feedback.controls(idx, `"${item.title}"`, original);
        const rowContent = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              paddingHorizontal: 12,
              paddingVertical: 9,
              borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
              borderTopColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 8, flex: 1 }, children: [
                iconName ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon2, { name: iconName, size: 15, color: toneColor(theme, t) }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(View, { style: { flex: 1, gap: 2 }, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "500" }, children: shown.title }),
                  shown.detail ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(InlineMarkdown, { text: shown.detail, theme }) }) : null
                ] })
              ] }),
              item.value !== null ? isNode2(item.value) ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(RenderNode, { node: item.value }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Text, { style: { color: toneColor(theme, t), fontSize: 12.5, fontWeight: "500" }, children: text(item.value) }) : null
            ]
          }
        );
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(View, { children: [
          item.actions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Pressable, { accessibilityRole: "button", onPress: () => void run(item.actions), children: rowContent }) : rowContent,
          controls ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(View, { style: { paddingHorizontal: 12, paddingBottom: 9 }, children: controls }) : null
        ] }, idx);
      })
    }
  );
}

// client/components/data.tsx
var import_react14 = require("react");

// shared/logic/calendarMath.ts
var DAY_MS2 = 864e5;
var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var DAY_FORMAT = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC"
});
function parseDay3(value) {
  if (typeof value !== "string") return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (match === null) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return date.getTime() / DAY_MS2;
}
function dayLabel(day) {
  return DAY_FORMAT.format(new Date(day * DAY_MS2));
}
function weekday2(day) {
  return ((day + 4) % 7 + 7) % 7;
}
function readDays(days) {
  const entries2 = Array.isArray(days) ? days.map(
    (item) => Array.isArray(item) ? [item[0], item[1] ?? 1] : isObject(item) ? [item.date, item.value === void 0 ? 1 : item.value] : [item, 1]
  ) : isObject(days) ? Object.entries(days) : [];
  const values = /* @__PURE__ */ new Map();
  let dropped = 0;
  for (const [date, value] of entries2) {
    const day = parseDay3(date);
    const number = finiteNumber(value);
    if (day === null || number === null) {
      dropped += 1;
      continue;
    }
    values.set(day, (values.get(day) ?? 0) + number);
  }
  return { values, dropped };
}
function calendarLayout(first3, last) {
  const start = first3 - weekday2(first3);
  const weeks = Math.floor((last - start) / 7) + 1;
  const months = [];
  for (let week = 0; week < weeks; week++) {
    for (let row = 0; row < 7; row++) {
      const day = start + week * 7 + row;
      if (day < first3 || day > last) continue;
      const date = new Date(day * DAY_MS2);
      if (day === first3 || date.getUTCDate() === 1) {
        months.push({ week, label: MONTHS[date.getUTCMonth()] });
        break;
      }
    }
  }
  if (months.length > 1 && months[1].week - months[0].week < 3) months.shift();
  return { start, weeks, months };
}
function calendarStats(values) {
  let total = 0;
  let active = 0;
  let peak = null;
  for (const day of [...values.keys()].sort((a, b) => a - b)) {
    const value = values.get(day);
    total = Number((total + value).toPrecision(12));
    if (value > 0) active += 1;
    if (peak === null || value > peak.value) peak = { day, value };
  }
  return { total, active, peak };
}

// shared/logic/chartMath.ts
function pieSlices(labels3, values, max = 8) {
  const slices = values.flatMap(
    (value, source) => value !== null && Number.isFinite(value) && value > 0 ? [{ label: labels3[source] || `Item ${source + 1}`, value, source }] : []
  );
  if (slices.length <= max) return slices;
  const kept = new Set(
    [...slices].sort((a, b) => b.value - a.value || a.source - b.source).slice(0, Math.max(0, max - 1)).map((slice) => slice.source)
  );
  const other = slices.reduce((sum2, slice) => kept.has(slice.source) ? sum2 : sum2 + slice.value, 0);
  return [...slices.filter((slice) => kept.has(slice.source)), { label: "Other", value: other, source: -1 }];
}
function percentages(values) {
  const total = values.reduce((sum2, value) => sum2 + value, 0);
  if (!(total > 0) || !Number.isFinite(total)) return values.map(() => 0);
  const exact = values.map((value) => value / total * 100);
  const whole = exact.map(Math.floor);
  const spare = 100 - whole.reduce((sum2, value) => sum2 + value, 0);
  const order = exact.map((share, index) => ({ index, remainder: share - whole[index] })).sort((a, b) => b.remainder - a.remainder || values[b.index] - values[a.index] || a.index - b.index);
  for (let k = 0; k < spare; k++) whole[order[k % order.length].index] += 1;
  return whole;
}

// shared/logic/table-widths.ts
var COL_MIN = 96;
var COL_RATIO_MAX = 3;
function cellLength(value) {
  if (isNode2(value)) return 8;
  const t = text(value);
  return Math.max(...t.split("\n").map((line) => line.length), 1);
}
function columnWeights(columns, rows) {
  const raw = columns.map((col, i) => {
    const lengths = [];
    for (const row of rows) {
      const rec = asRecord(row);
      const cell = Array.isArray(row) ? row[i] : rec ? rec[col] : i === 0 ? row : void 0;
      lengths.push(cell === void 0 || cell === null ? 0 : cellLength(cell));
    }
    const mean = lengths.length ? lengths.reduce((a, b) => a + b, 0) / lengths.length : 0;
    const body = i === 0 && lengths.length ? Math.max(...lengths) : mean;
    const headerWord = Math.max(0, ...col.split(/\s+/).map((w) => w.length));
    return Math.max(4, headerWord, body);
  });
  const floor = Math.min(...raw);
  return raw.map((w) => Math.min(w, floor * COL_RATIO_MAX));
}
function columnWidths(weights, total) {
  const widths = weights.map(() => 0);
  let free = weights.map((_, i) => i);
  let room = total;
  for (let guard = 0; guard < weights.length + 1; guard++) {
    const sum2 = free.reduce((a, i) => a + weights[i], 0) || 1;
    const small = free.filter((i) => room * weights[i] / sum2 < COL_MIN);
    if (small.length === 0) {
      for (const i of free) widths[i] = room * weights[i] / sum2;
      break;
    }
    for (const i of small) widths[i] = COL_MIN;
    room -= small.length * COL_MIN;
    free = free.filter((i) => !small.includes(i));
    if (free.length === 0) break;
  }
  return widths.map((w) => Math.floor(w));
}

// client/components/data.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function Table({ props }) {
  const { theme, compact } = useUiRuntime();
  const colSpecs = (0, import_react14.useMemo)(
    () => list(props.columns).map((col) => {
      const rec = asRecord(col);
      const label5 = rec ? text(rec.label ?? rec.key) : text(col);
      const key = rec ? text(rec.key ?? rec.label) : label5;
      return { key, label: label5 };
    }),
    [props.columns]
  );
  const columns = (0, import_react14.useMemo)(() => colSpecs.map((spec) => spec.label), [colSpecs]);
  const rows = list(props.rows);
  const feedback = useItemFeedback(`table:${propsKey(props.rows)}`, { comments: props.comments === true, editable: false });
  const normalizedRows = (0, import_react14.useMemo)(
    () => rows.map((row) => {
      const rec = asRecord(row);
      return Array.isArray(row) ? row : rec ? colSpecs.map((spec) => rec[spec.key] ?? rec[spec.label] ?? null) : [row];
    }),
    [rows, colSpecs]
  );
  const weights = (0, import_react14.useMemo)(() => columnWeights(columns, normalizedRows), [columns, normalizedRows]);
  const [boxWidth, setBoxWidth] = (0, import_react14.useState)(0);
  const [scrollX, setScrollX] = (0, import_react14.useState)(0);
  const tableWidth = boxWidth ? Math.max(boxWidth, columns.length * COL_MIN) : 0;
  const widths = tableWidth ? columnWidths(weights, tableWidth - 2) : null;
  const overflow = tableWidth > boxWidth + 1;
  const cellStyle = (i) => widths ? { width: widths[i], flexGrow: 0, flexShrink: 0, paddingHorizontal: 10, paddingVertical: 8, overflow: "hidden" } : { flexGrow: weights[i], flexShrink: 1, flexBasis: 0, minWidth: COL_MIN, paddingHorizontal: 10, paddingVertical: 8, overflow: "hidden" };
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(InTableContext.Provider, { value: true, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      ScrollView,
      {
        horizontal: true,
        showsHorizontalScrollIndicator: overflow || !compact,
        onLayout: (e) => {
          const next = Math.floor(e.nativeEvent.layout.width);
          if (next > 0 && next !== boxWidth) setBoxWidth(next);
        },
        onScroll: (e) => setScrollX(e.nativeEvent.contentOffset.x),
        scrollEventThrottle: 32,
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          View,
          {
            style: {
              width: tableWidth || void 0,
              borderRadius: 8,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.border,
              overflow: "hidden",
              minWidth: "100%"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                View,
                {
                  style: {
                    flexDirection: "row",
                    backgroundColor: theme.colors.surface2,
                    borderBottomWidth: StyleSheet.hairlineWidth,
                    borderBottomColor: theme.colors.border
                  },
                  children: columns.map((col, idx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                    View,
                    {
                      style: cellStyle(idx),
                      children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { selectable: true, style: { color: theme.colors.foregroundMuted, fontSize: 12, fontWeight: "600", flexShrink: 1 }, children: col })
                    },
                    `${col}:${idx}`
                  ))
                }
              ),
              normalizedRows.map((cells, rIdx) => {
                const first3 = isNode2(cells[0]) ? "" : text(cells[0]);
                const controls = feedback.controls(rIdx, `row ${rIdx + 1}${first3 ? ` (${first3})` : ""}`, {});
                return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                  View,
                  {
                    style: {
                      backgroundColor: theme.colors.surface0,
                      borderTopWidth: rIdx === 0 ? 0 : StyleSheet.hairlineWidth,
                      borderTopColor: theme.colors.border
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { flexDirection: "row", alignItems: "center" }, children: columns.map((_, cIdx) => {
                        const cell = cells[cIdx];
                        return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                          View,
                          {
                            style: cellStyle(cIdx),
                            children: isNode2(cell) ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(RenderNode, { node: cell }) : Array.isArray(cell) ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 4 }, children: cell.map(
                              (part, partIdx) => isNode2(part) ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(RenderNode, { node: part }, partIdx) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontSize: 12.5 }, children: text(part) }, partIdx)
                            ) }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontSize: 12.5, flexShrink: 1 }, children: text(cell) })
                          },
                          cIdx
                        );
                      }) }),
                      controls ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { paddingHorizontal: 10, paddingBottom: 8 }, children: controls }) : null
                    ]
                  },
                  rIdx
                );
              })
            ]
          }
        )
      }
    ),
    overflow && scrollX < tableWidth - boxWidth - 4 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { pointerEvents: "none", style: { position: "absolute", top: 0, right: 0, bottom: 0, width: 24, flexDirection: "row" }, children: [0.15, 0.35, 0.55, 0.75, 0.9].map((a) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { flex: 1, backgroundColor: theme.colors.surface0, opacity: a } }, a)) }) : null
  ] }) });
}
function parseChartSeries(raw) {
  if (Array.isArray(raw)) {
    return [
      {
        name: "Value",
        values: raw.map((v) => finiteNumber(v)),
        tone: "info"
      }
    ];
  }
  if (isObject(raw)) {
    const tones = ["info", "good", "warn", "bad", "neutral"];
    return Object.entries(raw).map(([name2, entry], idx) => {
      if (Array.isArray(entry)) {
        return {
          name: name2,
          values: entry.map((v) => finiteNumber(v)),
          tone: tones[idx % tones.length]
        };
      }
      if (isObject(entry) && Array.isArray(entry.values)) {
        return {
          name: name2,
          values: entry.values.map((v) => finiteNumber(v)),
          tone: tone2(entry.tone)
        };
      }
      return { name: name2, values: [], tone: tones[idx % tones.length] };
    });
  }
  return [];
}
function Chart({ props }) {
  const { theme } = useUiRuntime();
  const chartType = text(props.type) || "bar";
  const labels3 = list(props.labels).map((l) => text(l));
  const series = (0, import_react14.useMemo)(() => parseChartSeries(props.series), [props.series]);
  const unit = optionalText(props.unit) ?? "";
  const fmtVal = (v) => unit ? `${formatNumber(v)} ${unit}`.trim() : formatNumber(v);
  if (series.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ErrorLine, { message: "Chart series is empty" });
  if (chartType === "pie" || chartType === "funnel") {
    const first3 = series[0];
    const slices = pieSlices(labels3, first3.values, 8);
    const shares = percentages(slices.map((s) => s.value));
    const maxVal = Math.max(1, ...slices.map((s) => s.value));
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { gap: 8 }, children: slices.map((slice, idx) => {
      const pct = chartType === "funnel" ? Math.round(slice.value / maxVal * 100) : shares[idx] ?? 0;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { gap: 4 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5 }, children: slice.label }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
            fmtVal(slice.value),
            " (",
            pct,
            "%)"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          View,
          {
            style: {
              height: 10,
              borderRadius: 5,
              backgroundColor: theme.colors.surface2,
              overflow: "hidden"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              View,
              {
                style: {
                  width: `${Math.max(2, Math.min(100, pct))}%`,
                  height: "100%",
                  backgroundColor: toneColor(theme, first3.tone),
                  borderRadius: 5
                }
              }
            )
          }
        )
      ] }, `${slice.label}:${idx}`);
    }) });
  }
  if (chartType === "heatmap") {
    const allNums = series.flatMap((s) => s.values.filter((v) => v !== null));
    const maxVal = Math.max(1, ...allNums);
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ScrollView, { horizontal: true, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { gap: 4 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { flexDirection: "row", gap: 4, paddingLeft: 80 }, children: labels3.map((l, idx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { width: 54, alignItems: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { numberOfLines: 1, style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: l }) }, idx)) }),
      series.map((row, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 4 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          Text,
          {
            numberOfLines: 1,
            style: { width: 76, color: theme.colors.foregroundMuted, fontSize: 11.5 },
            children: row.name
          }
        ),
        labels3.map((_, cIdx) => {
          const v = row.values[cIdx] ?? 0;
          const intensity = Math.max(0.12, Math.min(1, v / maxVal));
          return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            View,
            {
              style: {
                width: 54,
                height: 28,
                borderRadius: 4,
                backgroundColor: theme.colors.surface2,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: theme.colors.border,
                alignItems: "center",
                justifyContent: "center",
                opacity: v > 0 ? intensity : 0.4
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 11 }, children: formatNumber(v) })
            },
            cIdx
          );
        })
      ] }, rIdx))
    ] }) });
  }
  const allValues = series.flatMap((s) => s.values.filter((v) => v !== null));
  const maxAbs = Math.max(1, ...allValues.map((v) => Math.abs(v)));
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { gap: 10 }, children: [
    series.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 12 }, children: series.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        View,
        {
          style: {
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: toneColor(theme, s.tone)
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: s.name })
    ] }, idx)) }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { gap: 8 }, children: labels3.map((label5, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { gap: 4 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", gap: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5 }, children: label5 }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: series.map((s) => {
          const v = s.values[lIdx];
          return v === null || v === void 0 ? "\u2014" : fmtVal(v);
        }).join(" / ") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { gap: 3 }, children: series.map((s, sIdx) => {
        const v = s.values[lIdx] ?? 0;
        const pct = Math.min(100, Math.max(2, Math.round(Math.abs(v) / maxAbs * 100)));
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          View,
          {
            style: {
              height: series.length > 1 ? 7 : 9,
              borderRadius: 4,
              backgroundColor: theme.colors.surface2,
              overflow: "hidden"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              View,
              {
                style: {
                  width: `${pct}%`,
                  height: "100%",
                  backgroundColor: toneColor(theme, s.tone),
                  borderRadius: 4
                }
              }
            )
          },
          sIdx
        );
      }) })
    ] }, `${label5}:${lIdx}`)) })
  ] });
}
function Sparkline({ props }) {
  const { theme } = useUiRuntime();
  const values = list(props.values).map((v) => finiteNumber(v)).filter((v) => v !== null);
  const t = tone2(props.tone);
  const color = toneColor(theme, t === "neutral" ? "info" : t);
  if (values.length === 0) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span3 = Math.max(1, max - min);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { flexDirection: "row", alignItems: "flex-end", gap: 2, height: 24 }, children: values.map((v, idx) => {
      const h = Math.max(3, Math.round((v - min) / span3 * 22));
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        View,
        {
          style: {
            width: 4,
            height: h,
            borderRadius: 2,
            backgroundColor: color
          }
        },
        idx
      );
    }) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: formatNumber(values[values.length - 1]) })
  ] });
}
function Progress({ props }) {
  const { theme } = useUiRuntime();
  const value = finiteNumber(props.value) ?? 0;
  const max = finiteNumber(props.max) ?? 100;
  const label5 = optionalText(props.label);
  const t = tone2(props.tone);
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round(value / max * 100))) : 0;
  const color = toneColor(theme, t === "neutral" ? "info" : t);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { gap: 4 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between" }, children: [
      label5 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5 }, children: label5 }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, {}),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
        pct,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      View,
      {
        style: {
          height: 8,
          borderRadius: 4,
          backgroundColor: theme.colors.surface2,
          overflow: "hidden"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { width: `${pct}%`, height: "100%", backgroundColor: color, borderRadius: 4 } })
      }
    )
  ] });
}
function Gauge({ props }) {
  const { theme } = useUiRuntime();
  const value = finiteNumber(props.value) ?? 0;
  const min = finiteNumber(props.min) ?? 0;
  const max = finiteNumber(props.max) ?? 100;
  const label5 = optionalText(props.label);
  const t = tone2(props.tone);
  const span3 = Math.max(1, max - min);
  const pct = Math.min(100, Math.max(0, Math.round((value - min) / span3 * 100)));
  const color = toneColor(theme, t === "neutral" ? "info" : t);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    View,
    {
      style: {
        borderRadius: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 12,
        gap: 6
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: label5 ?? "Gauge" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Text, { style: { color, fontSize: 18, fontWeight: "700" }, children: [
            formatNumber(value),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Text, { style: { fontSize: 11, fontWeight: "400" }, children: [
              "/ ",
              formatNumber(max)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { height: 10, borderRadius: 5, backgroundColor: theme.colors.surface1, overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { width: `${pct}%`, height: "100%", backgroundColor: color, borderRadius: 5 } }) })
      ]
    }
  );
}
function SegmentedBar({ props }) {
  const { theme } = useUiRuntime();
  const unit = optionalText(props.unit) ?? "";
  const parts = list(props.parts).flatMap((p) => {
    const rec = asRecord(p);
    if (!rec) return [];
    const val = finiteNumber(rec.value);
    if (val === null || val <= 0) return [];
    return [{ label: text(rec.label), value: val, tone: tone2(rec.tone) }];
  });
  const shares = percentages(parts.map((p) => p.value));
  const tones = ["info", "good", "warn", "bad", "neutral"];
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      View,
      {
        style: {
          flexDirection: "row",
          height: 12,
          borderRadius: 6,
          overflow: "hidden",
          backgroundColor: theme.colors.surface2,
          gap: 2
        },
        children: parts.map((part, idx) => {
          const t = part.tone === "neutral" ? tones[idx % tones.length] : part.tone;
          return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            View,
            {
              style: {
                flex: Math.max(1, shares[idx] ?? 1),
                backgroundColor: toneColor(theme, t)
              }
            },
            idx
          );
        })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 12 }, children: parts.map((part, idx) => {
      const t = part.tone === "neutral" ? tones[idx % tones.length] : part.tone;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 6 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { width: 8, height: 8, borderRadius: 4, backgroundColor: toneColor(theme, t) } }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Text, { style: { color: theme.colors.foreground, fontSize: 12 }, children: [
          part.label,
          ":",
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Text, { style: { color: theme.colors.foregroundMuted }, children: [
            formatNumber(part.value),
            unit ? ` ${unit}` : "",
            " (",
            shares[idx] ?? 0,
            "%)"
          ] })
        ] })
      ] }, idx);
    }) })
  ] });
}
function Steps({ props }) {
  const { theme } = useUiRuntime();
  const items = list(props.items);
  const feedback = useItemFeedback(`steps:${propsKey(props.items)}`, {
    comments: props.comments === true,
    editable: props.editable === true
  });
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { gap: 8 }, children: items.map((item, idx) => {
    const obj = asRecord(item) ?? { title: text(item) };
    const original = { title: text(obj.title ?? obj.label), detail: optionalText(obj.detail) ?? "" };
    const { title, detail } = feedback.fields(idx, original);
    const status = text(obj.status);
    const color = status === "done" ? theme.colors.statusSuccess : status === "blocked" ? theme.colors.statusDanger : status === "current" ? theme.colors.accent : theme.colors.foregroundMuted;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", alignItems: "flex-start", gap: 10 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        View,
        {
          style: {
            width: 22,
            height: 22,
            borderRadius: 11,
            borderWidth: 1.5,
            borderColor: color,
            backgroundColor: theme.colors.surface2,
            alignItems: "center",
            justifyContent: "center",
            marginTop: 1
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color, fontSize: 11, fontWeight: "700" }, children: idx + 1 })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flex: 1, gap: 2 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: title }),
        detail ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { selectable: true, style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(InlineMarkdown, { text: detail, theme }) }) : null,
        feedback.controls(idx, hasOwnNumber(original.title) ? `step "${original.title}"` : `step ${idx + 1} (${original.title})`, original)
      ] })
    ] }, idx);
  }) });
}
function Timeline({ props }) {
  const { theme } = useUiRuntime();
  const entries2 = timelineEntries(list(props.items));
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { gap: 10 }, children: entries2.map((entry, idx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", alignItems: "flex-start", gap: 10 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      View,
      {
        style: {
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: toneColor(theme, entry.tone),
          marginTop: 6
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flex: 1, gap: 2 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", gap: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600", flex: 1 }, children: entry.title }),
        entry.time ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: entry.time }) : null
      ] }),
      entry.detail ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { selectable: true, style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(InlineMarkdown, { text: entry.detail, theme }) }) : null
    ] })
  ] }, idx)) });
}
function Calendar2({ props }) {
  const { theme } = useUiRuntime();
  const { events } = parseEvents(props.events);
  const requested = parseMonth(props.month);
  const today = (0, import_react14.useMemo)(() => localToday(/* @__PURE__ */ new Date()), []);
  const startMonth = (0, import_react14.useMemo)(() => initialMonth(events, requested, today), [events, requested, today]);
  const [month, setMonth] = (0, import_react14.useState)(startMonth);
  const weeks = (0, import_react14.useMemo)(() => monthWeeks(month, 1), [month]);
  const byDay = (0, import_react14.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const ev of events) {
      map.set(ev.key, [...map.get(ev.key) ?? [], ev]);
    }
    return map;
  }, [events]);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    View,
    {
      style: {
        borderRadius: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 12,
        gap: 8
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13.5, fontWeight: "600" }, children: monthKey(month) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", gap: 6 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              Pressable,
              {
                onPress: () => setMonth((m) => addMonths(m, -1)),
                style: { padding: 4, borderRadius: 4, backgroundColor: theme.colors.surface1 },
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: "ChevronLeft", size: 14, color: theme.colors.foreground })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              Pressable,
              {
                onPress: () => setMonth((m) => addMonths(m, 1)),
                style: { padding: 4, borderRadius: 4, backgroundColor: theme.colors.surface1 },
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: "ChevronRight", size: 14, color: theme.colors.foreground })
              }
            )
          ] })
        ] }),
        weeks.map((week, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { flexDirection: "row", gap: 4 }, children: week.map((day, dIdx) => {
          const key = day === null ? "" : dayKey({ ...month, day });
          const dayEvents = key ? byDay.get(key) ?? [] : [];
          return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
            View,
            {
              style: {
                flex: 1,
                minHeight: 44,
                borderRadius: 6,
                padding: 4,
                backgroundColor: day === null ? "transparent" : theme.colors.surface1,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: theme.colors.border,
                gap: 2
              },
              children: [
                day !== null ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 10.5 }, children: day }) : null,
                dayEvents.slice(0, 2).map((ev, eIdx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  Text,
                  {
                    numberOfLines: 1,
                    style: { color: toneColor(theme, ev.tone), fontSize: 10, fontWeight: "500" },
                    children: ev.title
                  },
                  eIdx
                ))
              ]
            },
            dIdx
          );
        }) }, wIdx))
      ]
    }
  );
}
function CalendarHeatmap({ props }) {
  const { theme } = useUiRuntime();
  const { values } = (0, import_react14.useMemo)(() => readDays(props.days), [props.days]);
  const label5 = optionalText(props.label);
  const stats = (0, import_react14.useMemo)(() => calendarStats(values), [values]);
  const days = [...values.keys()].sort((a, b) => a - b);
  if (days.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ErrorLine, { message: "CalendarHeatmap has no valid dates" });
  const first3 = days[0];
  const last = Math.max(first3 + 28, days[days.length - 1]);
  const layout = calendarLayout(first3, last);
  const peakVal = stats.peak?.value ?? 1;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "500" }, children: label5 ?? "Activity" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: [
        formatNumber(stats.total),
        " total \xB7 ",
        stats.active,
        " active days",
        stats.peak ? ` \xB7 peak ${formatNumber(stats.peak.value)} (${dayLabel(stats.peak.day)})` : ""
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ScrollView, { horizontal: true, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { flexDirection: "row", gap: 3 }, children: Array.from({ length: Math.min(53, layout.weeks) }, (_, w) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { gap: 3 }, children: Array.from({ length: 7 }, (__, d) => {
      const day = layout.start + w * 7 + d;
      const val = values.get(day) ?? 0;
      const active = val > 0;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        View,
        {
          style: {
            width: 11,
            height: 11,
            borderRadius: 2,
            backgroundColor: active ? theme.colors.accent : theme.colors.surface2,
            opacity: active ? Math.max(0.25, Math.min(1, val / peakVal)) : 0.4
          }
        },
        d
      );
    }) }, w)) }) })
  ] });
}
function Tree({ props }) {
  const { theme } = useUiRuntime();
  const roots = (0, import_react14.useMemo)(() => buildTree(list(props.items)), [props.items]);
  const initialOpen = (0, import_react14.useMemo)(() => [...defaultExpanded(roots)], [roots]);
  const [openIds, setOpenIds] = usePersistedState(
    `tree:${propsKey(props.items)}`,
    initialOpen,
    (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string") : null
  );
  const openSet = (0, import_react14.useMemo)(() => new Set(openIds), [openIds]);
  const rows = (0, import_react14.useMemo)(() => visibleRows(roots, (id) => openSet.has(id)), [roots, openSet]);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        paddingVertical: 6
      },
      children: rows.map(({ item, depth }) => {
        const isOpen = openSet.has(item.id);
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          Pressable,
          {
            onPress: () => {
              if (!item.folder) return;
              setOpenIds(
                (prev) => prev.includes(item.id) ? prev.filter((x) => x !== item.id) : [...prev, item.id]
              );
            },
            style: {
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingLeft: 10 + depth * 16,
              paddingRight: 10,
              paddingVertical: 5,
              gap: 8
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 6, flex: 1 }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  Icon2,
                  {
                    name: item.folder ? isOpen ? "FolderOpen" : "Folder" : "FileText",
                    size: 13,
                    color: item.folder ? theme.colors.accent : theme.colors.foregroundMuted
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12 }, children: item.label })
              ] }),
              item.note !== null ? isNode2(item.note) ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(RenderNode, { node: item.note }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: text(item.note) }) : null
            ]
          },
          item.id
        );
      })
    }
  );
}
var PROSE_LANGUAGES = /* @__PURE__ */ new Set(["markdown", "md", "text", "txt"]);
function Code2({ props }) {
  const { theme } = useUiRuntime();
  const toast = useToast();
  const code = text(props.code);
  const language = optionalText(props.language);
  const wrap = language !== null && PROSE_LANGUAGES.has(language.toLowerCase());
  const codeText = /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    Text,
    {
      selectable: true,
      style: {
        color: theme.colors.foreground,
        fontFamily: "monospace",
        fontSize: 12,
        lineHeight: 18
      },
      children: code
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11, fontFamily: "monospace" }, children: language ?? "code" }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                Pressable,
                {
                  onPress: () => {
                    void copyText(code).then(
                      () => toast.show("Copied", { variant: "success" }),
                      () => toast.error("Could not copy")
                    );
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon2, { name: "Copy", size: 13, color: theme.colors.foregroundMuted })
                }
              )
            ]
          }
        ),
        wrap ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { padding: 10 }, children: codeText }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ScrollView, { horizontal: true, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { padding: 10 }, children: codeText }) })
      ]
    }
  );
}
function Snippet({ props }) {
  const { theme, openFile } = useUiRuntime();
  const filePath2 = text(props.path);
  const from = finiteNumber(props.from) ?? 1;
  const code = text(props.code);
  const lines = code.split("\n");
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          Pressable,
          {
            onPress: () => {
              if (openFile) void openFile(filePath2, Math.round(from));
            },
            style: {
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: theme.colors.border
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Text, { style: { color: theme.colors.accent, fontSize: 11.5, fontFamily: "monospace" }, children: [
              filePath2,
              ":",
              Math.round(from)
            ] })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ScrollView, { horizontal: true, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { padding: 10, gap: 1 }, children: lines.map((line, idx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(View, { style: { flexDirection: "row", gap: 10 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            Text,
            {
              style: {
                width: 34,
                textAlign: "right",
                color: theme.colors.foregroundMuted,
                fontFamily: "monospace",
                fontSize: 11.5
              },
              children: Math.round(from) + idx
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            Text,
            {
              selectable: true,
              style: {
                color: theme.colors.foreground,
                fontFamily: "monospace",
                fontSize: 12
              },
              children: line
            }
          )
        ] }, idx)) }) })
      ]
    }
  );
}
function Diff({ props }) {
  const { theme } = useUiRuntime();
  const patch = text(props.patch);
  const lines = patch.split("\n");
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden"
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ScrollView, { horizontal: true, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(View, { style: { paddingVertical: 8, minWidth: "100%" }, children: lines.map((line, idx) => {
        const added = line.startsWith("+") && !line.startsWith("+++");
        const removed = line.startsWith("-") && !line.startsWith("---");
        const hunk = line.startsWith("@@");
        const color = added ? theme.colors.statusSuccess : removed ? theme.colors.statusDanger : hunk ? theme.colors.accent : theme.colors.foreground;
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          View,
          {
            style: {
              paddingHorizontal: 10,
              paddingVertical: 1
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              Text,
              {
                selectable: true,
                style: {
                  color,
                  fontFamily: "monospace",
                  fontSize: 12,
                  lineHeight: 17
                },
                children: line
              }
            )
          },
          idx
        );
      }) }) })
    }
  );
}

// client/components/dev.tsx
var import_react15 = require("react");

// shared/logic/json-logic.ts
var CHILD_PAGE = 100;
function jsonKind(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  switch (typeof value) {
    case "string":
      return "string";
    case "number":
      return "number";
    case "boolean":
      return "boolean";
    default:
      return "object";
  }
}
var IDENTIFIER = /^[A-Za-z_$][\w$]*$/;
function childPath(parent, key) {
  if (typeof key === "number") return `${parent}[${key}]`;
  return IDENTIFIER.test(key) ? `${parent}.${key}` : `${parent}[${JSON.stringify(key)}]`;
}
function entries(value) {
  if (Array.isArray(value)) return value.map((item, index) => [index, item]);
  if (typeof value === "object" && value !== null) return Object.entries(value);
  return [];
}
function sizeText(value) {
  if (typeof value !== "object" || value === null) return "";
  const array = Array.isArray(value);
  const count2 = array ? value.length : Object.keys(value).length;
  return `${count2} ${array ? "item" : "key"}${count2 === 1 ? "" : "s"}`;
}
function copyText2(value) {
  if (typeof value === "string") return value;
  if (value === null || typeof value !== "object") return String(value);
  return JSON.stringify(value, null, 2);
}
function visibleRows2(root, isOpen, shown) {
  const rows = [];
  const rootKind = jsonKind(root);
  if (rootKind !== "array" && rootKind !== "object") {
    rows.push({ type: "value", id: "$", depth: 0, key: null, value: root, kind: rootKind, parent: null, position: 1, siblings: 1, children: 0 });
    return rows;
  }
  const open = (id, value, depth) => {
    const all = entries(value);
    return { id, all, limit: Math.min(all.length, Math.max(0, shown(id))), depth, next: 0 };
  };
  const stack = [open("$", root, 0)];
  while (stack.length > 0) {
    const frame2 = stack[stack.length - 1];
    if (frame2.next >= frame2.limit) {
      stack.pop();
      if (frame2.limit < frame2.all.length) {
        rows.push({ type: "more", id: `${frame2.id}\u2026`, depth: frame2.depth, parent: frame2.id, shown: frame2.limit, remaining: frame2.all.length - frame2.limit });
      }
      continue;
    }
    const index = frame2.next++;
    const [key, child2] = frame2.all[index];
    const id = childPath(frame2.id, key);
    const kind = jsonKind(child2);
    const parent = frame2.depth === 0 ? null : frame2.id;
    const children3 = Array.isArray(child2) ? child2.length : typeof child2 === "object" && child2 !== null ? Object.keys(child2).length : 0;
    rows.push({ type: "value", id, depth: frame2.depth, key, value: child2, kind, parent, position: index + 1, siblings: frame2.all.length, children: children3 });
    if (children3 > 0 && isOpen(id)) stack.push(open(id, child2, frame2.depth + 1));
  }
  return rows;
}
function defaultOpen(root) {
  const ids = /* @__PURE__ */ new Set();
  let id = "$";
  let current = entries(root);
  while (current.length === 1) {
    const [key, child2] = current[0];
    const kind = jsonKind(child2);
    if (kind !== "array" && kind !== "object") break;
    id = childPath(id, key);
    ids.add(id);
    current = entries(child2);
  }
  return ids;
}

// client/components/dev.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function Logs({ props }) {
  const { theme } = useUiRuntime();
  const parsed = (0, import_react15.useMemo)(() => readLogs(props.output), [props.output]);
  const command = optionalText(props.command);
  const exit = finiteNumber(props.exit);
  const [query, setQuery] = (0, import_react15.useState)("");
  const [levelFilter, setLevelFilter] = (0, import_react15.useState)("all");
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorLine, { message: parsed.error });
  const { output } = parsed;
  const filtered = (0, import_react15.useMemo)(() => {
    const q = query.trim().toLowerCase();
    return output.lines.filter((line) => {
      if (levelFilter !== "all" && line.level !== levelFilter) return false;
      if (q && !line.text.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [output.lines, levelFilter, query]);
  const shown = filtered.slice(-150);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
              paddingHorizontal: 10,
              paddingVertical: 7,
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 8 }, children: [
                command ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12 }, children: [
                  "$ ",
                  command
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
                  output.lines.length,
                  " lines"
                ] }),
                exit !== null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                  Text,
                  {
                    style: {
                      color: exit === 0 ? theme.colors.statusSuccess : theme.colors.statusDanger,
                      fontSize: 11.5,
                      fontWeight: "600"
                    },
                    children: [
                      "exit ",
                      exit
                    ]
                  }
                ) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { flexDirection: "row", gap: 6 }, children: ["all", "error", "warn", "info"].map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                Pressable,
                {
                  onPress: () => setLevelFilter(lvl),
                  style: {
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                    borderRadius: 4,
                    backgroundColor: levelFilter === lvl ? theme.colors.accent : theme.colors.surface1
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    Text,
                    {
                      style: {
                        color: levelFilter === lvl ? theme.colors.accentForeground : theme.colors.foregroundMuted,
                        fontSize: 11
                      },
                      children: lvl
                    }
                  )
                },
                lvl
              )) })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { paddingHorizontal: 10, paddingVertical: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.colors.border }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          TextInput,
          {
            value: query,
            onChangeText: setQuery,
            placeholder: "Filter logs\u2026",
            placeholderTextColor: theme.colors.foregroundMuted,
            style: {
              color: theme.colors.foreground,
              fontSize: 12,
              paddingVertical: 2
            }
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ScrollView, { horizontal: true, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { padding: 10, gap: 2 }, children: shown.map((line) => {
          const color = line.level === "error" || line.level === "fatal" ? theme.colors.statusDanger : line.level === "warn" ? theme.colors.statusWarning : theme.colors.foreground;
          return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              Text,
              {
                style: {
                  width: 34,
                  textAlign: "right",
                  color: theme.colors.foregroundMuted,
                  fontFamily: "monospace",
                  fontSize: 11
                },
                children: line.number
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { selectable: true, style: { color, fontFamily: "monospace", fontSize: 11.5 }, children: line.text })
          ] }, line.number);
        }) }) })
      ]
    }
  );
}
function StackTrace({ props }) {
  const { theme, openFile } = useUiRuntime();
  const parsed = (0, import_react15.useMemo)(() => readTrace2(props.trace), [props.trace]);
  const title = optionalText(props.title);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorLine, { message: parsed.error });
  const { trace } = parsed;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.statusDanger,
        backgroundColor: theme.colors.surface2,
        padding: 12,
        gap: 10
      },
      children: [
        title ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: title }) : null,
        trace.sections.map((sec, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { selectable: true, style: { color: theme.colors.statusDanger, fontSize: 13, fontWeight: "700", fontFamily: "monospace" }, children: sec.type ? `${sec.type}: ${sec.message}` : sec.message }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { gap: 4 }, children: sec.frames.slice(0, 12).map((frame2, fIdx) => {
            const path = sourcePath(frame2);
            return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              Pressable,
              {
                onPress: () => {
                  if (path && openFile) void openFile(path, frame2.location?.line ?? void 0);
                },
                style: {
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 4,
                  backgroundColor: frame2.app ? theme.colors.surface1 : "transparent"
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  Text,
                  {
                    selectable: true,
                    style: {
                      color: frame2.app ? theme.colors.foreground : theme.colors.foregroundMuted,
                      fontFamily: "monospace",
                      fontSize: 11.5
                    },
                    children: frame2.text
                  }
                )
              },
              fIdx
            );
          }) })
        ] }, sIdx))
      ]
    }
  );
}
function Findings({ props }) {
  const { theme, run, openFile } = useUiRuntime();
  const parsed = (0, import_react15.useMemo)(() => readFindings(props.items), [props.items]);
  const title = optionalText(props.title);
  const feedback = useItemFeedback(`findings:${propsKey(props.items)}`, {
    comments: props.comments === true,
    editable: props.editable === true
  });
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorLine, { message: parsed.error });
  const { report } = parsed;
  const open = report.findings.filter(needsFix);
  const lifecycle = hasLifecycle(report.findings);
  const counts = statusCounts(report.findings);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flex: 1, gap: 2 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: title ?? `${report.findings.length} finding${report.findings.length === 1 ? "" : "s"}` }),
        counts.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: counts.map((c) => c.text).join(" \xB7 ") }) : null
      ] }),
      open.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        Pressable,
        {
          onPress: () => {
            const msg = fixAllMessage(open, report.scale);
            if (msg) void run([{ kind: "action", type: "send", text: msg }]);
          },
          style: {
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 6,
            backgroundColor: theme.colors.accent
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.accentForeground, fontSize: 11.5, fontWeight: "600" }, children: "Fix all" })
        }
      ) : null
    ] }),
    report.findings.map((item, idx) => {
      const loc = findingLocation(item);
      const original = { title: item.title, detail: item.detail ?? "" };
      const shown = feedback.fields(idx, original);
      const sevColor = item.severity === "critical" || item.severity === "high" ? theme.colors.statusDanger : item.severity === "medium" ? theme.colors.statusWarning : theme.colors.accent;
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        View,
        {
          style: {
            borderRadius: 8,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface2,
            padding: 10,
            gap: 6
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600", flex: 1 }, children: shown.title }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: sevColor, fontSize: 11, fontWeight: "700", textTransform: "uppercase" }, children: severityLabel(item.severity, report.scale) })
            ] }),
            loc ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              Pressable,
              {
                onPress: () => {
                  if (item.file && openFile) void openFile(item.file, item.line ?? void 0);
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.accent, fontFamily: "monospace", fontSize: 11.5 }, children: loc })
              }
            ) : null,
            shown.detail ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(InlineMarkdown, { text: shown.detail, theme }) }) : null,
            lifecycle ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              Text,
              {
                style: {
                  fontSize: 11.5,
                  fontWeight: "500",
                  color: needsFix(item) ? theme.colors.foreground : item.status === "confirmed" ? theme.colors.statusSuccess : isResolved(item) ? theme.colors.foregroundMuted : theme.colors.statusWarning
                },
                children: statusSentence(item)
              }
            ) : null,
            feedback.controls(
              idx,
              `finding "${item.title}"`,
              original,
              needsFix(item) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                Pressable,
                {
                  onPress: () => {
                    const msg = fixThisMessage(item);
                    void run([{ kind: "action", type: "send", text: msg }]);
                  },
                  style: {
                    alignSelf: "flex-start",
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 6,
                    backgroundColor: theme.colors.surface1
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 11.5, fontWeight: "500" }, children: "Fix this" })
                }
              ) : void 0
            )
          ]
        },
        idx
      );
    })
  ] });
}
function Coverage({ props }) {
  const { theme } = useUiRuntime();
  const parsed = (0, import_react15.useMemo)(() => readCoverage(props.report), [props.report]);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorLine, { message: parsed.error });
  const { report } = parsed;
  const totalRatio = headline(report.total, report.unit);
  const totalPct = percent(totalRatio);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { gap: 8 }, children: [
    totalPct !== null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: [
        "Total ",
        report.unit,
        " coverage"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        Text,
        {
          style: {
            color: toneColor(theme, coverageTone(totalPct)),
            fontSize: 15,
            fontWeight: "700"
          },
          children: [
            formatPercent2(totalPct),
            " (",
            totalRatio?.covered,
            "/",
            totalRatio?.total,
            ")"
          ]
        }
      )
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          overflow: "hidden"
        },
        children: report.files.slice(0, 25).map((file, idx) => {
          const ratio = headline(file, report.unit);
          const pct = percent(ratio) ?? 0;
          return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
            View,
            {
              style: {
                paddingHorizontal: 10,
                paddingVertical: 8,
                borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
                borderTopColor: theme.colors.border,
                gap: 3
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", gap: 8 }, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12, flex: 1 }, children: file.path }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: toneColor(theme, coverageTone(pct)), fontSize: 12, fontWeight: "600" }, children: formatPercent2(pct) })
                ] }),
                file.uncovered && file.uncovered.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11, fontFamily: "monospace" }, children: [
                  "Uncovered lines: ",
                  file.uncovered.slice(0, 6).map(rangeLabel).join(", ")
                ] }) : null
              ]
            },
            file.path
          );
        })
      }
    )
  ] });
}
function Dependencies({ props }) {
  const { theme } = useUiRuntime();
  const parsed = (0, import_react15.useMemo)(() => readDependencies(props.report), [props.report]);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorLine, { message: parsed.error });
  const { report } = parsed;
  const groups = groupOutdated(report.outdated);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { gap: 10 }, children: [
    report.vulnerable.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { gap: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.statusDanger, fontSize: 12.5, fontWeight: "600" }, children: [
        "Vulnerabilities (",
        report.vulnerable.length,
        ")"
      ] }),
      report.vulnerable.map((v, idx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        View,
        {
          style: {
            padding: 8,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.statusDanger,
            gap: 2
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12, fontWeight: "600" }, children: v.name }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.statusDanger, fontSize: 11, fontWeight: "700" }, children: v.severity })
            ] }),
            v.advisories[0]?.title ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: v.advisories[0].title }) : null
          ]
        },
        idx
      ))
    ] }) : null,
    groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { gap: 4 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5, fontWeight: "600", textTransform: "uppercase" }, children: [
        group.key,
        " updates (",
        group.packages.length,
        ")"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        View,
        {
          style: {
            borderRadius: 8,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            overflow: "hidden"
          },
          children: group.packages.map((pkg, idx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
            View,
            {
              style: {
                flexDirection: "row",
                justifyContent: "space-between",
                paddingHorizontal: 10,
                paddingVertical: 7,
                borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
                borderTopColor: theme.colors.border
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12 }, children: pkg.name }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontFamily: "monospace", fontSize: 12 }, children: [
                  pkg.current,
                  " \u2192 ",
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.accent }, children: pkg.latest })
                ] })
              ]
            },
            pkg.name
          ))
        }
      )
    ] }, group.key))
  ] });
}
function Pipeline({ props }) {
  const { theme } = useUiRuntime();
  const parsed = (0, import_react15.useMemo)(() => readPipeline(props.run), [props.run]);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorLine, { message: parsed.error });
  const { run } = parsed;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 10,
        gap: 8
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: run.title ?? run.name ?? "Pipeline" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: jobCountsText(run.counts) })
        ] }),
        run.stages.map((stage, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { gap: 4 }, children: [
          stage.name ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5, fontWeight: "600" }, children: stage.name }) : null,
          stage.jobs.map((job, jIdx) => {
            const color = job.status === "success" ? theme.colors.statusSuccess : job.status === "failure" ? theme.colors.statusDanger : job.status === "in_progress" ? theme.colors.accent : theme.colors.foregroundMuted;
            return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
              View,
              {
                style: {
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 8,
                  paddingVertical: 6,
                  borderRadius: 6,
                  backgroundColor: theme.colors.surface1
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 6, flex: 1 }, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { width: 7, height: 7, borderRadius: 4, backgroundColor: color } }),
                    job.url ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ExternalLink2, { href: job.url, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5 }, children: job.name }) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5 }, children: job.name })
                  ] }),
                  job.ms !== null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: formatElapsed(job.ms) }) : null
                ]
              },
              jIdx
            );
          })
        ] }, sIdx))
      ]
    }
  );
}
function Benchmark({ props }) {
  const { theme } = useUiRuntime();
  const unit = optionalText(props.unit);
  const parsed = (0, import_react15.useMemo)(() => readBenchmark(props.results, unit), [props.results, unit]);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorLine, { message: parsed.error });
  const { report } = parsed;
  if (report.kind === "compare") {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          overflow: "hidden"
        },
        children: report.rows.map((row, idx) => {
          const color = row.verdict === "better" ? theme.colors.statusSuccess : row.verdict === "worse" ? theme.colors.statusDanger : theme.colors.foregroundMuted;
          return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
            View,
            {
              style: {
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                paddingHorizontal: 10,
                paddingVertical: 8,
                borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
                borderTopColor: theme.colors.border
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, flex: 1 }, children: row.name }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12, fontFamily: "monospace" }, children: [
                  formatAmount(row.before, row.unit),
                  " \u2192 ",
                  formatAmount(row.after, row.unit),
                  " ",
                  row.percent !== null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color, fontWeight: "600" }, children: [
                    "(",
                    formatPercent(row.percent),
                    ")"
                  ] }) : null
                ] })
              ]
            },
            idx
          );
        })
      }
    );
  }
  if (report.kind === "runs") {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { gap: 8 }, children: report.groups.map((group, gIdx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          overflow: "hidden"
        },
        children: group.runs.map((run, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 10,
              paddingVertical: 8,
              borderTopWidth: rIdx === 0 ? 0 : StyleSheet.hairlineWidth,
              borderTopColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, flex: 1 }, children: run.name }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12, fontFamily: "monospace" }, children: [
                formatAmount(run.mean, report.unit),
                " ",
                run.ratio > 1 ? `(${formatRatio(run.ratio, run.ratioStddev)}\xD7)` : "(fastest)"
              ] })
            ]
          },
          rIdx
        ))
      },
      gIdx
    )) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        overflow: "hidden"
      },
      children: report.runs.map((run, idx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        View,
        {
          style: {
            flexDirection: "row",
            justifyContent: "space-between",
            paddingHorizontal: 10,
            paddingVertical: 8,
            borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
            borderTopColor: theme.colors.border
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5 }, children: run.name }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12, fontFamily: "monospace" }, children: Object.entries(run.values).map(([k, v]) => `${k}: ${v}`).join(" \xB7 ") })
          ]
        },
        idx
      ))
    }
  );
}
function Waterfall({ props }) {
  const { theme } = useUiRuntime();
  const unit = optionalText(props.unit);
  const parsed = (0, import_react15.useMemo)(() => readWaterfall(props.spans, unit), [props.spans, unit]);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorLine, { message: parsed.error });
  const { waterfall } = parsed;
  const total = Math.max(1, waterfall.total);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { gap: 6 }, children: waterfall.spans.slice(0, 40).map((span3) => {
    const leftPct = Math.min(95, Math.max(0, span3.start / total * 100));
    const widthPct = Math.min(100 - leftPct, Math.max(2, (span3.end - span3.start) / total * 100));
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { gap: 2 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", gap: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          Text,
          {
            numberOfLines: 1,
            style: {
              color: theme.colors.foreground,
              fontSize: 12,
              paddingLeft: span3.depth * 10,
              flex: 1
            },
            children: span3.name
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5, fontFamily: "monospace" }, children: formatMs(span3.end - span3.start) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { height: 7, borderRadius: 3.5, backgroundColor: theme.colors.surface2 }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        View,
        {
          style: {
            marginLeft: `${leftPct}%`,
            width: `${widthPct}%`,
            height: "100%",
            borderRadius: 3.5,
            backgroundColor: theme.colors.accent
          }
        }
      ) })
    ] }, span3.index);
  }) });
}
function Treemap({ props }) {
  const { theme } = useUiRuntime();
  const unit = optionalText(props.unit);
  const parsed = (0, import_react15.useMemo)(() => readTreemap(props.items, unit), [props.items, unit]);
  const [focusPath, setFocusPath] = (0, import_react15.useState)("");
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorLine, { message: parsed.error });
  const { treemap } = parsed;
  const current = findNode(treemap.root, focusPath) ?? treemap.root;
  const crumbs = trail(treemap.root, current.path);
  const { nodes: nodes2 } = visibleChildren(current, 16);
  const total = Math.max(1, current.value);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { gap: 8 }, children: [
    crumbs.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 4 }, children: crumbs.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Pressable, { onPress: () => setFocusPath(c.path), children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.accent, fontSize: 12 }, children: [
      c.name || "root",
      idx < crumbs.length - 1 ? " / " : ""
    ] }) }, c.path)) }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { gap: 6 }, children: nodes2.map((node) => {
      const pct = Math.round(node.value / total * 100);
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        Pressable,
        {
          onPress: () => {
            if (node.children.length > 0) setFocusPath(node.path);
          },
          style: {
            padding: 8,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            gap: 4
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12 }, children: node.name }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
                formatAmount(node.value, treemap.unit),
                " (",
                pct,
                "%)"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { height: 6, borderRadius: 3, backgroundColor: theme.colors.surface1 }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              View,
              {
                style: {
                  width: `${Math.max(2, pct)}%`,
                  height: "100%",
                  borderRadius: 3,
                  backgroundColor: theme.colors.accent
                }
              }
            ) })
          ]
        },
        node.path
      );
    }) })
  ] });
}
function Tests({ props }) {
  const { theme } = useUiRuntime();
  const parsed = (0, import_react15.useMemo)(() => readTestRun(props.results), [props.results]);
  const title = optionalText(props.title);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorLine, { message: parsed.error });
  const { run } = parsed;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 10,
        gap: 8
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: title ?? "Test results" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
            countsText2(run.counts),
            run.ms !== null ? ` \xB7 ${formatDuration(run.ms)}` : ""
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { gap: 4 }, children: run.tests.slice(0, 30).map((tc, idx) => {
          const color = tc.status === "passed" ? theme.colors.statusSuccess : tc.status === "failed" ? theme.colors.statusDanger : theme.colors.foregroundMuted;
          return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
            View,
            {
              style: {
                padding: 8,
                borderRadius: 6,
                backgroundColor: theme.colors.surface1,
                gap: 4
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", gap: 8 }, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(View, { style: { flexDirection: "row", gap: 6, flex: 1 }, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { paddingTop: 1 }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon2, { name: tc.status === "passed" ? "CircleCheck" : tc.status === "failed" ? "CircleX" : "Circle", size: 13, color }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, flex: 1 }, children: tc.name })
                  ] }),
                  tc.ms !== null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: formatDuration(tc.ms) }) : null
                ] }),
                tc.message ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  Text,
                  {
                    selectable: true,
                    style: { color: theme.colors.statusDanger, fontFamily: "monospace", fontSize: 11.5 },
                    children: tc.message
                  }
                ) : null
              ]
            },
            idx
          );
        }) })
      ]
    }
  );
}
function Json({ props }) {
  const { theme } = useUiRuntime();
  const toast = useToast();
  const root = props.value ?? null;
  const label5 = optionalText(props.label);
  const initial = (0, import_react15.useMemo)(() => [...defaultOpen(root)], [root]);
  const [openIds, setOpenIds] = usePersistedState(
    `json:${propsKey(root)}`,
    initial,
    (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string") : null
  );
  const openSet = (0, import_react15.useMemo)(() => /* @__PURE__ */ new Set(["$", ...openIds]), [openIds]);
  const rows = (0, import_react15.useMemo)(
    () => visibleRows2(root, (id) => openSet.has(id), () => CHILD_PAGE),
    [root, openSet]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: [
                label5 ?? "JSON",
                " \xB7 ",
                sizeText(root)
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                Pressable,
                {
                  onPress: () => {
                    void copyText(copyText2(root)).then(
                      () => toast.show("Copied JSON", { variant: "success" }),
                      () => toast.error("Could not copy")
                    );
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon2, { name: "Copy", size: 13, color: theme.colors.foregroundMuted })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { paddingVertical: 6 }, children: rows.slice(0, 80).map((row) => {
          if (row.type === "more") {
            return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
              Text,
              {
                style: {
                  paddingLeft: 10 + row.depth * 14,
                  color: theme.colors.foregroundMuted,
                  fontSize: 11.5
                },
                children: [
                  "\u2026 ",
                  row.remaining,
                  " more"
                ]
              },
              row.id
            );
          }
          const expandable = row.children > 0;
          const isOpen = openSet.has(row.id);
          return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
            Pressable,
            {
              onPress: () => {
                if (!expandable) return;
                setOpenIds(
                  (prev) => prev.includes(row.id) ? prev.filter((x) => x !== row.id) : [...prev, row.id]
                );
              },
              style: {
                flexDirection: "row",
                alignItems: "center",
                paddingLeft: 10 + row.depth * 14,
                paddingRight: 10,
                paddingVertical: 3,
                gap: 6
              },
              children: [
                expandable ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  Icon2,
                  {
                    name: isOpen ? "ChevronDown" : "ChevronRight",
                    size: 12,
                    color: theme.colors.foregroundMuted
                  }
                ) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(View, { style: { width: 12 } }),
                row.key !== null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Text, { style: { color: theme.colors.accent, fontFamily: "monospace", fontSize: 12 }, children: [
                  String(row.key),
                  ":"
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  Text,
                  {
                    selectable: true,
                    numberOfLines: 1,
                    style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12, flex: 1 },
                    children: expandable ? sizeText(row.value) : JSON.stringify(row.value)
                  }
                )
              ]
            },
            row.id
          );
        }) })
      ]
    }
  );
}

// client/components/diagram.tsx
var import_react16 = __toESM(require("react"), 1);

// shared/diagram/flowchart.ts
var HEADER = /^\s*(?:flowchart|graph)(?:\s+(TD|TB|BT|LR|RL))?\s*$/i;
var OPERATORS = [
  { token: "-.->", style: "dotted", arrow: true },
  { token: "==>", style: "thick", arrow: true },
  { token: "-->", style: "solid", arrow: true },
  { token: "-.-", style: "dotted", arrow: false },
  { token: "===", style: "thick", arrow: false },
  { token: "---", style: "solid", arrow: false }
];
var OPENERS = [
  { open: "([", close: "])", shape: "stadium" },
  { open: "[[", close: "]]", shape: "subroutine" },
  { open: "((", close: "))", shape: "circle" },
  { open: "{{", close: "}}", shape: "diamond" },
  { open: "[", close: "]", shape: "rect" },
  { open: "(", close: ")", shape: "round" },
  { open: "{", close: "}", shape: "diamond" },
  { open: ">", close: "]", shape: "asymmetric" }
];
function normalizeEdgeLabels(line) {
  return line.replace(/--\s+([^->|]+?)\s+-->/g, "-->|$1|").replace(/-\.\s+([^.|>]+?)\s+\.->/g, "-.->|$1|").replace(/==\s+([^=|>]+?)\s+==>/g, "==>|$1|");
}
function stripQuotes(value) {
  const trimmed = value.trim();
  const quoted = /^"(.*)"$/s.exec(trimmed) ?? /^'(.*)'$/s.exec(trimmed);
  return (quoted ? quoted[1] : trimmed).replace(/<br\s*\/?>/gi, "\n").trim();
}
function parseNodeExpression(raw) {
  const text4 = raw.trim();
  if (text4.length === 0) return null;
  for (const { open, close, shape } of OPENERS) {
    const start = text4.indexOf(open);
    if (start <= 0) continue;
    if (!text4.endsWith(close)) continue;
    const id = text4.slice(0, start).trim();
    if (!/^[\w.-]+$/.test(id)) continue;
    const label5 = stripQuotes(text4.slice(start + open.length, text4.length - close.length));
    return { id, label: label5.length > 0 ? label5 : id, shape };
  }
  if (!/^[\w.-]+$/.test(text4)) return null;
  return { id: text4, label: text4, shape: "rect" };
}
function splitChain(line) {
  const parts = [];
  const operators = [];
  let rest = line;
  for (; ; ) {
    let best = null;
    for (const op of OPERATORS) {
      const index = rest.indexOf(op.token);
      if (index < 0) continue;
      if (!best || index < best.index || index === best.index && op.token.length > best.op.token.length) {
        best = { index, op };
      }
    }
    if (!best) break;
    parts.push(rest.slice(0, best.index));
    let after = rest.slice(best.index + best.op.token.length);
    let label5 = null;
    const labelled = /^\s*\|([^|]*)\|/.exec(after);
    if (labelled) {
      label5 = stripQuotes(labelled[1]);
      after = after.slice(labelled[0].length);
    }
    operators.push({ style: best.op.style, arrow: best.op.arrow, label: label5 });
    rest = after;
  }
  if (operators.length === 0) return null;
  parts.push(rest);
  return { parts, operators };
}
function parseFlowchart(source) {
  const lines = source.split("\n");
  let direction = null;
  const nodes2 = /* @__PURE__ */ new Map();
  const edges = [];
  const skipped = [];
  const remember = (node) => {
    const existing = nodes2.get(node.id);
    if (!existing || existing.label === existing.id && node.label !== node.id) {
      nodes2.set(node.id, node);
    }
  };
  for (const original of lines) {
    const line = original.replace(/%%.*$/, "").trim();
    if (line.length === 0) continue;
    const header = HEADER.exec(line);
    if (header) {
      direction = header[1]?.toUpperCase() ?? "TD";
      continue;
    }
    if (direction === null) {
      return null;
    }
    if (/^subgraph\b/i.test(line) || /^end$/i.test(line)) {
      skipped.push(original.trim());
      continue;
    }
    if (/^(?:style|classDef|class|click|linkStyle)\b/i.test(line)) {
      skipped.push(original.trim());
      continue;
    }
    const chain = splitChain(normalizeEdgeLabels(line));
    if (!chain) {
      const single = parseNodeExpression(line.replace(/;$/, ""));
      if (single) remember(single);
      else skipped.push(original.trim());
      continue;
    }
    const parsed = chain.parts.map((part) => parseNodeExpression(part.replace(/;$/, "")));
    if (parsed.some((node) => node === null)) {
      skipped.push(original.trim());
      continue;
    }
    for (const node of parsed) remember(node);
    for (let index = 0; index < chain.operators.length; index += 1) {
      const operator = chain.operators[index];
      edges.push({
        from: parsed[index].id,
        to: parsed[index + 1].id,
        label: operator.label,
        style: operator.style,
        arrow: operator.arrow
      });
    }
  }
  if (direction === null) return null;
  return { direction, nodes: [...nodes2.values()], edges, skipped };
}

// shared/diagram/layout.ts
var NODE_FONT = 12;
var EDGE_LABEL_FONT = 10.5;
var LINE_HEIGHT = 17;
var PADDING_X = 14;
var PADDING_Y = 10;
var MIN_WIDTH = 56;
var LAYER_GAP = 56;
var LABEL_MARGIN = 12;
var NODE_GAP = 22;
var LINE = 1.5;
var LANE_GAP = 26;
function isWideCodePoint(cp) {
  return cp >= 4352 && cp <= 4607 || cp >= 12592 && cp <= 12687 || cp >= 44032 && cp <= 55215 || cp >= 11904 && cp <= 40959 || cp >= 63744 && cp <= 64255 || cp >= 65280 && cp <= 65376 || cp >= 65504 && cp <= 65510 || cp >= 126976;
}
function textWidth(text4, fontSize) {
  let wide = 0;
  let narrow = 0;
  for (const ch of text4) {
    const cp = ch.codePointAt(0) ?? 0;
    if (isWideCodePoint(cp)) wide += 1;
    else narrow += 1;
  }
  return (wide + narrow * 0.6) * fontSize;
}
function measureEdgeLabel(label5) {
  return {
    width: Math.ceil(textWidth(label5, EDGE_LABEL_FONT)) + 8,
    height: 16
  };
}
function measureNode(node) {
  const lines = node.label.split("\n");
  const longest = Math.max(...lines.map((line) => textWidth(line, NODE_FONT)), 0);
  const width = Math.max(MIN_WIDTH, Math.ceil(longest) + PADDING_X * 2);
  const height = lines.length * LINE_HEIGHT + PADDING_Y * 2;
  if (node.shape === "diamond") {
    const side = Math.round(Math.max(width, height) * Math.SQRT2 * 0.78);
    return { width: side, height: side };
  }
  if (node.shape === "circle") {
    const side = Math.max(width, height);
    return { width: side, height: side };
  }
  return { width, height };
}
function assignLayers(nodes2, edges) {
  const ids = new Set(nodes2.map((node) => node.id));
  const outgoing = /* @__PURE__ */ new Map();
  for (const edge of edges) {
    if (!ids.has(edge.from) || !ids.has(edge.to)) continue;
    outgoing.set(edge.from, [...outgoing.get(edge.from) ?? [], edge.to]);
  }
  const back = /* @__PURE__ */ new Set();
  const state = /* @__PURE__ */ new Map();
  const walk = (id) => {
    state.set(id, "open");
    for (const next of outgoing.get(id) ?? []) {
      const seen = state.get(next);
      if (seen === "open") {
        for (const edge of edges) if (edge.from === id && edge.to === next) back.add(edge);
        continue;
      }
      if (seen === void 0) walk(next);
    }
    state.set(id, "done");
  };
  for (const node of nodes2) if (!state.has(node.id)) walk(node.id);
  const forward = edges.filter((edge) => !back.has(edge) && ids.has(edge.from) && ids.has(edge.to));
  const layer = new Map(nodes2.map((node) => [node.id, 0]));
  for (let round2 = 0; round2 < nodes2.length; round2 += 1) {
    let moved = false;
    for (const edge of forward) {
      const candidate = (layer.get(edge.from) ?? 0) + 1;
      if (candidate > (layer.get(edge.to) ?? 0)) {
        layer.set(edge.to, candidate);
        moved = true;
      }
    }
    if (!moved) break;
  }
  return layer;
}
function orderLayers(nodes2, edges, layers) {
  const depth = Math.max(...[...layers.values()], 0) + 1;
  const rows = Array.from({ length: depth }, () => []);
  for (const node of nodes2) rows[layers.get(node.id) ?? 0].push(node.id);
  for (let index = 1; index < rows.length; index += 1) {
    const previous = new Map(rows[index - 1].map((id, position) => [id, position]));
    const score = /* @__PURE__ */ new Map();
    for (const id of rows[index]) {
      const parents = edges.filter((edge) => edge.to === id && previous.has(edge.from)).map((edge) => previous.get(edge.from));
      score.set(id, parents.length > 0 ? parents.reduce((a, b) => a + b, 0) / parents.length : Number.MAX_SAFE_INTEGER);
    }
    const original = new Map(rows[index].map((id, position) => [id, position]));
    rows[index] = [...rows[index]].sort(
      (left, right) => score.get(left) - score.get(right) || original.get(left) - original.get(right)
    );
  }
  return rows;
}
var horizontal = (direction) => direction === "LR" || direction === "RL";
function layoutFlowchart(chart) {
  const edges = chart.edges.map(
    (edge) => edge.label ? { ...edge, label: edge.label.replace(/\s*\n\s*/g, " ") } : edge
  );
  const layers = assignLayers(chart.nodes, edges);
  const rows = orderLayers(chart.nodes, edges, layers);
  const sizes = new Map(chart.nodes.map((node) => [node.id, measureNode(node)]));
  const byId = new Map(chart.nodes.map((node) => [node.id, node]));
  const across = horizontal(chart.direction);
  const depthOffsets = [];
  let depthCursor = 0;
  const rowBreadth = rows.map((row) => {
    const total = row.reduce((sum2, id) => {
      const size = sizes.get(id);
      return sum2 + (across ? size.height : size.width);
    }, 0);
    return total + Math.max(0, row.length - 1) * NODE_GAP;
  });
  const widestRow = Math.max(...rowBreadth, 0);
  const gaps = rows.map(() => LAYER_GAP);
  for (const edge of edges) {
    if (!edge.label) continue;
    const layerA = layers.get(edge.from);
    const layerB = layers.get(edge.to);
    if (layerA === void 0 || layerB === void 0 || Math.abs(layerA - layerB) !== 1) continue;
    const g = Math.min(layerA, layerB);
    const { width: labelWidth, height: labelHeight } = measureEdgeLabel(edge.label);
    const need = (across ? labelWidth : labelHeight) + 2 * LABEL_MARGIN;
    gaps[g] = Math.max(gaps[g], need);
  }
  for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
    const row = rows[rowIndex];
    depthOffsets.push(depthCursor);
    const deepest = Math.max(
      ...row.map((id) => {
        const size = sizes.get(id);
        return across ? size.width : size.height;
      }),
      0
    );
    depthCursor += deepest + gaps[rowIndex];
  }
  const totalDepth = Math.max(0, depthCursor - (gaps[rows.length - 1] ?? LAYER_GAP));
  const placed2 = /* @__PURE__ */ new Map();
  rows.forEach((row, rowIndex) => {
    let breadthCursor = (widestRow - rowBreadth[rowIndex]) / 2;
    for (const id of row) {
      const size = sizes.get(id);
      const node = byId.get(id);
      const breadthSpan = across ? size.height : size.width;
      const depthStart = depthOffsets[rowIndex];
      placed2.set(id, {
        ...node,
        layer: rowIndex,
        width: size.width,
        height: size.height,
        x: across ? depthStart : breadthCursor,
        y: across ? breadthCursor : depthStart
      });
      breadthCursor += breadthSpan + NODE_GAP;
    }
  });
  const flip = chart.direction === "BT" || chart.direction === "RL";
  const nodes2 = [...placed2.values()].map(
    (node) => flip ? across ? { ...node, x: totalDepth - node.x - node.width } : { ...node, y: totalDepth - node.y - node.height } : node
  );
  const finals = new Map(nodes2.map((node) => [node.id, node]));
  const spans = (edge) => {
    const from = finals.get(edge.from);
    const to = finals.get(edge.to);
    return !!from && !!to && Math.abs(to.layer - from.layer) > 1;
  };
  const longEdges = edges.filter(spans);
  const laneBand = longEdges.length * LANE_GAP + (longEdges.length > 0 ? LANE_GAP : 0);
  const contentBreadth = across ? widestRow : totalDepth;
  const lanes = new Map(longEdges.map((edge, index) => [edge, contentBreadth + LANE_GAP * (index + 1)]));
  const routed = edges.map(
    (edge) => route(edge, finals.get(edge.from), finals.get(edge.to), across, lanes.get(edge))
  );
  const width = across ? totalDepth : widestRow + laneBand;
  const height = across ? widestRow + laneBand : totalDepth;
  let minX = 0;
  let minY = 0;
  let maxX = width;
  let maxY = height;
  for (const edge of routed) {
    if (!edge.labelAt) continue;
    const halfW = edge.labelAt.width / 2;
    const halfH = edge.labelAt.height / 2;
    minX = Math.min(minX, edge.labelAt.x - halfW);
    minY = Math.min(minY, edge.labelAt.y - halfH);
    maxX = Math.max(maxX, edge.labelAt.x + halfW);
    maxY = Math.max(maxY, edge.labelAt.y + halfH);
  }
  const dx = minX < 0 ? -minX : 0;
  const dy = minY < 0 ? -minY : 0;
  const shiftedNodes = dx > 0 || dy > 0 ? nodes2.map((node) => ({ ...node, x: node.x + dx, y: node.y + dy })) : nodes2;
  const shiftedEdges = dx > 0 || dy > 0 ? routed.map((edge) => ({
    ...edge,
    segments: edge.segments.map((seg) => ({ ...seg, x: seg.x + dx, y: seg.y + dy })),
    arrowAt: edge.arrowAt ? { ...edge.arrowAt, x: edge.arrowAt.x + dx, y: edge.arrowAt.y + dy } : null,
    labelAt: edge.labelAt ? { ...edge.labelAt, x: edge.labelAt.x + dx, y: edge.labelAt.y + dy } : null
  })) : routed;
  return {
    direction: chart.direction,
    nodes: shiftedNodes,
    edges: shiftedEdges,
    width: maxX - minX,
    height: maxY - minY
  };
}
var placeLabel = (edge, x, y) => {
  if (!edge.label) return null;
  const { width, height } = measureEdgeLabel(edge.label);
  return { x, y, width, height };
};
function route(edge, from, to, across, lane) {
  if (!from || !to) return { ...edge, segments: [], arrowAt: null, labelAt: null };
  if (lane !== void 0) return routeThroughLane(edge, from, to, across, lane);
  if (across) {
    const forward2 = to.x >= from.x;
    const startX2 = forward2 ? from.x + from.width : from.x;
    const endX2 = forward2 ? to.x : to.x + to.width;
    const startY2 = from.y + from.height / 2;
    const endY2 = to.y + to.height / 2;
    const midX = (startX2 + endX2) / 2;
    return {
      ...edge,
      segments: [
        span2(Math.min(startX2, midX), startY2, Math.abs(midX - startX2), LINE),
        span2(midX - LINE / 2, Math.min(startY2, endY2), LINE, Math.abs(endY2 - startY2)),
        span2(Math.min(midX, endX2), endY2, Math.abs(endX2 - midX), LINE)
      ],
      arrowAt: edge.arrow ? { x: endX2, y: endY2, direction: forward2 ? "right" : "left" } : null,
      labelAt: placeLabel(edge, midX, (startY2 + endY2) / 2)
    };
  }
  const forward = to.y >= from.y;
  const startY = forward ? from.y + from.height : from.y;
  const endY = forward ? to.y : to.y + to.height;
  const startX = from.x + from.width / 2;
  const endX = to.x + to.width / 2;
  const midY = (startY + endY) / 2;
  return {
    ...edge,
    segments: [
      span2(startX - LINE / 2, Math.min(startY, midY), LINE, Math.abs(midY - startY)),
      span2(Math.min(startX, endX), midY, Math.abs(endX - startX), LINE),
      span2(endX - LINE / 2, Math.min(midY, endY), LINE, Math.abs(endY - midY))
    ],
    arrowAt: edge.arrow ? { x: endX, y: endY, direction: forward ? "down" : "up" } : null,
    labelAt: placeLabel(edge, (startX + endX) / 2, midY)
  };
}
function routeThroughLane(edge, from, to, across, lane) {
  if (across) {
    const startX2 = from.x + from.width;
    const endX2 = to.x;
    const startY2 = from.y + from.height / 2;
    const endY2 = to.y + to.height / 2;
    const outX = startX2 + LANE_GAP / 2;
    const inX = endX2 - LANE_GAP / 2;
    return {
      ...edge,
      segments: [
        span2(startX2, startY2, outX - startX2, LINE),
        span2(outX - LINE / 2, Math.min(startY2, lane), LINE, Math.abs(lane - startY2)),
        span2(Math.min(outX, inX), lane, Math.abs(inX - outX), LINE),
        span2(inX - LINE / 2, Math.min(endY2, lane), LINE, Math.abs(lane - endY2)),
        span2(inX, endY2, endX2 - inX, LINE)
      ],
      arrowAt: edge.arrow ? { x: endX2, y: endY2, direction: "right" } : null,
      labelAt: placeLabel(edge, (outX + inX) / 2, lane)
    };
  }
  const startY = from.y + from.height;
  const endY = to.y;
  const startX = from.x + from.width / 2;
  const endX = to.x + to.width / 2;
  const outY = startY + LANE_GAP / 2;
  const inY = endY - LANE_GAP / 2;
  return {
    ...edge,
    segments: [
      span2(startX - LINE / 2, startY, LINE, outY - startY),
      span2(Math.min(startX, lane), outY, Math.abs(lane - startX), LINE),
      span2(lane - LINE / 2, Math.min(outY, inY), LINE, Math.abs(inY - outY)),
      span2(Math.min(lane, endX), inY, Math.abs(endX - lane), LINE),
      span2(endX - LINE / 2, inY, LINE, endY - inY)
    ],
    arrowAt: edge.arrow ? { x: endX, y: endY, direction: "down" } : null,
    labelAt: placeLabel(edge, lane, (outY + inY) / 2)
  };
}
var span2 = (x, y, width, height) => ({
  x,
  y,
  width: Math.max(width, LINE),
  height: Math.max(height, LINE)
});
var SEQ_ROW = 44;
var SEQ_HEADER = 40;
var SEQ_GAP = 40;
var SEQ_MIN_COLUMN = 96;
function layoutSequence(participants, eventCount) {
  const columns = [];
  let cursor = 0;
  for (const participant of participants) {
    const width = Math.max(SEQ_MIN_COLUMN, Math.ceil(textWidth(participant.label, NODE_FONT)) + PADDING_X * 2);
    columns.push({ ...participant, width, centerX: cursor + width / 2 });
    cursor += width + SEQ_GAP;
  }
  const rows = Array.from({ length: eventCount }, (_, index) => ({
    y: SEQ_HEADER + index * SEQ_ROW,
    height: SEQ_ROW
  }));
  return {
    columns,
    rows,
    headerHeight: SEQ_HEADER,
    width: Math.max(0, cursor - SEQ_GAP),
    height: SEQ_HEADER + eventCount * SEQ_ROW + 12
  };
}

// shared/diagram/sequence.ts
var HEADER2 = /^\s*sequenceDiagram\s*$/i;
var PARTICIPANT = /^(participant|actor)\s+([\w.-]+)(?:\s+as\s+(.+))?$/i;
var NOTE = /^note\s+(?:(over)\s+([\w.,\s-]+)|(?:left|right)\s+of\s+([\w.-]+))\s*:\s*(.*)$/i;
var ARROWS = [
  { token: "--)", style: "dashed", arrow: "async" },
  { token: "-->>", style: "dashed", arrow: "filled" },
  { token: "--x", style: "dashed", arrow: "open" },
  { token: "-->", style: "dashed", arrow: "none" },
  { token: "->>", style: "solid", arrow: "filled" },
  { token: "-)", style: "solid", arrow: "async" },
  { token: "-x", style: "solid", arrow: "open" },
  { token: "->", style: "solid", arrow: "none" }
];
var BLOCK = /^(loop|alt|else|opt|par|and|critical|rect|break|end|activate|deactivate|autonumber)\b/i;
function parseSequence(source) {
  const lines = source.split("\n");
  if (!lines.some((line) => HEADER2.test(line))) return null;
  const participants = /* @__PURE__ */ new Map();
  const events = [];
  const skipped = [];
  let started = false;
  const mention = (id) => {
    if (!participants.has(id)) participants.set(id, { id, label: id, actor: false });
  };
  for (const original of lines) {
    const line = original.replace(/%%.*$/, "").trim();
    if (line.length === 0) continue;
    if (HEADER2.test(line)) {
      started = true;
      continue;
    }
    if (!started) continue;
    const declared = PARTICIPANT.exec(line);
    if (declared) {
      participants.set(declared[2], {
        id: declared[2],
        label: (declared[3] ?? declared[2]).trim(),
        actor: declared[1].toLowerCase() === "actor"
      });
      continue;
    }
    const note = NOTE.exec(line);
    if (note) {
      const over = (note[2] ?? note[3] ?? "").split(",").map((name2) => name2.trim()).filter((name2) => name2.length > 0);
      for (const name2 of over) mention(name2);
      events.push({ kind: "note", over, text: note[4].trim() });
      continue;
    }
    if (BLOCK.test(line)) {
      skipped.push(original.trim());
      continue;
    }
    const colon = line.indexOf(":");
    const head = colon >= 0 ? line.slice(0, colon) : line;
    const arrow = ARROWS.find((candidate) => head.includes(candidate.token));
    if (!arrow || colon < 0) {
      skipped.push(original.trim());
      continue;
    }
    const at2 = head.indexOf(arrow.token);
    const from = head.slice(0, at2).trim();
    const to = head.slice(at2 + arrow.token.length).trim();
    if (!/^[\w.-]+$/.test(from) || !/^[\w.-]+$/.test(to)) {
      skipped.push(original.trim());
      continue;
    }
    mention(from);
    mention(to);
    events.push({
      kind: "message",
      from,
      to,
      text: line.slice(colon + 1).trim(),
      style: arrow.style,
      arrow: arrow.arrow
    });
  }
  return { participants: [...participants.values()], events, skipped };
}

// shared/diagram/zoom.ts
var ZOOM_MIN = 0.25;
var ZOOM_MAX = 4;
var ZOOM_STEP = 1.25;
function clampZoom2(zoom) {
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom));
}
function snap(zoom) {
  return Math.round(zoom * 1e6) / 1e6;
}
function zoomIn(zoom) {
  return clampZoom2(snap(zoom * ZOOM_STEP));
}
function zoomOut(zoom) {
  return clampZoom2(snap(zoom / ZOOM_STEP));
}
function fitRowZoom(rowScale, naturalWidth, available) {
  if (!(rowScale > 0) || !(naturalWidth > 0) || !(available > 0)) return 1;
  return Math.min(1, snap(available / (naturalWidth * rowScale)));
}

// client/components/diagram.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var ARROW = 4;
var MIN_MEASURABLE = 120;
function parseDiagram(source) {
  const flow = parseFlowchart(source);
  if (flow && flow.nodes.length > 0) {
    return { kind: "flow", layout: layoutFlowchart(flow), skipped: flow.skipped };
  }
  const sequence = parseSequence(source);
  if (sequence && sequence.participants.length > 0) {
    const box = layoutSequence(sequence.participants, sequence.events.length);
    return { kind: "sequence", diagram: sequence, size: { width: box.width, height: box.height } };
  }
  return { kind: "unsupported" };
}
function naturalSize(parsed) {
  return parsed.kind === "flow" ? { width: parsed.layout.width, height: parsed.layout.height } : parsed.size;
}
function Diagram({ props }) {
  const { theme, compact } = useUiRuntime();
  const source = text(props.mermaid);
  const details2 = (0, import_react16.useMemo)(() => parseDetails(props.details) ?? [], [props.details]);
  const parsed = (0, import_react16.useMemo)(() => parseDiagram(source), [source]);
  const [selectedDetail, setSelectedDetail] = (0, import_react16.useState)(null);
  const [showCode, setShowCode] = (0, import_react16.useState)(false);
  const [popped, setPopped] = (0, import_react16.useState)(false);
  const [available, setAvailable] = (0, import_react16.useState)(0);
  const [zoom, setZoom] = (0, import_react16.useState)(1);
  if (parsed.kind === "unsupported") {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 10
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12 }, children: source })
      }
    );
  }
  const natural = naturalSize(parsed);
  const baseScale = available > MIN_MEASURABLE ? Math.min(1.15, Math.max(0.55, available / natural.width)) : 1;
  const fitZoom = fitRowZoom(baseScale, natural.width, available);
  const scale = baseScale * zoom;
  const box = {
    width: Math.max(1, Math.floor(natural.width * scale)),
    height: Math.max(1, Math.floor(natural.height * scale))
  };
  const onLayout = (e) => {
    const w = Math.round(e.nativeEvent.layout.width);
    if (w >= MIN_MEASURABLE && w !== available) setAvailable(w);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(View, { style: { gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        Pressable,
        {
          accessibilityRole: "button",
          onPress: () => setZoom(zoomOut),
          style: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: "\u2212" })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        Pressable,
        {
          accessibilityRole: "button",
          onPress: () => setZoom(fitZoom),
          style: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: [
            Math.round(zoom * 100),
            "%"
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        Pressable,
        {
          accessibilityRole: "button",
          onPress: () => setZoom(zoomIn),
          style: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: "+" })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        Pressable,
        {
          accessibilityRole: "button",
          onPress: () => setShowCode((s) => !s),
          style: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: showCode ? "Diagram" : "Mermaid" })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        Pressable,
        {
          accessibilityRole: "button",
          onPress: () => setPopped(true),
          style: {
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon2, { name: "Maximize2", size: 12, color: theme.colors.foregroundMuted })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(View, { onLayout, style: { alignSelf: "stretch", height: 0 } }),
    showCode ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 10
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12 }, children: source })
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: !compact, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(View, { style: box, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      View,
      {
        style: {
          width: natural.width,
          height: natural.height,
          transform: [{ scale }],
          transformOrigin: "top left"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          Drawing,
          {
            parsed,
            theme,
            details: details2,
            selectedKey: selectedDetail?.key ?? null,
            onSelectDetail: (detail) => setSelectedDetail((prev) => prev?.key === detail.key ? null : detail)
          }
        )
      }
    ) }) }),
    selectedDetail !== null ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 10,
          gap: 6
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Text, { style: { color: theme.colors.accent, fontSize: 12, fontWeight: "600" }, children: selectedDetail.key }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Pressable, { onPress: () => setSelectedDetail(null), children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon2, { name: "X", size: 13, color: theme.colors.foregroundMuted }) })
          ] }),
          selectedDetail.parts.map(
            (part, idx) => typeof part === "string" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(MarkdownText, { text: part, theme, compact }, idx) : isNode2(part) ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(RenderNode, { node: part }, idx) : null
          )
        ]
      }
    ) : null,
    popped ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      Modal,
      {
        title: "Diagram",
        icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon2, { name: "Workflow", size: 16, color: theme.colors.foregroundMuted }),
        open: popped,
        onOpenChange: setPopped,
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Modal.Content, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ScrollView, { horizontal: true, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          Drawing,
          {
            parsed,
            theme,
            details: details2,
            selectedKey: selectedDetail?.key ?? null,
            onSelectDetail: (detail) => setSelectedDetail((prev) => prev?.key === detail.key ? null : detail)
          }
        ) }) })
      }
    ) : null
  ] });
}
function Drawing({
  parsed,
  theme,
  details: details2,
  selectedKey,
  onSelectDetail
}) {
  if (parsed.kind === "flow") {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(View, { style: { width: parsed.layout.width, height: parsed.layout.height, paddingBottom: 4 }, children: [
      parsed.layout.edges.map((edge, index) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(EdgeView, { edge, theme }, index)),
      parsed.layout.nodes.map((node) => {
        const detail = detailFor(details2, node.id, node.label);
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          NodeView,
          {
            node,
            theme,
            hasDetail: detail !== null,
            selected: detail !== null && selectedKey === detail.key,
            onPress: () => {
              if (detail) onSelectDetail(detail);
            }
          },
          node.id
        );
      })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(SequenceView, { diagram: parsed.diagram, size: parsed.size, theme });
}
function radiusFor(shape, node) {
  if (shape === "circle") return node.width / 2;
  if (shape === "stadium") return node.height / 2;
  if (shape === "round") return 12;
  return 6;
}
function NodeView({
  node,
  theme,
  hasDetail,
  selected,
  onPress
}) {
  const borderColor = selected ? theme.colors.accent : hasDetail ? theme.colors.accent : theme.colors.border;
  const content2 = /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
    View,
    {
      style: {
        position: "absolute",
        left: node.x,
        top: node.y,
        width: node.width,
        height: node.height,
        borderRadius: radiusFor(node.shape, node),
        borderWidth: selected || hasDetail ? 1.5 : 1,
        borderColor,
        backgroundColor: theme.colors.surface2,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 8
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        Text,
        {
          numberOfLines: 2,
          style: {
            color: theme.colors.foreground,
            fontSize: 12,
            fontWeight: hasDetail ? "600" : "400",
            textAlign: "center"
          },
          children: node.label
        }
      )
    }
  );
  return hasDetail ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Pressable, { accessibilityRole: "button", onPress, children: content2 }) : content2;
}
function EdgeView({ edge, theme }) {
  const color = theme.colors.foregroundMuted;
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
    edge.segments.map((seg, i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      View,
      {
        style: {
          position: "absolute",
          left: seg.x,
          top: seg.y,
          width: seg.width,
          height: seg.height,
          backgroundColor: color
        }
      },
      i
    )),
    edge.arrowAt ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      View,
      {
        style: {
          position: "absolute",
          left: edge.arrowAt.x - ARROW,
          top: edge.arrowAt.y - ARROW,
          width: ARROW * 2,
          height: ARROW * 2,
          borderRadius: ARROW,
          backgroundColor: color
        }
      }
    ) : null,
    edge.label && edge.labelAt ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      View,
      {
        style: {
          position: "absolute",
          left: edge.labelAt.x - edge.labelAt.width / 2,
          top: edge.labelAt.y - edge.labelAt.height / 2,
          width: edge.labelAt.width,
          height: edge.labelAt.height,
          alignItems: "center",
          justifyContent: "center"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          Text,
          {
            numberOfLines: 1,
            style: {
              color: theme.colors.foregroundMuted,
              backgroundColor: theme.colors.surface1,
              fontSize: EDGE_LABEL_FONT,
              paddingHorizontal: 4
            },
            children: edge.label
          }
        )
      }
    ) : null
  ] });
}
function SequenceView({
  diagram,
  size,
  theme
}) {
  const box = layoutSequence(diagram.participants, diagram.events.length);
  const centerById = new Map(box.columns.map((col) => [col.id, col.centerX]));
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(View, { style: { width: size.width, height: size.height }, children: [
    box.columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_react16.default.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        View,
        {
          style: {
            position: "absolute",
            left: col.centerX - 1,
            top: box.headerHeight,
            width: 1.5,
            height: size.height - box.headerHeight,
            backgroundColor: theme.colors.border
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        View,
        {
          style: {
            position: "absolute",
            left: col.centerX - col.width / 2,
            top: 4,
            width: col.width,
            height: box.headerHeight - 8,
            borderRadius: 6,
            borderWidth: 1,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface2,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 6
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Text, { numberOfLines: 1, style: { color: theme.colors.foreground, fontSize: 12, fontWeight: "600" }, children: col.label })
        }
      )
    ] }, col.id)),
    diagram.events.map((ev, idx) => {
      const row = box.rows[idx];
      const y = (row?.y ?? box.headerHeight) + 20;
      if (ev.kind === "note") {
        const firstId = ev.over[0] ?? "";
        const cx = centerById.get(firstId) ?? 60;
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          View,
          {
            style: {
              position: "absolute",
              left: Math.max(0, cx - 60),
              top: y - 12,
              width: 120,
              padding: 4,
              borderRadius: 4,
              backgroundColor: theme.colors.surface2,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.border
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11, textAlign: "center" }, children: ev.text })
          },
          idx
        );
      }
      const x1 = centerById.get(ev.from) ?? 0;
      const x2 = centerById.get(ev.to) ?? 0;
      const left = Math.min(x1, x2);
      const width = Math.max(20, Math.abs(x2 - x1));
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(View, { style: { position: "absolute", left, top: y - 14, width }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          Text,
          {
            numberOfLines: 1,
            style: { color: theme.colors.foreground, fontSize: 11, textAlign: "center", marginBottom: 2 },
            children: ev.text
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(View, { style: { height: 1.5, backgroundColor: theme.colors.accent } })
      ] }, idx);
    })
  ] });
}

// client/components/inputs.tsx
var import_react17 = __toESM(require("react"), 1);

// shared/logic/choose-logic.ts
function field2(value) {
  const shown = text(value).trim();
  return shown === "" ? null : shown;
}
function cardOptions(options) {
  if (!Array.isArray(options)) return null;
  return list(options).flatMap((item) => {
    if (isScalar(item)) {
      if (item === null) return [];
      return [{ value: item, title: String(item), detail: null, image: null, icon: null }];
    }
    if (!isObject(item)) return [];
    const entry = item;
    const title = field2(entry.title);
    const value = Object.hasOwn(entry, "value") && isScalar(entry.value) && entry.value !== null ? entry.value : title;
    if (value === null) return [];
    return [
      {
        value,
        title: title ?? String(value),
        detail: field2(entry.detail),
        image: field2(entry.image),
        icon: field2(entry.icon)
      }
    ];
  });
}
function togglePick(picked, option, options) {
  if (picked.includes(option)) return picked.filter((value) => value !== option);
  return [
    ...options.filter((candidate, index) => (candidate === option || picked.includes(candidate)) && options.indexOf(candidate) === index),
    ...picked.filter((value) => !options.includes(value))
  ];
}
function boundedTogglePick(picked, option, options, max) {
  if (picked.includes(option)) return togglePick(picked, option, options);
  if (max !== null && max >= 1 && picked.length >= max) return [...picked];
  return togglePick(picked, option, options);
}
function swatchColors(colors, isColor) {
  if (!Array.isArray(colors)) return null;
  const valid = [];
  const invalid = [];
  for (const item of list(colors)) {
    const entry = isObject(item) ? item : { value: item };
    if (entry.value === void 0 || entry.value === null) continue;
    const value = typeof entry.value === "string" ? entry.value.trim() : "";
    if (value !== "" && isColor(value)) valid.push({ value, name: field2(entry.name) });
    else invalid.push(text(entry.value) || JSON.stringify(entry.value));
  }
  return { colors: valid, invalid };
}
function sameColor(a, b) {
  return typeof a === "string" && a.trim().toLowerCase() === b.toLowerCase();
}
function columnLabel(key) {
  return key.charAt(0).toUpperCase() + key.slice(1);
}
function inferType(key, rows) {
  for (const row of rows) {
    const cell = Object.hasOwn(row, key) ? row[key] : null;
    if (typeof cell === "number") return "number";
    if (typeof cell === "boolean") return "boolean";
    if (cell !== null) return "text";
  }
  return "text";
}
function tableColumns(columns, rows) {
  const seen = /* @__PURE__ */ new Set();
  return list(columns).flatMap((item) => {
    const entry = isObject(item) ? item : { key: item };
    const key = typeof entry.key === "string" || typeof entry.key === "number" ? String(entry.key).trim() : "";
    if (key === "" || seen.has(key)) return [];
    seen.add(key);
    const type = entry.type === "text" || entry.type === "number" || entry.type === "boolean" ? entry.type : inferType(key, rows);
    return [{ key, label: field2(entry.label) ?? columnLabel(key), type }];
  });
}
function tableRows(value) {
  if (value === null) return [];
  if (!Array.isArray(value)) return null;
  const rows = list(value);
  return rows.every(isObject) ? rows : null;
}
function blankRow(columns) {
  return Object.fromEntries(columns.map((column) => [column.key, column.type === "boolean" ? false : column.type === "number" ? null : ""]));
}
function setCell(rows, index, key, value) {
  return rows.map((row, position) => position === index ? { ...row, [key]: value } : row);
}
function parseNumberInput(input) {
  const compact = input.trim().replace(/[\s\u00a0\u202f']/g, "");
  if (compact === "") return null;
  const normalized = compact.includes(".") ? compact.replace(/,/g, "") : /^-?\d{1,3}(,\d{3})+$/.test(compact) && !/^-?0,/.test(compact) ? (
    // 1,234 is grouping; 3,5 or 0,250 is a decimal comma.
    compact.replace(/,/g, "")
  ) : compact.replace(",", ".");
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(normalized) || normalized.endsWith(".")) return void 0;
  const number = Number(normalized);
  return Number.isFinite(number) ? number : void 0;
}
function followUpPrompts(prompts) {
  const out = [];
  for (const item of list(prompts)) {
    if (typeof item !== "string" && typeof item !== "number") continue;
    const prompt = String(item).trim();
    if (prompt !== "" && !out.includes(prompt)) out.push(prompt);
  }
  return out;
}

// shared/logic/tableLayout.ts
function computeFixedColumnWidths(columnCount, minColWidth, containerWidth, trailingWidth = 0) {
  if (columnCount <= 0) return [];
  const desired = Array.from({ length: columnCount }, () => minColWidth);
  return expandWidthsToContainer(desired, containerWidth, trailingWidth);
}
function expandWidthsToContainer(desired, containerWidth, trailingWidth) {
  const result = [...desired];
  if (result.length === 0) return result;
  const usable = containerWidth > 2 ? Math.floor(containerWidth) - 1 - trailingWidth : 0;
  const totalDesired = result.reduce((sum2, w) => sum2 + w, 0);
  if (usable <= totalDesired || totalDesired <= 0) return result;
  const extra = usable - totalDesired;
  let distributed = 0;
  for (let i = 0; i < result.length; i++) {
    const share = i === result.length - 1 ? extra - distributed : Math.floor(extra * result[i] / totalDesired);
    result[i] += share;
    distributed += share;
  }
  return result;
}

// shared/logic/button-state.ts
function buttonSendState(actions, answer2, superseded = false) {
  const sends = actions.flatMap((action) => action.type === "send" ? [action.text] : []);
  if (sends.length === 0) return "open";
  if (answer2 !== null && sends.includes(answer2)) return "chosen";
  if (answer2 !== null || superseded) return "locked";
  return "open";
}

// shared/logic/answer.ts
var DISMISSED_ANSWER = "\0dismissed";
async function answerThenDeliver(previous, text4, setAnswer, deliver) {
  setAnswer(text4);
  try {
    await deliver();
  } catch (cause) {
    setAnswer(previous);
    throw cause;
  }
}

// client/components/inputs.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function FieldLabel({ label: label5, value }) {
  const { theme } = useUiRuntime();
  if (!label5 && !value) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
    label5 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "500" }, children: label5 }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, {}),
    value !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12, fontFamily: "monospace" }, children: value }) : null
  ] });
}
function Slider({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "Slider expects a $state binding" });
  const min = finiteNumber(props.min) ?? 0;
  const max = Math.max(min, finiteNumber(props.max) ?? 100);
  const step = Math.max(1e-4, finiteNumber(props.step) ?? 1);
  const label5 = optionalText(props.label);
  const current = Math.min(max, Math.max(min, finiteNumber(binding.value) ?? min));
  const span3 = Math.max(1e-4, max - min);
  const pct = Math.min(100, Math.max(0, (current - min) / span3 * 100));
  const range = stepRange(min, max, step);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const raw = min + t * span3;
    const snapped = Math.round((raw - min) / step) * step + min;
    return Math.min(max, Math.max(min, Number(snapped.toFixed(6))));
  });
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5, value: formatNumber(current) }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Pressable,
        {
          accessibilityRole: "button",
          onPress: () => setValue(binding.name, stepBy(current, -1, range)),
          style: {
            width: 26,
            height: 26,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            alignItems: "center",
            justifyContent: "center"
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 14 }, children: "\u2212" })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Pressable,
        {
          style: {
            flex: 1,
            height: 10,
            borderRadius: 5,
            backgroundColor: theme.colors.surface2,
            overflow: "hidden"
          },
          onPress: (e) => {
            const locX = e.nativeEvent.locationX;
            if (typeof locX === "number" && locX >= 0) {
              const ratio = Math.min(1, Math.max(0, locX / 200));
              const next = Math.round((min + ratio * span3 - min) / step) * step + min;
              setValue(binding.name, Math.min(max, Math.max(min, Number(next.toFixed(6)))));
            }
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            View,
            {
              style: {
                width: `${pct}%`,
                height: "100%",
                backgroundColor: theme.colors.accent,
                borderRadius: 5
              }
            }
          )
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Pressable,
        {
          accessibilityRole: "button",
          onPress: () => setValue(binding.name, stepBy(current, 1, range)),
          style: {
            width: 26,
            height: 26,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            alignItems: "center",
            justifyContent: "center"
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 14 }, children: "+" })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, { style: { flexDirection: "row", justifyContent: "space-between" }, children: ticks.map((val, idx) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Pressable, { onPress: () => setValue(binding.name, val), children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 10.5 }, children: formatNumber(val) }) }, idx)) })
  ] });
}
function Stepper({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "Stepper expects a $state binding" });
  const range = stepRange(props.min, props.max, props.step);
  const current = stepperValue(binding.value, range);
  const label5 = optionalText(props.label);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
    label5 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "500", flex: 1 }, children: label5 }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Pressable,
        {
          accessibilityRole: "button",
          onPress: () => setValue(binding.name, stepBy(current, -1, range)),
          style: {
            width: 28,
            height: 28,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            alignItems: "center",
            justifyContent: "center"
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 15 }, children: "\u2212" })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Text,
        {
          style: {
            minWidth: 36,
            textAlign: "center",
            color: theme.colors.foreground,
            fontSize: 13.5,
            fontWeight: "600",
            fontFamily: "monospace"
          },
          children: formatNumber(current)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Pressable,
        {
          accessibilityRole: "button",
          onPress: () => setValue(binding.name, stepBy(current, 1, range)),
          style: {
            width: 28,
            height: 28,
            borderRadius: 6,
            backgroundColor: theme.colors.surface2,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            alignItems: "center",
            justifyContent: "center"
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 15 }, children: "+" })
        }
      )
    ] })
  ] });
}
function Toggle({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "Toggle expects a $state binding" });
  const checked = Boolean(binding.value);
  const label5 = text(props.label);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    Pressable,
    {
      accessibilityRole: "switch",
      onPress: () => setValue(binding.name, !checked),
      style: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        paddingVertical: 4
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, flex: 1 }, children: label5 }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          View,
          {
            style: {
              width: 40,
              height: 22,
              borderRadius: 11,
              backgroundColor: checked ? theme.colors.accent : theme.colors.surface2,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: checked ? theme.colors.accent : theme.colors.border,
              padding: 2,
              justifyContent: "center",
              alignItems: checked ? "flex-end" : "flex-start"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              View,
              {
                style: {
                  width: 16,
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: checked ? theme.colors.accentForeground : theme.colors.foregroundMuted
                }
              }
            )
          }
        )
      ]
    }
  );
}
function Choice({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "Choice expects a $state binding" });
  const options = list(props.options).filter(isScalar);
  const label5 = optionalText(props.label);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5 }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      View,
      {
        style: {
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 6,
          backgroundColor: theme.colors.surface2,
          padding: 4,
          borderRadius: 8
        },
        children: options.map((opt, idx) => {
          const active = binding.value === opt;
          return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            Pressable,
            {
              accessibilityRole: "button",
              onPress: () => setValue(binding.name, opt),
              style: {
                flex: 1,
                minWidth: 72,
                paddingHorizontal: 10,
                paddingVertical: 6,
                borderRadius: 6,
                backgroundColor: active ? theme.colors.accent : "transparent",
                alignItems: "center"
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                Text,
                {
                  style: {
                    color: active ? theme.colors.accentForeground : theme.colors.foreground,
                    fontSize: 12.5,
                    fontWeight: active ? "600" : "400"
                  },
                  children: itemText(opt)
                }
              )
            },
            idx
          );
        })
      }
    )
  ] });
}
function Radio({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "Radio expects a $state binding" });
  const options = radioOptions(props.options);
  const label5 = optionalText(props.label);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5 }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, { style: { gap: 6 }, children: options.map((opt, idx) => {
      const active = binding.value === opt.value;
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
        Pressable,
        {
          accessibilityRole: "radio",
          onPress: () => setValue(binding.name, opt.value),
          style: {
            flexDirection: "row",
            alignItems: "flex-start",
            gap: 10,
            padding: 10,
            borderRadius: 8,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface2
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              View,
              {
                style: {
                  width: 16,
                  height: 16,
                  borderRadius: 8,
                  borderWidth: 1.5,
                  borderColor: active ? theme.colors.accent : theme.colors.foregroundMuted,
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: 2
                },
                children: active ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                  View,
                  {
                    style: {
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: theme.colors.accent
                    }
                  }
                ) : null
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flex: 1, gap: 2 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "500" }, children: itemText(opt.value) }),
              opt.detail ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(InlineMarkdown, { text: opt.detail, theme }) }) : null
            ] })
          ]
        },
        idx
      );
    }) })
  ] });
}
function Select({ props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Choice, { props });
}
function Checklist({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "Checklist expects a $state binding" });
  const picked = Array.isArray(binding.value) ? binding.value : [];
  const options = checklistOptions(props.options);
  if (!options) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "Checklist expects a list of options" });
  const label5 = optionalText(props.label);
  const maxNumber = finiteNumber(props.max);
  const max = maxNumber === null ? null : Math.max(1, Math.round(maxNumber));
  const need = checklistNeed(props, options.length);
  const atLimit = max !== null && picked.length >= max;
  const optionValues = options.map((option) => option.value);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5 }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      View,
      {
        style: {
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          borderRadius: 10,
          backgroundColor: theme.colors.surface1,
          overflow: "hidden"
        },
        children: options.map((opt, idx) => {
          const checked = picked.includes(opt.value);
          const full = atLimit && !checked;
          const unavailable = opt.disabled || full;
          const iconName = opt.icon ? resolveIconName(opt.icon) ?? opt.icon : null;
          return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            Pressable,
            {
              accessibilityRole: "checkbox",
              accessibilityState: { checked, disabled: unavailable },
              accessibilityLabel: opt.label,
              disabled: unavailable,
              onPress: () => setValue(binding.name, boundedTogglePick(picked, opt.value, optionValues, max)),
              style: {
                flexDirection: "row",
                alignItems: "flex-start",
                gap: 10,
                paddingHorizontal: 12,
                paddingVertical: 10,
                borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
                borderTopColor: theme.colors.border,
                borderLeftWidth: 3,
                borderLeftColor: checked ? theme.colors.accent : "transparent",
                backgroundColor: checked ? theme.colors.surface2 : "transparent",
                opacity: opt.disabled ? 0.55 : full ? 0.62 : 1
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, { style: { paddingTop: 2 }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(CheckBox, { checked }) }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flex: 1, gap: 3 }, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" }, children: [
                    iconName ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon2, { name: iconName, size: 14, color: theme.colors.accent }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: checked ? "600" : "500" }, children: opt.label }),
                    opt.recommended ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                      View,
                      {
                        style: {
                          paddingHorizontal: 6,
                          paddingVertical: 1,
                          borderRadius: 999,
                          backgroundColor: theme.colors.surface2,
                          borderWidth: StyleSheet.hairlineWidth,
                          borderColor: theme.colors.border
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.accent, fontSize: 10.5, fontWeight: "600" }, children: "Recommended" })
                      }
                    ) : null,
                    opt.meta ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                      Text,
                      {
                        style: {
                          marginLeft: "auto",
                          color: theme.colors.foregroundMuted,
                          fontSize: 11,
                          fontFamily: "monospace"
                        },
                        children: opt.meta
                      }
                    ) : null
                  ] }),
                  opt.detail ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(InlineMarkdown, { text: opt.detail, theme }) }) : null,
                  opt.disabled && opt.reason ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.statusWarning, fontSize: 11.5 }, children: opt.reason }) : null
                ] })
              ]
            },
            idx
          );
        })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: [
        picked.length,
        " selected",
        max !== null ? ` / ${max}` : "",
        need > picked.length ? ` \xB7 need ${need - picked.length} more` : "",
        atLimit ? " \xB7 limit reached" : ""
      ] }),
      picked.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Pressable, { accessibilityRole: "button", onPress: () => setValue(binding.name, []), children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.accent, fontSize: 11.5 }, children: "Clear" }) }) : null
    ] })
  ] });
}
function ListEditor({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  const [draft4, setDraft] = (0, import_react17.useState)("");
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "ListEditor expects a $state binding" });
  const items = Array.isArray(binding.value) ? binding.value : [];
  const label5 = optionalText(props.label);
  const placeholder = optionalText(props.placeholder) ?? "Add item\u2026";
  const add = () => {
    const next = addItem(items, draft4);
    if (next) {
      setValue(binding.name, next);
      setDraft("");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5 }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, { style: { gap: 4 }, children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      View,
      {
        style: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 10,
          paddingVertical: 6,
          borderRadius: 6,
          backgroundColor: theme.colors.surface2
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5 }, children: itemText(item) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            Pressable,
            {
              onPress: () => setValue(binding.name, items.filter((_, i) => i !== idx)),
              children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon2, { name: "X", size: 13, color: theme.colors.foregroundMuted })
            }
          )
        ]
      },
      idx
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flexDirection: "row", gap: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        TextInput,
        {
          value: draft4,
          onChangeText: setDraft,
          placeholder,
          placeholderTextColor: theme.colors.foregroundMuted,
          onSubmitEditing: add,
          style: {
            flex: 1,
            borderRadius: 6,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface2,
            color: theme.colors.foreground,
            paddingHorizontal: 10,
            paddingVertical: 6,
            fontSize: 13
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Pressable,
        {
          onPress: add,
          style: {
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 6,
            backgroundColor: theme.colors.accent,
            justifyContent: "center"
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.accentForeground, fontSize: 12.5, fontWeight: "600" }, children: "Add" })
        }
      )
    ] })
  ] });
}
function Input({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "Input expects a $state binding" });
  const label5 = optionalText(props.label);
  const placeholder = optionalText(props.placeholder) ?? "";
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 5 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5 }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      TextInput,
      {
        value: text(binding.value),
        onChangeText: (next) => setValue(binding.name, next),
        placeholder,
        placeholderTextColor: theme.colors.foregroundMuted,
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          color: theme.colors.foreground,
          paddingHorizontal: 10,
          paddingVertical: 8,
          fontSize: 13
        }
      }
    )
  ] });
}
function TextArea({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "TextArea expects a $state binding" });
  const label5 = optionalText(props.label);
  const placeholder = optionalText(props.placeholder) ?? "";
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 5 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5 }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      TextInput,
      {
        multiline: true,
        numberOfLines: 3,
        value: text(binding.value),
        onChangeText: (next) => setValue(binding.name, next),
        placeholder,
        placeholderTextColor: theme.colors.foregroundMuted,
        style: {
          minHeight: 72,
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          color: theme.colors.foreground,
          paddingHorizontal: 10,
          paddingVertical: 8,
          fontSize: 13,
          textAlignVertical: "top"
        }
      }
    )
  ] });
}
function DateInput({ props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Input, { props: { ...props, placeholder: "YYYY-MM-DD" } });
}
function Rating({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "Rating expects a $state binding" });
  const max = Math.max(1, Math.min(10, Math.round(finiteNumber(props.max) ?? 5)));
  const current = Math.round(finiteNumber(binding.value) ?? 0);
  const label5 = optionalText(props.label);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5, value: current > 0 ? `${current}/${max}` : void 0 }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, { style: { flexDirection: "row", gap: 6 }, children: Array.from({ length: max }, (_, idx) => {
      const star = idx + 1;
      const active = star <= current;
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Pressable,
        {
          onPress: () => setValue(binding.name, star === current ? 0 : star),
          accessibilityLabel: `${star} of ${max}`,
          style: { padding: 3 },
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon2, { name: "Star", size: 18, color: active ? theme.colors.accent : theme.colors.foregroundMuted })
        },
        star
      );
    }) })
  ] });
}
function OptionCards({ props }) {
  const { theme, compact, setValue } = useUiRuntime();
  const feedback = useItemFeedback(`options:${propsKey(props.options)}`, { comments: props.comments === true, editable: false });
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "OptionCards expects a $state binding" });
  const options = cardOptions(props.options);
  if (!options) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "OptionCards expects a list of options" });
  const label5 = optionalText(props.label);
  const isMulti = Array.isArray(binding.value);
  const pickedList = isMulti ? binding.value : [];
  const allValues = options.map((o) => o.value);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5 }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, { style: { flexDirection: compact ? "column" : "row", flexWrap: "wrap", gap: 8 }, children: options.map((opt, idx) => {
      const selected = isMulti ? pickedList.includes(opt.value) : binding.value === opt.value;
      const iconName = opt.icon ? resolveIconName(opt.icon) ?? opt.icon : null;
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
        View,
        {
          style: {
            flex: compact ? void 0 : 1,
            minWidth: 150,
            borderRadius: 10,
            borderWidth: selected ? 1.5 : StyleSheet.hairlineWidth,
            borderColor: selected ? theme.colors.foregroundMuted : theme.colors.border,
            backgroundColor: theme.colors.surface2,
            padding: 10,
            gap: 6
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
              Pressable,
              {
                accessibilityRole: isMulti ? "checkbox" : "radio",
                accessibilityState: { checked: selected },
                onPress: () => {
                  if (isMulti) {
                    setValue(binding.name, togglePick(pickedList, opt.value, allValues));
                  } else {
                    setValue(binding.name, opt.value);
                  }
                },
                style: { gap: 6 },
                children: [
                  opt.image ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(LoadedImageView, { src: opt.image, alt: opt.title, height: 100, zoomable: false }) : null,
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 6 }, children: [
                    iconName ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon2, { name: iconName, size: 15, color: theme.colors.accent }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600", flex: 1 }, children: opt.title })
                  ] }),
                  opt.detail ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(InlineMarkdown, { text: opt.detail, theme }) }) : null
                ]
              }
            ),
            feedback.controls(idx, `option "${opt.title}"`, {})
          ]
        },
        idx
      );
    }) })
  ] });
}
function Swatches({ props }) {
  const { theme, setValue } = useUiRuntime();
  const binding = isBinding(props.value) ? props.value : null;
  const parsed = swatchColors(props.colors, (c) => /^#([0-9a-f]{3,8})$|^(rgb|hsl|oklch|[a-z]+)$/i.test(c));
  if (!parsed) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "Swatches expects a list of colors" });
  const label5 = optionalText(props.label);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5 }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 8 }, children: parsed.colors.map((swatch, idx) => {
      const active = binding ? sameColor(binding.value, swatch.value) : false;
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
        Pressable,
        {
          onPress: () => {
            if (binding) setValue(binding.name, swatch.value);
          },
          style: {
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            paddingHorizontal: 8,
            paddingVertical: 5,
            borderRadius: 8,
            borderWidth: active ? 1.5 : StyleSheet.hairlineWidth,
            borderColor: active ? theme.colors.foregroundMuted : theme.colors.border,
            backgroundColor: theme.colors.surface2
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              View,
              {
                style: {
                  width: 14,
                  height: 14,
                  borderRadius: 7,
                  backgroundColor: swatch.value,
                  borderWidth: StyleSheet.hairlineWidth,
                  borderColor: theme.colors.border
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12 }, children: swatch.name ?? swatch.value })
          ]
        },
        idx
      );
    }) })
  ] });
}
function EditableTable({ props }) {
  const { theme, setValue } = useUiRuntime();
  const [containerWidth, setContainerWidth] = (0, import_react17.useState)(0);
  const binding = isBinding(props.value) ? props.value : null;
  if (!binding) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "EditableTable expects a $state binding" });
  const rows = tableRows(binding.value);
  if (rows === null) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorLine, { message: "EditableTable state must be a list of objects" });
  const columns = tableColumns(props.columns, rows);
  const label5 = optionalText(props.label);
  const colWidths = (0, import_react17.useMemo)(
    () => computeFixedColumnWidths(columns.length, 130, containerWidth, 36),
    [columns.length, containerWidth]
  );
  const totalWidth = colWidths.reduce((sum2, w) => sum2 + w, 0) + 36;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 6 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FieldLabel, { label: label5 }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      ScrollView,
      {
        horizontal: true,
        onLayout: (e) => {
          const next = Math.floor(e.nativeEvent.layout.width);
          if (next > 0 && next !== containerWidth) setContainerWidth(next);
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          View,
          {
            style: {
              borderRadius: 8,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.border,
              overflow: "hidden",
              ...columns.length > 0 ? { width: totalWidth } : { minWidth: "100%" }
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
                View,
                {
                  style: {
                    flexDirection: "row",
                    backgroundColor: theme.colors.surface2,
                    borderBottomWidth: StyleSheet.hairlineWidth,
                    borderBottomColor: theme.colors.border
                  },
                  children: [
                    columns.map((col, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                      View,
                      {
                        style: {
                          width: colWidths[cIdx] ?? 130,
                          flexGrow: 0,
                          flexShrink: 0,
                          paddingHorizontal: 8,
                          paddingVertical: 6,
                          overflow: "hidden"
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12, fontWeight: "600", flexShrink: 1 }, children: col.label })
                      },
                      col.key
                    )),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, { style: { width: 36, flexShrink: 0 } })
                  ]
                }
              ),
              rows.map((row, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
                View,
                {
                  style: {
                    flexDirection: "row",
                    alignItems: "center",
                    borderTopWidth: rIdx === 0 ? 0 : StyleSheet.hairlineWidth,
                    borderTopColor: theme.colors.border
                  },
                  children: [
                    columns.map((col, cIdx) => {
                      const cellWidth = colWidths[cIdx] ?? 130;
                      const cellVal = row[col.key] ?? null;
                      if (col.type === "boolean") {
                        return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                          Pressable,
                          {
                            onPress: () => setValue(binding.name, setCell(rows, rIdx, col.key, !cellVal)),
                            style: { width: cellWidth, flexGrow: 0, flexShrink: 0, paddingHorizontal: 8, paddingVertical: 6 },
                            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(CheckBox, { checked: Boolean(cellVal) })
                          },
                          col.key
                        );
                      }
                      return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                        View,
                        {
                          style: { width: cellWidth, flexGrow: 0, flexShrink: 0, paddingHorizontal: 6, paddingVertical: 4 },
                          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                            TextInput,
                            {
                              defaultValue: cellVal === null ? "" : String(cellVal),
                              onChangeText: (txt) => {
                                if (col.type === "number") {
                                  const parsed = parseNumberInput(txt);
                                  if (parsed !== void 0) {
                                    setValue(binding.name, setCell(rows, rIdx, col.key, parsed));
                                  }
                                } else {
                                  setValue(binding.name, setCell(rows, rIdx, col.key, txt));
                                }
                              },
                              style: {
                                color: theme.colors.foreground,
                                fontSize: 12.5,
                                paddingHorizontal: 6,
                                paddingVertical: 4,
                                borderRadius: 4,
                                backgroundColor: theme.colors.surface2
                              }
                            }
                          )
                        },
                        col.key
                      );
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                      Pressable,
                      {
                        onPress: () => setValue(binding.name, rows.filter((_, i) => i !== rIdx)),
                        style: { width: 36, flexShrink: 0, alignItems: "center", justifyContent: "center" },
                        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon2, { name: "Trash2", size: 13, color: theme.colors.foregroundMuted })
                      }
                    )
                  ]
                },
                rIdx
              ))
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      Pressable,
      {
        onPress: () => setValue(binding.name, [...rows, blankRow(columns)]),
        style: {
          alignSelf: "flex-start",
          paddingHorizontal: 10,
          paddingVertical: 5,
          borderRadius: 6,
          backgroundColor: theme.colors.surface2
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12 }, children: "+ Add row" })
      }
    )
  ] });
}
function Button({ props }) {
  const { theme, run, queued, answer: answer2, superseded } = useUiRuntime();
  const label5 = text(props.label);
  const variant = text(props.variant) || "secondary";
  const rawIcon = optionalText(props.icon);
  const iconName = rawIcon ? resolveIconName(rawIcon) ?? rawIcon : null;
  const actions = Array.isArray(props.action) ? props.action.filter(isAction2) : isAction2(props.action) ? [props.action] : [{ kind: "action", type: "send", text: label5 }];
  const queueTexts = actions.flatMap((action) => action.type === "queue" ? [action.text] : []);
  const isQueued = queueTexts.length > 0 && queueTexts.every((t) => queued(`queue:${t}`) !== null);
  const sendState = buttonSendState(actions, answer2, superseded);
  const isChosen = sendState === "chosen";
  const isDone = sendState !== "open";
  const bg = variant === "primary" ? theme.colors.accent : variant === "destructive" ? theme.colors.statusDanger : theme.colors.surface2;
  const fg = variant === "primary" || variant === "destructive" ? theme.colors.accentForeground : theme.colors.foreground;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    Pressable,
    {
      accessibilityRole: "button",
      accessibilityState: { selected: isQueued || isChosen, disabled: isDone },
      disabled: isDone,
      onPress: () => void run(actions),
      style: {
        alignSelf: "flex-start",
        opacity: sendState === "locked" ? 0.45 : 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 8,
        backgroundColor: bg,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: variant === "secondary" ? theme.colors.border : bg
      },
      children: [
        isQueued || isChosen ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon2, { name: "Check", size: 14, color: fg }) : iconName ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon2, { name: iconName, size: 14, color: fg }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: fg, fontSize: 12.5, fontWeight: "600" }, children: label5 })
      ]
    }
  );
}
function ButtonGroup({ buttons }) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 8, alignItems: "center" }, children: buttons.map((b) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_react17.default.Fragment, { children: b.element }, b.key)) });
}
function Form({ props }) {
  const { theme, run, answer: answer2, dismiss } = useUiRuntime();
  const children3 = nodes(props.children);
  const submitLabel = optionalText(props.submit) ?? "Submit";
  const formNode = { kind: "node", type: "Form", key: "form", props };
  const progress = formProgress(formNode);
  const blocked = progress.blockers.length > 0;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 10 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(RenderNodes, { nodes: children3 }),
    !answer2 && (progress.total > 1 || blocked) ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { gap: 4 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: [
          "Answered ",
          progress.answered,
          " / ",
          progress.total
        ] }),
        progress.answered === progress.total && !blocked ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.statusSuccess, fontSize: 11.5 }, children: "All set" }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        View,
        {
          style: {
            height: 3,
            borderRadius: 2,
            backgroundColor: theme.colors.border,
            overflow: "hidden"
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            View,
            {
              style: {
                width: `${progress.total === 0 ? 0 : Math.round(progress.answered / progress.total * 100)}%`,
                height: 3,
                borderRadius: 2,
                backgroundColor: theme.colors.accent
              }
            }
          )
        }
      ),
      progress.blockers.map((blocker, index) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(Text, { style: { color: theme.colors.statusWarning, fontSize: 11.5 }, children: [
        blocker.label || "Checklist",
        ": select at least ",
        blocker.need,
        " (",
        blocker.selected,
        " selected)"
      ] }, index))
    ] }) : null,
    answer2 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      View,
      {
        style: {
          paddingHorizontal: 10,
          paddingVertical: 6,
          borderRadius: 6,
          backgroundColor: theme.colors.surface2
        },
        children: answer2 === DISMISSED_ANSWER ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: "Dismissed" }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.statusSuccess, fontSize: 12 }, children: "Submitted" })
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 14 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Pressable,
        {
          accessibilityRole: "button",
          accessibilityState: { disabled: blocked },
          disabled: blocked,
          onPress: () => {
            if (blocked) return;
            const msg = formMessage(formNode);
            if (msg.trim() !== "") {
              void run([{ kind: "action", type: "send", text: msg }]);
            }
          },
          style: {
            alignSelf: "flex-start",
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 8,
            backgroundColor: theme.colors.accent,
            opacity: blocked ? 0.45 : 1
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.accentForeground, fontSize: 13, fontWeight: "600" }, children: submitLabel })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Pressable, { accessibilityRole: "button", onPress: dismiss, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12.5 }, children: "Dismiss" }) })
    ] })
  ] });
}
function FollowUps({ props }) {
  const { theme, run } = useUiRuntime();
  const prompts = followUpPrompts(props.prompts);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 6 }, children: prompts.map((prompt, idx) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
    Pressable,
    {
      accessibilityRole: "button",
      onPress: () => void run([{ kind: "action", type: "send", text: prompt }]),
      style: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
        backgroundColor: theme.colors.surface2,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12 }, children: prompt })
    },
    idx
  )) });
}
function CheckBox({ checked }) {
  const { theme } = useUiRuntime();
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
    View,
    {
      style: {
        width: 16,
        height: 16,
        borderRadius: 4,
        borderWidth: 1.5,
        borderColor: checked ? theme.colors.accent : theme.colors.foregroundMuted,
        backgroundColor: checked ? theme.colors.accent : "transparent",
        alignItems: "center",
        justifyContent: "center"
      },
      children: checked ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon2, { name: "Check", size: 11, color: theme.colors.accentForeground }) : null
    }
  );
}

// client/components/layout.tsx
var import_react18 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
function Card({ props }) {
  const { theme, compact } = useUiRuntime();
  const depth = (0, import_react18.useContext)(CardDepthContext);
  const title = optionalText(props.title);
  const children3 = nodes(props.children);
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(CardDepthContext.Provider, { value: depth + 1, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
    View,
    {
      style: {
        borderRadius: 12,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: depth === 0 ? theme.colors.surface1 : theme.colors.surface2,
        padding: compact ? 12 : 16,
        gap: compact ? 10 : 12
      },
      children: [
        title !== null && title.trim() !== "" ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          Text,
          {
            selectable: true,
            style: {
              color: theme.colors.foreground,
              fontSize: depth === 0 ? 15 : 13.5,
              fontWeight: "600"
            },
            children: title
          }
        ) : null,
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(View, { style: { gap: compact ? 8 : 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RenderNodes, { nodes: children3 }) })
      ]
    }
  ) });
}
function Row({ props }) {
  const { compact } = useUiRuntime();
  const children3 = nodes(props.children);
  if (children3.length > 0 && children3.every(isButtonLike)) return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RenderNodes, { nodes: children3 });
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    View,
    {
      style: {
        flexDirection: compact ? "column" : "row",
        flexWrap: "wrap",
        gap: compact ? 8 : 12,
        alignItems: "stretch"
      },
      children: children3.map((child2, idx) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(View, { style: compact ? { width: "100%" } : { flex: 1, minWidth: 160 }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RenderNode, { node: child2 }) }, `${child2.key}:${idx}`))
    }
  );
}
function Stack({ props }) {
  const { compact } = useUiRuntime();
  const children3 = nodes(props.children);
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(View, { style: { gap: compact ? 8 : 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RenderNodes, { nodes: children3 }) });
}
function Grid({ props }) {
  const { compact } = useUiRuntime();
  const children3 = nodes(props.children);
  const requestedCols = finiteNumber(props.columns);
  const cols = compact ? 1 : Math.max(1, Math.min(4, requestedCols ? Math.round(requestedCols) : 2));
  const rows = [];
  for (let i = 0; i < children3.length; i += cols) {
    rows.push(children3.slice(i, i + cols));
  }
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(View, { style: { gap: compact ? 8 : 10 }, children: rows.map((row, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(View, { style: { flexDirection: compact ? "column" : "row", gap: compact ? 8 : 10 }, children: row.map((child2, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(View, { style: { flex: 1 }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RenderNode, { node: child2 }) }, `${child2.key}:${cIdx}`)) }, rIdx)) });
}
function Tabs({ props }) {
  const { theme } = useUiRuntime();
  const labels3 = list(props.labels).map((item) => text(item));
  const children3 = nodes(props.children);
  const [selected, setSelected] = usePersistedState(
    `tabs:${propsKey(labels3)}`,
    0,
    (v) => typeof v === "number" && v >= 0 && v < labels3.length ? v : null
  );
  const activeIdx = Math.min(Math.max(0, selected), Math.max(0, labels3.length - 1));
  const activeChild = children3[activeIdx];
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(View, { style: { gap: 10 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      View,
      {
        style: {
          flexDirection: "row",
          gap: 4,
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: theme.colors.border,
          paddingBottom: 6
        },
        children: labels3.map((label5, index) => {
          const active = index === activeIdx;
          return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            Pressable,
            {
              accessibilityRole: "tab",
              onPress: () => setSelected(index),
              style: {
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 6,
                backgroundColor: active ? theme.colors.surface2 : "transparent"
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                Text,
                {
                  style: {
                    color: active ? theme.colors.foreground : theme.colors.foregroundMuted,
                    fontSize: 12.5,
                    fontWeight: active ? "600" : "400"
                  },
                  children: label5
                }
              )
            },
            `${label5}:${index}`
          );
        })
      }
    ) }),
    activeChild ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RenderNode, { node: activeChild }) : null
  ] });
}
function Details({ props }) {
  const { theme } = useUiRuntime();
  const title = text(props.title);
  const children3 = nodes(props.children);
  const initialOpen = props.open === true;
  const [open, setOpen] = (0, import_react18.useState)(initialOpen);
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
          Pressable,
          {
            accessibilityRole: "button",
            onPress: () => setOpen((prev) => !prev),
            style: {
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: 12,
              paddingVertical: 9,
              gap: 8
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "500", flex: 1 }, children: title }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                Icon2,
                {
                  name: open ? "ChevronDown" : "ChevronRight",
                  size: 14,
                  color: theme.colors.foregroundMuted
                }
              )
            ]
          }
        ),
        open ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          View,
          {
            style: {
              borderTopWidth: StyleSheet.hairlineWidth,
              borderTopColor: theme.colors.border,
              padding: 12,
              gap: 8
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RenderNodes, { nodes: children3 })
          }
        ) : null
      ]
    }
  );
}
function Divider() {
  const { theme } = useUiRuntime();
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    View,
    {
      style: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: theme.colors.border,
        marginVertical: 4
      }
    }
  );
}
function Carousel({ props }) {
  const { compact } = useUiRuntime();
  const children3 = nodes(props.children);
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: !compact, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(View, { style: { flexDirection: "row", gap: 12, paddingVertical: 2 }, children: children3.map((child2, idx) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(View, { style: { width: compact ? 260 : 320 }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RenderNode, { node: child2 }) }, `${child2.key}:${idx}`)) }) });
}
function When({ props }) {
  const condition = props.condition;
  const shown = condition !== null && condition !== void 0 && condition !== false && condition !== 0 && condition !== "";
  if (!shown) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(RenderNodes, { nodes: nodes(props.children) });
}

// client/components/media.tsx
var import_react19 = require("react");

// shared/logic/mapMath.ts
var TILE_SIZE = 256;
var MIN_ZOOM = 1;
var MAX_ZOOM2 = 18;
var MAX_LATITUDE = 85.05112878;
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function worldSize(zoom) {
  return TILE_SIZE * 2 ** zoom;
}
function project(lat, lng) {
  const sin = Math.sin(clamp(lat, -MAX_LATITUDE, MAX_LATITUDE) * Math.PI / 180);
  return { x: (lng + 180) / 360, y: 0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI) };
}
function clampView(view, size) {
  const zoom = clamp(view.zoom, MIN_ZOOM, MAX_ZOOM2);
  const half = size.height / 2 / worldSize(zoom);
  const y = half >= 0.5 ? 0.5 : clamp(view.y, half, 1 - half);
  return { x: view.x - Math.floor(view.x), y, zoom };
}
function fitView(points, size, padding, maxZoom) {
  if (points.length === 0) return clampView({ x: 0.5, y: 0.5, zoom: MIN_ZOOM }, size);
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const width = Math.max(1, size.width - 2 * padding);
  const height = Math.max(1, size.height - 2 * padding);
  const zoomFor = (span3, pixels) => span3 === 0 ? maxZoom : Math.log2(pixels / (span3 * TILE_SIZE));
  const zoom = Math.min(maxZoom, zoomFor(maxX - minX, width), zoomFor(maxY - minY, height));
  return clampView({ x: (minX + maxX) / 2, y: (minY + maxY) / 2, zoom }, size);
}
function toScreen(point, view, size) {
  const scale = worldSize(view.zoom);
  const dx = point.x - view.x;
  return {
    left: (dx - Math.round(dx)) * scale + size.width / 2,
    top: (point.y - view.y) * scale + size.height / 2
  };
}
function pan(view, dx, dy, size) {
  const scale = worldSize(view.zoom);
  return clampView({ x: view.x - dx / scale, y: view.y - dy / scale, zoom: view.zoom }, size);
}
function zoomAround(view, zoom, anchor, size) {
  const target = clamp(zoom, MIN_ZOOM, MAX_ZOOM2);
  const offsetX = anchor.left - size.width / 2;
  const offsetY = anchor.top - size.height / 2;
  const before = worldSize(view.zoom);
  const after = worldSize(target);
  const x = view.x + offsetX / before - offsetX / after;
  const y = view.y + offsetY / before - offsetY / after;
  return clampView({ x, y, zoom: target }, size);
}
function tileZoom(view) {
  return clamp(Math.round(view.zoom), 0, MAX_ZOOM2);
}
function visibleTiles(view, size, z3 = tileZoom(view)) {
  const count2 = 2 ** z3;
  const scale = worldSize(view.zoom);
  const tileSize = scale / count2;
  const left = view.x - size.width / 2 / scale;
  const right = view.x + size.width / 2 / scale;
  const top = view.y - size.height / 2 / scale;
  const bottom = view.y + size.height / 2 / scale;
  const tiles = [];
  for (let ty = Math.max(0, Math.floor(top * count2)); ty <= Math.min(count2 - 1, Math.floor(bottom * count2)); ty += 1) {
    for (let tx = Math.floor(left * count2); tx <= Math.floor(right * count2); tx += 1) {
      tiles.push({
        z: z3,
        x: (tx % count2 + count2) % count2,
        y: ty,
        key: `${z3}/${tx}/${ty}`,
        left: (tx / count2 - view.x) * scale + size.width / 2,
        top: (ty / count2 - view.y) * scale + size.height / 2,
        size: tileSize
      });
    }
  }
  return tiles;
}

// client/components/media.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
function ImageSearch({ props }) {
  const { theme } = useUiRuntime();
  const query = text(props.query);
  const alt = optionalText(props.alt) ?? query;
  const aspect = optionalText(props.aspect) ?? "wide";
  const found = useImageSearch(query);
  const height = aspect === "tall" ? 260 : aspect === "square" ? 220 : 180;
  if (!query.trim()) return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ErrorLine, { message: "ImageSearch query is empty" });
  if (found === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
      View,
      {
        style: {
          height,
          borderRadius: 8,
          backgroundColor: theme.colors.surface2,
          alignItems: "center",
          justifyContent: "center"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
          "Searching photo for \u201C",
          query,
          "\u201D\u2026"
        ] })
      }
    );
  }
  if (!found.ok) {
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 10
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: found.error })
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(View, { style: { gap: 4 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(LoadedImageView, { src: found.image.url, alt, height }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ExternalLink2, { href: found.image.sourceUrl, children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: found.image.title }) }),
      found.image.creator || found.image.license ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: [
        "\xB7 ",
        [found.image.creator, found.image.license].filter(Boolean).join(" \xB7 ")
      ] }) : null
    ] })
  ] });
}
function GalleryLightbox({
  item,
  onClose
}) {
  const { loadImage } = useUiRuntime();
  const found = useImageSearch(item.query ?? "");
  const [loaded, setLoaded] = (0, import_react19.useState)(null);
  (0, import_react19.useEffect)(() => {
    if (item.query || !item.src || !loadImage) return;
    let live = true;
    void loadImage(item.src).then((res) => {
      if (live) setLoaded(res);
    });
    return () => {
      live = false;
    };
  }, [item.query, item.src, loadImage]);
  const result = item.query ? found === null ? null : found.ok ? { ok: true, url: found.image.url } : found : loaded;
  const failed = result !== null && !result.ok;
  (0, import_react19.useEffect)(() => {
    if (failed) onClose();
  }, [failed, onClose]);
  if (result === null || !result.ok) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ImageLightbox, { uri: result.url, title: item.caption ?? item.query ?? item.src ?? "Image", onClose });
}
function Gallery({ props }) {
  const { theme, compact } = useUiRuntime();
  const rawItems = list(props.images);
  const cols = compact ? 1 : Math.max(1, Math.min(4, finiteNumber(props.columns) ?? 2));
  const [selected, setSelected] = (0, import_react19.useState)(
    null
  );
  const items = rawItems.map((item) => {
    if (typeof item === "string") return { src: item, query: void 0, caption: null };
    const rec = asRecord(item);
    if (rec) {
      return {
        src: optionalText(rec.src) ?? void 0,
        query: optionalText(rec.query) ?? void 0,
        caption: optionalText(rec.caption)
      };
    }
    return { src: void 0, query: void 0, caption: null };
  });
  const rows = [];
  for (let i = 0; i < items.length; i += cols) rows.push(items.slice(i, i + cols));
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(View, { style: { gap: 8 }, children: [
    rows.map((row, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(View, { style: { flexDirection: compact ? "column" : "row", gap: 8 }, children: row.map((item, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
      Pressable,
      {
        onPress: () => setSelected(item),
        style: {
          flex: 1,
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 8,
          gap: 4
        },
        children: item.query ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ImageSearch, { props: { query: item.query, alt: item.caption ?? item.query } }) : item.src ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(LoadedImageView, { src: item.src, alt: item.caption, height: 150, zoomable: false }) : null
      },
      cIdx
    )) }, rIdx)),
    selected ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(GalleryLightbox, { item: selected, onClose: () => setSelected(null) }) : null
  ] });
}
function MapView({ props }) {
  const { theme } = useUiRuntime();
  const geocode = useGeocodePlace();
  const loadTile = useMapTileLoader();
  const route2 = props.route === true;
  const places = (0, import_react19.useMemo)(
    () => list(props.places).flatMap((item) => {
      if (typeof item === "string") return [{ name: item, lat: null, lng: null, note: null }];
      const rec = asRecord(item);
      if (!rec) return [];
      const name2 = text(rec.name ?? rec.title);
      if (!name2) return [];
      return [
        {
          name: name2,
          lat: finiteNumber(rec.lat),
          lng: finiteNumber(rec.lng),
          note: optionalText(rec.note)
        }
      ];
    }),
    [props.places]
  );
  const [resolved, setResolved] = (0, import_react19.useState)([]);
  const [geoError, setGeoError] = (0, import_react19.useState)(null);
  (0, import_react19.useEffect)(() => {
    let live = true;
    async function run() {
      const out = [];
      let near = null;
      for (const place of places) {
        if (place.lat !== null && place.lng !== null) {
          near = { lat: place.lat, lng: place.lng };
          out.push({ name: place.name, lat: place.lat, lng: place.lng, note: place.note });
        } else {
          const found = await geocode(place.name, near);
          if (!live) return;
          if (found.ok) {
            near = { lat: found.lat, lng: found.lng };
            out.push({ name: place.name, lat: found.lat, lng: found.lng, note: place.note });
          } else {
            setGeoError(found.error);
          }
        }
      }
      if (live) setResolved(out);
    }
    void run();
    return () => {
      live = false;
    };
  }, [geocode, places]);
  const [mapWidth, setMapWidth] = (0, import_react19.useState)(520);
  const mapSize = (0, import_react19.useMemo)(() => ({ width: Math.max(280, mapWidth), height: 220 }), [mapWidth]);
  const worldPoints = (0, import_react19.useMemo)(() => resolved.map((p) => project(p.lat, p.lng)), [resolved]);
  const fitted = (0, import_react19.useMemo)(() => fitView(worldPoints, mapSize, 36, 15), [worldPoints, mapSize]);
  const [customView, setCustomView] = (0, import_react19.useState)(null);
  const [dragging, setDragging] = (0, import_react19.useState)(false);
  (0, import_react19.useEffect)(() => {
    setCustomView(null);
  }, [resolved]);
  const view = (0, import_react19.useMemo)(
    () => customView ? clampView(customView, mapSize) : fitted,
    [customView, fitted, mapSize]
  );
  const viewRef = (0, import_react19.useRef)(view);
  viewRef.current = view;
  const mapSizeRef = (0, import_react19.useRef)(mapSize);
  mapSizeRef.current = mapSize;
  const mapRef = (0, import_react19.useRef)(null);
  const dragRef = (0, import_react19.useRef)(null);
  const hasMap = resolved.length > 0;
  (0, import_react19.useEffect)(() => {
    const el = mapRef.current;
    if (!el || !hasMap) return;
    const onWheel = (event) => {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const anchor = {
        left: event.clientX - rect.left,
        top: event.clientY - rect.top
      };
      const rawDelta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * mapSizeRef.current.height : event.deltaY;
      const step = Math.max(-0.75, Math.min(0.75, -rawDelta * 35e-4));
      if (step === 0) return;
      setCustomView((prev) => {
        const base = prev ?? viewRef.current;
        return zoomAround(base, base.zoom + step, anchor, mapSizeRef.current);
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [hasMap]);
  const zoomBy = (delta) => {
    const size = mapSizeRef.current;
    const center = { left: size.width / 2, top: size.height / 2 };
    setCustomView((prev) => {
      const base = prev ?? viewRef.current;
      return zoomAround(base, base.zoom + delta, center, size);
    });
  };
  const endDrag = (pointerId) => {
    if (pointerId !== void 0 && dragRef.current?.pointerId !== pointerId) return;
    dragRef.current = null;
    setDragging(false);
  };
  const tiles = (0, import_react19.useMemo)(() => visibleTiles(view, mapSize, tileZoom(view)), [view, mapSize]);
  const [tileData, setTileData] = (0, import_react19.useState)(/* @__PURE__ */ new Map());
  const requestedRef = (0, import_react19.useRef)(/* @__PURE__ */ new Set());
  const mountedRef = (0, import_react19.useRef)(true);
  (0, import_react19.useEffect)(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);
  (0, import_react19.useEffect)(() => {
    if (resolved.length === 0) return;
    for (const tile of tiles) {
      const k = `${tile.z}/${tile.x}/${tile.y}`;
      if (requestedRef.current.has(k)) continue;
      requestedRef.current.add(k);
      void loadTile(tile.z, tile.x, tile.y).then((res) => {
        if (!mountedRef.current) return;
        if (res.ok) setTileData((prev) => new Map(prev).set(k, res.dataUrl));
        else requestedRef.current.delete(k);
      }).catch(() => {
        requestedRef.current.delete(k);
      });
    }
  }, [loadTile, tiles, resolved.length]);
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
    View,
    {
      style: {
        borderRadius: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden",
        gap: 8
      },
      children: [
        resolved.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
          View,
          {
            ref: mapRef,
            onLayout: (event) => {
              const width = Math.round(event.nativeEvent.layout.width);
              if (width > 0 && width !== mapWidth) setMapWidth(width);
            },
            onPointerDown: (event) => {
              if (event.pointerType === "mouse" && event.button !== 0) return;
              event.currentTarget.setPointerCapture?.(event.pointerId);
              dragRef.current = { pointerId: event.pointerId, lastX: event.clientX, lastY: event.clientY };
              setDragging(true);
            },
            onPointerMove: (event) => {
              const drag = dragRef.current;
              if (!drag || drag.pointerId !== event.pointerId) return;
              const dx = event.clientX - drag.lastX;
              const dy = event.clientY - drag.lastY;
              drag.lastX = event.clientX;
              drag.lastY = event.clientY;
              if (dx === 0 && dy === 0) return;
              setCustomView((prev) => pan(prev ?? viewRef.current, dx, dy, mapSizeRef.current));
            },
            onPointerUp: (event) => {
              if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
                event.currentTarget.releasePointerCapture?.(event.pointerId);
              }
              endDrag(event.pointerId);
            },
            onPointerCancel: (event) => endDrag(event.pointerId),
            onLostPointerCapture: (event) => endDrag(event.pointerId),
            onDoubleClick: (event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const anchor = { left: event.clientX - rect.left, top: event.clientY - rect.top };
              setCustomView((prev) => {
                const base = prev ?? viewRef.current;
                return zoomAround(base, base.zoom + 1, anchor, mapSizeRef.current);
              });
            },
            style: {
              width: "100%",
              height: mapSize.height,
              backgroundColor: theme.colors.surface1,
              overflow: "hidden",
              cursor: dragging ? "grabbing" : "grab",
              touchAction: "none",
              userSelect: "none"
            },
            children: [
              tiles.map((tile) => {
                const uri = tileData.get(`${tile.z}/${tile.x}/${tile.y}`);
                return uri ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                  Image,
                  {
                    source: { uri },
                    draggable: false,
                    style: {
                      position: "absolute",
                      left: tile.left,
                      top: tile.top,
                      width: tile.size,
                      height: tile.size,
                      pointerEvents: "none",
                      userSelect: "none"
                    }
                  },
                  tile.key
                ) : null;
              }),
              resolved.map((place, idx) => {
                const pt = toScreen(project(place.lat, place.lng), view, mapSize);
                return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                  View,
                  {
                    pointerEvents: "none",
                    style: {
                      position: "absolute",
                      left: pt.left - 11,
                      top: pt.top - 11,
                      width: 22,
                      height: 22,
                      borderRadius: 11,
                      backgroundColor: theme.colors.accent,
                      borderWidth: 2,
                      borderColor: theme.colors.surface0,
                      alignItems: "center",
                      justifyContent: "center"
                    },
                    children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Text, { selectable: false, style: { color: theme.colors.accentForeground, fontSize: 10, fontWeight: "700" }, children: idx + 1 })
                  },
                  `${place.name}:${idx}`
                );
              }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
                View,
                {
                  onPointerDown: (event) => event.stopPropagation(),
                  onDoubleClick: (event) => event.stopPropagation(),
                  style: { position: "absolute", right: 8, top: 8, gap: 4 },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                      Pressable,
                      {
                        accessibilityLabel: "\u653E\u5927\u5730\u56FE",
                        title: "\u653E\u5927",
                        onPress: () => zoomBy(1),
                        style: {
                          width: 26,
                          height: 26,
                          borderRadius: 6,
                          borderWidth: StyleSheet.hairlineWidth,
                          borderColor: theme.colors.border,
                          backgroundColor: theme.colors.surface0,
                          alignItems: "center",
                          justifyContent: "center"
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Text, { selectable: false, style: { color: theme.colors.foreground, fontSize: 14, fontWeight: "700" }, children: "+" })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                      Pressable,
                      {
                        accessibilityLabel: "\u7F29\u5C0F\u5730\u56FE",
                        title: "\u7F29\u5C0F",
                        onPress: () => zoomBy(-1),
                        style: {
                          width: 26,
                          height: 26,
                          borderRadius: 6,
                          borderWidth: StyleSheet.hairlineWidth,
                          borderColor: theme.colors.border,
                          backgroundColor: theme.colors.surface0,
                          alignItems: "center",
                          justifyContent: "center"
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Text, { selectable: false, style: { color: theme.colors.foreground, fontSize: 14, fontWeight: "700" }, children: "\u2212" })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                      Pressable,
                      {
                        accessibilityLabel: "\u590D\u4F4D\u89C6\u56FE",
                        title: "\u590D\u4F4D\u89C6\u56FE",
                        disabled: customView === null,
                        onPress: () => setCustomView(null),
                        style: {
                          width: 26,
                          height: 26,
                          borderRadius: 6,
                          borderWidth: StyleSheet.hairlineWidth,
                          borderColor: theme.colors.border,
                          backgroundColor: theme.colors.surface0,
                          opacity: customView === null ? 0.45 : 1,
                          alignItems: "center",
                          justifyContent: "center"
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon2, { name: "rotate-ccw", size: 13, color: theme.colors.foreground })
                      }
                    )
                  ]
                }
              )
            ]
          }
        ) : null,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(View, { style: { padding: 10, gap: 6 }, children: [
          places.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              View,
              {
                style: {
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: theme.colors.accent,
                  alignItems: "center",
                  justifyContent: "center"
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Text, { style: { color: theme.colors.accentForeground, fontSize: 10.5, fontWeight: "700" }, children: idx + 1 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(View, { style: { flex: 1 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: [
                p.name,
                route2 && idx < places.length - 1 ? " \u2192" : ""
              ] }),
              p.note ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: p.note }) : null
            ] })
          ] }, `${p.name}:${idx}`)),
          geoError ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: geoError }) : null
        ] })
      ]
    }
  );
}
function Hotspots({ props }) {
  const { theme } = useUiRuntime();
  const img = imageRef(text(props.image));
  const { points, problems } = hotspotPoints(list(props.points));
  const [active, setActive] = (0, import_react19.useState)(points[0]?.number ?? 1);
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(View, { style: { gap: 8 }, children: [
    img.kind === "load" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(LoadedImageView, { src: img.src, height: 220 }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(View, { style: { gap: 6 }, children: [
      points.map((pt) => {
        const isSelected = active === pt.number;
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
          Pressable,
          {
            onPress: () => setActive(pt.number),
            style: {
              flexDirection: "row",
              alignItems: "flex-start",
              gap: 8,
              padding: 8,
              borderRadius: 8,
              borderWidth: isSelected ? 1.5 : StyleSheet.hairlineWidth,
              borderColor: isSelected ? theme.colors.foregroundMuted : theme.colors.border,
              backgroundColor: theme.colors.surface2
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                View,
                {
                  style: {
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    backgroundColor: isSelected ? theme.colors.accent : theme.colors.surface1,
                    alignItems: "center",
                    justifyContent: "center"
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                    Text,
                    {
                      style: {
                        color: isSelected ? theme.colors.accentForeground : theme.colors.foreground,
                        fontSize: 11,
                        fontWeight: "700"
                      },
                      children: pt.number
                    }
                  )
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(View, { style: { flex: 1, gap: 2 }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: pt.title }),
                pt.text ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: pt.text }) : null
              ] })
            ]
          },
          pt.number
        );
      }),
      problems.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ErrorLine, { message: p }, i))
    ] })
  ] });
}

// client/components/visual.tsx
var import_react20 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
function Visual({ props }) {
  const { theme } = useUiRuntime();
  const html = text(props.html);
  const title = optionalText(props.title);
  const initialHeight = Math.max(80, Math.round(finiteNumber(props.height) ?? 220));
  const [height, setHeight] = (0, import_react20.useState)(initialHeight);
  const [error, setError] = (0, import_react20.useState)(null);
  const containerRef = (0, import_react20.useRef)(null);
  const webSupported = canRenderWebIframe();
  (0, import_react20.useEffect)(() => {
    if (!webSupported || !containerRef.current) return;
    setError(null);
    return mountSandboxedAppIframe(containerRef.current, {
      html,
      theme,
      height: initialHeight,
      onHeight: setHeight,
      onError: setError
    });
  }, [html, theme, webSupported, initialHeight]);
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
    View,
    {
      style: {
        borderRadius: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface1,
        overflow: "hidden"
      },
      children: [
        title !== null && title.trim() !== "" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
          View,
          {
            style: {
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: theme.colors.border
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: title.trim() })
          }
        ) : null,
        webSupported ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(View, { ref: containerRef, style: { width: "100%", minHeight: height } }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(View, { style: { padding: 12, gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: "Interactive HTML (open on desktop or web to run):" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 11.5 }, children: html })
        ] }),
        error ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Text, { style: { color: theme.colors.statusDanger, fontSize: 11.5, paddingHorizontal: 12, paddingBottom: 8 }, children: error }) : null
      ]
    }
  );
}

// client/components/project.tsx
var import_react21 = require("react");
var import_jsx_runtime15 = require("react/jsx-runtime");
var CHANGES_ROWS = 50;
function Changes({ props }) {
  const { theme, agentId, blockKey } = useUiRuntime();
  const projectRpc = useProjectRpc();
  const rawTarget = optionalText(props.target);
  const pathsKey = JSON.stringify(props.paths ?? null);
  const parsedPaths = (0, import_react21.useMemo)(() => parsePathFilter(props.paths), [pathsKey]);
  const [state, setState] = (0, import_react21.useState)(null);
  const [expandedFile, setExpandedFile] = (0, import_react21.useState)(null);
  const requestKey = `${rawTarget ?? ""}|${JSON.stringify(parsedPaths.ok ? parsedPaths.value : null)}`;
  const [expandedFor, setExpandedFor] = (0, import_react21.useState)(null);
  const showAll = expandedFor === requestKey;
  (0, import_react21.useEffect)(() => {
    const parsedTarget = parseChangesTarget(rawTarget);
    if (!parsedTarget.ok || !parsedPaths.ok) return;
    let live = true;
    void projectRpc.changes({
      agentId: agentId ?? "gallery",
      target: rawTarget,
      paths: parsedPaths.value ? [...parsedPaths.value] : null,
      blockKey,
      refresh: false
    }).then((res) => {
      if (live) setState(res);
    });
    return () => {
      live = false;
    };
  }, [agentId, blockKey, parsedPaths, projectRpc, rawTarget]);
  if (!parsedPaths.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: parsedPaths.error });
  if (state === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { padding: 10, borderRadius: 8, backgroundColor: theme.colors.surface2 }, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: "Reading changes\u2026" }) });
  }
  if (!state.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: state.message });
  const totals2 = changeTotals(state.files);
  const patchByPath = new Map(state.patches.map((p) => [p.path, p.patch]));
  const shownFiles = showAll ? state.files : state.files.slice(0, CHANGES_ROWS);
  const hiddenFiles = state.files.length - shownFiles.length;
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 10,
              paddingVertical: 8,
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: scopeLabel(state.scope) }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12, fontFamily: "monospace" }, children: [
                totals2.files,
                " files \xB7",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.statusSuccess }, children: [
                  "+",
                  totals2.additions
                ] }),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.statusDanger }, children: [
                  "\u2212",
                  totals2.deletions
                ] })
              ] })
            ]
          }
        ),
        shownFiles.map((file, idx) => {
          const patch = patchByPath.get(file.path);
          const isOpen = expandedFile === file.path;
          return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
            View,
            {
              style: {
                borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
                borderTopColor: theme.colors.border
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                  Pressable,
                  {
                    onPress: () => setExpandedFile(isOpen ? null : file.path),
                    style: {
                      flexDirection: "row",
                      justifyContent: "space-between",
                      paddingHorizontal: 10,
                      paddingVertical: 7
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12, flex: 1 }, children: file.path }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontFamily: "monospace", fontSize: 12 }, children: [
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.statusSuccess }, children: [
                          "+",
                          file.additions
                        ] }),
                        " ",
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.statusDanger }, children: [
                          "\u2212",
                          file.deletions
                        ] })
                      ] })
                    ]
                  }
                ),
                isOpen && patch ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { paddingHorizontal: 10, paddingBottom: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Diff, { props: { patch } }) }) : null
              ]
            },
            file.path
          );
        }),
        hiddenFiles > 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          Pressable,
          {
            onPress: () => setExpandedFor(requestKey),
            style: {
              paddingHorizontal: 10,
              paddingVertical: 8,
              borderTopWidth: StyleSheet.hairlineWidth,
              borderTopColor: theme.colors.border
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
              "Show ",
              hiddenFiles,
              " more file",
              hiddenFiles === 1 ? "" : "s"
            ] })
          }
        ) : null
      ]
    }
  );
}
function Commits({ props }) {
  const { theme, agentId, blockKey } = useUiRuntime();
  const projectRpc = useProjectRpc();
  const limitParsed = parseCommitLimit(props.limit);
  const [state, setState] = (0, import_react21.useState)(null);
  (0, import_react21.useEffect)(() => {
    if (!limitParsed.ok) return;
    let live = true;
    void projectRpc.commits({ agentId: agentId ?? "gallery", blockKey, refresh: false }).then((res) => {
      if (live) setState(res);
    });
    return () => {
      live = false;
    };
  }, [agentId, blockKey, limitParsed.ok, projectRpc]);
  if (!limitParsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: limitParsed.error });
  if (state === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { padding: 10, borderRadius: 8, backgroundColor: theme.colors.surface2 }, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: "Reading commits\u2026" }) });
  }
  if (!state.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: state.message });
  const commits = limitParsed.value ? state.commits.slice(0, limitParsed.value) : state.commits;
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 10,
              paddingVertical: 8,
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: [
                state.branch ?? "HEAD",
                " vs ",
                state.base
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
                commits.length,
                " commit",
                commits.length === 1 ? "" : "s"
              ] })
            ]
          }
        ),
        commits.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
              paddingHorizontal: 10,
              paddingVertical: 7,
              borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
              borderTopColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.accent, fontFamily: "monospace", fontSize: 12 }, children: c.shortSha }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { numberOfLines: 1, style: { color: theme.colors.foreground, fontSize: 12.5, flex: 1 }, children: c.subject }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: c.author })
            ]
          },
          c.sha
        ))
      ]
    }
  );
}
function PullRequest({ props }) {
  const { theme, agentId } = useUiRuntime();
  const projectRpc = useProjectRpc();
  const rawTarget = optionalText(props.target);
  const parsedTarget = parsePullRequestTarget(rawTarget);
  const [state, setState] = (0, import_react21.useState)(null);
  (0, import_react21.useEffect)(() => {
    if (!parsePullRequestTarget(rawTarget).ok) return;
    let live = true;
    setState(null);
    void projectRpc.pullRequest({ agentId: agentId ?? "gallery", target: rawTarget }).then((res) => {
      if (live) setState(res);
    });
    return () => {
      live = false;
    };
  }, [agentId, projectRpc, rawTarget]);
  if (!parsedTarget.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: parsedTarget.error });
  if (state === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { padding: 10, borderRadius: 8, backgroundColor: theme.colors.surface2 }, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: "Reading pull request\u2026" }) });
  }
  if (!state.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: state.message });
  if (!state.pullRequest) {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { padding: 10, borderRadius: 8, backgroundColor: theme.colors.surface2 }, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
      "No open pull request for ",
      state.branch ?? "this branch"
    ] }) });
  }
  const pr = state.pullRequest;
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 12,
        gap: 6
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ExternalLink2, { href: pr.url, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.accent, fontSize: 13.5, fontWeight: "600" }, children: [
            "#",
            pr.number,
            " ",
            pr.title
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.statusSuccess, fontSize: 11.5, fontWeight: "600" }, children: pr.state })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
          pr.headRef,
          " \u2192 ",
          pr.baseRef,
          " \xB7 Checks: ",
          checkCounts(pr.checks),
          " \xB7 Review: ",
          pr.review.state
        ] })
      ]
    }
  );
}
function Threads({ props }) {
  const { theme, agentId } = useUiRuntime();
  const projectRpc = useProjectRpc();
  const idsKey = JSON.stringify(props.ids ?? null);
  const parsedIds = (0, import_react21.useMemo)(() => parseThreadIds(props.ids), [idsKey]);
  const [state, setState] = (0, import_react21.useState)(null);
  (0, import_react21.useEffect)(() => {
    if (!parsedIds.ok) return;
    let live = true;
    void projectRpc.threads({
      agentId: agentId ?? "gallery",
      ids: parsedIds.value ? [...parsedIds.value] : null
    }).then((res) => {
      if (live) setState(res);
    });
    return () => {
      live = false;
    };
  }, [agentId, parsedIds, projectRpc]);
  if (!parsedIds.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: parsedIds.error });
  if (state === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { padding: 10, borderRadius: 8, backgroundColor: theme.colors.surface2 }, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: "Reading threads\u2026" }) });
  }
  if (!state.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: state.message });
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { gap: 6 }, children: state.threads.map(
    (t) => t.found ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 10,
          gap: 4
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600", flex: 1 }, children: t.title }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.accent, fontSize: 11.5 }, children: threadStatusLabel(t) })
          ] }),
          t.lastMessage ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { numberOfLines: 2, style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: t.lastMessage.text }) : null
        ]
      },
      t.id
    ) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: `Thread ${t.id} not found` }, t.id)
  ) });
}
function Environments() {
  const { theme, agentId } = useUiRuntime();
  const projectRpc = useProjectRpc();
  const [state, setState] = (0, import_react21.useState)(null);
  (0, import_react21.useEffect)(() => {
    let live = true;
    void projectRpc.environments({ agentId: agentId ?? "gallery" }).then((res) => {
      if (live) setState(res);
    });
    return () => {
      live = false;
    };
  }, [agentId, projectRpc]);
  if (state === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { padding: 10, borderRadius: 8, backgroundColor: theme.colors.surface2 }, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: "Reading environments\u2026" }) });
  }
  if (!state.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: state.message });
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { gap: 6 }, children: state.environments.map((env) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 10,
        gap: 4
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: [
            env.name ?? env.id,
            " ",
            env.branch ? `(${env.branch})` : ""
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: [
            env.kind,
            " \xB7 ",
            env.threadCounts.live,
            " active"
          ] })
        ] }),
        env.path ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontFamily: "monospace", fontSize: 11.5 }, children: env.path }) : null
      ]
    },
    env.id
  )) });
}
function Acceptance({ props }) {
  const { theme } = useUiRuntime();
  const parsed = (0, import_react21.useMemo)(
    () => readAcceptance(props.criteria, props.columns),
    [props.criteria, props.columns]
  );
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: parsed.error });
  const { report } = parsed;
  const verdict = acceptanceVerdict(report);
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(View, { style: { gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      View,
      {
        style: {
          padding: 10,
          borderRadius: 8,
          backgroundColor: theme.colors.surface2,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: verdictLine(verdict) })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          overflow: "hidden"
        },
        children: report.criteria.map((crit, idx) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          View,
          {
            style: {
              paddingHorizontal: 10,
              paddingVertical: 8,
              borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
              borderTopColor: theme.colors.border,
              gap: 4
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: crit.name }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 8 }, children: (crit.cells ?? [crit.own]).map((chk, cIdx) => {
                const color = chk.status === "passed" ? theme.colors.statusSuccess : chk.status === "failed" ? theme.colors.statusDanger : chk.status === "claimed" || chk.status === "blocked" ? theme.colors.statusWarning : theme.colors.foregroundMuted;
                return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color, fontSize: 11.5 }, children: [
                  report.columns[cIdx] ? `${report.columns[cIdx]}: ` : "",
                  checkLabel(chk)
                ] }, cIdx);
              }) })
            ]
          },
          idx
        ))
      }
    )
  ] });
}
function Compare({ props }) {
  const { theme, compact } = useUiRuntime();
  const parsed = (0, import_react21.useMemo)(() => readCompare(props.images), [props.images]);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: parsed.error });
  const { images } = parsed;
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { flexDirection: compact ? "column" : "row", gap: 10 }, children: images.map((img, idx) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    View,
    {
      style: {
        flex: 1,
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 8,
        gap: 4
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12, fontWeight: "600" }, children: img.label }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(LoadedImageView, { src: img.src, alt: img.label, height: 180 })
      ]
    },
    idx
  )) });
}
function Transcript({ props }) {
  const { theme, loadAudio, playAudio } = useUiRuntime();
  const parsed = (0, import_react21.useMemo)(() => readTracks(props.tracks), [props.tracks]);
  const audioPath = optionalText(props.audio);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: parsed.error });
  const analysis = (0, import_react21.useMemo)(() => analyse(parsed.tracks), [parsed.tracks]);
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(View, { style: { gap: 8 }, children: [
    audioPath && loadAudio && playAudio ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
      Pressable,
      {
        onPress: () => {
          void loadAudio(audioPath).then((res) => {
            if (res.ok) void playAudio(res.url);
          });
        },
        style: {
          alignSelf: "flex-start",
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          paddingHorizontal: 10,
          paddingVertical: 5,
          borderRadius: 6,
          backgroundColor: theme.colors.accent
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon2, { name: "Play", size: 12, color: theme.colors.accentForeground }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.accentForeground, fontSize: 12, fontWeight: "600" }, children: "Play recording" })
        ]
      }
    ) : null,
    parsed.tracks.map((track, idx) => {
      const comp = idx > 0 && analysis ? analysis.comparisons[idx - 1] : null;
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
        View,
        {
          style: {
            borderRadius: 8,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface2,
            padding: 10,
            gap: 4
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: track.name }),
              comp ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.accent, fontSize: 11.5 }, children: [
                comp.wer !== null ? `WER ${formatWer(comp.wer)} \xB7 ` : "",
                countsText(comp.counts)
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: "Reference" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontSize: 12.5, lineHeight: 19 }, children: track.words.map((w) => w.text).join(" ") })
          ]
        },
        idx
      );
    })
  ] });
}
function Provenance({ props }) {
  const { theme } = useUiRuntime();
  const parsed = (0, import_react21.useMemo)(
    () => readProvenance(props.stages, props.expected),
    [props.stages, props.expected]
  );
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorLine, { message: parsed.error });
  const { provenance } = parsed;
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(View, { style: { gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: chainSummary(provenance) }),
    provenance.mismatches.map((m, idx) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      View,
      {
        style: {
          padding: 8,
          borderRadius: 6,
          backgroundColor: theme.colors.surface2,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.statusDanger
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.statusDanger, fontSize: 12 }, children: mismatchText(provenance.stages, m) })
      },
      idx
    )),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(View, { style: { gap: 6 }, children: provenance.stages.map((stage, idx) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
      View,
      {
        style: {
          padding: 10,
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          gap: 4
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: [
              idx + 1,
              ". ",
              stage.name
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: stage.status })
          ] }),
          stage.facts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Text, { selectable: true, style: { color: theme.colors.foregroundMuted, fontSize: 11.5, fontFamily: "monospace" }, children: stage.facts.map((f) => `${f.key}: ${f.value}`).join(" \xB7 ") }) : null
        ]
      },
      idx
    )) })
  ] });
}

// client/components/widgets.tsx
var import_react22 = require("react");

// shared/logic/widget-logic.ts
var STOPPED = { banked: 0, startedAt: null };
function elapsedMs(clock, now) {
  return clock.banked + (clock.startedAt === null ? 0 : Math.max(0, now - clock.startedAt));
}
function startClock(clock, now) {
  return clock.startedAt === null ? { banked: clock.banked, startedAt: now } : clock;
}
function pauseClock(clock, now) {
  return clock.startedAt === null ? clock : { banked: elapsedMs(clock, now), startedAt: null };
}
function remainingMs(clock, totalMs, now) {
  return Math.max(0, totalMs - elapsedMs(clock, now));
}
function formatClock2(totalSeconds, hours = false) {
  const whole = Number.isFinite(totalSeconds) ? Math.max(0, Math.floor(totalSeconds)) : 0;
  const h = Math.floor(whole / 3600);
  const m = Math.floor(whole % 3600 / 60);
  const s = whole % 60;
  const pad3 = (n) => String(n).padStart(2, "0");
  return h > 0 || hours ? `${h}:${pad3(m)}:${pad3(s)}` : `${pad3(m)}:${pad3(s)}`;
}
function countdownSeconds(remaining) {
  return Math.ceil(remaining / 1e3);
}
function resolveAnswer(answer2, options) {
  if (typeof answer2 === "number") {
    return Number.isInteger(answer2) && answer2 >= 0 && answer2 < options.length ? answer2 : null;
  }
  if (typeof answer2 !== "string") return null;
  const exact = options.indexOf(answer2);
  if (exact >= 0) return exact;
  const wanted = answer2.trim().toLowerCase();
  if (wanted === "") return null;
  const loose = options.findIndex((option) => option.trim().toLowerCase() === wanted);
  return loose >= 0 ? loose : null;
}
function parseQuestion(item) {
  if (!isObject(item)) return null;
  const q = text(item.q).trim();
  const rawOptions = Array.isArray(item.options) ? item.options : [];
  if (q === "" || rawOptions.length < 2 || !rawOptions.every(isScalar)) return null;
  const options = rawOptions.map(text);
  if (options.some((option) => option.trim() === "")) return null;
  const answer2 = resolveAnswer(item.answer, options);
  if (answer2 === null) return null;
  const why = optionalText(item.why)?.trim() || null;
  return { q, options, answer: answer2, why };
}
function parseQuestions(items) {
  const all = list(items);
  const questions = all.map(parseQuestion).filter((question) => question !== null);
  return { questions, skipped: all.length - questions.length };
}
function quizScore(questions, picks) {
  return questions.reduce((sum2, question, index) => sum2 + (picks[index] === question.answer ? 1 : 0), 0);
}
function parseCards(items) {
  const cards = [];
  const entries2 = list(items);
  for (const item of entries2) {
    if (!isObject(item)) continue;
    const front = text(item.front).trim();
    if (front === "") continue;
    cards.push({ front, back: text(item.back).trim() });
  }
  return cards;
}

// client/components/widgets.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
function Timer({ props }) {
  const { theme } = useUiRuntime();
  const totalSeconds = finiteNumber(props.seconds);
  const label5 = optionalText(props.label) ?? (totalSeconds !== null ? "Timer" : "Stopwatch");
  const [clock, setClock] = (0, import_react22.useState)(STOPPED);
  const [now, setNow] = (0, import_react22.useState)(() => Date.now());
  (0, import_react22.useEffect)(() => {
    if (clock.startedAt === null) return;
    const id = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(id);
  }, [clock.startedAt]);
  const running = clock.startedAt !== null;
  const shownSeconds = totalSeconds !== null ? countdownSeconds(remainingMs(clock, totalSeconds * 1e3, now)) : Math.floor(elapsedMs(clock, now) / 1e3);
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
    View,
    {
      style: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 12,
        borderRadius: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { gap: 2 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: label5 }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 22, fontWeight: "700", fontFamily: "monospace" }, children: formatClock2(shownSeconds) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", gap: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            Pressable,
            {
              onPress: () => {
                const t = Date.now();
                setNow(t);
                setClock((c) => c.startedAt === null ? startClock(c, t) : pauseClock(c, t));
              },
              style: {
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 6,
                backgroundColor: theme.colors.accent
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.accentForeground, fontSize: 12.5, fontWeight: "600" }, children: running ? "Pause" : "Start" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            Pressable,
            {
              onPress: () => setClock(STOPPED),
              style: {
                paddingHorizontal: 10,
                paddingVertical: 6,
                borderRadius: 6,
                backgroundColor: theme.colors.surface1
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5 }, children: "Reset" })
            }
          )
        ] })
      ]
    }
  );
}
function Quiz({ props }) {
  const { theme } = useUiRuntime();
  const { questions } = parseQuestions(props.questions);
  const [picks, setPicks] = usePersistedState(
    `quiz:${propsKey(props.questions)}`,
    questions.map(() => null),
    (v) => Array.isArray(v) ? v.map((x) => typeof x === "number" ? x : null) : null
  );
  if (questions.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ErrorLine, { message: "Quiz has no valid questions" });
  const answered = picks.filter((p) => p !== null).length;
  const score = quizScore(questions, picks);
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { gap: 10 }, children: [
    questions.map((q, qIdx) => {
      const picked = picks[qIdx] ?? null;
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
        View,
        {
          style: {
            borderRadius: 8,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface2,
            padding: 12,
            gap: 8
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: [
              qIdx + 1,
              ". ",
              q.q
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(View, { style: { gap: 6 }, children: q.options.map((opt, oIdx) => {
              const isPicked = picked === oIdx;
              const isCorrect = q.answer === oIdx;
              const borderColor = picked === null ? theme.colors.border : isCorrect ? theme.colors.statusSuccess : isPicked ? theme.colors.statusDanger : theme.colors.border;
              return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                Pressable,
                {
                  onPress: () => setPicks((prev) => {
                    const copy = [...prev];
                    copy[qIdx] = oIdx;
                    return copy;
                  }),
                  style: {
                    paddingHorizontal: 10,
                    paddingVertical: 7,
                    borderRadius: 6,
                    borderWidth: isPicked || picked !== null && isCorrect ? 1.5 : StyleSheet.hairlineWidth,
                    borderColor,
                    backgroundColor: theme.colors.surface1
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5 }, children: opt })
                },
                oIdx
              );
            }) }),
            picked !== null && q.why ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: q.why }) : null
          ]
        },
        qIdx
      );
    }),
    answered > 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
      "Score: ",
      score,
      " / ",
      questions.length
    ] }) : null
  ] });
}
function Flashcards({ props }) {
  const { theme } = useUiRuntime();
  const cards = parseCards(props.cards);
  const [index, setIndex] = (0, import_react22.useState)(0);
  const [flipped, setFlipped] = (0, import_react22.useState)(false);
  if (cards.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ErrorLine, { message: "Flashcards has no valid cards" });
  const card = cards[Math.min(index, cards.length - 1)];
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
      Pressable,
      {
        onPress: () => setFlipped((f) => !f),
        style: {
          minHeight: 110,
          borderRadius: 10,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 16,
          justifyContent: "center",
          alignItems: "center",
          gap: 6
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: [
            flipped ? "Back" : "Front",
            " \xB7 Card ",
            index + 1,
            " of ",
            cards.length,
            " (tap to flip)"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 14, fontWeight: "600", textAlign: "center" }, children: flipped ? card.back : card.front })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        Pressable,
        {
          onPress: () => {
            setFlipped(false);
            setIndex((i) => i > 0 ? i - 1 : cards.length - 1);
          },
          style: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6, backgroundColor: theme.colors.surface2 },
          children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12 }, children: "Previous" })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        Pressable,
        {
          onPress: () => {
            setFlipped(false);
            setIndex((i) => (i + 1) % cards.length);
          },
          style: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6, backgroundColor: theme.colors.surface2 },
          children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12 }, children: "Next" })
        }
      )
    ] })
  ] });
}
function Walkthrough({ props }) {
  const { theme, compact } = useUiRuntime();
  const { steps } = parseSteps(props.steps);
  const [stepIdx, setStepIdx] = (0, import_react22.useState)(0);
  if (steps.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ErrorLine, { message: "Walkthrough has no steps" });
  const current = steps[Math.min(stepIdx, steps.length - 1)];
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
    View,
    {
      style: {
        borderRadius: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 12,
        gap: 10
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13.5, fontWeight: "600" }, children: current.title || `Step ${stepIdx + 1}` }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: [
            stepIdx + 1,
            " / ",
            steps.length
          ] })
        ] }),
        current.body ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(MarkdownText, { text: current.body, theme, compact }) : null,
        current.code ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
          View,
          {
            style: {
              borderRadius: 6,
              backgroundColor: theme.colors.surface1,
              padding: 10,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.border
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { selectable: true, style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 12 }, children: current.code })
          }
        ) : null,
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            Pressable,
            {
              disabled: stepIdx === 0,
              onPress: () => setStepIdx((i) => Math.max(0, i - 1)),
              style: {
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 6,
                backgroundColor: theme.colors.surface1,
                opacity: stepIdx === 0 ? 0.4 : 1
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12 }, children: "Back" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            Pressable,
            {
              disabled: stepIdx >= steps.length - 1,
              onPress: () => setStepIdx((i) => Math.min(steps.length - 1, i + 1)),
              style: {
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 6,
                backgroundColor: theme.colors.accent,
                opacity: stepIdx >= steps.length - 1 ? 0.4 : 1
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.accentForeground, fontSize: 12, fontWeight: "600" }, children: "Next" })
            }
          )
        ] })
      ]
    }
  );
}
function Plan({ props }) {
  const { theme, run, answer: answer2 } = useUiRuntime();
  const { steps, error } = readPlan(props.steps);
  const submitLabel = optionalText(props.submit) ?? "Approve plan";
  const [checked, setChecked] = usePersistedState(
    `plan:${propsKey(props.steps)}`,
    initialChecks(steps),
    (v) => Array.isArray(v) ? v.map(Boolean) : null
  );
  const feedback = useItemFeedback(`plan:${propsKey(props.steps)}`, {
    comments: props.comments === true,
    editable: props.editable === true
  });
  if (error) return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ErrorLine, { message: error });
  const total = planTotal(steps, checked);
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { gap: 8 }, children: [
    steps.map((step, idx) => {
      const isOn = checked[idx] !== false;
      const original = { title: step.title, detail: step.detail ?? "" };
      const shown = feedback.fields(idx, original);
      const toggle = () => setChecked((prev) => {
        const next = [...prev];
        next[idx] = !isOn;
        return next;
      });
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
        View,
        {
          style: {
            flexDirection: "row",
            alignItems: "flex-start",
            gap: 10,
            padding: 10,
            borderRadius: 8,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface2
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Pressable, { accessibilityRole: "checkbox", accessibilityState: { checked: isOn }, onPress: toggle, style: { paddingTop: 1 }, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(CheckBox, { checked: isOn }) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flex: 1, gap: 4 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Pressable, { onPress: toggle, style: { flexDirection: "row", justifyContent: "space-between", gap: 8 }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600", flex: 1 }, children: hasOwnNumber(shown.title) ? shown.title : `${idx + 1}. ${shown.title}` }),
                step.estimate ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: step.estimate }) : null
              ] }),
              shown.detail ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(InlineMarkdown, { text: shown.detail, theme }) }) : null,
              step.files.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 6 }, children: step.files.map((f, fIdx) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                Text,
                {
                  style: { color: theme.colors.foregroundMuted, fontFamily: "monospace", fontSize: 11 },
                  children: f.line === null ? f.path : `${f.path}:${f.line}`
                },
                fIdx
              )) }) : null,
              feedback.controls(idx, hasOwnNumber(step.title) ? `step "${step.title}"` : `step ${idx + 1} (${step.title})`, original)
            ] })
          ]
        },
        idx
      );
    }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: total.total ? `Estimated total: ${formatQuantity(total.total)}` : `${checked.filter(Boolean).length} steps selected` }),
      answer2 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.statusSuccess, fontSize: 12 }, children: "Approved" }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        Pressable,
        {
          onPress: () => {
            const msg = planMessage(steps, checked, "");
            if (msg) void run([{ kind: "action", type: "send", text: msg }]);
          },
          style: {
            paddingHorizontal: 12,
            paddingVertical: 7,
            borderRadius: 8,
            backgroundColor: theme.colors.accent
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.accentForeground, fontSize: 12.5, fontWeight: "600" }, children: submitLabel })
        }
      )
    ] })
  ] });
}
function Decision({ props }) {
  const { theme, run } = useUiRuntime();
  const feedback = useItemFeedback(`decision:${propsKey(props.options)}`, { comments: props.comments === true, editable: false });
  const parsed = readDecision(props.options, props.criteria);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ErrorLine, { message: parsed.error });
  const { model } = parsed;
  const [weights, setWeights] = usePersistedState(
    `decision:${propsKey(props)}`,
    model.criteria.map((c) => c.weight),
    (v) => Array.isArray(v) && v.length === model.criteria.length ? v.map((n) => Number(n) || 0) : null
  );
  const ranked = rankOptions(model, weights);
  const step = weightStep(weights);
  const maxW = weightMax(weights);
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { gap: 10 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { gap: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5, fontWeight: "600" }, children: "Criteria weights" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 8 }, children: model.criteria.map((c, cIdx) => {
        const w = weights[cIdx] ?? c.weight;
        return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              paddingHorizontal: 8,
              paddingVertical: 5,
              borderRadius: 6,
              backgroundColor: theme.colors.surface2,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12 }, children: c.name }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                Pressable,
                {
                  onPress: () => setWeights(
                    (prev) => prev.map((val, i) => i === cIdx ? nudgeWeight(val, -1, step, maxW) : val)
                  ),
                  children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 13, paddingHorizontal: 4 }, children: "\u2212" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.accent, fontSize: 12, fontWeight: "600", fontFamily: "monospace" }, children: round(w, 2) }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                Pressable,
                {
                  onPress: () => setWeights(
                    (prev) => prev.map((val, i) => i === cIdx ? nudgeWeight(val, 1, step, maxW) : val)
                  ),
                  children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 13, paddingHorizontal: 4 }, children: "+" })
                }
              )
            ]
          },
          cIdx
        );
      }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(View, { style: { gap: 8 }, children: ranked.map((entry, rIdx) => {
      const opt = model.options[entry.index];
      const isLeader = rIdx === 0;
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
        View,
        {
          style: {
            borderRadius: 8,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface2,
            padding: 10,
            gap: 6
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13.5, fontWeight: "600" }, children: opt.name }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: isLeader ? "700" : "500" }, children: [
                round(entry.total, 2),
                " / ",
                model.scale
              ] })
            ] }),
            opt.pros.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Text, { style: { color: theme.colors.statusSuccess, fontSize: 12 }, children: [
              "+ ",
              opt.pros.join(" \xB7 ")
            ] }) : null,
            opt.cons.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Text, { style: { color: theme.colors.statusWarning, fontSize: 12 }, children: [
              "\u2212 ",
              opt.cons.join(" \xB7 ")
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              Pressable,
              {
                onPress: () => {
                  const msg = decisionMessage(model, entry.index, weights);
                  void run([{ kind: "action", type: "send", text: msg }]);
                },
                style: {
                  alignSelf: "flex-start",
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  borderRadius: 6,
                  backgroundColor: isLeader ? theme.colors.accent : theme.colors.surface1
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
                  Text,
                  {
                    style: {
                      color: isLeader ? theme.colors.accentForeground : theme.colors.foreground,
                      fontSize: 12,
                      fontWeight: "600"
                    },
                    children: [
                      "Go with ",
                      opt.name
                    ]
                  }
                )
              }
            ),
            feedback.controls(entry.index, `option "${opt.name}"`, {})
          ]
        },
        entry.index
      );
    }) })
  ] });
}
function Estimate({ props }) {
  const { theme } = useUiRuntime();
  const { tasks, error } = readEstimate(props.tasks);
  if (error) return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ErrorLine, { message: error });
  const unit = estimateUnit(props.unit);
  const estimates = tasks.map(estimateTask);
  const totals2 = estimateTotals(estimates);
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { gap: 10 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flex: 1, padding: 10, borderRadius: 8, backgroundColor: theme.colors.surface2 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: "P50 (Expected)" }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 16, fontWeight: "700" }, children: formatWithUnit(totals2.p50, unit) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flex: 1, padding: 10, borderRadius: 8, backgroundColor: theme.colors.surface2 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: "P80" }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.accent, fontSize: 16, fontWeight: "700" }, children: formatWithUnit(totals2.p80, unit) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flex: 1, padding: 10, borderRadius: 8, backgroundColor: theme.colors.surface2 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: "P90 (Safe)" }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.statusWarning, fontSize: 16, fontWeight: "700" }, children: formatWithUnit(totals2.p90, unit) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          overflow: "hidden"
        },
        children: estimates.map((est, idx) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
          View,
          {
            style: {
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 10,
              paddingVertical: 8,
              borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
              borderTopColor: theme.colors.border
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, flex: 1 }, children: est.task.title }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12, fontFamily: "monospace" }, children: est.error ? est.error : `${est.task.low} / ${round(est.likely, 1)} / ${est.task.high} ${unit}` })
            ]
          },
          idx
        ))
      }
    )
  ] });
}
function Board({ props }) {
  const { theme, compact } = useUiRuntime();
  const parsed = readBoard(props.items, props.columns);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ErrorLine, { message: parsed.error });
  const board = parsed.value;
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: !compact, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(View, { style: { flexDirection: "row", gap: 10 }, children: board.columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
    View,
    {
      style: {
        width: 230,
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 8,
        gap: 6
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: col.label }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: col.cards.length })
        ] }),
        col.cards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
          View,
          {
            style: {
              borderRadius: 6,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.surface1,
              padding: 8,
              gap: 4
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", gap: 6 }, children: [
                card.key ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11, fontFamily: "monospace" }, children: card.key }) : null,
                card.priority ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.accent, fontSize: 10.5 }, children: card.priority }) : null
              ] }),
              card.url ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ExternalLink2, { href: card.url, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "500" }, children: card.title }) }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "500" }, children: card.title }),
              card.owners.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: card.owners.join(", ") }) : null
            ]
          },
          card.id
        ))
      ]
    },
    col.status
  )) }) });
}
function Roadmap({ props }) {
  const { theme } = useUiRuntime();
  const today = (0, import_react22.useMemo)(() => localDay(/* @__PURE__ */ new Date()), []);
  const parsed = readRoadmap(props.items, today);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ErrorLine, { message: parsed.error });
  const roadmap = parsed.value;
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(View, { style: { gap: 8 }, children: roadmap.lanes.map((lane, lIdx) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface2,
        padding: 10,
        gap: 8
      },
      children: [
        lane.name ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5, fontWeight: "600" }, children: lane.name }) : null,
        lane.items.map((item) => {
          const leftPct = Math.max(0, Math.min(95, axisShare(item.start, roadmap) * 100));
          const rightPct = Math.max(leftPct + 3, Math.min(100, axisShare(item.end + 1, roadmap) * 100));
          const widthPct = Math.max(3, rightPct - leftPct);
          const barColor = item.status === "done" ? theme.colors.statusSuccess : item.status === "blocked" || item.status === "at-risk" ? theme.colors.statusWarning : theme.colors.accent;
          return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { gap: 4 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", gap: 8 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "500" }, children: item.title }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5 }, children: [
                formatRange(item.start, item.end, today),
                " \xB7 ",
                ROADMAP_STATUS_LABEL[item.status]
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(View, { style: { height: 8, borderRadius: 4, backgroundColor: theme.colors.surface1 }, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              View,
              {
                style: {
                  marginLeft: `${leftPct}%`,
                  width: `${widthPct}%`,
                  height: "100%",
                  borderRadius: 4,
                  backgroundColor: barColor
                }
              }
            ) })
          ] }, item.index);
        })
      ]
    },
    lIdx
  )) });
}
function Status({ props }) {
  const { theme } = useUiRuntime();
  const today = (0, import_react22.useMemo)(() => localDay(/* @__PURE__ */ new Date()), []);
  const parsed = readStatus(props.items, today);
  if (!parsed.ok) return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ErrorLine, { message: parsed.error });
  const report = parsed.value;
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
    View,
    {
      style: {
        borderRadius: 8,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        overflow: "hidden"
      },
      children: report.items.map((item, idx) => {
        const color = item.status === "on-track" || item.status === "done" ? theme.colors.statusSuccess : item.status === "at-risk" ? theme.colors.statusWarning : item.status === "off-track" || item.status === "blocked" ? theme.colors.statusDanger : theme.colors.foregroundMuted;
        return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
          View,
          {
            style: {
              paddingHorizontal: 12,
              paddingVertical: 9,
              borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
              borderTopColor: theme.colors.border,
              gap: 3
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }, children: item.name }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Text, { style: { color, fontSize: 11.5, fontWeight: "600" }, children: [
                  item.status ? HEALTH_LABEL[item.status] : item.given ?? "Unknown",
                  item.progress !== null ? ` (${Math.round(item.progress)}%)` : ""
                ] })
              ] }),
              item.note || item.owner || item.due !== null ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
                item.owner,
                item.due !== null ? `Due ${formatDay(item.due, today)}` : null,
                item.note
              ].filter(Boolean).join(" \xB7 ") }) : null
            ]
          },
          item.index
        );
      })
    }
  );
}

// client/render.tsx
var RENDERERS = {
  Card,
  Row,
  Stack,
  Grid,
  Tabs,
  Details,
  Divider,
  When,
  Text: Text2,
  Callout,
  Draft,
  Metric,
  Badge,
  Icon: Icon3,
  KeyValue,
  Image: Image2,
  File,
  Table,
  Chart,
  Sparkline,
  Progress,
  Steps,
  Timeline,
  Tree,
  Code: Code2,
  Snippet,
  Diff,
  Diagram,
  Slider,
  Stepper,
  Toggle,
  Choice,
  Radio,
  Select,
  Checklist,
  ListEditor,
  Input,
  TextArea,
  DateInput,
  Rating,
  Button,
  Form,
  Timer,
  Quiz,
  Flashcards,
  Carousel,
  OptionCards,
  Other,
  Swatches,
  EditableTable,
  FollowUps,
  Entity,
  Sources,
  Hotspots,
  Visual,
  Walkthrough,
  List: List2,
  Calendar: Calendar2,
  Gauge,
  CalendarHeatmap,
  SegmentedBar,
  ImageSearch,
  Gallery,
  Map: MapView,
  Changes,
  Commits,
  PullRequest,
  Threads,
  Tests,
  Json,
  Plan,
  Decision,
  Estimate,
  Environments,
  Board,
  Roadmap,
  Status,
  Findings,
  Coverage,
  Pipeline,
  Dependencies,
  Benchmark,
  Waterfall,
  Treemap,
  Logs,
  StackTrace,
  Compare,
  Provenance,
  Acceptance,
  Transcript
};
registerRenderers(RENDERERS, ButtonGroup);

// client/reply-queue.ts
var import_react23 = require("react");
var EMPTY = [];
var queues = /* @__PURE__ */ new Map();
var listeners = /* @__PURE__ */ new Set();
var storageKey = (agentId) => `genui:queue:${agentId}`;
function queueOf(agentId) {
  const cached = queues.get(agentId);
  if (cached !== void 0) return cached;
  let stored = EMPTY;
  try {
    const parsed = JSON.parse(readStorage(storageKey(agentId)) ?? "[]");
    if (Array.isArray(parsed)) {
      stored = parsed.filter(
        (item) => typeof item?.id === "string" && typeof item?.text === "string"
      );
    }
  } catch {
  }
  queues.set(agentId, stored);
  if (stored.length > 0) void Promise.resolve().then(notify);
  return stored;
}
function notify() {
  for (const listener of listeners) listener();
}
function write(agentId, next) {
  queues.set(agentId, next);
  writeStorage(storageKey(agentId), JSON.stringify(next));
  notify();
}
function setQueued(agentId, id, text4) {
  const current = queueOf(agentId);
  const without = current.filter((item) => item.id !== id);
  const index = current.findIndex((item) => item.id === id);
  if (text4 === null) {
    if (index !== -1) write(agentId, without);
    return;
  }
  const next = [...without];
  next.splice(index === -1 ? next.length : index, 0, { id, text: text4 });
  write(agentId, next);
}
function clearQueue(agentId) {
  if (queueOf(agentId).length > 0) write(agentId, EMPTY);
}
function subscribeQueues(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function useReplyQueue(agentId) {
  return (0, import_react23.useSyncExternalStore)(
    subscribeQueues,
    () => agentId === null ? EMPTY : queueOf(agentId),
    () => EMPTY
  );
}

// client/live-ui.tsx
var import_jsx_runtime17 = require("react/jsx-runtime");
var CRISP_TEXT = {
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
  textRendering: "optimizeLegibility"
};
function readStoredValues(storageKey2) {
  const raw = readStorage(storageKey2);
  if (raw === null) return {};
  try {
    const saved = JSON.parse(raw);
    if (typeof saved !== "object" || saved === null || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved));
  } catch {
    return {};
  }
}
function LiveUi({
  program,
  compileDiagnostics,
  source,
  stateKey,
  data,
  send,
  openFile,
  loadImage,
  readText,
  loadAudio,
  playAudio,
  superseded = false,
  agentId,
  queueAgentId,
  blockKey,
  theme,
  compact,
  platform,
  footerLabel
}) {
  const toast = useToast();
  const initial = (0, import_react24.useMemo)(() => initialState(program, data), [program, data]);
  const [changed, setChanged] = (0, import_react24.useState)(() => readStoredValues(stateKey));
  const state = (0, import_react24.useMemo)(
    () => Object.fromEntries(
      Object.entries(initial).map(([name2, value]) => [
        name2,
        Object.hasOwn(changed, name2) ? changed[name2] : value
      ])
    ),
    [initial, changed]
  );
  (0, import_react24.useEffect)(() => {
    if (Object.keys(changed).length === 0) return;
    writeStorage(stateKey, JSON.stringify(changed));
  }, [stateKey, changed]);
  const answerKey = `${stateKey}:answer`;
  const [answer2, setAnswer] = (0, import_react24.useState)(() => readStorage(answerKey) || null);
  const storeAnswer = (0, import_react24.useCallback)(
    (next) => {
      setAnswer(next);
      writeStorage(answerKey, next ?? "");
    },
    [answerKey]
  );
  const setValue = (0, import_react24.useCallback)(
    (name2, value) => {
      if (Object.hasOwn(initial, name2)) {
        setChanged((prev) => ({ ...prev, [name2]: value }));
      }
    },
    [initial]
  );
  const queueAgent = queueAgentId ?? agentId ?? "local";
  const queue = useReplyQueue(queueAgent);
  const queuePrefix = blockKey ?? stateKey;
  const setQueued2 = (0, import_react24.useCallback)(
    (id, text4) => setQueued(queueAgent, `${queuePrefix}:${id}`, text4),
    [queueAgent, queuePrefix]
  );
  const runAction = (0, import_react24.useCallback)(
    async (action) => {
      switch (action.type) {
        case "set":
          setValue(action.name, action.value);
          return;
        case "queue": {
          const id = `queue:${action.text}`;
          const queued = queueOf(queueAgent).some((item) => item.id === `${queuePrefix}:${id}`);
          setQueued2(id, queued ? null : action.text);
          return;
        }
        case "send":
          await answerThenDeliver(
            answer2,
            action.text,
            storeAnswer,
            () => send(composeReply(queueOf(queueAgent).map((item) => item.text), action.text))
          );
          clearQueue(queueAgent);
          return;
        case "openUrl":
          await openExternalUrl(action.url);
          return;
        case "copy":
          await copyText(action.text);
          toast.show("Copied", { variant: "success" });
          return;
      }
    },
    [answer2, storeAnswer, queueAgent, queuePrefix, send, setQueued2, setValue, toast]
  );
  const runtime = (0, import_react24.useMemo)(
    () => ({
      setValue,
      openFile,
      loadImage,
      readText,
      loadAudio,
      playAudio,
      answer: answer2,
      dismiss: () => storeAnswer(DISMISSED_ANSWER),
      queue,
      setQueued: setQueued2,
      queued: (id) => queue.find((item) => item.id === `${queuePrefix}:${id}`)?.text ?? null,
      superseded,
      agentId,
      blockKey,
      theme,
      compact,
      platform,
      async run(actions) {
        try {
          for (const action of actions) await runAction(action);
        } catch (cause) {
          toast.error(cause instanceof Error ? cause.message : String(cause));
        }
      }
    }),
    [
      setValue,
      openFile,
      loadImage,
      readText,
      loadAudio,
      playAudio,
      answer2,
      storeAnswer,
      queue,
      queuePrefix,
      setQueued2,
      superseded,
      agentId,
      blockKey,
      theme,
      compact,
      platform,
      runAction,
      toast
    ]
  );
  const { roots, diagnostics } = (0, import_react24.useMemo)(
    () => evaluate(program, state, data),
    [program, state, data]
  );
  const allDiagnostics = (0, import_react24.useMemo)(
    () => [...compileDiagnostics, ...diagnostics],
    [compileDiagnostics, diagnostics]
  );
  const files = (0, import_react24.useMemo)(() => collectLoads(program), [program]);
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(UiRuntimeContext.Provider, { value: runtime, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(View, { style: { gap: 6, marginVertical: 4, ...CRISP_TEXT }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(View, { style: { gap: compact ? 8 : 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(RenderNodes, { nodes: roots, isolate: true }) }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      SourceFooter,
      {
        source,
        diagnostics: allDiagnostics,
        fileCount: files.length,
        theme,
        label: footerLabel
      }
    )
  ] }) });
}
function SourceFooter({
  source,
  diagnostics,
  fileCount,
  theme,
  label: label5
}) {
  const [open, setOpen] = (0, import_react24.useState)(false);
  const toast = useToast();
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(View, { style: { gap: 4 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
      label5 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11, fontFamily: "monospace" }, children: label5 }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(View, {}),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 10 }, children: [
        diagnostics.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Text, { style: { color: theme.colors.statusWarning, fontSize: 11 }, children: [
          diagnostics.length,
          " warning",
          diagnostics.length === 1 ? "" : "s"
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
          Pressable,
          {
            onPress: () => setOpen((o) => !o),
            style: { flexDirection: "row", alignItems: "center", gap: 4 },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon2, { name: "Code", size: 11, color: theme.colors.foregroundMuted }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: [
                open ? "Hide source" : "Source",
                fileCount > 0 ? ` (${fileCount} file${fileCount === 1 ? "" : "s"})` : ""
              ] })
            ]
          }
        )
      ] })
    ] }),
    open ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
      View,
      {
        style: {
          borderRadius: 8,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface2,
          padding: 10,
          gap: 8
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11 }, children: "Spec source" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              Pressable,
              {
                onPress: () => {
                  void copyText(source).then(
                    () => toast.show("Source copied", { variant: "success" }),
                    () => toast.error("Could not copy")
                  );
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon2, { name: "Copy", size: 12, color: theme.colors.foregroundMuted })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            Text,
            {
              selectable: true,
              style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 11.5 },
              children: source
            }
          ),
          diagnostics.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(View, { style: { gap: 2 }, children: diagnostics.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            Text,
            {
              style: {
                color: d.severity === "error" ? theme.colors.statusDanger : theme.colors.statusWarning,
                fontFamily: "monospace",
                fontSize: 11
              },
              children: [
                d.line,
                ":",
                d.column,
                " ",
                d.severity,
                ": ",
                d.message
              ]
            },
            i
          )) }) : null
        ]
      }
    ) : null
  ] });
}
function AppBlockView({
  html,
  complete,
  theme
}) {
  const containerRef = (0, import_react24.useRef)(null);
  const [height, setHeight] = (0, import_react24.useState)(180);
  const [error, setError] = (0, import_react24.useState)(null);
  const webSupported = canRenderWebIframe();
  (0, import_react24.useEffect)(() => {
    if (!complete || !webSupported || !containerRef.current) return;
    setError(null);
    return mountSandboxedAppIframe(containerRef.current, {
      html,
      theme,
      height,
      onHeight: setHeight,
      onError: setError
    });
  }, [complete, html, theme, webSupported]);
  if (!complete) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      View,
      {
        style: {
          borderRadius: 12,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface1,
          padding: 16
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12.5 }, children: "Building app\u2026" })
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(View, { style: { gap: 6, marginVertical: 4 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
      View,
      {
        style: {
          borderRadius: 12,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface1,
          padding: 12,
          gap: 6
        },
        children: [
          webSupported ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(View, { ref: containerRef, style: { width: "100%", minHeight: height } }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(View, { style: { gap: 6 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: "Interactive HTML app (open on desktop or web to run):" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              Text,
              {
                selectable: true,
                style: { color: theme.colors.foreground, fontFamily: "monospace", fontSize: 11.5 },
                children: html
              }
            )
          ] }),
          error ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Text, { style: { color: theme.colors.statusDanger, fontSize: 11.5 }, children: error }) : null
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SourceFooter, { source: html, diagnostics: [], fileCount: 0, theme })
  ] });
}
function SpecBlockView({
  code,
  complete,
  stateKey,
  scope,
  send,
  openFile,
  playAudio,
  theme,
  compact,
  platform,
  footerLabel,
  queueAgentId
}) {
  const result = (0, import_react24.useMemo)(() => compileStreaming(code), [code]);
  const lastGood = (0, import_react24.useRef)(result.program === null ? null : result);
  if (result.program !== null) lastGood.current = result;
  const shown = lastGood.current;
  const data = useLoadedData(scope, shown?.program ?? null);
  const loadImage = useImageLoader(scope);
  const readText = useTextLoader(scope);
  const loadAudio = useAudioLoader(scope);
  if (!shown?.program) {
    if (!complete) {
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        View,
        {
          style: {
            borderRadius: 12,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface1,
            padding: 16
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12.5 }, children: "Building UI\u2026" })
        }
      );
    }
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
      View,
      {
        style: {
          borderRadius: 10,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.statusDanger,
          backgroundColor: theme.colors.surface1,
          padding: 12,
          gap: 6
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Text, { style: { color: theme.colors.statusDanger, fontSize: 12.5, fontWeight: "600" }, children: "This UI couldn't be rendered" }),
          result.diagnostics.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            Text,
            {
              style: { color: theme.colors.foregroundMuted, fontFamily: "monospace", fontSize: 11.5 },
              children: [
                d.line,
                ":",
                d.column,
                " ",
                d.severity,
                ": ",
                d.message
              ]
            },
            idx
          )),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SourceFooter, { source: code, diagnostics: result.diagnostics, fileCount: 0, theme })
        ]
      }
    );
  }
  const agentId = scope === "gallery" ? null : scope.agentId;
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
    LiveUi,
    {
      program: shown.program,
      compileDiagnostics: result.complete ? result.diagnostics : [],
      source: code,
      stateKey,
      data,
      send,
      openFile,
      loadImage,
      readText,
      loadAudio,
      playAudio,
      agentId,
      queueAgentId,
      blockKey: scope === "gallery" ? null : stateKey,
      theme,
      compact,
      platform,
      footerLabel
    }
  );
}

// client/gallery.tsx
var import_react25 = require("react");

// shared/logic/gallery-search.ts
var GALLERY_GROUPS = [
  "Layout",
  "Content",
  "Media",
  "Data",
  "Inputs",
  "Widgets",
  "Project",
  "Dev",
  "Manage",
  "Evidence"
];
function componentsIn(group) {
  return Object.keys(COMPONENTS).filter((name2) => COMPONENTS[name2].group === group);
}
var GALLERY_ORDER = GALLERY_GROUPS.flatMap(componentsIn);
var RANK = { prefix: 0, name: 1, group: 2, detail: 3 };
function searchComponents(query, variants = /* @__PURE__ */ new Map()) {
  const needle = query.trim().toLowerCase();
  if (needle === "") return [];
  const found = [];
  for (const name2 of GALLERY_ORDER) {
    const spec = COMPONENTS[name2];
    const at2 = name2.toLowerCase().indexOf(needle);
    let kind = null;
    if (at2 === 0) kind = "prefix";
    else if (at2 > 0) kind = "name";
    else if (spec.group.toLowerCase().startsWith(needle)) kind = "group";
    else if (spec.summary?.toLowerCase().includes(needle) || (variants.get(name2) ?? []).some((variant) => variant.toLowerCase().includes(needle))) {
      kind = "detail";
    }
    if (kind !== null) found.push({ name: name2, kind, at: at2 >= 0 ? at2 : null });
  }
  return found.sort((a, b) => RANK[a.kind] - RANK[b.kind]);
}

// client/gallery.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
var COMPONENT_COUNT = Object.keys(COMPONENTS).length;
var SPEC_CACHE = /* @__PURE__ */ new Map();
var SPEC_CACHE_LIMIT = 256;
function rememberSpec(file, source) {
  if (!SPEC_CACHE.has(file) && SPEC_CACHE.size >= SPEC_CACHE_LIMIT) {
    const oldest = SPEC_CACHE.keys().next().value;
    if (oldest !== void 0) SPEC_CACHE.delete(oldest);
  }
  SPEC_CACHE.set(file, source);
}
function describeError(cause) {
  if (cause instanceof Error) {
    return cause.name === "AbortError" ? "\u8BF7\u6C42\u88AB\u53D6\u6D88" : cause.message;
  }
  return String(cause);
}
var GROUP_LABELS = {
  Layout: "\u5E03\u5C40",
  Content: "\u5185\u5BB9",
  Media: "\u5A92\u4F53",
  Data: "\u6570\u636E",
  Inputs: "\u8F93\u5165",
  Widgets: "\u5C0F\u7EC4\u4EF6",
  Project: "\u9879\u76EE",
  Dev: "\u5F00\u53D1",
  Manage: "\u7BA1\u7406",
  Evidence: "\u8BC1\u636E"
};
var PLAYGROUND_SPEC = `$seats = 12
$plan = "Pro"
price = $plan == "Pro" ? 29 : 12
Card("Interactive Pricing Calculator", [
  Row([Choice($plan, ["Basic", "Pro"]), Slider($seats, 1, 50, label: "Seats")]),
  Row([
    Metric("Per seat", "$" + fmt(price)),
    Metric("Monthly total", "$" + fmt(price * $seats), tone: "good")
  ]),
  Button("Select " + $plan + " (" + $seats + " seats)", Send("Selected " + $plan + " with " + $seats + " seats"), variant: "primary")
])`;
function isComponent(name2) {
  return Object.hasOwn(COMPONENTS, name2);
}
function componentOfFile(file) {
  const prefix = file.replace(/\.ui$/, "").split("-")[0] ?? "";
  return isComponent(prefix) ? prefix : null;
}
function GalleryScreen(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
    GalleryBody,
    {
      theme: props.theme,
      compact: props.layout.compact,
      platform: props.layout.platform,
      playAudio: props.playAudio,
      initialComponent: props.params.component ?? null
    }
  );
}
function GalleryBody({
  theme,
  compact,
  platform,
  playAudio,
  initialComponent
}) {
  const listGallery = useRpc(galleryListRpc);
  const [files, setFiles] = (0, import_react25.useState)([]);
  const [activeGroup, setActiveGroup] = (0, import_react25.useState)("Layout");
  const [selectedComponent, setSelectedComponent] = (0, import_react25.useState)(
    initialComponent && isComponent(initialComponent) ? initialComponent : null
  );
  const [query, setQuery] = (0, import_react25.useState)("");
  const [mode, setMode] = (0, import_react25.useState)("browse");
  const [playgroundCode, setPlaygroundCode] = (0, import_react25.useState)(PLAYGROUND_SPEC);
  (0, import_react25.useEffect)(() => {
    let live = true;
    void listGallery({}).then((res) => {
      if (live) setFiles(res.names);
    });
    return () => {
      live = false;
    };
  }, [listGallery]);
  const byComponent = (0, import_react25.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const f of files) {
      const comp = componentOfFile(f);
      if (!comp) continue;
      map.set(comp, [...map.get(comp) ?? [], f]);
    }
    return map;
  }, [files]);
  const searchResults = (0, import_react25.useMemo)(() => {
    if (!query.trim()) return null;
    return searchComponents(query, byComponent).map((m) => m.name);
  }, [byComponent, query]);
  const visibleComponents = (0, import_react25.useMemo)(() => {
    if (selectedComponent) return [selectedComponent];
    if (searchResults) return searchResults;
    return componentsIn(activeGroup);
  }, [activeGroup, searchResults, selectedComponent]);
  const toast = useToast();
  const sendPreview = (0, import_react25.useCallback)(
    async (msg) => {
      toast.show(`\u9884\u89C8\u6A21\u5F0F\uFF0C\u5C06\u53D1\u9001\uFF1A${msg}`, { variant: "info" });
    },
    [toast]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
    ScrollView,
    {
      style: { flex: 1, backgroundColor: theme.colors.surface0 },
      contentContainerStyle: {
        padding: compact ? 14 : 24,
        gap: 16,
        maxWidth: 960,
        width: "100%",
        alignSelf: "center"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(View, { style: { gap: 2, flex: 1 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: compact ? 18 : 22, fontWeight: "700" }, children: "\u4EA4\u4E92\u5F0F UI \u7EC4\u4EF6\u753B\u5ECA" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12.5 }, children: [
              COMPONENT_COUNT,
              " \u4E2A\u7EC4\u4EF6 \xB7 10 \u4E2A\u5206\u7EC4 \xB7 ",
              files.length,
              " \u4E2A\u5B9E\u65F6\u793A\u4F8B"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(View, { style: { flexDirection: "row", gap: 6 }, children: ["browse", "playground"].map((tab) => {
            const active = mode === tab;
            return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              Pressable,
              {
                onPress: () => setMode(tab),
                style: {
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 8,
                  backgroundColor: active ? theme.colors.accent : theme.colors.surface1
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                  Text,
                  {
                    style: {
                      color: active ? theme.colors.accentForeground : theme.colors.foreground,
                      fontSize: 12.5,
                      fontWeight: "600"
                    },
                    children: tab === "browse" ? "\u6D4F\u89C8" : "\u6F14\u7EC3\u573A"
                  }
                )
              },
              tab
            );
          }) })
        ] }),
        mode === "playground" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(View, { style: { gap: 12 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12.5 }, children: "\u7F16\u8F91\u4E0B\u65B9 ```ui \u58F0\u660E\u4EE3\u7801\uFF0C\u5B9E\u65F6\u9884\u89C8\u4EA4\u4E92\u6548\u679C\uFF1A" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            TextInput,
            {
              multiline: true,
              value: playgroundCode,
              onChangeText: setPlaygroundCode,
              style: {
                minHeight: 160,
                borderRadius: 10,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.surface1,
                color: theme.colors.foreground,
                fontFamily: "monospace",
                fontSize: 12.5,
                padding: 12,
                textAlignVertical: "top"
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            SpecBlockView,
            {
              code: playgroundCode,
              complete: true,
              stateKey: "paseo.genui.playground",
              scope: "gallery",
              send: sendPreview,
              openFile: null,
              playAudio,
              theme,
              compact,
              platform
            }
          )
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(View, { style: { gap: 10 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              TextInput,
              {
                value: query,
                onChangeText: (txt) => {
                  setQuery(txt);
                  if (txt.trim()) setSelectedComponent(null);
                },
                placeholder: `\u641C\u7D22 ${COMPONENT_COUNT} \u4E2A\u7EC4\u4EF6\uFF08\u5982 Table\u3001Chart\u3001Diagram\u3001Decision\u3001Plan\uFF09\u2026`,
                placeholderTextColor: theme.colors.foregroundMuted,
                style: {
                  borderRadius: 8,
                  borderWidth: StyleSheet.hairlineWidth,
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surface1,
                  color: theme.colors.foreground,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  fontSize: 13
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(View, { style: { flexDirection: "row", gap: 6 }, children: GALLERY_GROUPS.map((group) => {
              const active = !selectedComponent && !query.trim() && activeGroup === group;
              return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                Pressable,
                {
                  onPress: () => {
                    setActiveGroup(group);
                    setSelectedComponent(null);
                    setQuery("");
                  },
                  style: {
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 999,
                    backgroundColor: active ? theme.colors.accent : theme.colors.surface1,
                    borderWidth: StyleSheet.hairlineWidth,
                    borderColor: active ? theme.colors.foregroundMuted : theme.colors.border
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
                    Text,
                    {
                      style: {
                        color: active ? theme.colors.accentForeground : theme.colors.foreground,
                        fontSize: 12,
                        fontWeight: active ? "600" : "400"
                      },
                      children: [
                        GROUP_LABELS[group],
                        " (",
                        componentsIn(group).length,
                        ")"
                      ]
                    }
                  )
                },
                group
              );
            }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(View, { style: { flexDirection: "row", flexWrap: "wrap", gap: 6 }, children: componentsIn(activeGroup).map((comp) => {
              const active = selectedComponent === comp;
              return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                Pressable,
                {
                  onPress: () => setSelectedComponent(active ? null : comp),
                  style: {
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 6,
                    backgroundColor: active ? theme.colors.surface2 : "transparent",
                    borderWidth: StyleSheet.hairlineWidth,
                    borderColor: active ? theme.colors.foregroundMuted : theme.colors.border
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                    Text,
                    {
                      style: {
                        color: active ? theme.colors.foreground : theme.colors.foregroundMuted,
                        fontSize: 11.5,
                        fontFamily: "monospace"
                      },
                      children: comp
                    }
                  )
                },
                comp
              );
            }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(View, { style: { gap: 20 }, children: visibleComponents.map((comp) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            GalleryComponentSection,
            {
              name: comp,
              files: byComponent.get(comp) ?? [],
              theme,
              compact,
              platform,
              playAudio,
              send: sendPreview
            },
            comp
          )) })
        ] })
      ]
    }
  );
}
function GalleryComponentSection({
  name: name2,
  files,
  theme,
  compact,
  platform,
  playAudio,
  send
}) {
  const [expandedAll, setExpandedAll] = (0, import_react25.useState)(false);
  const shownFiles = expandedAll ? files : files.slice(0, 1);
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(View, { style: { gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(View, { style: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(View, { style: { flex: 1, gap: 2 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 15, fontWeight: "700" }, children: name2 }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
          Text,
          {
            selectable: true,
            style: { color: theme.colors.foregroundMuted, fontSize: 11.5, fontFamily: "monospace" },
            children: componentSignature(name2)
          }
        )
      ] }),
      files.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Pressable, { onPress: () => setExpandedAll((e) => !e), children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Text, { style: { color: theme.colors.accent, fontSize: 12 }, children: expandedAll ? "\u4EC5\u770B\u4E3B\u793A\u4F8B" : `\u67E5\u770B\u5168\u90E8 ${files.length} \u4E2A\u793A\u4F8B` }) }) : null
    ] }),
    shownFiles.map((file) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
      GalleryExampleCard,
      {
        file,
        theme,
        compact,
        platform,
        playAudio,
        send
      },
      file
    ))
  ] });
}
function GalleryExampleCard({
  file,
  theme,
  compact,
  platform,
  playAudio,
  send
}) {
  const getSpec = useRpc(galleryGetRpc);
  const [source, setSource] = (0, import_react25.useState)(() => SPEC_CACHE.get(file) ?? null);
  const [error, setError] = (0, import_react25.useState)(null);
  const [retryKey, setRetryKey] = (0, import_react25.useState)(0);
  (0, import_react25.useEffect)(() => {
    const cached = SPEC_CACHE.get(file);
    if (cached !== void 0) {
      setSource(cached);
      setError(null);
      return;
    }
    const controller = new AbortController();
    let live = true;
    setSource(null);
    setError(null);
    void getSpec({ name: file }, { signal: controller.signal }).then((res) => {
      if (!live) return;
      rememberSpec(file, res.source);
      setSource(res.source);
      setError(null);
    }).catch((cause) => {
      if (!live || controller.signal.aborted) return;
      setError(describeError(cause));
    });
    return () => {
      live = false;
      controller.abort();
    };
  }, [file, getSpec, retryKey]);
  if (error !== null) {
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
      View,
      {
        style: {
          padding: 12,
          borderRadius: 10,
          backgroundColor: theme.colors.surface1,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          gap: 8
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(Text, { style: { color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }, children: [
            "\u793A\u4F8B ",
            file,
            " \u52A0\u8F7D\u5931\u8D25"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(Text, { selectable: true, style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
            "\u539F\u56E0\uFF1A",
            error
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            Pressable,
            {
              onPress: () => setRetryKey((key) => key + 1),
              style: {
                alignSelf: "flex-start",
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 6,
                backgroundColor: theme.colors.accent
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Text, { style: { color: theme.colors.accentForeground, fontSize: 12, fontWeight: "600" }, children: "\u91CD\u8BD5" })
            }
          )
        ]
      }
    );
  }
  if (source === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
      View,
      {
        style: {
          padding: 12,
          borderRadius: 10,
          backgroundColor: theme.colors.surface1,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: [
          "\u6B63\u5728\u52A0\u8F7D ",
          file,
          "\u2026"
        ] })
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
    SpecBlockView,
    {
      code: source,
      complete: true,
      stateKey: `paseo.genui.gallery:${file}`,
      scope: "gallery",
      send,
      openFile: null,
      playAudio,
      theme,
      compact,
      platform,
      footerLabel: `gallery/${file}`
    }
  );
}

// client/settings.tsx
var import_react26 = __toESM(require("react"), 1);
var import_jsx_runtime19 = require("react/jsx-runtime");
var COMPONENT_COUNT2 = Object.keys(COMPONENTS).length;
var HINT_INSTRUCTIONS = "\u521B\u5EFA\u65B0\u4F1A\u8BDD\u65F6\uFF0C\u81EA\u52A8\u5C06\u5305\u542B " + COMPONENT_COUNT2 + " \u4E2A\u7EC4\u4EF6\u7684 ```ui \u4E0E ```app \u8BED\u6CD5\u53C2\u8003\u9644\u52A0\u5230\u7CFB\u7EDF\u63D0\u793A\u8BCD\u4E2D\u3002";
var HINT_REPAIR = "\u5F53\u56DE\u590D\u4E2D\u7684 ```ui \u4EE3\u7801\u5757\u6E32\u67D3\u62A5\u9519\u65F6\uFF0C\u81EA\u52A8\u5411\u667A\u80FD\u4F53\u8FFD\u53D1\u4E00\u6B21\u4FEE\u590D\u8BF7\u6C42\u3002\u8BE5\u8FFD\u53D1\u4F1A\u89E6\u53D1\u65B0\u4E00\u8F6E\u56DE\u590D\uFF0C\u7ED3\u675F\u540E\u4F1A\u8BDD\u5C06\u91CD\u65B0\u6807\u8BB0\u4E3A\u672A\u8BFB\u3002";
var HINT_SIDEBAR = "\u5173\u95ED\u540E\u9690\u85CF\u5DE6\u4FA7\u8FB9\u680F\u7684\u300CGen-UI \u7EC4\u4EF6\u753B\u5ECA\u300D\u5165\u53E3\uFF0C\u4ECD\u53EF\u901A\u8FC7 /genui-gallery \u547D\u4EE4\u968F\u65F6\u6253\u5F00\u753B\u5ECA\u3002";
var HINT_LOOKUPS = "\u5141\u8BB8 ImageSearch\uFF08Wikimedia Commons\uFF09\u3001Map\uFF08Photon \u5730\u7406\u7F16\u7801\u4E0E OpenStreetMap \u74E6\u7247\uFF09\u53CA\u5916\u94FE Image \u901A\u8FC7\u672C\u63D2\u4EF6\u5728 DSH \u5BBF\u4E3B\u7AEF\u7684\u670D\u52A1\u7AEF\u4EE3\u7406\u8BBF\u95EE\u5916\u90E8\u8D44\u6E90\uFF08\u5185\u7F6E\u79C1\u7F51 IP \u9632\u62A4\u4E0E\u7F13\u5B58\uFF09\u3002";
var HINT_FOLDERS = "\u9664\u5DE5\u4F5C\u533A\u3001\u4F1A\u8BDD\u4E34\u65F6\u76EE\u5F55\u4E0E /tmp \u5916\uFF0C\u5141\u8BB8 Load\u3001Snippet \u548C Image \u8BFB\u53D6\u7684\u989D\u5916\u76EE\u5F55\u8DEF\u5F84\uFF08\u591A\u4E2A\u76EE\u5F55\u7528\u82F1\u6587\u9017\u53F7\u6216\u6362\u884C\u5206\u9694\uFF09\u3002";
function GenUiSettingsScreen({ theme }) {
  const settings = useSettings(genuiSettings);
  const toast = useToast();
  const [folders, setFolders] = import_react26.default.useState(null);
  if (settings.status === "loading") {
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(View, { style: { padding: 16 }, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 13 }, children: "\u6B63\u5728\u52A0\u8F7D\u914D\u7F6E\u2026" }) });
  }
  if (settings.status !== "ready") {
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(View, { style: { padding: 16 }, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Text, { style: { color: theme.colors.statusDanger, fontSize: 13 }, children: settings.error }) });
  }
  const { values, revision, save } = settings;
  const persist = (next) => {
    void save(next, revision).then(
      () => toast.show("\u914D\u7F6E\u5DF2\u4FDD\u5B58", { variant: "success" }),
      (cause) => toast.error(cause instanceof Error ? cause.message : String(cause))
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(View, { style: { gap: 16 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(SettingsSection, { title: "\u667A\u80FD\u4F53\u6307\u4EE4", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(SettingsCard, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        SettingsSwitch,
        {
          label: "\u81EA\u52A8\u4E3A\u65B0\u4F1A\u8BDD\u6CE8\u5165\u4EA4\u4E92\u5F0F UI \u89C4\u8303",
          hint: HINT_INSTRUCTIONS,
          value: values.autoInstructions,
          onValueChange: (autoInstructions) => {
            persist({ ...values, autoInstructions });
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        SettingsSwitch,
        {
          label: "\u6E32\u67D3\u5931\u8D25\u65F6\u81EA\u52A8\u8BF7\u6C42\u667A\u80FD\u4F53\u4FEE\u590D",
          hint: HINT_REPAIR,
          value: values.autoRepair,
          onValueChange: (autoRepair) => {
            persist({ ...values, autoRepair });
          }
        }
      )
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(SettingsSection, { title: "\u4FA7\u8FB9\u680F", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(SettingsCard, { children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      SettingsSwitch,
      {
        label: "\u5728\u4FA7\u8FB9\u680F\u663E\u793A Gen-UI \u7EC4\u4EF6\u753B\u5ECA\u5165\u53E3",
        hint: HINT_SIDEBAR,
        value: values.sidebarItem,
        onValueChange: (sidebarItem) => {
          persist({ ...values, sidebarItem });
        }
      }
    ) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(SettingsSection, { title: "\u7F51\u7EDC\u4E0E\u5728\u7EBF\u68C0\u7D22", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(SettingsCard, { children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      SettingsSwitch,
      {
        label: "\u5141\u8BB8\u8054\u7F51\u68C0\u7D22\u4E0E\u5730\u56FE\u74E6\u7247",
        hint: HINT_LOOKUPS,
        value: values.webLookups,
        onValueChange: (webLookups) => {
          persist({ ...values, webLookups });
        }
      }
    ) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(SettingsSection, { title: "\u672C\u5730\u6587\u4EF6\u8BFB\u53D6", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(SettingsCard, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        SettingsInput,
        {
          label: "\u989D\u5916\u53EF\u8BFB\u76EE\u5F55",
          hint: HINT_FOLDERS,
          initialValue: values.extraFolders,
          placeholder: "~/dev/scratch",
          onChangeText: setFolders
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        SettingsAction,
        {
          label: "\u5E94\u7528\u76EE\u5F55\u914D\u7F6E\u53D8\u66F4",
          actionLabel: "\u4FDD\u5B58",
          disabled: folders === null || folders === values.extraFolders,
          onPress: () => {
            if (folders !== null) persist({ ...values, extraFolders: folders });
          }
        }
      )
    ] }) })
  ] });
}

// src/dsh/file-address.ts
function isWindowsStylePath(value) {
  return /^[A-Za-z]:[/\\]/.test(value) || value.startsWith("\\\\");
}
function isAbsoluteWorkspacePath(filePath2) {
  return filePath2.startsWith("/") || isWindowsStylePath(filePath2);
}
function encodeSegment(segment) {
  return encodeURIComponent(segment).replace(/%3A/gi, ":");
}
function encodeFilePath(filePath2) {
  return filePath2.split("/").map(encodeSegment).join("/");
}
function sessionFileAddress(sessionId, filePath2) {
  const normalized = filePath2.replace(/\\/g, "/").replace(/^(?:\.\/)+/, "");
  return `dsh-resource://file/session/${encodeSegment(sessionId)}/${encodeFilePath(normalized)}`;
}
function fileAddressFor(sessionId, cwd, filePath2) {
  const normalized = filePath2.replace(/\\/g, "/");
  if (!isAbsoluteWorkspacePath(normalized)) {
    return sessionFileAddress(sessionId, normalized);
  }
  const root = cwd ? cwd.replace(/\\/g, "/").replace(/\/+$/, "") : "";
  if (root !== "" && normalized === root) {
    return sessionFileAddress(sessionId, "");
  }
  if (root !== "" && normalized.startsWith(`${root}/`)) {
    return sessionFileAddress(sessionId, normalized.slice(root.length + 1));
  }
  return sessionFileAddress(sessionId, normalized);
}

// src/dsh/client.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
var name = "@liuxing7954/dsh-plugin-genui";
var inject = ["slots"];
function hashPrefix(text4) {
  let h = 2166136261;
  const limit = Math.min(text4.length, 256);
  for (let i = 0; i < limit; i++) {
    h ^= text4.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}
var activeAudio = null;
function createWebAudioPlayer() {
  return async (uri) => {
    try {
      if (activeAudio) {
        activeAudio.pause();
        activeAudio.src = "";
        activeAudio = null;
      }
      const audio = new Audio(uri);
      activeAudio = audio;
      audio.onended = () => {
        if (activeAudio === audio) activeAudio = null;
      };
      audio.onerror = () => {
        if (activeAudio === audio) activeAudio = null;
      };
      await audio.play();
    } catch {
    }
  };
}
var playWebAudio = createWebAudioPlayer();
var CRISP_TEXT2 = {
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
  textRendering: "optimizeLegibility"
};
function safeSoftInject(ctx, serviceName, setter) {
  try {
    const existing = ctx.get?.(serviceName);
    if (existing !== void 0) setter(existing);
  } catch {
  }
  if (typeof ctx.inject !== "function") return;
  try {
    ctx.inject([serviceName], (scope) => {
      const resolved = scope?.[serviceName] ?? scope?.get?.(serviceName);
      setter(resolved);
      return () => setter(void 0);
    });
  } catch {
  }
}
function apply(ctx) {
  const anyCtx = ctx;
  let sessionsSvc;
  let sidebarRightSvc;
  safeSoftInject(anyCtx, "sessions", (svc) => {
    sessionsSvc = svc;
  });
  safeSoftInject(anyCtx, "sidebarRight", (svc) => {
    sidebarRightSvc = svc;
  });
  const sendPromptToSession = async (sessionId, text4) => {
    const binding = sessionsSvc?.binding?.(sessionId);
    if (binding?.session?.prompt) {
      await binding.session.prompt([{ type: "text", text: text4 }], "queue");
    }
  };
  const openFileInSession = (sessionId, filePath2, line) => {
    if (!sidebarRightSvc?.openResource) return false;
    const binding = sessionsSvc?.binding?.(sessionId);
    const snapCwd = binding?.session?.getSnapshot?.()?.header?.cwd;
    const listCwd = sessionsSvc?.list?.getSnapshot?.()?.byId?.[sessionId]?.cwd;
    const cwd = snapCwd ?? listCwd;
    const address = fileAddressFor(sessionId, cwd, filePath2);
    sidebarRightSvc.openResource(address, line !== void 0 ? { params: { line } } : void 0);
    return true;
  };
  function UiFenceLayer(props) {
    const theme = useDshTheme();
    const fallbackId = (0, import_react27.useId)();
    const agentId = props.sessionId ?? "default";
    const metaKey2 = props.meta && typeof props.meta === "object" && "key" in props.meta ? String(props.meta.key) : void 0;
    const stateKey = (0, import_react27.useMemo)(
      () => `dsh.genui:${agentId}:${metaKey2 ?? fallbackId}:${hashPrefix(props.code.slice(0, 120))}`,
      [agentId, metaKey2, fallbackId]
    );
    const send = (0, import_react27.useCallback)(
      async (text4) => {
        if (props.sendPrompt) await props.sendPrompt(text4);
        else await sendPromptToSession(agentId, text4);
      },
      [agentId, props.sendPrompt]
    );
    const openFile = (0, import_react27.useCallback)(
      (filePath2, line) => {
        if (props.openWorkspaceFile) return props.openWorkspaceFile(filePath2, line);
        return openFileInSession(agentId, filePath2, line);
      },
      [agentId, props.openWorkspaceFile]
    );
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      SpecBlockView,
      {
        code: props.code,
        complete: !props.streaming,
        stateKey,
        scope: { agentId },
        send,
        openFile,
        playAudio: playWebAudio,
        theme,
        compact: false,
        platform: "web"
      }
    );
  }
  function AppFenceLayer(props) {
    const theme = useDshTheme();
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(AppBlockView, { html: props.code, complete: !props.streaming, theme });
  }
  anyCtx.slots.inject("conversation.chat.markdown.fence", () => {
    const offUi = anyCtx.slots.register(
      {
        name: "conversation.chat.markdown.fence",
        key: "ui",
        id: "@liuxing7954/dsh-plugin-genui/fence/ui",
        inject: (sessionId) => ({
          sessionId,
          sendPrompt: (text4) => sendPromptToSession(sessionId, text4),
          openWorkspaceFile: (p, line) => openFileInSession(sessionId, p, line)
        })
      },
      UiFenceLayer
    );
    const offApp = anyCtx.slots.register(
      {
        name: "conversation.chat.markdown.fence",
        key: "app",
        id: "@liuxing7954/dsh-plugin-genui/fence/app"
      },
      AppFenceLayer
    );
    return () => {
      offUi?.();
      offApp?.();
    };
  });
  function RenderUiToolView(props) {
    const theme = useDshTheme();
    const agentId = props.sessionId ?? "default";
    const send = (0, import_react27.useCallback)(
      async (text4) => {
        if (props.sendPrompt) await props.sendPrompt(text4);
        else await sendPromptToSession(agentId, text4);
      },
      [agentId, props.sendPrompt]
    );
    const openFile = (0, import_react27.useCallback)(
      (filePath2, line) => {
        if (props.openFile) {
          props.openFile(filePath2, line !== void 0 ? { line } : void 0);
          return true;
        }
        if (props.openWorkspaceFile) return props.openWorkspaceFile(filePath2, line);
        return openFileInSession(agentId, filePath2, line);
      },
      [agentId, props.openFile, props.openWorkspaceFile]
    );
    const block = props.block ?? {};
    let answer2 = "";
    let spec = "";
    if (props.phase === "result" && !block.isError && block.meta && typeof block.meta === "object") {
      const meta = block.meta;
      if (typeof meta.answer === "string") answer2 = meta.answer;
      if (typeof meta.spec === "string") spec = meta.spec;
    }
    if (!answer2 && typeof block.args?.text === "function") {
      answer2 = block.args.text("answer") ?? "";
    }
    if (!spec && typeof block.args?.text === "function") {
      spec = block.args.text("spec") ?? "";
    }
    if ((!answer2 || !spec) && (typeof block.argsRaw === "string" || typeof block.call?.argsRaw === "string")) {
      try {
        const parsed = JSON.parse(block.argsRaw ?? block.call?.argsRaw);
        if (!answer2 && typeof parsed?.answer === "string") answer2 = parsed.answer;
        if (!spec && typeof parsed?.spec === "string") spec = parsed.spec;
      } catch {
      }
    }
    if (props.phase === "preparing" || props.phase === "start") {
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(View, { style: { gap: 6, paddingVertical: 4, ...CRISP_TEXT2 }, children: [
        answer2 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 13.5, lineHeight: 20 }, children: answer2 }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12 }, children: "\u6B63\u5728\u751F\u6210\u4EA4\u4E92\u5F0F UI\u2026" })
      ] });
    }
    if (block.isError) {
      const textBlock = Array.isArray(block.content) ? block.content.find((c) => c?.type === "text" && typeof c.text === "string")?.text : void 0;
      const errText = typeof block.error?.message === "string" && block.error.message || textBlock || "\u4EA4\u4E92\u5F0F UI \u6821\u9A8C\u5931\u8D25\u3002";
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
        View,
        {
          style: {
            paddingHorizontal: 10,
            paddingVertical: 8,
            borderRadius: 8,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface1,
            ...CRISP_TEXT2
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Text, { style: { color: theme.colors.statusDanger, fontSize: 12 }, children: errText })
        }
      );
    }
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(View, { style: { gap: 8 }, children: [
      answer2 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 14, lineHeight: 21 }, children: answer2 }) : null,
      spec ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
        SpecBlockView,
        {
          code: spec,
          complete: true,
          stateKey: `dsh.genui.tool:${agentId}:${props.callId}`,
          scope: { agentId },
          send,
          openFile,
          playAudio: playWebAudio,
          theme,
          compact: false,
          platform: "web"
        }
      ) : null
    ] });
  }
  anyCtx.slots.inject(
    "tool.call.toolview",
    () => anyCtx.slots.register(
      {
        name: "tool.call.toolview",
        key: "render_ui",
        id: "@liuxing7954/dsh-plugin-genui/tool/render_ui",
        inject: (sessionId) => ({
          sessionId,
          sendPrompt: (text4) => sendPromptToSession(sessionId, text4),
          openWorkspaceFile: (p, line) => openFileInSession(sessionId, p, line)
        })
      },
      RenderUiToolView
    )
  );
  function GenUiDemoCommandView(props) {
    const theme = useDshTheme();
    const agentId = props.sessionId ?? "default";
    const rawText = props.node?.outcome?.text ?? "";
    const demoPayload = (0, import_react27.useMemo)(() => {
      if (!rawText) return null;
      try {
        const parsed = JSON.parse(rawText);
        if (parsed && parsed.__genuiDemo === true && typeof parsed.code === "string") {
          return {
            name: typeof parsed.name === "string" ? parsed.name : "Demo",
            code: parsed.code
          };
        }
      } catch {
      }
      return null;
    }, [rawText]);
    const send = (0, import_react27.useCallback)(
      async (text4) => {
        if (props.sendPrompt) await props.sendPrompt(text4);
        else await sendPromptToSession(agentId, text4);
      },
      [agentId, props.sendPrompt]
    );
    const openFile = (0, import_react27.useCallback)(
      (filePath2, line) => {
        if (props.openWorkspaceFile) return props.openWorkspaceFile(filePath2, line);
        return openFileInSession(agentId, filePath2, line);
      },
      [agentId, props.openWorkspaceFile]
    );
    if (!demoPayload) {
      return rawText ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12.5 }, children: rawText }) : null;
    }
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      SpecBlockView,
      {
        code: demoPayload.code,
        complete: true,
        stateKey: `dsh.genui.demo:${agentId}:${props.node?.commandId ?? props.node?.seq ?? demoPayload.name}`,
        scope: "gallery",
        send,
        openFile,
        playAudio: playWebAudio,
        theme,
        compact: false,
        platform: "web",
        footerLabel: `demo/${demoPayload.name}`,
        queueAgentId: agentId
      }
    );
  }
  anyCtx.slots.inject(
    "conversation.chat.commandview",
    () => anyCtx.slots.register(
      {
        name: "conversation.chat.commandview",
        key: "genui-demo",
        id: "@liuxing7954/dsh-plugin-genui/command/genui-demo",
        inject: (sessionId) => ({
          sessionId,
          sendPrompt: (text4) => sendPromptToSession(sessionId, text4),
          openWorkspaceFile: (p, line) => openFileInSession(sessionId, p, line)
        })
      },
      GenUiDemoCommandView
    )
  );
  function ReplyQueueDock(props) {
    const theme = useDshTheme();
    const agentId = props.sessionId ?? null;
    const queue = useReplyQueue(agentId);
    if (!agentId || queue.length === 0) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
      View,
      {
        style: {
          marginHorizontal: 8,
          marginBottom: 6,
          padding: 10,
          borderRadius: 10,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface1,
          gap: 8
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 11.5, fontWeight: "600" }, children: [
              "\u5F85\u53D1\u9001\u56DE\u590D\u7247\u6BB5\uFF08",
              queue.length,
              "\uFF09"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(View, { style: { flexDirection: "row", alignItems: "center", gap: 6 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                Pressable,
                {
                  accessibilityRole: "button",
                  onPress: () => {
                    const text4 = composeReply(queue.map((item) => item.text), null);
                    if (!text4) return;
                    const dispatch = props.sendPrompt ? props.sendPrompt(text4) : sendPromptToSession(agentId, text4);
                    void dispatch.then(() => clearQueue(agentId));
                  },
                  style: {
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 7,
                    backgroundColor: theme.colors.accent
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Text, { style: { color: theme.colors.accentForeground, fontSize: 11.5, fontWeight: "600" }, children: "\u7ACB\u5373\u53D1\u9001" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                Pressable,
                {
                  accessibilityRole: "button",
                  onPress: () => clearQueue(agentId),
                  style: {
                    paddingHorizontal: 9,
                    paddingVertical: 4,
                    borderRadius: 7,
                    backgroundColor: theme.colors.surface2,
                    borderWidth: StyleSheet.hairlineWidth,
                    borderColor: theme.colors.border
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 11.5, fontWeight: "500" }, children: "\u6E05\u7A7A" })
                }
              )
            ] })
          ] }),
          queue.map((item) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
            View,
            {
              style: {
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 6,
                backgroundColor: theme.colors.surface2
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Text, { style: { color: theme.colors.foreground, fontSize: 12, flex: 1 }, numberOfLines: 2, children: item.text }),
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                  Pressable,
                  {
                    accessibilityRole: "button",
                    accessibilityLabel: "\u79FB\u9664",
                    onPress: () => setQueued(agentId, item.id, null),
                    children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon2, { name: "Trash2", size: 13, color: theme.colors.foregroundMuted })
                  }
                )
              ]
            },
            item.id
          ))
        ]
      }
    );
  }
  anyCtx.slots.inject(
    "conversation.input.dock",
    () => anyCtx.slots.register(
      {
        name: "conversation.input.dock",
        id: "genui-reply-queue",
        order: 25,
        inject: (sessionId) => ({
          sessionId,
          sendPrompt: (text4) => sendPromptToSession(sessionId, text4)
        })
      },
      ReplyQueueDock
    )
  );
  function GalleryPanelIcon({ size = 16 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("rect", { x: "3", y: "3", width: "7", height: "7", rx: "1.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("rect", { x: "14", y: "3", width: "7", height: "7", rx: "1.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("rect", { x: "3", y: "14", width: "7", height: "7", rx: "1.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("rect", { x: "14", y: "14", width: "7", height: "7", rx: "1.5" })
        ]
      }
    );
  }
  function GalleryMainPanel() {
    const theme = useDshTheme();
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      "div",
      {
        style: {
          height: "100%",
          width: "100%",
          overflowY: "auto",
          backgroundColor: theme.colors.surface0,
          ...CRISP_TEXT2
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          GalleryScreen,
          {
            theme,
            layout: { compact: false, platform: "web" },
            params: {},
            playAudio: playWebAudio
          }
        )
      }
    );
  }
  anyCtx.slots.inject("sidebar.panellist", () => {
    let disposeSidebarEntry;
    const syncSidebarEntry = (visible) => {
      if (visible) {
        if (!disposeSidebarEntry) {
          const off = anyCtx.slots.register(
            {
              name: "sidebar.panellist",
              id: "genui-gallery",
              order: 30,
              label: () => "Gen-UI \u7EC4\u4EF6\u753B\u5ECA"
            },
            GalleryPanelIcon
          );
          disposeSidebarEntry = typeof off === "function" ? off : () => void 0;
        }
        return;
      }
      if (disposeSidebarEntry) {
        const prev = disposeSidebarEntry;
        disposeSidebarEntry = void 0;
        try {
          prev();
        } catch {
        }
      }
    };
    syncSidebarEntry(true);
    const unsubscribeSettings = subscribeGenUiSettings((settings) => {
      syncSidebarEntry(settings.sidebarItem !== false);
    });
    void fetchGenUiSettings().then((settings) => syncSidebarEntry(settings.sidebarItem !== false)).catch(() => void 0);
    return () => {
      unsubscribeSettings();
      syncSidebarEntry(false);
    };
  });
  anyCtx.slots.inject(
    "main",
    () => anyCtx.slots.register(
      {
        name: "main",
        key: "genui-gallery",
        id: "@liuxing7954/dsh-plugin-genui/main/gallery"
      },
      GalleryMainPanel
    )
  );
  function BundleConfigView(props) {
    const theme = useDshTheme();
    if (props.view === "summary") {
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Text, { style: { color: theme.colors.foregroundMuted, fontSize: 12.5 }, children: "\u5728\u5BF9\u8BDD\u4E2D\u5185\u8054\u6E32\u67D3\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001\u8868\u683C\u3001\u6D41\u7A0B\u56FE\u3001\u8BA1\u5212\u4E0E\u8868\u5355\uFF0C\u652F\u6301\u81EA\u52A8\u6307\u4EE4\u6CE8\u5165\u3001\u5931\u8D25\u81EA\u52A8\u4FEE\u590D\u4E0E\u8054\u7F51\u68C0\u7D22\u914D\u7F6E\u3002" });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { style: { padding: 4, ...CRISP_TEXT2 }, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(GenUiSettingsScreen, { theme, layout: { compact: false, platform: "web" } }) });
  }
  anyCtx.slots.inject(
    "plugins.bundle.config",
    () => anyCtx.slots.register(
      {
        name: "plugins.bundle.config",
        key: "@liuxing7954/dsh-plugin-genui",
        id: "@liuxing7954/dsh-plugin-genui/config"
      },
      BundleConfigView
    )
  );
  anyCtx.slots.inject(
    "shell.overlay",
    () => anyCtx.slots.register(
      {
        name: "shell.overlay",
        id: "@liuxing7954/dsh-plugin-genui/toast"
      },
      ToastOverlay
    )
  );
  try {
    anyCtx.inject(
      ["commandUi", "layout"],
      (scope) => scope.commandUi?.register?.({
        name: "genui-gallery",
        label: () => "Gen-UI \u7EC4\u4EF6\u753B\u5ECA",
        description: () => "\u6D4F\u89C8\u5168\u90E8\u4EA4\u4E92\u5F0F UI \u7EC4\u4EF6\u4E0E\u5B9E\u65F6\u793A\u4F8B",
        available: () => true,
        ui: {
          kind: "action",
          run: () => {
            scope.layout?.selectPanel?.("genui-gallery");
          }
        }
      })
    );
  } catch {
  }
}
/*! Bundled license information:

lucide-react/dist/esm/Icon.mjs:
  (**
   * @license lucide-react v1.89.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

      return module.exports;
    },
  });
})();
