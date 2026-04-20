import Types "../types/properties";
import Array "mo:core/Array";

module {
  public type Property = Types.Property;

  let properties : [Property] = [
    {
      id = 1;
      title = "Premium 3BHK Flat — Waghodia Road";
      price = 7500000;
      priceDisplay = "₹75 Lakh";
      location = "Waghodia Road, Vadodara";
      propertyType = "Flat";
      bhk = "3BHK";
      sqft = 1450;
      description = "Spacious 3BHK flat in the heart of Waghodia Road with modern amenities, well-ventilated rooms, and premium finishings. Ideal for families seeking comfort and connectivity.";
      tags = ["Verified", "Hot"];
      amenities = ["Gym", "Parking", "24hr Security", "Balcony", "24hr Water", "Lift"];
      isFeatured = true;
      viewingCount = 12;
      unitsLeft = 3;
      heroImage = "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80";
      galleryImages = [
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80"
      ];
      emiPerMonth = 31250;
    },
    {
      id = 2;
      title = "Modern 2BHK Flat — Gotri Road";
      price = 4500000;
      priceDisplay = "₹45 Lakh";
      location = "Gotri Road, Vadodara";
      propertyType = "Flat";
      bhk = "2BHK";
      sqft = 980;
      description = "Well-designed 2BHK flat in Gotri Road, a prime residential zone. Close to schools, hospitals and shopping centres. Perfect for young families and working professionals.";
      tags = ["Verified", "New"];
      amenities = ["Parking", "24hr Security", "Lift", "Power Backup"];
      isFeatured = true;
      viewingCount = 8;
      unitsLeft = 5;
      heroImage = "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80";
      galleryImages = [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80"
      ];
      emiPerMonth = 18750;
    },
    {
      id = 3;
      title = "Luxury 4BHK Villa — Alkapuri";
      price = 14500000;
      priceDisplay = "₹1.45 Crore";
      location = "Alkapuri, Vadodara";
      propertyType = "Villa";
      bhk = "4BHK";
      sqft = 2800;
      description = "Exquisite 4BHK villa in Alkapuri — Vadodara's most prestigious locality. Featuring private pool, landscaped garden, and world-class amenities in a gated community.";
      tags = ["Verified", "Hot"];
      amenities = ["Gym", "Swimming Pool", "Parking", "24hr Security", "Garden", "Club House"];
      isFeatured = true;
      viewingCount = 19;
      unitsLeft = 2;
      heroImage = "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80";
      galleryImages = [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
      ];
      emiPerMonth = 60416;
    },
    {
      id = 4;
      title = "Affordable 2BHK Flat — Karelibaug";
      price = 3200000;
      priceDisplay = "₹32 Lakh";
      location = "Karelibaug, Vadodara";
      propertyType = "Flat";
      bhk = "2BHK";
      sqft = 860;
      description = "Value-for-money 2BHK flat in Karelibaug — a well-established neighbourhood with excellent social infrastructure. Ready-to-move with clear title and verified documents.";
      tags = ["Verified"];
      amenities = ["Parking", "Lift", "24hr Security"];
      isFeatured = true;
      viewingCount = 6;
      unitsLeft = 8;
      heroImage = "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80";
      galleryImages = [
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80"
      ];
      emiPerMonth = 13333;
    },
    {
      id = 5;
      title = "Spacious 3BHK Flat — Manjalpur";
      price = 5800000;
      priceDisplay = "₹58 Lakh";
      location = "Manjalpur, Vadodara";
      propertyType = "Flat";
      bhk = "3BHK";
      sqft = 1300;
      description = "Bright and airy 3BHK flat in Manjalpur — a fast-growing locality with excellent connectivity. Comes with solar panels for reduced electricity bills and a vibrant community.";
      tags = ["Hot"];
      amenities = ["Gym", "Parking", "24hr Security", "Balcony", "Solar Panels"];
      isFeatured = true;
      viewingCount = 15;
      unitsLeft = 4;
      heroImage = "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80";
      galleryImages = [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80"
      ];
      emiPerMonth = 24166;
    },
    {
      id = 6;
      title = "Prime Commercial Shop — Waghodia Road";
      price = 3800000;
      priceDisplay = "₹38 Lakh";
      location = "Waghodia Road, Vadodara";
      propertyType = "Commercial";
      bhk = "Shop";
      sqft = 450;
      description = "High-visibility commercial shop on busy Waghodia Road with ground-floor frontage. Ideal for retail, medical, or service businesses. High footfall area with excellent ROI potential.";
      tags = ["Verified", "Hot"];
      amenities = ["Parking", "24hr Security", "CCTV Surveillance"];
      isFeatured = true;
      viewingCount = 22;
      unitsLeft = 1;
      heroImage = "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80";
      galleryImages = [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
      ];
      emiPerMonth = 15833;
    },
    {
      id = 7;
      title = "Budget 2BHK Flat — Harni Road";
      price = 2900000;
      priceDisplay = "₹29 Lakh";
      location = "Harni Road, Vadodara";
      propertyType = "Flat";
      bhk = "2BHK";
      sqft = 910;
      description = "Newly constructed 2BHK flat on Harni Road — ideal first home for young families and investors. Clean surroundings, water tank and parking included. Loan approved by major banks.";
      tags = ["New"];
      amenities = ["Parking", "Lift", "Overhead Water Tank"];
      isFeatured = false;
      viewingCount = 4;
      unitsLeft = 10;
      heroImage = "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80";
      galleryImages = [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80"
      ];
      emiPerMonth = 12083;
    },
    {
      id = 8;
      title = "Corner Residential Plot — Waghodia Road";
      price = 6500000;
      priceDisplay = "₹65 Lakh";
      location = "Waghodia Road, Vadodara";
      propertyType = "Plot";
      bhk = "Plot";
      sqft = 1800;
      description = "Premium corner plot with road-facing exposure in a well-planned gated layout on Waghodia Road. NA-approved, all utilities available. Ideal for constructing your dream bungalow or villa.";
      tags = ["Hot"];
      amenities = ["Corner Plot", "Road Facing", "Gated Layout"];
      isFeatured = false;
      viewingCount = 9;
      unitsLeft = 2;
      heroImage = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80";
      galleryImages = [
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
        "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=800&q=80",
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
      ];
      emiPerMonth = 27083;
    }
  ];

  public func getAllProperties() : [Property] {
    properties;
  };

  public func getPropertyById(id : Nat) : ?Property {
    properties.find<Property>(func(p) { p.id == id });
  };

  public func getFeaturedProperties() : [Property] {
    properties.filter<Property>(func(p) { p.isFeatured });
  };
};
