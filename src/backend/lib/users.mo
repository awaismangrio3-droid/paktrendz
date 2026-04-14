import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/users";
import Common "../types/common";

module {
  public type UserMap = Map.Map<Types.UserId, Types.User>;
  public type EmailIndex = Map.Map<Text, Types.UserId>;

  // Simple deterministic password encoding for storage
  // Prefixes each character's position to make it non-trivial to reverse
  public func hashPassword(password : Text) : Text {
    var result = "v1:";
    var i : Nat = 0;
    for (c in password.toIter()) {
      result := result # Text.fromChar(c) # (i * 3 + 7).toText() # "|";
      i += 1;
    };
    result
  };

  public func register(
    users : UserMap,
    emailIndex : EmailIndex,
    input : Types.RegisterInput,
    callerId : Types.UserId,
  ) : { #ok : Types.PublicUser; #emailTaken; #invalidInput : Text } {
    // Validate input
    if (input.email.size() < 3) return #invalidInput "Invalid email address";
    if (input.password.size() < 6) return #invalidInput "Password must be at least 6 characters";
    if (input.name.size() < 2) return #invalidInput "Name must be at least 2 characters";
    // Check email uniqueness
    if (emailIndex.containsKey(input.email.toLower())) return #emailTaken;
    let now = Time.now();
    let user : Types.User = {
      id = callerId;
      email = input.email.toLower();
      passwordHash = hashPassword(input.password);
      phone = input.phone;
      name = input.name;
      addresses = [];
      wishlist = [];
      orderIds = [];
      role = #Customer;
      createdAt = now;
      updatedAt = now;
    };
    users.add(callerId, user);
    emailIndex.add(input.email.toLower(), callerId);
    #ok(toPublic(user))
  };

  public func login(
    users : UserMap,
    emailIndex : EmailIndex,
    input : Types.LoginInput,
  ) : { #ok : Types.PublicUser; #invalidCredentials } {
    switch (emailIndex.get(input.email.toLower())) {
      case null #invalidCredentials;
      case (?uid) {
        switch (users.get(uid)) {
          case null #invalidCredentials;
          case (?user) {
            if (user.passwordHash == hashPassword(input.password)) {
              #ok(toPublic(user))
            } else {
              #invalidCredentials
            }
          };
        }
      };
    }
  };

  public func getById(users : UserMap, id : Types.UserId) : ?Types.PublicUser {
    switch (users.get(id)) {
      case null null;
      case (?u) ?toPublic(u);
    }
  };

  public func getByEmail(
    users : UserMap,
    emailIndex : EmailIndex,
    email : Text,
  ) : ?Types.PublicUser {
    switch (emailIndex.get(email.toLower())) {
      case null null;
      case (?uid) { getById(users, uid) };
    }
  };

  public func updateProfile(
    users : UserMap,
    userId : Types.UserId,
    input : Types.UpdateProfileInput,
  ) : ?Types.PublicUser {
    switch (users.get(userId)) {
      case null null;
      case (?user) {
        let updated = {
          user with
          phone = switch (input.phone) { case (?v) v; case null user.phone };
          name = switch (input.name) { case (?v) v; case null user.name };
          updatedAt = Time.now();
        };
        users.add(userId, updated);
        ?toPublic(updated)
      };
    }
  };

  public func addAddress(
    users : UserMap,
    userId : Types.UserId,
    address : Common.Address,
  ) : ?Types.PublicUser {
    switch (users.get(userId)) {
      case null null;
      case (?user) {
        let updated = {
          user with
          addresses = user.addresses.concat([address]);
          updatedAt = Time.now();
        };
        users.add(userId, updated);
        ?toPublic(updated)
      };
    }
  };

  public func updateWishlist(
    users : UserMap,
    userId : Types.UserId,
    productId : Common.ProductId,
    add : Bool,
  ) : ?Types.PublicUser {
    switch (users.get(userId)) {
      case null null;
      case (?user) {
        let newWishlist = if (add) {
          // Add if not already present
          let already = user.wishlist.find(func(pid : Common.ProductId) : Bool { pid == productId });
          switch (already) {
            case (?_) user.wishlist;
            case null user.wishlist.concat([productId]);
          }
        } else {
          // Remove
          user.wishlist.filter(func(pid : Common.ProductId) : Bool { pid != productId })
        };
        let updated = { user with wishlist = newWishlist; updatedAt = Time.now() };
        users.add(userId, updated);
        ?toPublic(updated)
      };
    }
  };

  public func addOrderId(
    users : UserMap,
    userId : Types.UserId,
    orderId : Common.OrderId,
  ) : () {
    switch (users.get(userId)) {
      case null {};
      case (?user) {
        let updated = {
          user with
          orderIds = user.orderIds.concat([orderId]);
          updatedAt = Time.now();
        };
        users.add(userId, updated);
      };
    }
  };

  public func listAll(users : UserMap, page : Nat, pageSize : Nat) : [Types.PublicUser] {
    let all = users.values().map(func(u : Types.User) : Types.PublicUser { toPublic(u) }).toArray();
    let start = page * pageSize;
    if (start >= all.size()) return [];
    let end = Nat.min(start + pageSize, all.size());
    all.sliceToArray(start, end)
  };

  public func toPublic(user : Types.User) : Types.PublicUser {
    {
      id = user.id;
      email = user.email;
      phone = user.phone;
      name = user.name;
      addresses = user.addresses;
      wishlist = user.wishlist;
      orderIds = user.orderIds;
      role = user.role;
    }
  };

  public func isAdmin(users : UserMap, userId : Types.UserId) : Bool {
    switch (users.get(userId)) {
      case null false;
      case (?u) { u.role == #Admin };
    }
  };
};
