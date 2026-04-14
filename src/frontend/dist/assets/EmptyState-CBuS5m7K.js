import { j as jsxRuntimeExports, B as Button } from "./index-DXtAS-rr.js";
function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "empty-state",
      className: `flex flex-col items-center justify-center text-center py-16 px-6 ${className}`,
      children: [
        icon && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-5 text-3xl", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground mb-2", children: title }),
        description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-sm leading-relaxed mb-6", children: description }),
        !description && (action ?? secondaryAction) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6" }),
        (action ?? secondaryAction) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap justify-center", children: [
          action && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: action.onClick, "data-ocid": "empty-state-cta", children: action.label }),
          secondaryAction && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: secondaryAction.onClick, children: secondaryAction.label })
        ] })
      ]
    }
  );
}
export {
  EmptyState as E
};
