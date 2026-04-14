import Common "common";

module {
  public type CartId = Common.CartId;
  public type ProductId = Common.ProductId;
  public type Timestamp = Common.Timestamp;

  public type CartItem = {
    productId : ProductId;
    variantId : ?Nat;
    quantity : Nat;
    priceSnapshot : Nat; // PKR price at time of adding
    productName : Text;
    productImage : Text;
    variantDesc : ?Text;
  };

  public type Cart = {
    id : CartId;
    userId : ?Common.UserId; // null for guest sessions
    items : [CartItem];
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type AddToCartInput = {
    cartId : CartId;
    productId : ProductId;
    variantId : ?Nat;
    quantity : Nat;
  };

  public type UpdateCartItemInput = {
    cartId : CartId;
    productId : ProductId;
    variantId : ?Nat;
    quantity : Nat; // 0 = remove
  };
};
