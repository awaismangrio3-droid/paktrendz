import Common "common";

module {
  public type ReviewId = Common.ReviewId;
  public type ProductId = Common.ProductId;
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type Review = {
    id : ReviewId;
    productId : ProductId;
    userId : UserId;
    userName : Text;
    rating : Nat; // 1-5
    comment : Text;
    isVerifiedPurchase : Bool;
    helpfulCount : Nat;
    createdAt : Timestamp;
  };

  public type CreateReviewInput = {
    productId : ProductId;
    rating : Nat;
    comment : Text;
  };
};
