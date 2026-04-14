import Common "common";

module {
  public type ProductId = Common.ProductId;
  public type Category = Common.Category;
  public type SeoData = Common.SeoData;
  public type Timestamp = Common.Timestamp;

  public type ProductVariant = {
    id : Nat;
    size : ?Text;
    color : ?Text;
    material : ?Text;
    stock : Nat;
    priceDelta : Int; // PKR delta from base price
  };

  public type Product = {
    id : ProductId;
    name : Text;
    description : Text;
    price : Nat; // PKR base price
    category : Category;
    images : [Text];
    variants : [ProductVariant];
    totalStock : Nat;
    rating : Float;
    reviewCount : Nat;
    tags : [Text];
    seo : SeoData;
    isBestseller : Bool;
    isNew : Bool;
    isFeatured : Bool;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type CreateProductInput = {
    name : Text;
    description : Text;
    price : Nat;
    category : Category;
    images : [Text];
    variants : [ProductVariant];
    tags : [Text];
    seo : SeoData;
    isBestseller : Bool;
    isNew : Bool;
    isFeatured : Bool;
  };

  public type UpdateProductInput = {
    id : ProductId;
    name : ?Text;
    description : ?Text;
    price : ?Nat;
    category : ?Category;
    images : ?[Text];
    variants : ?[ProductVariant];
    tags : ?[Text];
    seo : ?SeoData;
    isBestseller : ?Bool;
    isNew : ?Bool;
    isFeatured : ?Bool;
  };

  public type ProductFilter = {
    category : ?Category;
    minPrice : ?Nat;
    maxPrice : ?Nat;
    minRating : ?Float;
    isBestseller : ?Bool;
    isNew : ?Bool;
    isFeatured : ?Bool;
    searchTerm : ?Text;
    tags : ?[Text];
  };
};
