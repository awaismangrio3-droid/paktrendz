import { j as jsxRuntimeExports, R as Root, E as Content, F as Close, X, i as cn, G as Title, J as Portal, K as Overlay, u as useTranslation, r as reactExports, C as Category, B as Button, w as Plus, I as Input, a as Badge, T as Trash2 } from "./index-DXtAS-rr.js";
import { L as Label } from "./label-DHrscqqE.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-YHU5OSRF.js";
import { S as Switch } from "./switch-S-Mw8PPB.js";
import { T as Textarea } from "./textarea-p9GSd5dT.js";
import { u as ue } from "./index-DGmqTz_F.js";
import { A as AdminLayout } from "./AdminLayout-DERYS41z.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-BvoTgO6p.js";
import { f as formatPKR } from "./PriceDisplay-g_MO0DFu.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { u as useListProducts, d as useAdminProducts } from "./use-queries-Cpe6eyfT.js";
import { P as Pencil } from "./pencil-C1JIaWm9.js";
import "./index-Z-Vjh6cu.js";
import "./index-_dWp5Yx2.js";
import "./shopping-bag-DWlc-bEn.js";
import "./skeleton-CT9SGg45.js";
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
const ALL_CATEGORIES = Object.values(Category);
const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: Category.Fashion,
  stock: "",
  images: "",
  tags: "",
  slug: "",
  metaTitle: "",
  metaDesc: "",
  isBestseller: false,
  isNew: false,
  isFeatured: false
};
function categoryLabel(cat) {
  const map = {
    [Category.Fashion]: "Fashion",
    [Category.Electronics]: "Electronics",
    [Category.HomeAndLiving]: "Home & Living",
    [Category.Beauty]: "Beauty",
    [Category.Kids]: "Kids",
    [Category.Food]: "Food",
    [Category.Sports]: "Sports",
    [Category.PetSupplies]: "Pet Supplies"
  };
  return map[cat] ?? cat;
}
function AdminProducts() {
  useDocumentMeta("Admin – Products", "Manage PakTrendz product catalog");
  const { t } = useTranslation();
  const { listProducts, seedInitialProducts } = useListProducts();
  const { createProduct, updateProduct, deleteProduct } = useAdminProducts();
  const [products, setProducts] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [search, setSearch] = reactExports.useState("");
  const [catFilter, setCatFilter] = reactExports.useState("all");
  const [isModalOpen, setIsModalOpen] = reactExports.useState(false);
  const [editingProduct, setEditingProduct] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm);
  const [isSaving, setIsSaving] = reactExports.useState(false);
  const listRef = reactExports.useRef(listProducts);
  const seedRef = reactExports.useRef(seedInitialProducts);
  listRef.current = listProducts;
  seedRef.current = seedInitialProducts;
  async function load() {
    setIsLoading(true);
    const data = await listRef.current(null, 0n, 200n).catch(() => []);
    setProducts(data);
    setIsLoading(false);
  }
  const loadRef = reactExports.useRef(load);
  reactExports.useEffect(() => {
    loadRef.current().catch(() => setIsLoading(false));
  }, []);
  async function handleSeed() {
    try {
      const count = await seedRef.current();
      ue.success(`Seeded ${String(count)} products`);
      await load();
    } catch {
      ue.error("Failed to seed products");
    }
  }
  async function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      setProducts((p) => p.filter((x) => x.id !== id));
      ue.success("Product deleted");
    } catch {
      ue.error("Failed to delete product");
    }
  }
  function openAdd() {
    setEditingProduct(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  }
  function openEdit(product) {
    setEditingProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      category: product.category,
      stock: String(product.totalStock),
      images: product.images.join(", "),
      tags: product.tags.join(", "),
      slug: product.seo.slug,
      metaTitle: product.seo.metaTitle,
      metaDesc: product.seo.metaDesc,
      isBestseller: product.isBestseller,
      isNew: product.isNew,
      isFeatured: product.isFeatured
    });
    setIsModalOpen(true);
  }
  function setField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }
  async function handleSave() {
    if (!form.name.trim() || !form.price || !form.slug.trim()) {
      ue.error("Name, price, and SEO slug are required");
      return;
    }
    setIsSaving(true);
    try {
      const images = form.images.split(",").map((s) => s.trim()).filter(Boolean);
      const tags = form.tags.split(",").map((s) => s.trim()).filter(Boolean);
      const seo = {
        slug: form.slug.trim(),
        metaTitle: form.metaTitle.trim() || form.name.trim(),
        metaDesc: form.metaDesc.trim() || form.description.trim().slice(0, 160)
      };
      if (editingProduct) {
        const input = {
          id: editingProduct.id,
          name: form.name.trim(),
          description: form.description.trim(),
          price: BigInt(form.price),
          category: form.category,
          images,
          tags,
          seo,
          isBestseller: form.isBestseller,
          isNew: form.isNew,
          isFeatured: form.isFeatured,
          variants: editingProduct.variants
        };
        const updated = await updateProduct(input);
        if (updated) {
          setProducts(
            (p) => p.map((x) => x.id === editingProduct.id ? updated : x)
          );
          ue.success("Product updated");
        }
      } else {
        const input = {
          name: form.name.trim(),
          description: form.description.trim(),
          price: BigInt(form.price),
          category: form.category,
          images,
          tags,
          seo,
          isBestseller: form.isBestseller,
          isNew: form.isNew,
          isFeatured: form.isFeatured,
          variants: []
        };
        const created = await createProduct(input);
        setProducts((p) => [created, ...p]);
        ue.success("Product created");
      }
      setIsModalOpen(false);
    } catch {
      ue.error("Failed to save product");
    } finally {
      setIsSaving(false);
    }
  }
  const filtered = products.filter((p) => {
    const matchesSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    const matchesCat = catFilter === "all" || p.category === catFilter;
    return matchesSearch && matchesCat;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 sm:px-6 py-6 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-foreground", children: t("admin_products") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "rounded-full text-xs",
              onClick: handleSeed,
              "data-ocid": "seed-products-btn",
              children: t("admin_seed_products")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "rounded-full gap-1.5 text-xs",
              onClick: openAdd,
              "data-ocid": "add-product-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                t("admin_add_product")
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            className: "max-w-xs text-sm h-9",
            placeholder: t("admin_search_products"),
            value: search,
            onChange: (e) => setSearch(e.target.value),
            "data-ocid": "admin-products-search"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: catFilter,
            onValueChange: (v) => setCatFilter(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "w-44 h-9 text-sm",
                  "data-ocid": "admin-products-cat-filter",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("admin_filter_category") })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: t("admin_filter_all") }),
                ALL_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: cat, children: categoryLabel(cat) }, cat))
              ] })
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "list", count: 6 }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:grid grid-cols-[2fr_1fr_1fr_1fr_auto] text-xs font-semibold uppercase tracking-wide text-muted-foreground bg-muted/50 px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_product_name") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_product_category") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_product_price") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_product_stock") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_order_status") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-12 text-center text-sm text-muted-foreground", children: search || catFilter !== "all" ? "No products match your filters" : t("admin_no_products") }) : filtered.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "admin-product-row",
            className: "flex sm:grid sm:grid-cols-[2fr_1fr_1fr_1fr_auto] items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: product.images[0] || "/assets/images/placeholder.svg",
                    alt: product.name,
                    className: "w-10 h-10 rounded-lg object-cover bg-muted shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: product.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 mt-0.5 sm:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatPKR(product.price) }) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-sm text-muted-foreground", children: categoryLabel(product.category) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-sm font-medium text-foreground", children: formatPKR(product.price) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:flex items-center gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: String(product.totalStock) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0 ms-auto sm:ms-0", children: [
                product.isBestseller && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] px-1.5 bg-secondary/10 text-secondary-foreground border-0", children: "Best" }),
                product.isNew && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] px-1.5 bg-primary/10 text-primary border-0", children: "New" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Edit product",
                    className: "p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                    onClick: () => openEdit(product),
                    "data-ocid": "edit-product-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Delete product",
                    className: "p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors",
                    onClick: () => handleDelete(product.id),
                    "data-ocid": "delete-product-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                )
              ] })
            ]
          },
          String(product.id)
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: isModalOpen, onOpenChange: setIsModalOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg max-h-[90vh] overflow-y-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editingProduct ? t("admin_edit_product") : t("admin_add_product") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
            t("admin_product_name"),
            " *"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.name,
              onChange: (e) => setField("name", e.target.value),
              "data-ocid": "product-form-name"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("admin_product_desc") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              rows: 3,
              value: form.description,
              onChange: (e) => setField("description", e.target.value),
              "data-ocid": "product-form-desc"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              t("admin_product_price"),
              " *"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: "0",
                value: form.price,
                onChange: (e) => setField("price", e.target.value),
                "data-ocid": "product-form-price"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("admin_product_stock") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                min: "0",
                value: form.stock,
                onChange: (e) => setField("stock", e.target.value),
                "data-ocid": "product-form-stock"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("admin_product_category") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: form.category,
              onValueChange: (v) => setField("category", v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "product-form-category", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ALL_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: cat, children: categoryLabel(cat) }, cat)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("admin_product_images") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.images,
              onChange: (e) => setField("images", e.target.value),
              placeholder: "https://..., https://...",
              "data-ocid": "product-form-images"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("admin_product_tags") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.tags,
              onChange: (e) => setField("tags", e.target.value),
              placeholder: "summer, trending, sale",
              "data-ocid": "product-form-tags"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("hr", { className: "border-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "SEO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
            t("admin_product_slug"),
            " *"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.slug,
              onChange: (e) => setField("slug", e.target.value),
              placeholder: "my-product-name",
              "data-ocid": "product-form-slug"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("admin_product_meta_title") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.metaTitle,
              onChange: (e) => setField("metaTitle", e.target.value),
              "data-ocid": "product-form-meta-title"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("admin_product_meta_desc") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              rows: 2,
              value: form.metaDesc,
              onChange: (e) => setField("metaDesc", e.target.value),
              "data-ocid": "product-form-meta-desc"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("hr", { className: "border-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
          ["isBestseller", "admin_product_bestseller"],
          ["isNew", "admin_product_new"],
          ["isFeatured", "admin_product_featured"]
        ].map(([key, labelKey]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "cursor-pointer", children: t(labelKey) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: form[key],
              onCheckedChange: (v) => setField(key, v),
              "data-ocid": `product-form-${key}`
            }
          )
        ] }, key)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              className: "flex-1 rounded-full",
              onClick: () => setIsModalOpen(false),
              children: t("admin_cancel")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "flex-1 rounded-full",
              onClick: handleSave,
              disabled: isSaving,
              "data-ocid": "product-form-save",
              children: isSaving ? "Saving..." : t("admin_save")
            }
          )
        ] })
      ] })
    ] }) })
  ] });
}
export {
  AdminProducts as default
};
