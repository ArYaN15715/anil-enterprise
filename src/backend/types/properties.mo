module {
  public type Property = {
    id : Nat;
    title : Text;
    price : Nat;
    priceDisplay : Text;
    location : Text;
    propertyType : Text;
    bhk : Text;
    sqft : Nat;
    description : Text;
    tags : [Text];
    amenities : [Text];
    isFeatured : Bool;
    viewingCount : Nat;
    unitsLeft : Nat;
    heroImage : Text;
    galleryImages : [Text];
    emiPerMonth : Nat;
  };
};
