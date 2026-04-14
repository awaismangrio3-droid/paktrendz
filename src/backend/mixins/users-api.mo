import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import UserLib "../lib/users";
import UserTypes "../types/users";
import Common "../types/common";

mixin (
  users : UserLib.UserMap,
  emailIndex : UserLib.EmailIndex,
  adminSet : Map.Map<Text, Bool>,
) {

  func isAdminCaller(caller : Common.UserId) : Bool {
    adminSet.containsKey(caller.toText())
  };

  public shared ({ caller }) func register(input : UserTypes.RegisterInput) : async { #ok : UserTypes.PublicUser; #emailTaken; #invalidInput : Text } {
    if (caller.isAnonymous()) return #invalidInput "Must be authenticated to register";
    UserLib.register(users, emailIndex, input, caller)
  };

  public func login(input : UserTypes.LoginInput) : async { #ok : UserTypes.PublicUser; #invalidCredentials } {
    UserLib.login(users, emailIndex, input)
  };

  public shared ({ caller }) func getMyProfile() : async ?UserTypes.PublicUser {
    if (caller.isAnonymous()) return null;
    UserLib.getById(users, caller)
  };

  public shared ({ caller }) func updateMyProfile(input : UserTypes.UpdateProfileInput) : async ?UserTypes.PublicUser {
    if (caller.isAnonymous()) return null;
    UserLib.updateProfile(users, caller, input)
  };

  public shared ({ caller }) func addMyAddress(address : Common.Address) : async ?UserTypes.PublicUser {
    if (caller.isAnonymous()) return null;
    UserLib.addAddress(users, caller, address)
  };

  public shared ({ caller }) func toggleWishlist(productId : Common.ProductId, add : Bool) : async ?UserTypes.PublicUser {
    if (caller.isAnonymous()) return null;
    UserLib.updateWishlist(users, caller, productId, add)
  };

  // ── Admin endpoints ──────────────────────────────────────────────────────

  public shared ({ caller }) func listAllUsers(page : Nat, pageSize : Nat) : async [UserTypes.PublicUser] {
    if (not isAdminCaller(caller)) Runtime.trap("Unauthorized: admin only");
    UserLib.listAll(users, page, pageSize)
  };

  public shared ({ caller }) func getUserById(id : UserTypes.UserId) : async ?UserTypes.PublicUser {
    if (not isAdminCaller(caller)) Runtime.trap("Unauthorized: admin only");
    UserLib.getById(users, id)
  };

  // ── Admin bootstrap ──────────────────────────────────────────────────────
  // The first caller of this function becomes the admin (one-time setup)
  public shared ({ caller }) func initAdmin() : async Bool {
    if (caller.isAnonymous()) return false;
    if (adminSet.size() > 0) return false; // already initialized
    adminSet.add(caller.toText(), true);
    true
  };

  public query func isAdmin(caller : Common.UserId) : async Bool {
    isAdminCaller(caller)
  };

  // ── Admin overview ───────────────────────────────────────────────────────
  public shared ({ caller }) func adminOverview() : async {
    totalUsers : Nat;
    isAdminCaller : Bool;
  } {
    {
      totalUsers = users.size();
      isAdminCaller = isAdminCaller(caller);
    }
  };
};
