module {
  public type UserId = Principal;
  public type ProductId = Nat;
  public type OrderId = Nat;
  public type CartId = Text; // session token for guests, Principal text for users
  public type ReviewId = Nat;
  public type Timestamp = Int; // Time.now() nanoseconds

  public type Category = {
    #Fashion;
    #Electronics;
    #HomeAndLiving;
    #Beauty;
    #PetSupplies;
    #Kids;
    #Sports;
    #Food;
  };

  public type OrderStatus = {
    #Confirmed;
    #Packed;
    #Shipped;
    #OutForDelivery;
    #Delivered;
    #Cancelled;
  };

  public type PaymentMethod = {
    #CashOnDelivery;
    #JazzCash;
    #EasyPaisa;
    #BankTransfer;
    #Card;
  };

  public type UserRole = {
    #Customer;
    #Admin;
  };

  public type Address = {
    fullName : Text;
    phone : Text;
    addressLine1 : Text;
    addressLine2 : Text;
    city : Text;
    province : Text;
    postalCode : Text;
  };

  public type SeoData = {
    slug : Text;
    metaTitle : Text;
    metaDesc : Text;
  };
};
