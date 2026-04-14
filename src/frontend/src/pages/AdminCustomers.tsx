import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import AdminLayout from "../components/layout/AdminLayout";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import { formatPKR } from "../components/ui/PriceDisplay";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useAuth, useOrders } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { Order, PublicUser } from "../types";

interface CustomerWithOrders {
  customer: PublicUser;
  orders: Order[];
  lifetimeSpend: number;
  lastOrderDate: bigint | null;
}

function formatDate(ts: bigint | null): string {
  if (!ts) return "—";
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdminCustomers() {
  useDocumentMeta("Admin – Customers", "Manage PakTrendz customers");
  const { t } = useTranslation();
  const { listAllUsers } = useAuth();
  const { listAllOrders } = useOrders();

  const [customers, setCustomers] = useState<CustomerWithOrders[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const usersRef = useRef(listAllUsers);
  const ordersRef = useRef(listAllOrders);
  usersRef.current = listAllUsers;
  ordersRef.current = listAllOrders;

  useEffect(() => {
    Promise.all([usersRef.current(0n, 100n), ordersRef.current(0n, 200n)])
      .then(([users, allOrders]) => {
        const enriched: CustomerWithOrders[] = users.map((u) => {
          const userOrders = allOrders.filter(
            (o) =>
              o.userId !== undefined &&
              o.userId !== null &&
              o.userId.toText() === u.id.toText(),
          );
          const lifetimeSpend = userOrders.reduce(
            (sum, o) => sum + Number(o.totalAmount),
            0,
          );
          const sortedDates = userOrders
            .map((o) => o.createdAt)
            .sort((a, b) => Number(b - a));
          return {
            customer: u,
            orders: userOrders,
            lifetimeSpend,
            lastOrderDate: sortedDates[0] ?? null,
          };
        });
        setCustomers(enriched);
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = customers.filter((c) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return (
      c.customer.name.toLowerCase().includes(s) ||
      c.customer.email.toLowerCase().includes(s) ||
      c.customer.phone.includes(s)
    );
  });

  return (
    <AdminLayout>
      <div className="px-4 sm:px-6 py-6 space-y-5">
        <h1 className="text-xl font-bold text-foreground">
          {t("admin_customers")}
        </h1>

        {/* Search */}
        <div className="relative max-w-xs">
          <Search className="w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <Input
            className="ps-9 text-sm h-9"
            placeholder={t("admin_search_customers")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-ocid="admin-customers-search"
          />
        </div>

        {!isLoading && (
          <p className="text-xs text-muted-foreground">
            {filtered.length} of {customers.length} customers
          </p>
        )}

        {/* Table */}
        {isLoading ? (
          <LoadingSkeleton variant="list" count={5} />
        ) : (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="hidden sm:grid grid-cols-[2fr_2fr_1fr_1.5fr_1.5fr] text-xs font-semibold uppercase tracking-wide text-muted-foreground bg-muted/50 px-4 py-3 gap-2">
              <span>{t("admin_customer_name")}</span>
              <span>{t("admin_customer_email")}</span>
              <span>{t("admin_customer_orders")}</span>
              <span>{t("admin_customer_spend")}</span>
              <span>{t("admin_customer_last_order")}</span>
            </div>
            <div className="divide-y divide-border">
              {filtered.length === 0 ? (
                <p className="px-4 py-12 text-center text-sm text-muted-foreground">
                  {search
                    ? "No customers match your search"
                    : t("admin_no_customers")}
                </p>
              ) : (
                filtered.map(
                  ({ customer, orders, lifetimeSpend, lastOrderDate }) => (
                    <div key={customer.id.toText()}>
                      {/* Main Row */}
                      <button
                        type="button"
                        className="w-full flex sm:grid sm:grid-cols-[2fr_2fr_1fr_1.5fr_1.5fr] items-center gap-3 px-4 py-3.5 hover:bg-muted/30 transition-colors text-start"
                        onClick={() =>
                          setExpandedId((prev) =>
                            prev === customer.id.toText()
                              ? null
                              : customer.id.toText(),
                          )
                        }
                        data-ocid="admin-customer-row"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                            {customer.name?.[0]?.toUpperCase() ?? "?"}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              {customer.name}
                            </p>
                            <p className="text-xs text-muted-foreground sm:hidden truncate">
                              {customer.email}
                            </p>
                          </div>
                        </div>
                        <span className="hidden sm:block text-sm text-muted-foreground truncate">
                          {customer.email}
                        </span>
                        <span className="hidden sm:block text-sm text-foreground">
                          {orders.length}
                        </span>
                        <span className="hidden sm:block text-sm font-semibold text-foreground">
                          {lifetimeSpend > 0 ? formatPKR(lifetimeSpend) : "—"}
                        </span>
                        <span className="hidden sm:block text-sm text-muted-foreground">
                          {formatDate(lastOrderDate)}
                        </span>
                      </button>

                      {/* Expanded: order history */}
                      {expandedId === customer.id.toText() && (
                        <div className="px-4 pb-4 bg-muted/20 border-t border-border">
                          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground pt-3 mb-2">
                            Order History
                          </p>
                          {orders.length === 0 ? (
                            <p className="text-xs text-muted-foreground py-2">
                              No orders found
                            </p>
                          ) : (
                            <div className="space-y-1.5">
                              {orders.map((order) => (
                                <div
                                  key={String(order.id)}
                                  className="flex items-center justify-between text-xs"
                                >
                                  <span className="font-mono text-muted-foreground">
                                    #{String(order.id)}
                                  </span>
                                  <span className="text-muted-foreground">
                                    {formatDate(order.createdAt)}
                                  </span>
                                  <span className="text-foreground font-medium">
                                    {order.status}
                                  </span>
                                  <span className="font-semibold text-foreground">
                                    {formatPKR(order.totalAmount)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                          <div className="mt-2 pt-2 border-t border-border flex justify-between text-xs text-muted-foreground">
                            <span>Phone: {customer.phone}</span>
                            <span>
                              Role:{" "}
                              <span className="text-foreground">
                                {customer.role}
                              </span>
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ),
                )
              )}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
