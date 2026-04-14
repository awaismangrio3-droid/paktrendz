import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/cart";
import Common "../types/common";

module {
  public type CartMap = Map.Map<Types.CartId, Types.Cart>;

  public func getOrCreate(carts : CartMap, cartId : Types.CartId, userId : ?Common.UserId) : Types.Cart {
    switch (carts.get(cartId)) {
      case (?cart) cart;
      case null {
        let now = Time.now();
        let newCart : Types.Cart = {
          id = cartId;
          userId = userId;
          items = [];
          createdAt = now;
          updatedAt = now;
        };
        carts.add(cartId, newCart);
        newCart
      };
    }
  };

  public func addItem(carts : CartMap, input : Types.AddToCartInput) : Types.Cart {
    let cart = getOrCreate(carts, input.cartId, null);
    let now = Time.now();
    // Check if item already exists in cart
    let existingIdx = cart.items.findIndex(func(item : Types.CartItem) : Bool {
      item.productId == input.productId and item.variantId == input.variantId
    });
    let updatedItems = switch (existingIdx) {
      case (?idx) {
        cart.items.mapEntries(func(item : Types.CartItem, i : Nat) : Types.CartItem {
          if (i == idx) {
            { item with quantity = item.quantity + input.quantity }
          } else item
        })
      };
      case null {
        // Build a minimal cart item without product name/image (caller sets those)
        let newItem : Types.CartItem = {
          productId = input.productId;
          variantId = input.variantId;
          quantity = input.quantity;
          priceSnapshot = 0; // will be updated by the mixin with real price
          productName = "";
          productImage = "";
          variantDesc = null;
        };
        cart.items.concat([newItem])
      };
    };
    let updated = { cart with items = updatedItems; updatedAt = now };
    carts.add(input.cartId, updated);
    updated
  };

  // Add item with full product info (used by the mixin)
  public func addItemFull(
    carts : CartMap,
    cartId : Types.CartId,
    userId : ?Common.UserId,
    productId : Common.ProductId,
    variantId : ?Nat,
    quantity : Nat,
    priceSnapshot : Nat,
    productName : Text,
    productImage : Text,
    variantDesc : ?Text,
  ) : Types.Cart {
    let cart = getOrCreate(carts, cartId, userId);
    let now = Time.now();
    let existingIdx = cart.items.findIndex(func(item : Types.CartItem) : Bool {
      item.productId == productId and item.variantId == variantId
    });
    let updatedItems = switch (existingIdx) {
      case (?idx) {
        cart.items.mapEntries(func(item : Types.CartItem, i : Nat) : Types.CartItem {
          if (i == idx) {
            { item with quantity = item.quantity + quantity }
          } else item
        })
      };
      case null {
        let newItem : Types.CartItem = {
          productId = productId;
          variantId = variantId;
          quantity = quantity;
          priceSnapshot = priceSnapshot;
          productName = productName;
          productImage = productImage;
          variantDesc = variantDesc;
        };
        cart.items.concat([newItem])
      };
    };
    let updated = { cart with items = updatedItems; updatedAt = now };
    carts.add(cartId, updated);
    updated
  };

  public func updateItem(carts : CartMap, input : Types.UpdateCartItemInput) : Types.Cart {
    switch (carts.get(input.cartId)) {
      case null {
        // Return empty cart if not found
        let now = Time.now();
        let empty : Types.Cart = { id = input.cartId; userId = null; items = []; createdAt = now; updatedAt = now };
        empty
      };
      case (?cart) {
        let now = Time.now();
        let updatedItems = if (input.quantity == 0) {
          cart.items.filter(func(item : Types.CartItem) : Bool {
            not (item.productId == input.productId and item.variantId == input.variantId)
          })
        } else {
          cart.items.mapEntries(func(item : Types.CartItem, _ : Nat) : Types.CartItem {
            if (item.productId == input.productId and item.variantId == input.variantId) {
              { item with quantity = input.quantity }
            } else item
          })
        };
        let updated = { cart with items = updatedItems; updatedAt = now };
        carts.add(input.cartId, updated);
        updated
      };
    }
  };

  public func removeItem(
    carts : CartMap,
    cartId : Types.CartId,
    productId : Types.ProductId,
    variantId : ?Nat,
  ) : Types.Cart {
    switch (carts.get(cartId)) {
      case null {
        let now = Time.now();
        { id = cartId; userId = null; items = []; createdAt = now; updatedAt = now }
      };
      case (?cart) {
        let now = Time.now();
        let updatedItems = cart.items.filter(func(item : Types.CartItem) : Bool {
          not (item.productId == productId and item.variantId == variantId)
        });
        let updated = { cart with items = updatedItems; updatedAt = now };
        carts.add(cartId, updated);
        updated
      };
    }
  };

  public func clear(carts : CartMap, cartId : Types.CartId) : () {
    switch (carts.get(cartId)) {
      case null {};
      case (?cart) {
        let updated = { cart with items = []; updatedAt = Time.now() };
        carts.add(cartId, updated);
      };
    }
  };

  public func get(carts : CartMap, cartId : Types.CartId) : ?Types.Cart {
    carts.get(cartId)
  };

  public func mergeGuestCart(
    carts : CartMap,
    guestCartId : Types.CartId,
    userId : Common.UserId,
  ) : Types.Cart {
    let userCartId = userId.toText();
    let now = Time.now();
    switch (carts.get(guestCartId)) {
      case null {
        // No guest cart, just get or create user cart
        getOrCreate(carts, userCartId, ?userId)
      };
      case (?guestCart) {
        let userCart = getOrCreate(carts, userCartId, ?userId);
        // Merge guest items into user cart (combine quantities for same product+variant)
        var mergedItems = userCart.items;
        for (guestItem in guestCart.items.values()) {
          let existingIdx = mergedItems.findIndex(func(item : Types.CartItem) : Bool {
            item.productId == guestItem.productId and item.variantId == guestItem.variantId
          });
          mergedItems := switch (existingIdx) {
            case (?idx) {
              mergedItems.mapEntries(func(item : Types.CartItem, i : Nat) : Types.CartItem {
                if (i == idx) { { item with quantity = item.quantity + guestItem.quantity } } else item
              })
            };
            case null { mergedItems.concat([guestItem]) };
          };
        };
        let merged = { userCart with userId = ?userId; items = mergedItems; updatedAt = now };
        carts.add(userCartId, merged);
        // Remove guest cart
        carts.remove(guestCartId);
        merged
      };
    }
  };

  public func getCartTotal(cart : Types.Cart) : Nat {
    cart.items.foldLeft(
      0,
      func(acc : Nat, item : Types.CartItem) : Nat { acc + (item.priceSnapshot * item.quantity) },
    )
  };
};
