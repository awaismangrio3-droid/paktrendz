import Map "mo:core/Map";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import CartLib "../lib/cart";
import CartTypes "../types/cart";
import ProductLib "../lib/products";
import ProductTypes "../types/products";
import Common "../types/common";

mixin (
  carts : CartLib.CartMap,
  products : ProductLib.ProductMap,
) {
  public query func getCart(cartId : CartTypes.CartId) : async ?CartTypes.Cart {
    CartLib.get(carts, cartId)
  };

  public shared ({ caller }) func addToCart(input : CartTypes.AddToCartInput) : async CartTypes.Cart {
    // Look up product to get price snapshot, name, and image
    switch (ProductLib.getById(products, input.productId)) {
      case null { Runtime.trap("Product not found") };
      case (?product) {
        let priceSnapshot : Nat = switch (input.variantId) {
          case null product.price;
          case (?vid) {
            switch (product.variants.find(func(v : ProductTypes.ProductVariant) : Bool { v.id == vid })) {
              case null product.price;
              case (?variant) {
                let delta = variant.priceDelta;
                if (delta >= 0) {
                  product.price + Int.abs(delta)
                } else {
                  if (product.price > Int.abs(delta)) {
                    product.price - Int.abs(delta)
                  } else 0
                }
              };
            }
          };
        };
        let variantDesc : ?Text = switch (input.variantId) {
          case null null;
          case (?vid) {
            switch (product.variants.find(func(v : ProductTypes.ProductVariant) : Bool { v.id == vid })) {
              case null null;
              case (?variant) {
                let parts = [
                  switch (variant.size) { case (?s) s; case null "" },
                  switch (variant.color) { case (?c) c; case null "" },
                  switch (variant.material) { case (?m) m; case null "" },
                ].filter(func(s : Text) : Bool { s != "" });
                if (parts.size() > 0) {
                  ?parts.foldLeft("", func(acc : Text, s : Text) : Text {
                    if (acc == "") s else acc # " / " # s
                  })
                } else null
              };
            }
          };
        };
        let userId : ?Common.UserId = if (caller.isAnonymous()) null else ?caller;
        let img = if (product.images.size() > 0) product.images[0] else "";
        CartLib.addItemFull(
          carts,
          input.cartId,
          userId,
          input.productId,
          input.variantId,
          input.quantity,
          priceSnapshot,
          product.name,
          img,
          variantDesc,
        )
      };
    }
  };

  public shared ({ caller }) func updateCartItem(input : CartTypes.UpdateCartItemInput) : async CartTypes.Cart {
    CartLib.updateItem(carts, input)
  };

  public shared ({ caller }) func removeFromCart(
    cartId : CartTypes.CartId,
    productId : CartTypes.ProductId,
    variantId : ?Nat,
  ) : async CartTypes.Cart {
    CartLib.removeItem(carts, cartId, productId, variantId)
  };

  public shared ({ caller }) func clearCart(cartId : CartTypes.CartId) : async () {
    CartLib.clear(carts, cartId)
  };

  public shared ({ caller }) func mergeGuestCart(guestCartId : CartTypes.CartId) : async CartTypes.Cart {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated to merge cart");
    CartLib.mergeGuestCart(carts, guestCartId, caller)
  };
};
