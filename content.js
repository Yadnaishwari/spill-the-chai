/* =====================================================================
   SPILL THE CHAI : WEBSITE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change the website's words.
   Change the text between the quote marks "like this" and save.

   Tips so nothing breaks:
   - Keep the quote marks "" around every piece of text.
   - Keep the comma at the end of each line inside a list.
   - Allergens can be: "milk", "gluten", "egg", "nuts", "soy", "sesame".
   - Set vegan: true or vegan: false.
   - To add a menu item, copy a whole { ... }, block, paste it below,
     and change the words.
   ===================================================================== */

window.CONTENT = {

  /* ---------- Name and tagline ---------- */
  name: "Spill the Chai",
  nameHindi: "स्पिल द चाय",          // small line under the name; delete the words to hide it
  serves: "Filter kappi · Cutting chai · Chakna",   // what we serve, shown under the name
  tagline: "Let us handle the chai & chakna, you focus on the gupshup",

  /* ---------- Main picture at the top ----------
     Put a new picture in the "photos" folder and type its file name here. */
  heroImage: "photos/hero.webp",

  /* ---------- Where to find the cart today ---------- */
  today: {
    place: "Green City Market, Lincoln Park",
    when: "Saturday, 7 am to 1 pm",
    address: "Green City Market, 1817 N Clark St, Chicago, IL",   // used for the "Open in maps" button
    updated: "Dec 13"                      // change this whenever you update
  },

  /* ---------- Upcoming stops (keep to about 3) ---------- */
  thisWeek: [
    { day: "Sun", place: "Logan Square Farmers Market" },
    { day: "Wed", place: "Office pop-up, the Loop" },
    { day: "Sat", place: "Green City Market, Lincoln Park" },
  ],

  /* ---------- Drinks ---------- */
  drinks: [
    {
      name: "Madras Kappi",
      ingredients: "South Indian filter coffee, chicory, frothed milk, jaggery",
      allergens: ["milk"],
      vegan: false,
      swaps: "Oat milk",
    },
    {
      name: "Salted Caramel Madras Kappi",
      ingredients: "Filter coffee, house salted caramel, milk",
      allergens: ["milk"],
      vegan: false,
      swaps: "Oat milk",
    },
    {
      name: "Cardamom Cold Brew Kappi",
      ingredients: "Cold-brew filter coffee, cardamom syrup, over ice",
      allergens: [],
      vegan: true,
      swaps: "Add milk or oat milk",
    },
    {
      name: "Cutting Chai",
      ingredients: "Black tea, ginger, cardamom, milk",
      allergens: ["milk"],
      vegan: false,
      swaps: "Oat milk",
    },
  ],

  /* ---------- Chakna (snacks) ---------- */
  chakna: [
    {
      name: "Thecha Babka",
      ingredients: "Swirled buttery bread, green chilli and garlic thecha, peanuts",
      allergens: ["gluten", "milk", "egg", "nuts"],
      vegan: false,
      swaps: "Ask for a nut-free bake",
    },
    {
      name: "Samosa Pinwheels",
      ingredients: "Flaky puff pastry, spiced potato, peas",
      allergens: ["gluten"],
      vegan: false,
      swaps: "Vegan pastry on request",
    },
    {
      name: "Mini Vada Pav",
      ingredients: "Spiced potato fritter, soft pav, garlic chutney",
      allergens: ["gluten", "milk"],
      vegan: false,
      swaps: "Vegan pav on request",
    },
  ],

  /* ---------- Owner (shown in About and the footer) ---------- */
  owner: "Bhavi",
  ownerTitle: "Owner & chief chai-wali",   // delete the words to hide this line

  /* ---------- About ---------- */
  about: [
    "Spill the Chai is Bhavi's roaming Indian-fusion coffee & chai cart, and it started with a kettle and a simple idea: the best conversations happen over a hot cup and something to munch on.",
    "Every drink starts with South Indian filter coffee or slow-brewed chai, with a little Western twist. Every snack is baked to share. Find us at farmers markets around Chicago, or book us for your next office get-together.",
  ],

  /* ---------- Instagram (no @) ---------- */
  instagram: "spillthechai.cart",

};
