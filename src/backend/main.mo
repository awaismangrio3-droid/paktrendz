import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import ProductLib "lib/products";
import CartLib "lib/cart";
import OrderLib "lib/orders";
import UserLib "lib/users";
import ReviewLib "lib/reviews";
import ProductsMixin "mixins/products-api";
import CartMixin "mixins/cart-api";
import OrdersMixin "mixins/orders-api";
import UsersMixin "mixins/users-api";
import ReviewsMixin "mixins/reviews-api";
import OrderTypes "types/orders";

actor {
  // ── Shared state ──────────────────────────────────────────────────────────
  // counters: "productId", "orderId", "reviewId"
  let counters : Map.Map<Text, Nat> = Map.empty();

  // ── Storage ───────────────────────────────────────────────────────────────
  let products : ProductLib.ProductMap = Map.empty();
  let carts : CartLib.CartMap = Map.empty();
  let orders : OrderLib.OrderMap = Map.empty();
  let users : UserLib.UserMap = Map.empty();
  let emailIndex : UserLib.EmailIndex = Map.empty();
  let reviews : ReviewLib.ReviewMap = Map.empty();
  // adminSet: principal text -> true
  let adminSet : Map.Map<Text, Bool> = Map.empty();

  // ── Mixin composition ────────────────────────────────────────────────────
  include ProductsMixin(products, counters, adminSet);
  include CartMixin(carts, products);
  include OrdersMixin(orders, counters, products, users, adminSet);
  include UsersMixin(users, emailIndex, adminSet);
  include ReviewsMixin(reviews, counters, products, users, orders, adminSet);

  // ── Cross-domain admin overview ───────────────────────────────────────────
  public shared ({ caller }) func getAdminOverview() : async {
    totalProducts : Nat;
    totalOrders : Nat;
    totalCustomers : Nat;
    totalRevenue : Nat;
    recentOrderIds : [Nat];
  } {
    if (not adminSet.containsKey(caller.toText())) Runtime.trap("Unauthorized: admin only");
    let allOrders = OrderLib.listAll(orders, 0, 999999);
    let revenue = allOrders.foldLeft(
      0,
      func(acc : Nat, o : OrderTypes.Order) : Nat { acc + o.totalAmount },
    );
    let start = if (allOrders.size() > 5) allOrders.size() - 5 else 0;
    let recentSlice = allOrders.sliceToArray(start, allOrders.size());
    let recentIds = recentSlice.map(func(o : OrderTypes.Order) : Nat { o.id });
    {
      totalProducts = products.size();
      totalOrders = orders.size();
      totalCustomers = users.size();
      totalRevenue = revenue;
      recentOrderIds = recentIds;
    }
  };
};
