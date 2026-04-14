import Common "common";

module {
  public type UserId = Common.UserId;
  public type OrderId = Common.OrderId;
  public type ProductId = Common.ProductId;
  public type Address = Common.Address;
  public type UserRole = Common.UserRole;
  public type Timestamp = Common.Timestamp;

  public type User = {
    id : UserId;
    email : Text;
    passwordHash : Text;
    phone : Text;
    name : Text;
    addresses : [Address];
    wishlist : [ProductId];
    orderIds : [OrderId];
    role : UserRole;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type RegisterInput = {
    email : Text;
    password : Text;
    phone : Text;
    name : Text;
  };

  public type LoginInput = {
    email : Text;
    password : Text;
  };

  public type UpdateProfileInput = {
    phone : ?Text;
    name : ?Text;
  };

  public type PublicUser = {
    id : UserId;
    email : Text;
    phone : Text;
    name : Text;
    addresses : [Address];
    wishlist : [ProductId];
    orderIds : [OrderId];
    role : UserRole;
  };
};
