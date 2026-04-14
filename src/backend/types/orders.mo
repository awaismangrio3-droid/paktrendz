import Common "common";

module {
  public type OrderId = Common.OrderId;
  public type UserId = Common.UserId;
  public type OrderStatus = Common.OrderStatus;
  public type PaymentMethod = Common.PaymentMethod;
  public type Address = Common.Address;
  public type Timestamp = Common.Timestamp;

  public type OrderItem = {
    productId : Common.ProductId;
    variantId : ?Nat;
    productName : Text;
    productImage : Text;
    variantDesc : ?Text;
    quantity : Nat;
    unitPrice : Nat; // PKR
    totalPrice : Nat; // PKR
  };

  public type TrackingEvent = {
    status : OrderStatus;
    timestamp : Timestamp;
    note : Text;
  };

  public type Order = {
    id : OrderId;
    userId : ?UserId; // null for guest orders
    customerName : Text;
    customerEmail : Text;
    customerPhone : Text;
    items : [OrderItem];
    shippingAddress : Address;
    subtotal : Nat; // PKR
    shippingFee : Nat; // PKR
    totalAmount : Nat; // PKR
    paymentMethod : PaymentMethod;
    status : OrderStatus;
    trackingTimeline : [TrackingEvent];
    notes : Text;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type CreateOrderInput = {
    userId : ?UserId;
    customerName : Text;
    customerEmail : Text;
    customerPhone : Text;
    items : [OrderItem];
    shippingAddress : Address;
    paymentMethod : PaymentMethod;
    notes : Text;
  };

  public type UpdateOrderStatusInput = {
    orderId : OrderId;
    status : OrderStatus;
    note : Text;
  };
};
