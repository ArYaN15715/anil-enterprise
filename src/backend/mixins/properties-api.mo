import Types "../types/properties";
import PropertiesLib "../lib/properties";

mixin () {
  public query func getAllProperties() : async [Types.Property] {
    PropertiesLib.getAllProperties();
  };

  public query func getPropertyById(id : Nat) : async ?Types.Property {
    PropertiesLib.getPropertyById(id);
  };

  public query func getFeaturedProperties() : async [Types.Property] {
    PropertiesLib.getFeaturedProperties();
  };
};
