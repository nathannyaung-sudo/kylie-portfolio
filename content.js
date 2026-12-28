/* ============================================================================
   KYLIE'S CONTENT FILE. This is the only file you need to edit.

   - Text goes between the "quotes". Keep the quotes and the commas.
   - Anything left as "" is hidden from visitors.
   - To see every empty slot on the page, add ?edit to the end of the address:
       yoursite.com/?edit
   - Photos: put the file in the images folder, then write its name here,
     for example  photo: "images/kyoto.jpg"
   ========================================================================== */

window.CONTENT = {

  /* ---------- 1. Basics ---------- */
  email: "kylieelamm@berkeley.edu",
  linkedin: "https://www.linkedin.com/in/kylielam1/",
  resume: "",            // TODO: "images/kylie-lam-resume.pdf" (remove your phone number from it first)

  intro: "I'm Kylie, a Business and Economics student at UC Berkeley Haas who has worked across investment banking, private equity and growth strategy. I also spent four years on the USA National Table Tennis Team, and I'm usually planning the next trip or picking up the next sport.",

  statement: "Table tennis taught me to read the spin, stay patient and commit to the shot. I work the same way in finance: study the numbers, find the angle, then move.",

  numbers: [
    { value: "8",    label: "finance and strategy roles since 2024" },
    { value: "4",    label: "years on the USA National Team" },
    { value: "4.0",  label: "GPA at UC Berkeley" },
    { value: "450+", label: "day Italian streak on Duolingo" }
  ],

  /* ---------- 2. Experience (newest first) ----------
     did    = What I did
     role   = Role I played
     impact = Impact I made (numbers are best: $, %, how many, how much faster) */
  experience: [
    {
      title: "Growth Strategy Lead", company: "trackly",
      dates: "Aug 2026 – Present", place: "San Francisco, CA",
      focus: "Product and GTM strategy",
      did: "Lead product and go-to-market strategy.",
      role: "",          // TODO: who you work with, what you own
      impact: ""         // TODO: users, revenue, launches, conversion
    },
    {
      title: "Investment Banking Summer Analyst", company: "Wells Fargo",
      dates: "May 2026 – Aug 2026", place: "New York, NY",
      focus: "Mergers & Acquisitions (M&A)",
      // Deal size and client type are left general on purpose, because this page is public.
      did: "Built sources and uses, pro forma capitalization, trading comps and precedent transactions for a sell-side M&A mandate.",
      role: "Assessed debt repayment capacity, tax leakage and residual leverage to help shape how and when two businesses should separate.",
      impact: "Received a full-time return offer."
    },
    {
      title: "Fall Analyst", company: "The Carlyle Group",
      dates: "Sep 2025 – Dec 2025", place: "San Francisco, CA",
      focus: "Portfolio Funds",
      did: "Validated and organized investment data across private equity and credit strategies, tracking returns, capital deployment and sector exposure.",
      role: "Built dashboards and automated reports from large datasets for senior investment professionals.",
      impact: "Improved visibility into fund performance and investment metrics for portfolio reviews."
    },
    {
      title: "Private Equity Summer Analyst", company: "Arsenal Capital Partners",
      dates: "Jun 2025 – Aug 2025", place: "New York, NY",
      focus: "Industrials Growth Team",
      did: "Developed an investment thesis and LBO model for a potential industrials buyout, with base, upside and downside cases.",
      role: "Drove add-on acquisition strategy for a sustainability-focused plastics platform through market mapping.",
      impact: "Identified 64 downstream M&A targets to support the platform's growth."
    },
    {
      title: "Finance Project Manager", company: "Roche",
      dates: "Jan 2025 – May 2025", place: "",   // TODO: add a location if you want one
      focus: "AI-powered AWS cost optimization",
      did: "Managed a project on AI-powered AWS cost optimization.",
      role: "",          // TODO
      impact: ""         // TODO: savings found, % of spend, tools shipped
    },
    {
      title: "Finance Consultant", company: "Meta",
      dates: "Aug 2024 – Dec 2024", place: "Menlo Park, CA",
      focus: "CapEx benchmarking for cloud vs. data centers",
      did: "Built a CapEx benchmarking model comparing Meta's infrastructure spending with its big tech peers.",
      role: "Developed cost models for public cloud versus on-premises infrastructure across AWS, Google Cloud and Microsoft Azure.",
      impact: ""         // TODO: what the team decided or changed because of it
    },
    {
      title: "Investment Banking Analyst", company: "Stepmark Partners",
      dates: "Jun 2024 – Aug 2024", place: "San Francisco Bay Area",
      focus: "AI M&A and Capital Raising Advisory",
      did: "Ran credit analysis on margins, rNPV and cash flow forecasts to support a $5M debt issuance for a biotech company.",
      role: "Coordinated due diligence and loan agreements, and prepared 5+ pitch decks on venture debt for EdTech companies.",
      impact: "Sourced 500+ AI investment targets."
    },
    {
      title: "Private Equity Intern", company: "Industrial Succession",
      dates: "May 2024 – Jul 2024", place: "Anaheim, CA",
      focus: "Investing in $5M+ EBITDA businesses",
      did: "Supported investing in businesses with $5M+ in EBITDA.",
      role: "",          // TODO
      impact: ""         // TODO: companies screened, calls made, deals advanced
    }
  ],

  /* ---------- 3. Campus leadership ---------- */
  leadership: [
    { title: "President", org: "Asian Business Association (ABA)",
      note: "Lead 50+ members across five consulting teams, with corporate partners including Amazon, Google, Intuit, Rivian and TikTok." },
    { title: "External Vice President", org: "Berkeley Finance Club",
      note: "Run recruitment strategy and bank partnerships, including information sessions for 250+ students." },
    { title: "Judges Lead", org: "Berkeley VCIC (Venture Capital Investment Competition)",
      note: "" }         // TODO: how many judges, which firms
  ],

  education: {
    school: "UC Berkeley, Haas School of Business",
    degree: "B.S. Business Administration and B.A. Economics, graduating May 2027",
    extra: "Girls Who Invest Intensive Program"
  },
  tools: ["FactSet", "S&P Capital IQ", "PitchBook", "LSEG Workspace", "Mergermarket", "AlphaSense", "Rogo AI", "Excel", "PowerPoint"],

  /* ---------- 4. Trophy shelf ----------
     color: "blue", "red", "wood" or "ink" */
  trophies: [
    { result: "National champion", event: "Under 19 Girls' Doubles",
      where: "U.S. National Table Tennis Championships", year: "2022", color: "wood", photo: "" },
    { result: "Finalist", event: "Under 19 Girls' Doubles",
      where: "U.S. Open Table Tennis Championships", year: "2022", color: "blue", photo: "" },
    { result: "Semi-finalist", event: "Under 17 Girls' Singles",
      where: "U.S. Open Table Tennis Championships", year: "2022", color: "red", photo: "" },
    { result: "State champion", event: "Under 19 Girls' Singles",
      where: "California State", year: "", color: "wood", photo: "" },      // TODO: year
    { result: "Regional champion", event: "Under 19 Girls' Singles",
      where: "Pacific Region", year: "", color: "wood", photo: "" },        // TODO: year
    { result: "Olympic Trials top 15", event: "Women's Singles",
      where: "U.S. Olympic Team Trials", year: "2020", color: "ink", photo: "" }
  ],

  /* ---------- 5. Travel map ----------
     TODO: THIS LIST IS SAMPLE DATA. Replace it with the countries you have visited.
       country  must match a name on the map, for example "Japan", "South Korea",
                "United Kingdom", "Czechia". The full list is in README.md.
       memory   one short sentence
       photo    "images/your-photo.jpg", or "" for none
       sample   delete this line once the entry is real. It removes the "Sample" label. */
  countries: [
    { country: "United States of America", memory: "Home base: the San Francisco Bay Area.", photo: "" },
    { country: "Italy",     memory: "Your favorite memory goes here.", photo: "", sample: true },
    { country: "Japan",     memory: "Your favorite memory goes here.", photo: "", sample: true },
    { country: "France",    memory: "Your favorite memory goes here.", photo: "", sample: true },
    { country: "Singapore", memory: "Your favorite memory goes here.", photo: "", sample: true }
  ],

  /* ---------- 6. Italian practice ---------- */
  italian: [
    { it: "Ancora una partita!",             en: "One more game!" },
    { it: "Dov'è il tavolo da ping-pong?",   en: "Where is the ping-pong table?" },
    { it: "Un altro caffè, per favore.",     en: "Another coffee, please." },
    { it: "Piano piano.",                    en: "Little by little." }
  ],

  /* ---------- 7. Journal prompts ---------- */
  prompts: [
    "What surprised me today?",
    "Which point would I replay?",
    "Who helped me this week, and did I thank them?",
    "What would I try if losing cost nothing?"
  ]
};
