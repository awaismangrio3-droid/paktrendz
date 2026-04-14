import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import AdminLayout from "../components/layout/AdminLayout";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import { formatPKR } from "../components/ui/PriceDisplay";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useAdminProducts, useListProducts } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { CreateProductInput, Product, UpdateProductInput } from "../types";
import { Category } from "../types";

const ALL_CATEGORIES = Object.values(Category);

type ProductFormState = {
  name: string;
  description: string;
  price: string;
  category: Category;
  stock: string;
  images: string;
  tags: string;
  slug: string;
  metaTitle: string;
  metaDesc: string;
  isBestseller: boolean;
  isNew: boolean;
  isFeatured: boolean;
};

const emptyForm: ProductFormState = {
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
  isFeatured: false,
};

function categoryLabel(cat: Category): string {
  const map: Record<Category, string> = {
    [Category.Fashion]: "Fashion",
    [Category.Electronics]: "Electronics",
    [Category.HomeAndLiving]: "Home & Living",
    [Category.Beauty]: "Beauty",
    [Category.Kids]: "Kids",
    [Category.Food]: "Food",
    [Category.Sports]: "Sports",
    [Category.PetSupplies]: "Pet Supplies",
  };
  return map[cat] ?? cat;
}

export default function AdminProducts() {
  useDocumentMeta("Admin – Products", "Manage PakTrendz product catalog");
  const { t } = useTranslation();
  const { listProducts, seedInitialProducts } = useListProducts();
  const { createProduct, updateProduct, deleteProduct } = useAdminProducts();

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<Category | "all">("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductFormState>(emptyForm);
  const [isSaving, setIsSaving] = useState(false);

  const listRef = useRef(listProducts);
  const seedRef = useRef(seedInitialProducts);
  listRef.current = listProducts;
  seedRef.current = seedInitialProducts;

  async function load() {
    setIsLoading(true);
    const data = await listRef.current(null, 0n, 200n).catch(() => []);
    setProducts(data);
    setIsLoading(false);
  }

  const loadRef = useRef(load);

  useEffect(() => {
    loadRef.current().catch(() => setIsLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSeed() {
    try {
      const count = await seedRef.current();
      toast.success(`Seeded ${String(count)} products`);
      await load();
    } catch {
      toast.error("Failed to seed products");
    }
  }

  async function handleDelete(id: bigint) {
    if (!confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      setProducts((p) => p.filter((x) => x.id !== id));
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    }
  }

  function openAdd() {
    setEditingProduct(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  }

  function openEdit(product: Product) {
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
      isFeatured: product.isFeatured,
    });
    setIsModalOpen(true);
  }

  function setField<K extends keyof ProductFormState>(
    key: K,
    value: ProductFormState[K],
  ) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSave() {
    if (!form.name.trim() || !form.price || !form.slug.trim()) {
      toast.error("Name, price, and SEO slug are required");
      return;
    }
    setIsSaving(true);
    try {
      const images = form.images
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const tags = form.tags
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const seo = {
        slug: form.slug.trim(),
        metaTitle: form.metaTitle.trim() || form.name.trim(),
        metaDesc: form.metaDesc.trim() || form.description.trim().slice(0, 160),
      };

      if (editingProduct) {
        const input: UpdateProductInput = {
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
          variants: editingProduct.variants,
        };
        const updated = await updateProduct(input);
        if (updated) {
          setProducts((p) =>
            p.map((x) => (x.id === editingProduct.id ? updated : x)),
          );
          toast.success("Product updated");
        }
      } else {
        const input: CreateProductInput = {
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
          variants: [],
        };
        const created = await createProduct(input);
        setProducts((p) => [created, ...p]);
        toast.success("Product created");
      }
      setIsModalOpen(false);
    } catch {
      toast.error("Failed to save product");
    } finally {
      setIsSaving(false);
    }
  }

  const filtered = products.filter((p) => {
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    const matchesCat = catFilter === "all" || p.category === catFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <AdminLayout>
      <div className="px-4 sm:px-6 py-6 space-y-5">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-bold text-foreground">
            {t("admin_products")}
          </h1>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full text-xs"
              onClick={handleSeed}
              data-ocid="seed-products-btn"
            >
              {t("admin_seed_products")}
            </Button>
            <Button
              size="sm"
              className="rounded-full gap-1.5 text-xs"
              onClick={openAdd}
              data-ocid="add-product-btn"
            >
              <Plus className="w-3.5 h-3.5" />
              {t("admin_add_product")}
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <Input
            className="max-w-xs text-sm h-9"
            placeholder={t("admin_search_products")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-ocid="admin-products-search"
          />
          <Select
            value={catFilter}
            onValueChange={(v) => setCatFilter(v as Category | "all")}
          >
            <SelectTrigger
              className="w-44 h-9 text-sm"
              data-ocid="admin-products-cat-filter"
            >
              <SelectValue placeholder={t("admin_filter_category")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("admin_filter_all")}</SelectItem>
              {ALL_CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {categoryLabel(cat)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        {isLoading ? (
          <LoadingSkeleton variant="list" count={6} />
        ) : (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="hidden sm:grid grid-cols-[2fr_1fr_1fr_1fr_auto] text-xs font-semibold uppercase tracking-wide text-muted-foreground bg-muted/50 px-4 py-3">
              <span>{t("admin_product_name")}</span>
              <span>{t("admin_product_category")}</span>
              <span>{t("admin_product_price")}</span>
              <span>{t("admin_product_stock")}</span>
              <span>{t("admin_order_status")}</span>
            </div>
            <div className="divide-y divide-border">
              {filtered.length === 0 ? (
                <div className="px-4 py-12 text-center text-sm text-muted-foreground">
                  {search || catFilter !== "all"
                    ? "No products match your filters"
                    : t("admin_no_products")}
                </div>
              ) : (
                filtered.map((product) => (
                  <div
                    key={String(product.id)}
                    data-ocid="admin-product-row"
                    className="flex sm:grid sm:grid-cols-[2fr_1fr_1fr_1fr_auto] items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={
                          product.images[0] || "/assets/images/placeholder.svg"
                        }
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover bg-muted shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">
                          {product.name}
                        </p>
                        <div className="flex items-center gap-1 mt-0.5 sm:hidden">
                          <span className="text-xs text-muted-foreground">
                            {formatPKR(product.price)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="hidden sm:block text-sm text-muted-foreground">
                      {categoryLabel(product.category)}
                    </span>
                    <span className="hidden sm:block text-sm font-medium text-foreground">
                      {formatPKR(product.price)}
                    </span>
                    <div className="hidden sm:flex items-center gap-1.5">
                      <span className="text-sm text-foreground">
                        {String(product.totalStock)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 ms-auto sm:ms-0">
                      {product.isBestseller && (
                        <Badge className="text-[10px] px-1.5 bg-secondary/10 text-secondary-foreground border-0">
                          Best
                        </Badge>
                      )}
                      {product.isNew && (
                        <Badge className="text-[10px] px-1.5 bg-primary/10 text-primary border-0">
                          New
                        </Badge>
                      )}
                      <button
                        type="button"
                        aria-label="Edit product"
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        onClick={() => openEdit(product)}
                        data-ocid="edit-product-btn"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Delete product"
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                        onClick={() => handleDelete(product.id)}
                        data-ocid="delete-product-btn"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingProduct
                ? t("admin_edit_product")
                : t("admin_add_product")}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label>{t("admin_product_name")} *</Label>
              <Input
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                data-ocid="product-form-name"
              />
            </div>
            <div className="space-y-1.5">
              <Label>{t("admin_product_desc")}</Label>
              <Textarea
                rows={3}
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                data-ocid="product-form-desc"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>{t("admin_product_price")} *</Label>
                <Input
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={(e) => setField("price", e.target.value)}
                  data-ocid="product-form-price"
                />
              </div>
              <div className="space-y-1.5">
                <Label>{t("admin_product_stock")}</Label>
                <Input
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) => setField("stock", e.target.value)}
                  data-ocid="product-form-stock"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>{t("admin_product_category")}</Label>
              <Select
                value={form.category}
                onValueChange={(v) => setField("category", v as Category)}
              >
                <SelectTrigger data-ocid="product-form-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ALL_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {categoryLabel(cat)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>{t("admin_product_images")}</Label>
              <Input
                value={form.images}
                onChange={(e) => setField("images", e.target.value)}
                placeholder="https://..., https://..."
                data-ocid="product-form-images"
              />
            </div>
            <div className="space-y-1.5">
              <Label>{t("admin_product_tags")}</Label>
              <Input
                value={form.tags}
                onChange={(e) => setField("tags", e.target.value)}
                placeholder="summer, trending, sale"
                data-ocid="product-form-tags"
              />
            </div>
            <hr className="border-border" />
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              SEO
            </p>
            <div className="space-y-1.5">
              <Label>{t("admin_product_slug")} *</Label>
              <Input
                value={form.slug}
                onChange={(e) => setField("slug", e.target.value)}
                placeholder="my-product-name"
                data-ocid="product-form-slug"
              />
            </div>
            <div className="space-y-1.5">
              <Label>{t("admin_product_meta_title")}</Label>
              <Input
                value={form.metaTitle}
                onChange={(e) => setField("metaTitle", e.target.value)}
                data-ocid="product-form-meta-title"
              />
            </div>
            <div className="space-y-1.5">
              <Label>{t("admin_product_meta_desc")}</Label>
              <Textarea
                rows={2}
                value={form.metaDesc}
                onChange={(e) => setField("metaDesc", e.target.value)}
                data-ocid="product-form-meta-desc"
              />
            </div>
            <hr className="border-border" />
            <div className="space-y-3">
              {(
                [
                  ["isBestseller", "admin_product_bestseller"],
                  ["isNew", "admin_product_new"],
                  ["isFeatured", "admin_product_featured"],
                ] as [keyof ProductFormState, Parameters<typeof t>[0]][]
              ).map(([key, labelKey]) => (
                <div key={key} className="flex items-center justify-between">
                  <Label className="cursor-pointer">{t(labelKey)}</Label>
                  <Switch
                    checked={form[key] as boolean}
                    onCheckedChange={(v) => setField(key, v)}
                    data-ocid={`product-form-${key}`}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                className="flex-1 rounded-full"
                onClick={() => setIsModalOpen(false)}
              >
                {t("admin_cancel")}
              </Button>
              <Button
                className="flex-1 rounded-full"
                onClick={handleSave}
                disabled={isSaving}
                data-ocid="product-form-save"
              >
                {isSaving ? "Saving..." : t("admin_save")}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
