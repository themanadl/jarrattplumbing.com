// Edits in the ZIP appear on refresh with JavaScript enabled.
// Rebuild the source for matching pre-rendered HTML, metadata and search previews.
// Use public information only. Do not enter passwords or API keys.
window.plumbingSite = {
  name: "Jarratt Plumbing",
  legalName: "Jarratt Plumbing",
  phone: "(804) 458-7719",
  location: "Hopewell, VA",
  // Turn on only after confirming the suggested coverage list below.
  coverageConfirmed: false,
  // Both the list and full map use these same entries. Pin and label pairs
  // are [x, y] positions in the bundled map's 720 by 820 coordinate system.
  communities: [
    { name: "Richmond", pin: [340.8, 277.5], label: [311, 204] },
    { name: "Short Pump", pin: [228.7, 148], label: [129, 90] },
    { name: "Glen Allen", pin: [337.7, 141.6], label: [338, 55] },
    { name: "Mechanicsville", pin: [440.8, 180.6], label: [574, 105] },
    { name: "Midlothian", pin: [200.1, 321.1], label: [110, 355] },
    { name: "Henrico", pin: [479.7, 375.8], label: [608, 382] },
    { name: "Bon Air", pin: [264.7, 290], label: [138, 237] },
    { name: "Highland Springs", pin: [460.4, 260], label: [563, 303] },
    { name: "Hopewell", pin: [477.2, 523.6], label: [608, 481] },
    { name: "Prince George", pin: [500.2, 594.9], label: [594, 627] },
    { name: "Colonial Heights", pin: [397.6, 551.2], label: [221, 563] },
    { name: "Petersburg", pin: [399.7, 608.7], label: [266, 642] },
    { name: "Chester", pin: [370.2, 459.3], label: [279, 492] },
    { name: "Chesterfield", pin: [248.4, 429.4], label: [117, 431] },
    { name: "Dinwiddie", pin: [239.8, 725.4], label: [143, 763] },
    { name: "Disputanta", pin: [532.9, 693.9], label: [563, 762] },
  ],
  // Optional information: empty fields stay off the site.
  address: "",
  email: "",
  hours: "Monday–Friday: 8 AM–5 PM",
  weekendHours: "Saturday–Sunday: Closed",
  payments: "",
  fees: "",
  founded: "",
  credentials: "Fully licensed, insured and bonded",
  license: "",
  ownerStory: "",
  facebook: "",
  // This is the public form URL. Set formspreeLive to false for a non-sending preview.
  formspreeEndpoint: "https://formspree.io/f/mpprbgdw",
  formspreeLive: true,
  // Artwork paths are relative to the site root folder.
  mascot: "images/diver.webp",
  headerMark: "images/jarratt-header.webp",
  // Home and About share this image. Realistic alternative: images/keith-jarratt-plumbing.webp.
  photo: "images/keith-jarratt-cartoon.webp",
  photoAlt:
    "Cartoon of owner Keith Jarratt using a wrench on a copper water line in a home.",
  hero: ["Residential", "Plumbing."],
  intro:
    "From leaky faucets to new homes, we handle plumbing repairs and new work across Greater Richmond and the Tri-Cities.",
  about:
    "Keith Jarratt owns Jarratt Plumbing in Hopewell, Virginia. As a residential plumber, Keith works only on homes, from a dripping kitchen faucet to a new bathroom or a well pump that won’t hold pressure.",
  services: [
    {
      id: "new-work",
      name: "New Work",
      image: "images/construction.webp",
      title: "Planning a new space?",
      description:
        "Planning new construction plumbing or a kitchen or bathroom remodel? Tell us where the sink, shower or toilet will go and which fixtures you want to move.",
      tip: "Have a floor plan or a rough sketch? It helps us see what’s moving and what’s staying put.",
      action: "Discuss a project",
    },
    {
      id: "repair-work",
      name: "Repair Work",
      image: "images/repairs.webp",
      title: "Home plumbing repairs",
      description:
        "Is your kitchen sink clogged, or are several drains backing up? Tell us what you see. A slow shower drain may need cleaning, while recurring backups can point to a sewer line problem.",
      options: [
        { id: "drain-cleaning", name: "Drain cleaning" },
        { id: "sewer-line-repair", name: "Sewer line repair" },
        { id: "water-line-repair", name: "Water line repair" },
        { id: "toilet-installation", name: "Toilet installation" },
      ],
      tip: "For a water line repair, tell us where the pipe is damaged. For toilet installation, let us know if you already have the new toilet.",
      action: "Ask about a repair",
    },
    {
      id: "well-pumps",
      name: "Well Pumps",
      image: "images/pump.webp",
      title: "Losing water pressure?",
      description:
        "Low water pressure on a private well? When you call for well pump service, tell us whether the pressure drops at one tap or throughout the house.",
      tip: "Notice the pump starting and stopping more often than usual? Mention that when you call.",
      action: "Ask about a well",
    },
    {
      id: "hot-water-heaters",
      name: "Hot Water Heaters",
      image: "images/heater.webp",
      title: "Shower gone cold?",
      description:
        "No hot water at all, or does it run out halfway through a shower? When you call about water heater service, tell us whether the kitchen sink runs cold, too.",
      tip: "If you can safely read the label, the model number and tank size help us understand your setup.",
      action: "Ask about a heater",
    },
  ],
  steps: [
    ["Get in touch", "Tell us what’s happening and where your home is."],
    [
      "Plan a visit",
      "Discuss availability and any service fees before scheduling.",
    ],
    [
      "Review the options",
      "Talk through what needs fixing and what the work involves.",
    ],
    [
      "Check the result",
      "Walk through the finished work and ask any remaining questions.",
    ],
  ],
  questions: [
    [
      "What kind of properties do you work on?",
      "Residential homes only. We help homeowners with new plumbing, repairs, private well pumps, and water heaters.",
    ],
    [
      "What details help when I call about a repair?",
      "Tell us which fixture or water line needs work, when you first noticed the problem and what happens when you use it.",
    ],
    [
      "Should I ask for drain cleaning or sewer line repair?",
      "You don’t have to know before you call. For a clogged drain, tell us which sink, tub or shower drains slowly. If several drains back up together, or the trouble keeps coming back, mention that too.",
    ],
    [
      "What should I have ready for a plumbing estimate?",
      "Start with your town or ZIP code so we can check the address. For new plumbing, a rough sketch helps. For a repair, tell us when the problem started and which rooms are affected.",
    ],
    [
      "Why does my well pump keep switching on and off?",
      "A pressure tank, switch, or leak can cause short cycles. Tell us how frequently you hear the pump and whether pressure changes at your taps.",
    ],
    [
      "Will I need a new water heater?",
      "It depends on where the problem is. A faulty component is different from a leaking tank. Call with the symptoms and, if available, the model number.",
    ],
  ],
};
