/* ==========================================================
   EDIT THIS FILE. All business details and content live here.
   Pages read from it, so you change things in one place.
   ========================================================== */
window.SCAQ = {
  /* Phone numbers: country code + number, digits only.
     The PRIMARY number is used for every WhatsApp button and the floating chat button.
     To switch your primary number later, either put the new number in the second slot and
     set primary: 1, or just replace the phone in the first slot. */
  contacts: [
    { label: "Primary", phone: "919133000334" },
    { label: "Second",  phone: "" }
  ],
  primary: 0,

instagram: "https://www.instagram.com/scaq3d/",
  email: "",

  // Your live web address once the site is online, e.g. "https://scaq3d.com/". Used for share links.
  siteUrl: "https://eigenpeace.github.io/scaq3d/",

  // Visitor analytics. Paste a Google Analytics 4 Measurement ID (looks like G-XXXXXXXXXX) once the site is
  // online on your own domain. Google then shows visitors, returning visitors and clicks.
  analytics: { ga4: "" },

  // Festival themes: "auto" follows the calendar, "off" turns them off, or an id such as "diwali" forces one.
  festival: "auto",

  // Marketplace links. Leave url "" until you have it; the button shows "Not linked yet".
  stores: [
    { name: "Amazon",   url: "", note: "Amazon.in store page" },
    { name: "Flipkart", url: "", note: "Flipkart seller page" },
    { name: "Meesho",   url: "", note: "Meesho shop page" }
  ],

  pricing: {
    baseINR: 200,      // orders start from this price
    bulkPerGram: 8     // bulk orders, rupees per gram of printed weight
  },

  categories: [
    { id: "keychains",   name: "Keychains",          text: "Names, logos and photo tags." },
    { id: "frames",      name: "Frames",             text: "Lithophane and photo frames." },
    { id: "decor",       name: "Decor",              text: "Ornaments and wall panels." },
    { id: "electronics", name: "Custom electronics", text: "ESP32 and sensor builds." }
  ],

  /* Catalog. Add real photos by putting files in assets/ and listing them, for example:
       images: ["assets/frame-1.jpg", "assets/frame-2.jpg", "assets/frame-3.jpg"]
     Products without images show "Add photo" slides so you can see how the swipe gallery works.
     price is optional; without it the card shows "From" + base price. */
  products: [
    { name: "Custom name keychain",     cat: "keychains",   text: "Your name or logo in a sturdy printed tag, in the colours you pick.", images: [] },
    { name: "Photo keychain",           cat: "keychains",   text: "A small lithophane tag. Hold it to the light to see the photo.", images: [] },
    { name: "Lithophane photo frame",   cat: "frames",      text: "Your photo printed in layers in a slide-in frame. Light it from behind.", spec: "Frame 115 × 165 mm (11.5 × 16.5 cm)", images: [] },
    { name: "Table photo frame",        cat: "frames",      text: "A printed stand-up frame for your favourite picture.", images: [] },
    { name: "Snowflake ornament",       cat: "decor",       text: "A textured snowflake with thin arms for the tree or a window.", images: [] },
    { name: "Royal Elephant Lotus Tealight Holder", cat: "decor", text: "An ornate elephant design with detailed decorative panels and a lotus-shaped cup on its back. Its terracotta-look finish makes it a striking accent for a shelf, table or festive display. Use LED tealights only; do not use an open flame unless the maker confirms the material is heat-safe.", price: "₹399 each", images: ["assets/royal-elephant-lotus-tealight-01.webp", "assets/royal-elephant-lotus-tealight-02.webp", "assets/royal-elephant-lotus-tealight-03.webp", "assets/royal-elephant-lotus-tealight-04.webp"] },
    { name: "Relief wall panel",        cat: "decor",       text: "A sculpted relief made from your reference image, with a flat back for hanging.", images: [] },
    { name: "Custom electronics build", cat: "electronics", text: "ESP32 based project built to your idea: sensors, motors, displays.", images: [] },
    { name: "Sensor project kit",       cat: "electronics", text: "Temperature, ultrasonic, IR and light sensors wired and tested for your project.", images: [] }
  ],

  // Portfolio. wide: true makes the card span two columns on large screens. images works as above.
  projects: [
    { title: "Lithophane photo frame", tag: "Frames", wide: true, images: [],
      text: "A photo printed as a lithophane that slides into a printed frame. The picture appears when lit from behind.",
      specs: ["Photo plate 106 × 156 mm (10.6 × 15.6 cm)", "Frame 115 × 165 mm (11.5 × 16.5 cm)", "0.12 mm layer height"] },
    { title: "Photo playing card", tag: "Keepsakes", images: [],
      text: "A playing-card style keepsake with a photo in the middle, printed in red and white.",
      specs: ["Two colours: red and white"] },
    { title: "Snowflake ornament", tag: "Decor", images: [],
      text: "A textured snowflake with thin sides and slim arms.",
      specs: ["Thin profile", "Textured surface"] },
    { title: "Relief wall panel", tag: "Decor", images: [],
      text: "A sculpted relief made from a reference image, with a flat back and maximum detail.",
      specs: ["Flat back for hanging", "PLA"] },
    { title: "ESP32 3-wheel RC car", tag: "Electronics", wide: true, images: [],
      text: "A three-wheel remote-controlled car built around an ESP32 DevKit and an L293D motor driver.",
      specs: ["ESP32 DevKit", "L293D motor driver", "3 wheels"] },
    { title: "ESP32 sensor tester", tag: "Electronics", images: [],
      text: "A test sketch that checks temperature, ultrasonic, IR and light sensors, selected by serial key commands.",
      specs: ["Temperature, ultrasonic, IR, LDR"] },
    { title: "MPU6050 motion controller", tag: "Electronics", images: [],
      text: "An MPU6050 tilt sensor on an ESP board steers a plane in a browser game.",
      specs: ["MPU6050 tilt sensor", "ESP board"] }
  ]
};
