import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Types "../types/products";
import Common "../types/common";

module {
  public type ProductMap = Map.Map<Types.ProductId, Types.Product>;

  public func create(
    products : ProductMap,
    nextId : Nat,
    input : Types.CreateProductInput,
  ) : (Types.Product, Nat) {
    let now = Time.now();
    let totalStock = input.variants.foldLeft(
      0,
      func(acc : Nat, v : Types.ProductVariant) : Nat { acc + v.stock },
    );
    let stock = if (input.variants.size() == 0) 100 else totalStock;
    let product : Types.Product = {
      id = nextId;
      name = input.name;
      description = input.description;
      price = input.price;
      category = input.category;
      images = input.images;
      variants = input.variants;
      totalStock = stock;
      rating = 0.0;
      reviewCount = 0;
      tags = input.tags;
      seo = input.seo;
      isBestseller = input.isBestseller;
      isNew = input.isNew;
      isFeatured = input.isFeatured;
      createdAt = now;
      updatedAt = now;
    };
    products.add(nextId, product);
    (product, nextId + 1)
  };

  public func update(
    products : ProductMap,
    input : Types.UpdateProductInput,
  ) : ?Types.Product {
    let now = Time.now();
    switch (products.get(input.id)) {
      case null null;
      case (?existing) {
        let updated : Types.Product = {
          existing with
          name = switch (input.name) { case (?v) v; case null existing.name };
          description = switch (input.description) { case (?v) v; case null existing.description };
          price = switch (input.price) { case (?v) v; case null existing.price };
          category = switch (input.category) { case (?v) v; case null existing.category };
          images = switch (input.images) { case (?v) v; case null existing.images };
          variants = switch (input.variants) { case (?v) v; case null existing.variants };
          tags = switch (input.tags) { case (?v) v; case null existing.tags };
          seo = switch (input.seo) { case (?v) v; case null existing.seo };
          isBestseller = switch (input.isBestseller) { case (?v) v; case null existing.isBestseller };
          isNew = switch (input.isNew) { case (?v) v; case null existing.isNew };
          isFeatured = switch (input.isFeatured) { case (?v) v; case null existing.isFeatured };
          updatedAt = now;
        };
        products.add(input.id, updated);
        ?updated
      };
    }
  };

  public func delete(products : ProductMap, id : Types.ProductId) : Bool {
    switch (products.get(id)) {
      case null false;
      case (?_) {
        products.remove(id);
        true
      };
    }
  };

  public func getById(products : ProductMap, id : Types.ProductId) : ?Types.Product {
    products.get(id)
  };

  public func getBySlug(products : ProductMap, slug : Text) : ?Types.Product {
    products.values().find(func(p) { p.seo.slug == slug })
  };

  public func list(
    products : ProductMap,
    filter : ?Types.ProductFilter,
    page : Nat,
    pageSize : Nat,
  ) : [Types.Product] {
    let all = products.values();
    let filtered = switch (filter) {
      case null { all.toArray() };
      case (?f) {
        all.filter(func(p : Types.Product) : Bool {
          let catOk = switch (f.category) {
            case null true;
            case (?c) { p.category == c };
          };
          let minPriceOk = switch (f.minPrice) {
            case null true;
            case (?mp) { p.price >= mp };
          };
          let maxPriceOk = switch (f.maxPrice) {
            case null true;
            case (?mp) { p.price <= mp };
          };
          let ratingOk = switch (f.minRating) {
            case null true;
            case (?mr) { p.rating >= mr };
          };
          let bestsellerOk = switch (f.isBestseller) {
            case null true;
            case (?b) { p.isBestseller == b };
          };
          let newOk = switch (f.isNew) {
            case null true;
            case (?b) { p.isNew == b };
          };
          let featuredOk = switch (f.isFeatured) {
            case null true;
            case (?b) { p.isFeatured == b };
          };
          let searchOk = switch (f.searchTerm) {
            case null true;
            case (?term) {
              let t = term.toLower();
              p.name.toLower().contains(#text t) or p.description.toLower().contains(#text t)
            };
          };
          catOk and minPriceOk and maxPriceOk and ratingOk and bestsellerOk and newOk and featuredOk and searchOk
        }).toArray()
      };
    };
    let start = page * pageSize;
    if (start >= filtered.size()) return [];
    let end = Nat.min(start + pageSize, filtered.size());
    filtered.sliceToArray(start, end)
  };

  public func getByCategory(
    products : ProductMap,
    category : Types.Category,
  ) : [Types.Product] {
    products.values().filter(func(p : Types.Product) : Bool { p.category == category }).toArray()
  };

  public func getBestsellers(products : ProductMap, limit : Nat) : [Types.Product] {
    let bs = products.values().filter(func(p : Types.Product) : Bool { p.isBestseller }).toArray();
    bs.sliceToArray(0, Nat.min(limit, bs.size()))
  };

  public func getFeatured(products : ProductMap, limit : Nat) : [Types.Product] {
    let feat = products.values().filter(func(p : Types.Product) : Bool { p.isFeatured }).toArray();
    feat.sliceToArray(0, Nat.min(limit, feat.size()))
  };

  public func updateRating(
    products : ProductMap,
    productId : Types.ProductId,
    newRating : Float,
    reviewCount : Nat,
  ) : () {
    switch (products.get(productId)) {
      case null {};
      case (?p) {
        let updated = { p with rating = newRating; reviewCount = reviewCount; updatedAt = Time.now() };
        products.add(productId, updated);
      };
    }
  };

  public func decrementStock(
    products : ProductMap,
    productId : Types.ProductId,
    variantId : ?Nat,
    quantity : Nat,
  ) : Bool {
    switch (products.get(productId)) {
      case null false;
      case (?p) {
        if (p.totalStock < quantity) return false;
        let updatedVariants = switch (variantId) {
          case null p.variants;
          case (?vid) {
            p.variants.map(func(v : Types.ProductVariant) : Types.ProductVariant {
              if (v.id == vid and v.stock >= quantity) {
                { v with stock = v.stock - quantity }
              } else v
            })
          };
        };
        let updated = {
          p with
          totalStock = p.totalStock - quantity;
          variants = updatedVariants;
          updatedAt = Time.now();
        };
        products.add(productId, updated);
        true
      };
    }
  };

  // ── Seed Data ─────────────────────────────────────────────────────────────

  public func seedProducts(products : ProductMap, startId : Nat) : Nat {
    var nextId = startId;
    let now = Time.now();

    func addProduct(
      name : Text,
      desc : Text,
      price : Nat,
      cat : Types.Category,
      images : [Text],
      variants : [Types.ProductVariant],
      tags : [Text],
      slug : Text,
      isBest : Bool,
      isNew : Bool,
      isFeat : Bool,
      rating : Float,
      reviewCount : Nat,
      totalStock : Nat,
    ) {
      let product : Types.Product = {
        id = nextId;
        name = name;
        description = desc;
        price = price;
        category = cat;
        images = images;
        variants = variants;
        totalStock = totalStock;
        rating = rating;
        reviewCount = reviewCount;
        tags = tags;
        seo = { slug = slug; metaTitle = name # " | PakTrendz"; metaDesc = desc };
        isBestseller = isBest;
        isNew = isNew;
        isFeatured = isFeat;
        createdAt = now;
        updatedAt = now;
      };
      products.add(nextId, product);
      nextId += 1;
    };

    // ── Fashion (5 products) ──────────────────────────────────────────────
    addProduct(
      "Men's Embroidered Kameez",
      "Premium cotton kameez with intricate embroidery. Perfect for Eid and special occasions.",
      2499,
      #Fashion,
      [
        "https://images.unsplash.com/photo-1625225233840-695456021cde?w=600&q=80",
        "https://images.unsplash.com/photo-1594938298603-c8148c4b4a7b?w=600&q=80",
      ],
      [
        { id = 1; size = ?"S"; color = ?"White"; material = ?"Cotton"; stock = 20; priceDelta = 0 },
        { id = 2; size = ?"M"; color = ?"White"; material = ?"Cotton"; stock = 30; priceDelta = 0 },
        { id = 3; size = ?"L"; color = ?"White"; material = ?"Cotton"; stock = 25; priceDelta = 0 },
        { id = 4; size = ?"XL"; color = ?"White"; material = ?"Cotton"; stock = 15; priceDelta = 100 },
      ],
      ["fashion", "kameez", "men", "eid", "cotton"],
      "mens-embroidered-kameez",
      true, false, true, 4.5, 128, 90,
    );

    addProduct(
      "Women's Lawn Suit 3-Piece",
      "Breathable 3-piece lawn suit with digital print. Ideal for everyday wear in summer.",
      3299,
      #Fashion,
      [
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
        "https://images.unsplash.com/photo-1619603364905-6908e55defd2?w=600&q=80",
      ],
      [
        { id = 1; size = ?"S"; color = ?"Green"; material = ?"Lawn"; stock = 15; priceDelta = 0 },
        { id = 2; size = ?"M"; color = ?"Green"; material = ?"Lawn"; stock = 20; priceDelta = 0 },
        { id = 3; size = ?"L"; color = ?"Blue"; material = ?"Lawn"; stock = 18; priceDelta = 0 },
        { id = 4; size = ?"XL"; color = ?"Blue"; material = ?"Lawn"; stock = 10; priceDelta = 200 },
      ],
      ["fashion", "lawn", "women", "summer", "3-piece"],
      "womens-lawn-suit-3-piece",
      true, true, true, 4.7, 245, 63,
    );

    addProduct(
      "Kids' Shalwar Kameez Set",
      "Comfortable cotton shalwar kameez for kids. Available in vibrant colors perfect for celebrations.",
      1299,
      #Fashion,
      [
        "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80",
      ],
      [
        { id = 1; size = ?"2-3Y"; color = ?"Red"; material = ?"Cotton"; stock = 25; priceDelta = 0 },
        { id = 2; size = ?"4-5Y"; color = ?"Red"; material = ?"Cotton"; stock = 20; priceDelta = 0 },
        { id = 3; size = ?"6-7Y"; color = ?"Blue"; material = ?"Cotton"; stock = 20; priceDelta = 0 },
      ],
      ["fashion", "kids", "shalwar kameez", "cotton"],
      "kids-shalwar-kameez-set",
      false, true, false, 4.4, 87, 65,
    );

    addProduct(
      "Premium Leather Chappal",
      "Hand-crafted genuine leather chappals from Multan. Durable and stylish for everyday use.",
      1799,
      #Fashion,
      [
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
        "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=600&q=80",
      ],
      [
        { id = 1; size = ?"39"; color = ?"Brown"; material = ?"Leather"; stock = 15; priceDelta = 0 },
        { id = 2; size = ?"40"; color = ?"Brown"; material = ?"Leather"; stock = 20; priceDelta = 0 },
        { id = 3; size = ?"41"; color = ?"Tan"; material = ?"Leather"; stock = 18; priceDelta = 0 },
        { id = 4; size = ?"42"; color = ?"Black"; material = ?"Leather"; stock = 12; priceDelta = 0 },
        { id = 5; size = ?"43"; color = ?"Black"; material = ?"Leather"; stock = 10; priceDelta = 0 },
      ],
      ["fashion", "chappal", "leather", "multan", "footwear"],
      "premium-leather-chappal",
      true, false, false, 4.6, 193, 75,
    );

    addProduct(
      "Embroidered Shawl",
      "Kashmiri-inspired embroidered shawl. Warm and elegant for winter occasions.",
      4499,
      #Fashion,
      [
        "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=80",
      ],
      [],
      ["fashion", "shawl", "winter", "kashmiri", "embroidery"],
      "embroidered-shawl",
      false, true, false, 4.3, 56, 40,
    );

    // ── Electronics (5 products) ──────────────────────────────────────────
    addProduct(
      "Wireless Bluetooth Earbuds",
      "True wireless earbuds with 24-hour battery life, noise cancellation, and crystal-clear sound.",
      3999,
      #Electronics,
      [
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80",
        "https://images.unsplash.com/photo-1628202926206-c63a34b8b1e0?w=600&q=80",
      ],
      [
        { id = 1; size = null; color = ?"White"; material = null; stock = 50; priceDelta = 0 },
        { id = 2; size = null; color = ?"Black"; material = null; stock = 45; priceDelta = 0 },
      ],
      ["electronics", "earbuds", "wireless", "bluetooth", "audio"],
      "wireless-bluetooth-earbuds",
      true, false, true, 4.5, 312, 95,
    );

    addProduct(
      "Fast Charging Power Bank 20000mAh",
      "High-capacity power bank with 65W fast charging. Charge your devices on the go.",
      4299,
      #Electronics,
      [
        "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80",
      ],
      [
        { id = 1; size = null; color = ?"Black"; material = null; stock = 60; priceDelta = 0 },
        { id = 2; size = null; color = ?"White"; material = null; stock = 40; priceDelta = 0 },
      ],
      ["electronics", "power bank", "charging", "battery"],
      "fast-charging-power-bank-20000mah",
      true, false, false, 4.4, 178, 100,
    );

    addProduct(
      "Smart Watch with Health Monitor",
      "Feature-packed smartwatch with heart rate monitor, SpO2 sensor, and 7-day battery life.",
      8999,
      #Electronics,
      [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
        "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80",
      ],
      [
        { id = 1; size = null; color = ?"Black"; material = null; stock = 35; priceDelta = 0 },
        { id = 2; size = null; color = ?"Silver"; material = null; stock = 25; priceDelta = 500 },
        { id = 3; size = null; color = ?"Rose Gold"; material = null; stock = 20; priceDelta = 500 },
      ],
      ["electronics", "smartwatch", "health", "fitness", "wearable"],
      "smart-watch-health-monitor",
      false, true, true, 4.6, 421, 80,
    );

    addProduct(
      "Portable Bluetooth Speaker",
      "Waterproof speaker with 360° surround sound. Perfect for outdoor gatherings.",
      2999,
      #Electronics,
      [
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
      ],
      [
        { id = 1; size = null; color = ?"Black"; material = null; stock = 40; priceDelta = 0 },
        { id = 2; size = null; color = ?"Red"; material = null; stock = 30; priceDelta = 0 },
      ],
      ["electronics", "speaker", "bluetooth", "waterproof", "outdoor"],
      "portable-bluetooth-speaker",
      true, false, false, 4.3, 234, 70,
    );

    addProduct(
      "USB-C Fast Charger 65W",
      "GaN technology 65W fast charger with dual USB-C ports. Compatible with all modern devices.",
      2199,
      #Electronics,
      [
        "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&q=80",
      ],
      [],
      ["electronics", "charger", "usb-c", "fast charging", "gan"],
      "usb-c-fast-charger-65w",
      false, true, false, 4.2, 156, 80,
    );

    // ── Home & Living (4 products) ────────────────────────────────────────
    addProduct(
      "Hand-Painted Clay Vase Set",
      "Set of 3 hand-painted clay vases inspired by Multani craft. A perfect home decor statement.",
      2799,
      #HomeAndLiving,
      [
        "https://images.unsplash.com/photo-1578500351865-d6c3706f46bc?w=600&q=80",
        "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80",
      ],
      [],
      ["home", "decor", "clay", "handpainted", "multani", "vase"],
      "hand-painted-clay-vase-set",
      false, true, true, 4.7, 89, 50,
    );

    addProduct(
      "Kashmiri Embroidered Cushion Covers (Set of 4)",
      "Beautiful hand-embroidered cushion covers with traditional Kashmiri motifs. 16x16 inch.",
      1999,
      #HomeAndLiving,
      [
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
      ],
      [
        { id = 1; size = null; color = ?"Blue & Gold"; material = ?"Silk"; stock = 30; priceDelta = 0 },
        { id = 2; size = null; color = ?"Red & Gold"; material = ?"Silk"; stock = 25; priceDelta = 0 },
      ],
      ["home", "cushion", "kashmiri", "embroidery", "decor"],
      "kashmiri-embroidered-cushion-covers",
      true, false, false, 4.5, 143, 55,
    );

    addProduct(
      "Stainless Steel Cooking Set (10 Pieces)",
      "Heavy-gauge stainless steel cookware set. Non-stick coating, dishwasher safe.",
      7499,
      #HomeAndLiving,
      [
        "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80",
      ],
      [],
      ["home", "cookware", "kitchen", "stainless steel", "cooking"],
      "stainless-steel-cooking-set-10-piece",
      true, false, true, 4.4, 267, 40,
    );

    addProduct(
      "LED Fairy Light String (10m)",
      "Warm white LED fairy lights for festive decoration. Perfect for Eid and weddings.",
      899,
      #HomeAndLiving,
      [
        "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&q=80",
      ],
      [
        { id = 1; size = ?"10m"; color = ?"Warm White"; material = null; stock = 100; priceDelta = 0 },
        { id = 2; size = ?"20m"; color = ?"Warm White"; material = null; stock = 60; priceDelta = 400 },
        { id = 3; size = ?"10m"; color = ?"Multi"; material = null; stock = 80; priceDelta = 0 },
      ],
      ["home", "lights", "fairy lights", "decor", "eid", "wedding"],
      "led-fairy-light-string-10m",
      false, true, false, 4.3, 198, 240,
    );

    // ── Beauty (3 products) ───────────────────────────────────────────────
    addProduct(
      "Whitening Face Cream SPF 50",
      "Dermatologist-tested whitening cream with SPF 50 sun protection. Suitable for all skin types.",
      1299,
      #Beauty,
      [
        "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&q=80",
      ],
      [],
      ["beauty", "skincare", "whitening", "spf", "face cream"],
      "whitening-face-cream-spf50",
      true, false, false, 4.3, 412, 150,
    );

    addProduct(
      "Herbal Hair Oil (Bhringraj & Amla)",
      "Traditional Ayurvedic hair oil promoting hair growth and reducing hair fall. 200ml.",
      799,
      #Beauty,
      [
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80",
      ],
      [],
      ["beauty", "hair", "oil", "herbal", "bhringraj", "amla"],
      "herbal-hair-oil-bhringraj-amla",
      true, false, true, 4.6, 523, 200,
    );

    addProduct(
      "Luxury Perfume Set (His & Hers)",
      "Duo gift set of oriental fragrances inspired by Lahore's finest attar tradition. 50ml each.",
      5499,
      #Beauty,
      [
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80",
        "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80",
      ],
      [],
      ["beauty", "perfume", "fragrance", "attar", "gift"],
      "luxury-perfume-set-his-hers",
      false, true, true, 4.8, 167, 80,
    );

    // ── Pet Supplies (2 products) ─────────────────────────────────────────
    addProduct(
      "Premium Dog Food (Chicken & Rice) 5kg",
      "Nutritionally balanced dry dog food with real chicken and brown rice. No artificial additives.",
      3499,
      #PetSupplies,
      [
        "https://images.unsplash.com/photo-1585846888147-4de0bccbd3a6?w=600&q=80",
      ],
      [],
      ["pets", "dog food", "dry food", "chicken", "nutrition"],
      "premium-dog-food-chicken-rice-5kg",
      true, false, false, 4.5, 134, 100,
    );

    addProduct(
      "Cat Scratcher & Play Tower",
      "Multi-level cat activity tower with sisal scratching posts. Keeps cats entertained for hours.",
      4999,
      #PetSupplies,
      [
        "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=600&q=80",
      ],
      [
        { id = 1; size = null; color = ?"Beige"; material = ?"Sisal & Plush"; stock = 20; priceDelta = 0 },
        { id = 2; size = null; color = ?"Grey"; material = ?"Sisal & Plush"; stock = 15; priceDelta = 0 },
      ],
      ["pets", "cat", "scratcher", "play tower", "cat tree"],
      "cat-scratcher-play-tower",
      false, true, false, 4.4, 78, 35,
    );

    // ── Kids (2 products) ─────────────────────────────────────────────────
    addProduct(
      "Educational Wooden Block Set (50 Pieces)",
      "Colorful wooden building blocks that develop creativity and motor skills. For ages 2+.",
      1899,
      #Kids,
      [
        "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80",
      ],
      [],
      ["kids", "toys", "wooden", "educational", "blocks"],
      "educational-wooden-block-set-50-pieces",
      true, false, true, 4.7, 203, 120,
    );

    addProduct(
      "Kids' Art & Craft Mega Kit",
      "Complete art kit with paints, brushes, colored pencils, and clay. For ages 4-12.",
      2299,
      #Kids,
      [
        "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&q=80",
      ],
      [],
      ["kids", "art", "craft", "painting", "creative"],
      "kids-art-craft-mega-kit",
      false, true, false, 4.5, 145, 90,
    );

    // ── Sports (2 products) ───────────────────────────────────────────────
    addProduct(
      "Cricket Bat (Kashmir Willow)",
      "Full-size Kashmir willow cricket bat with premium grip. Perfect for club and gully cricket.",
      2999,
      #Sports,
      [
        "https://images.unsplash.com/photo-1540747913346-19212a4b423a?w=600&q=80",
      ],
      [
        { id = 1; size = ?"Full Size"; color = null; material = ?"Kashmir Willow"; stock = 30; priceDelta = 0 },
        { id = 2; size = ?"Short Handle"; color = null; material = ?"Kashmir Willow"; stock = 20; priceDelta = -200 },
      ],
      ["sports", "cricket", "bat", "kashmir willow"],
      "cricket-bat-kashmir-willow",
      true, false, true, 4.6, 289, 50,
    );

    addProduct(
      "Yoga Mat with Carrying Strap",
      "Non-slip TPE yoga mat, 6mm thick with alignment lines. Eco-friendly and sweat-resistant.",
      1599,
      #Sports,
      [
        "https://images.unsplash.com/photo-1601925228008-6b83b0b2a1a9?w=600&q=80",
      ],
      [
        { id = 1; size = null; color = ?"Purple"; material = ?"TPE"; stock = 40; priceDelta = 0 },
        { id = 2; size = null; color = ?"Blue"; material = ?"TPE"; stock = 35; priceDelta = 0 },
        { id = 3; size = null; color = ?"Black"; material = ?"TPE"; stock = 30; priceDelta = 0 },
      ],
      ["sports", "yoga", "fitness", "mat", "exercise"],
      "yoga-mat-with-carrying-strap",
      false, true, false, 4.4, 167, 105,
    );

    // ── Food (2 products) ─────────────────────────────────────────────────
    addProduct(
      "Premium Desi Ghee 1kg",
      "Pure A2 cow ghee made from traditional bilona method. No preservatives or additives.",
      2499,
      #Food,
      [
        "https://images.unsplash.com/photo-1631451095765-2c91616f71bd?w=600&q=80",
      ],
      [],
      ["food", "ghee", "desi", "organic", "cooking"],
      "premium-desi-ghee-1kg",
      true, false, true, 4.8, 378, 200,
    );

    addProduct(
      "Mixed Dry Fruits Gift Box (500g)",
      "Premium quality mixed dry fruits including cashews, almonds, pistachios, and raisins.",
      3299,
      #Food,
      [
        "https://images.unsplash.com/photo-1600454309261-3dc883203c49?w=600&q=80",
      ],
      [
        { id = 1; size = ?"250g"; color = null; material = null; stock = 60; priceDelta = -1000 },
        { id = 2; size = ?"500g"; color = null; material = null; stock = 80; priceDelta = 0 },
        { id = 3; size = ?"1kg"; color = null; material = null; stock = 40; priceDelta = 3000 },
      ],
      ["food", "dry fruits", "gift", "nuts", "cashews", "almonds"],
      "mixed-dry-fruits-gift-box-500g",
      false, true, false, 4.7, 234, 180,
    );

    nextId
  };
};
