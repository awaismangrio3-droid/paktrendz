import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import OrderLib "../lib/orders";
import OrderTypes "../types/orders";
import ProductLib "../lib/products";
import UserLib "../lib/users";
import Common "../types/common";

mixin (
  orders : OrderLib.OrderMap,
  counters : Map.Map<Text, Nat>,
  products : ProductLib.ProductMap,
  users : UserLib.UserMap,
  adminSet : Map.Map<Text, Bool>,
) {

  func nextOrderId() : Nat {
    switch (counters.get("orderId")) {
      case null 1;
      case (?n) n;
    }
  };

  func setOrderId(n : Nat) {
    counters.add("orderId", n);
  };

  func isAdminCallerOrders(caller : Common.UserId) : Bool {
    adminSet.containsKey(caller.toText())
  };

  public shared ({ caller }) func createOrder(input : OrderTypes.CreateOrderInput) : async OrderTypes.Order {
    let (order, newId) = OrderLib.create(orders, nextOrderId(), input);
    setOrderId(newId);
    // Decrement stock for each item
    for (item in order.items.values()) {
      ignore ProductLib.decrementStock(products, item.productId, item.variantId, item.quantity);
    };
    // Link order to user account if logged in
    switch (order.userId) {
      case null {};
      case (?uid) { UserLib.addOrderId(users, uid, order.id) };
    };
    order
  };

  public query func getOrder(id : OrderTypes.OrderId) : async ?OrderTypes.Order {
    OrderLib.getById(orders, id)
  };

  public shared ({ caller }) func getMyOrders() : async [OrderTypes.Order] {
    if (caller.isAnonymous()) return [];
    OrderLib.getByUser(orders, caller)
  };

  public shared ({ caller }) func cancelOrder(orderId : OrderTypes.OrderId) : async ?OrderTypes.Order {
    let userId : ?Common.UserId = if (caller.isAnonymous()) null else ?caller;
    // Admin can cancel any; regular user can only cancel their own
    if (isAdminCallerOrders(caller)) {
      OrderLib.cancel(orders, orderId, null)
    } else {
      OrderLib.cancel(orders, orderId, userId)
    }
  };

  public shared ({ caller }) func updateOrderStatus(input : OrderTypes.UpdateOrderStatusInput) : async ?OrderTypes.Order {
    if (not isAdminCallerOrders(caller)) Runtime.trap("Unauthorized: admin only");
    OrderLib.updateStatus(orders, input)
  };

  public shared ({ caller }) func listAllOrders(page : Nat, pageSize : Nat) : async [OrderTypes.Order] {
    if (not isAdminCallerOrders(caller)) Runtime.trap("Unauthorized: admin only");
    OrderLib.listAll(orders, page, pageSize)
  };
};
