import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Types "../types/orders";

module {
  public type OrderMap = Map.Map<Types.OrderId, Types.Order>;

  public func create(
    orders : OrderMap,
    nextId : Nat,
    input : Types.CreateOrderInput,
  ) : (Types.Order, Nat) {
    let now = Time.now();
    let subtotal = input.items.foldLeft(
      0,
      func(acc : Nat, item : Types.OrderItem) : Nat { acc + item.totalPrice },
    );
    let shippingFee : Nat = if (subtotal >= 3000) 0 else 200;
    let firstEvent : Types.TrackingEvent = {
      status = #Confirmed;
      timestamp = now;
      note = "Order placed successfully";
    };
    let order : Types.Order = {
      id = nextId;
      userId = input.userId;
      customerName = input.customerName;
      customerEmail = input.customerEmail;
      customerPhone = input.customerPhone;
      items = input.items;
      shippingAddress = input.shippingAddress;
      subtotal = subtotal;
      shippingFee = shippingFee;
      totalAmount = subtotal + shippingFee;
      paymentMethod = input.paymentMethod;
      status = #Confirmed;
      trackingTimeline = [firstEvent];
      notes = input.notes;
      createdAt = now;
      updatedAt = now;
    };
    orders.add(nextId, order);
    (order, nextId + 1)
  };

  public func updateStatus(
    orders : OrderMap,
    input : Types.UpdateOrderStatusInput,
  ) : ?Types.Order {
    switch (orders.get(input.orderId)) {
      case null null;
      case (?order) {
        let now = Time.now();
        let event : Types.TrackingEvent = {
          status = input.status;
          timestamp = now;
          note = input.note;
        };
        let updated = {
          order with
          status = input.status;
          trackingTimeline = order.trackingTimeline.concat([event]);
          updatedAt = now;
        };
        orders.add(input.orderId, updated);
        ?updated
      };
    }
  };

  public func getById(orders : OrderMap, id : Types.OrderId) : ?Types.Order {
    orders.get(id)
  };

  public func getByUser(orders : OrderMap, userId : Types.UserId) : [Types.Order] {
    orders.values().filter(func(o : Types.Order) : Bool {
      switch (o.userId) {
        case (?uid) { uid == userId };
        case null false;
      }
    }).toArray()
  };

  public func listAll(orders : OrderMap, page : Nat, pageSize : Nat) : [Types.Order] {
    let all = orders.values().toArray();
    let start = page * pageSize;
    if (start >= all.size()) return [];
    let end = Nat.min(start + pageSize, all.size());
    all.sliceToArray(start, end)
  };

  public func cancel(orders : OrderMap, orderId : Types.OrderId, userId : ?Types.UserId) : ?Types.Order {
    switch (orders.get(orderId)) {
      case null null;
      case (?order) {
        // Check ownership or admin (userId == null means admin)
        let canCancel = switch (userId) {
          case null true; // admin
          case (?uid) {
            switch (order.userId) {
              case (?ouid) { uid == ouid };
              case null false;
            }
          };
        };
        if (not canCancel) return null;
        // Can only cancel if not yet delivered
        if (order.status == #Delivered) return null;
        let now = Time.now();
        let event : Types.TrackingEvent = {
          status = #Cancelled;
          timestamp = now;
          note = "Order cancelled";
        };
        let updated = {
          order with
          status = #Cancelled;
          trackingTimeline = order.trackingTimeline.concat([event]);
          updatedAt = now;
        };
        orders.add(orderId, updated);
        ?updated
      };
    }
  };
};
