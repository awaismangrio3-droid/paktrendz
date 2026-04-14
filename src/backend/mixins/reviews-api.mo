import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import ReviewLib "../lib/reviews";
import ReviewTypes "../types/reviews";
import ProductLib "../lib/products";
import UserLib "../lib/users";
import OrderLib "../lib/orders";
import OrderTypes "../types/orders";
import Common "../types/common";

mixin (
  reviews : ReviewLib.ReviewMap,
  counters : Map.Map<Text, Nat>,
  products : ProductLib.ProductMap,
  users : UserLib.UserMap,
  orders : OrderLib.OrderMap,
  adminSet : Map.Map<Text, Bool>,
) {

  func nextReviewId() : Nat {
    switch (counters.get("reviewId")) {
      case null 1;
      case (?n) n;
    }
  };

  func setReviewId(n : Nat) {
    counters.add("reviewId", n);
  };

  func isAdminCallerReviews(caller : Common.UserId) : Bool {
    adminSet.containsKey(caller.toText())
  };

  func hasVerifiedPurchase(userId : Common.UserId, productId : Common.ProductId) : Bool {
    let userOrders = OrderLib.getByUser(orders, userId);
    let found = userOrders.find(func(order : OrderTypes.Order) : Bool {
      order.items.find(func(item : OrderTypes.OrderItem) : Bool { item.productId == productId }) != null
    });
    found != null
  };

  public shared ({ caller }) func createReview(input : ReviewTypes.CreateReviewInput) : async ReviewTypes.Review {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated to create a review");
    if (input.rating < 1 or input.rating > 5) Runtime.trap("Rating must be between 1 and 5");
    let userName = switch (UserLib.getById(users, caller)) {
      case null "Anonymous";
      case (?u) u.name;
    };
    let verified = hasVerifiedPurchase(caller, input.productId);
    let (review, newId) = ReviewLib.create(reviews, nextReviewId(), input, caller, userName, verified);
    setReviewId(newId);
    // Update product rating
    let (avgRating, count) = ReviewLib.computeAverageRating(reviews, input.productId);
    ProductLib.updateRating(products, input.productId, avgRating, count);
    review
  };

  public query func getProductReviews(productId : ReviewTypes.ProductId) : async [ReviewTypes.Review] {
    ReviewLib.getByProduct(reviews, productId)
  };

  public shared ({ caller }) func markReviewHelpful(reviewId : ReviewTypes.ReviewId) : async ?ReviewTypes.Review {
    ReviewLib.markHelpful(reviews, reviewId)
  };

  public shared ({ caller }) func deleteReview(reviewId : ReviewTypes.ReviewId) : async Bool {
    if (caller.isAnonymous()) return false;
    let admin = isAdminCallerReviews(caller);
    // Capture product id before deletion for rating recompute
    let maybeReview = ReviewLib.getById(reviews, reviewId);
    let deleted = ReviewLib.delete(reviews, reviewId, caller, admin);
    if (deleted) {
      switch (maybeReview) {
        case null {};
        case (?r) {
          let (avgRating, count) = ReviewLib.computeAverageRating(reviews, r.productId);
          ProductLib.updateRating(products, r.productId, avgRating, count);
        };
      };
    };
    deleted
  };
};
