import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/reviews";
import Common "../types/common";

module {
  public type ReviewMap = Map.Map<Types.ReviewId, Types.Review>;

  public func create(
    reviews : ReviewMap,
    nextId : Nat,
    input : Types.CreateReviewInput,
    userId : Types.UserId,
    userName : Text,
    isVerifiedPurchase : Bool,
  ) : (Types.Review, Nat) {
    let review : Types.Review = {
      id = nextId;
      productId = input.productId;
      userId = userId;
      userName = userName;
      rating = input.rating;
      comment = input.comment;
      isVerifiedPurchase = isVerifiedPurchase;
      helpfulCount = 0;
      createdAt = Time.now();
    };
    reviews.add(nextId, review);
    (review, nextId + 1)
  };

  public func getByProduct(reviews : ReviewMap, productId : Types.ProductId) : [Types.Review] {
    reviews.values().filter(func(r : Types.Review) : Bool { r.productId == productId }).toArray()
  };

  public func getById(reviews : ReviewMap, id : Types.ReviewId) : ?Types.Review {
    reviews.get(id)
  };

  public func markHelpful(reviews : ReviewMap, reviewId : Types.ReviewId) : ?Types.Review {
    switch (reviews.get(reviewId)) {
      case null null;
      case (?review) {
        let updated = { review with helpfulCount = review.helpfulCount + 1 };
        reviews.add(reviewId, updated);
        ?updated
      };
    }
  };

  public func delete(reviews : ReviewMap, reviewId : Types.ReviewId, userId : Types.UserId, isAdmin : Bool) : Bool {
    switch (reviews.get(reviewId)) {
      case null false;
      case (?review) {
        if (isAdmin or review.userId == userId) {
          reviews.remove(reviewId);
          true
        } else {
          false
        }
      };
    }
  };

  public func computeAverageRating(reviews : ReviewMap, productId : Types.ProductId) : (Float, Nat) {
    let productReviews = getByProduct(reviews, productId);
    let count = productReviews.size();
    if (count == 0) return (0.0, 0);
    let sum = productReviews.foldLeft(
      0,
      func(acc : Nat, r : Types.Review) : Nat { acc + r.rating },
    );
    let avg = sum.toFloat() / count.toFloat();
    (avg, count)
  };
};
