import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import ProductLib "../lib/products";
import ProductTypes "../types/products";
import Common "../types/common";

mixin (
  products : ProductLib.ProductMap,
  counters : Map.Map<Text, Nat>,
  adminSet : Map.Map<Text, Bool>,
) {

  func nextProductId() : Nat {
    switch (counters.get("productId")) {
      case null 1;
      case (?n) n;
    }
  };

  func setProductId(n : Nat) {
    counters.add("productId", n);
  };

  func isAdminCallerProducts(caller : Common.UserId) : Bool {
    adminSet.containsKey(caller.toText())
  };

  public query func getProduct(id : ProductTypes.ProductId) : async ?ProductTypes.Product {
    ProductLib.getById(products, id)
  };

  public query func getProductBySlug(slug : Text) : async ?ProductTypes.Product {
    ProductLib.getBySlug(products, slug)
  };

  public query func listProducts(
    filter : ?ProductTypes.ProductFilter,
    page : Nat,
    pageSize : Nat,
  ) : async [ProductTypes.Product] {
    ProductLib.list(products, filter, page, pageSize)
  };

  public query func getProductsByCategory(category : Common.Category) : async [ProductTypes.Product] {
    ProductLib.getByCategory(products, category)
  };

  public query func getBestsellers(limit : Nat) : async [ProductTypes.Product] {
    ProductLib.getBestsellers(products, limit)
  };

  public query func getFeaturedProducts(limit : Nat) : async [ProductTypes.Product] {
    ProductLib.getFeatured(products, limit)
  };

  public shared ({ caller }) func createProduct(input : ProductTypes.CreateProductInput) : async ProductTypes.Product {
    if (not isAdminCallerProducts(caller)) Runtime.trap("Unauthorized: admin only");
    let (product, newId) = ProductLib.create(products, nextProductId(), input);
    setProductId(newId);
    product
  };

  public shared ({ caller }) func updateProduct(input : ProductTypes.UpdateProductInput) : async ?ProductTypes.Product {
    if (not isAdminCallerProducts(caller)) Runtime.trap("Unauthorized: admin only");
    ProductLib.update(products, input)
  };

  public shared ({ caller }) func deleteProduct(id : ProductTypes.ProductId) : async Bool {
    if (not isAdminCallerProducts(caller)) Runtime.trap("Unauthorized: admin only");
    ProductLib.delete(products, id)
  };

  public shared ({ caller }) func seedInitialProducts() : async Nat {
    if (not isAdminCallerProducts(caller)) Runtime.trap("Unauthorized: admin only");
    let newNextId = ProductLib.seedProducts(products, nextProductId());
    setProductId(newNextId);
    newNextId
  };
};
