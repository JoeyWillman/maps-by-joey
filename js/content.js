/* =========================================================================
   CONTENT.JS — everything you'd want to edit lives in this one file.
   Add, remove, or change entries in the arrays below and the site updates
   automatically. You should not need to touch index.html, style.css, or
   main.js for ordinary content changes.
   ========================================================================= */

/* ---------- SITE-WIDE ---------- */
const SITE = {
  wordmark: "Maps by Joey",
  // The line under the big banner on the home screen.
  heroTagline:
    "",
  footerCopyright: "© 2026 Joseph Willman",
};

/* ---------- NAV / ICON SCREEN -----------
   This ONE list drives the top nav bar, the mobile menu, AND the icon
   screen you see after the down arrow on the home screen. Reorder, rename,
   re-icon, add, or remove an entry here and it updates everywhere.
   - key: internal id, also used in the URL (#/<key>) — keep it one word, lowercase
   - label: what's shown to visitors
   - icon: path to the icon image used on the icon screen
   - screen: which screen this nav item opens (must match a key in SCREENS below,
             normally the same as `key`) */
const NAV_ITEMS = [
  { key: "maps", label: "Maps", icon: "assets/icons/map.png", screen: "maps" },
  { key: "timeline", label: "Fieldwork", icon: "assets/icons/compass.png", screen: "timeline" },
  { key: "journal", label: "Field Notes", icon: "assets/icons/camera.png", screen: "journal" },
  { key: "about", label: "About", icon: "assets/icons/bio.png", screen: "about" },
];

/* ---------- MAPS ----------
   Each map is a card in the gallery. Click it to open the full detail view.

   - id: short unique slug, used in the URL (#/maps/<id>) — lowercase, dashes only
   - title / cat: shown on the card and the detail page
   - photo: the image used both for the framed thumbnail AND the detail view.
            Swap in a real image any time — just change this path.
   - frameShape: one of "oval" | "hex" | "square" | "wide" | "tall"
            (purely decorative — picks which hand-drawn frame wraps the thumbnail)
   - description: shown on the detail page. Write as much as you want.
   - link: OPTIONAL. If set, the detail page shows a "View Live Map" button
           that opens this URL in a new tab. Delete the line (or set to null)
           to hide the button.
   - embed: OPTIONAL. If set, the detail page shows it in an embedded iframe
           in addition to the link button. You can paste either a bare URL
           (it gets wrapped in an iframe for you) OR the full <iframe>
           "embed code" snippet some map tools give you (e.g. Google My
           Maps' or ArcGIS's "Embed" dialog) — both work, paste whichever
           you were given. Delete the line (or set to null) to hide it.
   - photo2: OPTIONAL. For the rare map that's really a pair (e.g. two
           versions of the same piece), set a second image path here and
           it's shown stacked below `photo` on the detail page. Leave it
           out for ordinary single-photo maps.
   - featured: OPTIONAL. Set to true to have this map's photo show up as
           one of the three decorative thumbnails on the home screen.
           Mark exactly three maps as featured — renderHeroDeco() in
           main.js uses the first three it finds (in the order they
           appear below). Leave it off (or false) for everything else.

   To add a new map: copy one of the blocks below, give it a new unique id,
   and fill in the fields. To remove one, delete its block.
*/
const MAPS = [
  {
    id: "cct_kiosk",
    title: "Clear Creek Trail Kiosk Maps",
    cat: "Kiosk Maps",
    photo: "assets/photos/maps/cct_kiosk.jpg",
    frameShape: "tall",
    description:
      "A set of ten kiosk maps for the Clear Creek Trail in Silverdale, WA. Clear Creek Trail is a urban hiking trail that winds through the heart of the Silverdale and is enjoyed by thousands of visitors each year.",
    link: null,
    embed: null,
  },
  {
    id: "cct_run",
    title: "Clear Creek Trail Run",
    cat: "Race Map",
    photo: "assets/photos/maps/cct_run.jpg",
    frameShape: "oval",
    description:
      "A map created for the Clear Creek Trail Run, a casual run and walk event on the Clear Creek Trail in Silverdale, WA. The map shows the race course, aid stations, and other important information for runners and spectators.",
    link: null,
    embed: null,
  },

  /* ---- Imported from the old portfolio (Wisconsin / UW–Madison / Adirondacks era) ---- */
  {
    id: "mississippibluestrail",
    title: "Mississippi Blues Trail",
    cat: "Interactive Map",
    photo: "assets/photos/maps/mississippibluestrail.png",
    frameShape: "wide",
    description:
      "An independent interactive site inspired by the Mississippi Blues Trail, built to showcase its historical and cultural importance. Not affiliated with the Mississippi Blues Commission.",
    link: "https://joeywillman.github.io/MississipiBluesTrail/",
    embed: null,
  },
  {
    id: "birdingtour",
    title: "Lakeshore Nature Preserve Birding Tour",
    cat: "Birding Map",
    photo: "assets/photos/maps/birdingtour.png",
    frameShape: "square",
    description:
      "A walking tour guide for birders exploring the Lakeshore Nature Preserve on UW–Madison's campus, including a few hidden gems beyond the obvious spots. Every slide is paired with one of my own bird photos.",
    link: "https://joeywillman.github.io/LakeshoreNaturePreserveBirdingTour/",
    embed: null,
  },
  {
    id: "gwbnt",
    title: "Great Wisconsin Birding & Nature Trail",
    cat: "Interactive Map",
    photo: "assets/photos/maps/gwbnt.png",
    frameShape: "wide",
    description:
      "An interactive Leaflet map adapting the Great Wisconsin Birding & Nature Trail guide, which divides the state into five wildlife-viewing regions linked by driving trails. Built in collaboration with classmate Ethan Westerkamp.",
    link: "https://joeywillman.github.io/2025_GreatWisconsinBirdingTrail/",
    embed: null,
  },
  {
    id: "interurbantrail",
    title: "Ozaukee Interurban Trail Birding Guide",
    cat: "Accessibility Map",
    photo: "assets/photos/maps/interurbantrail.png",
    frameShape: "square",
    description:
      "An interactive guide to birding hotspots and accessibility features along the 30-mile Ozaukee Interurban Trail, which passes through hardwood woodlands, wetlands, farmland, and the shore of Lake Michigan.",
    link: "https://joeywillman.github.io/ozaukee-interurbantrail-birding/",
    embed: null,
  },
  {
    id: "treasuresofoz",
    title: "Treasures of Oz",
    cat: "Interactive Atlas",
    photo: "assets/photos/maps/treasuresofoz.png",
    frameShape: "wide",
    description:
      "An independent interactive atlas showcasing the natural areas of Ozaukee County, inspired by (but not affiliated with) the Treasures of Oz website.",
    link: "https://joeywillman.github.io/treasureofoz/index.html",
    embed: null,
  },
  {
    id: "waba",
    title: "Wisconsin Accessible Birding Atlas",
    cat: "Accessibility Atlas",
    photo: "assets/photos/maps/waba.png",
    frameShape: "wide",
    description:
      "An interactive atlas of accessible birding sites around Madison, with accessibility details like parking and restrooms for each hotspot, plus a curated resource library for inclusive birding.",
    link: "https://joeywillman.github.io/WisconsinAccessibleBirdingAtlas/",
    embed: null,
  },
  {
    id: "kaswheretobird",
    title: "Kitsap Audubon Society – Where to Bird",
    cat: "Interactive Atlas",
    photo: "assets/photos/maps/kaswheretobird.png",
    frameShape: "wide",
    description:
      "An interactive atlas of birding hotspots around Kitsap County, built for the Kitsap Audubon Society's website.",
    link: "https://www.kitsapaudubon.org/wheretobird",
    embed: null,
  },
  {
    id: "storymap",
    title: "The Green Divide: Unequal Access to Green Space in Chicago",
    cat: "ArcGIS StoryMap",
    photo: "assets/photos/maps/storymap.png",
    frameShape: "wide",
    description:
      "A StoryMap exploring the inequitable distribution of green space across Chicago's neighborhoods, tracing how redlining and highway construction shaped access to the outdoors.",
    link: null,
    embed:
      "<iframe src='https://storymaps.arcgis.com/stories/73179359881c4d8fa8825fcdf4eaa865' style='width:100%;height:800px;border:none'></iframe>",
  },
  {
    id: "edmundfitzgerald",
    title: "The Wreck of the Edmund Fitzgerald",
    cat: "ArcGIS StoryMap",
    photo: "assets/photos/maps/edmundfitzgerald.png",
    frameShape: "wide",
    description:
      "A StoryMap telling the story of the Edmund Fitzgerald, the largest ship to sail the Great Lakes, which sank in a storm on November 10, 1975, taking all 29 crew members with her.",
    link: null,
    embed: "<iframe src='https://arcg.is/quLHH0' style='width:100%;height:800px;border:none'></iframe>",
  },
  {
    id: "picturedrocks",
    title: "Pictured Rocks National Lakeshore Postcard",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/picturedrocks.png",
    frameShape: "wide",
    description:
      "A postcard-style collage from a trip to Pictured Rocks National Lakeshore, built outside ArcGIS Pro — the trail and paddling routes are GPX exports from Strava, finished by hand in Inkscape and Canva.",
    link: null,
    embed: null,
  },
  {
    id: "knobstone",
    title: "Knobstone Trail Thru-Hike",
    cat: "Personal Expedition Map",
    photo: "assets/photos/maps/knobstone.png",
    frameShape: "hex",
    description:
      "A monochrome trail map made for siblings' thru-hike of the Knobstone Trail, with a dot reference grid and a different take on hillshading.",
    link: null,
    embed: null,
  },
  {
    id: "penang",
    title: "Watercolor Map of Penang, Malaysia",
    cat: "Artistic Cartography",
    photo: "assets/photos/maps/penang.png",
    frameShape: "oval",
    description:
      "A watercolor tribute map made as a gift for someone who spent four years in Penang, Malaysia, with a palette pulled from the island's vibrant architecture.",
    link: null,
    embed: null,
  },
  {
    id: "2125eclipse",
    title: "Total Solar Eclipse 2125",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/2125eclipse.png",
    frameShape: "hex",
    description:
      "Made for the #30DayMapChallenge theme “A Map from 2125,” visualizing the path of totality for the solar eclipse of October 26, 2125 using NASA's eclipse prediction data.",
    link: null,
    embed: null,
  },
  {
    id: "milwaukeesenateelection",
    title: "2016 Milwaukee US Senate Election Results",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/milwaukeesenateelection.jpg",
    frameShape: "tall",
    description:
      "A Vox-style election map built from the Milwaukee Open Data Portal, visualizing the 2016 U.S. Senate race results by Milwaukee voting ward.",
    link: null,
    embed: null,
  },
  {
    id: "bermudatriangle",
    title: "Bermuda Triangle – The Third Dimension",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/bermudatriangle.png",
    frameShape: "square",
    featured: true,
    description:
      "A map of the Bermuda Triangle, leaning into its reputation as a gateway to another dimension — somewhere between geography and legend.",
    link: null,
    embed: null,
  },
  {
    id: "treatyofparis",
    title: "Treaty of Paris",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/treatyofparis.png",
    frameShape: "tall",
    description:
      "The Treaty of Paris formally recognized U.S. independence and set its boundaries from the Atlantic to the Mississippi. This map explores historical boundary files and tries to match the cartographic style of that era.",
    link: null,
    embed: null,
  },
  {
    id: "minimalwisconsin",
    title: "Minimalist Map of Wisconsin",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/minimalwisconsin.jpg",
    frameShape: "tall",
    description:
      "Made for the #30DayMapChallenge theme “Minimal,” using the Geo-Metro linework from Daniel P. Huffman's Project Linework.",
    link: null,
    embed: null,
  },
  {
    id: "midwest",
    title: "Is Your State in the Midwest?",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/midwest.png",
    frameShape: "hex",
    description:
      "A map made in 10 minutes for the #30DayMapChallenge theme “10 Minute Map,” visualizing which states I'd call part of the Midwest. (If I could go back, Nebraska would make the cut.)",
    link: null,
    embed: null,
  },
  {
    id: "beeconomy",
    title: "The Beeconomy",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/beeconomy.png",
    frameShape: "hex",
    description:
      "A map of honey bee colony locations across the United States, based on USDA data.",
    link: null,
    embed: null,
  },
  {
    id: "firetowers",
    title: "Adirondack Fire Towers",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/firetowers.png",
    frameShape: "hex",
    description:
      "A map of the vintage fire towers scattered across the Adirondack and Catskill Parks, made after exploring a few myself — all 32 towers are marked with the peaks and elevations they stand on.",
    link: null,
    embed: null,
  },
  {
    id: "adirondacksizecomp",
    title: "Adirondack Size Comparison",
    cat: "Geography Visualization",
    photo: "assets/photos/maps/adirondacksizecomp.png",
    frameShape: "tall",
    description:
      "People often say the Adirondack Park is the same size as Vermont — I'd never seen a map proving it, so here's my attempt at a size comparison.",
    link: null,
    embed: null,
  },
  {
    id: "anwr",
    title: "ANWR at Risk: Oil Leases & Caribou Calving Grounds",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/anwr.png",
    frameShape: "tall",
    featured: true,
    description:
      "A map of the Arctic National Wildlife Refuge showing proposed oil-lease areas overlapping Porcupine caribou calving grounds, illustrating the conservation trade-offs at stake.",
    link: null,
    embed: null,
  },
  {
    id: "numberedroads",
    title: "Numbered vs Unnumbered Roads in Wisconsin",
    cat: "#30DayMapChallenge",
    photo: "assets/photos/maps/numberedroads.png",
    frameShape: "tall",
    description:
      "A binary map highlighting numbered versus unnumbered road patterns across Wisconsin, exploring naming conventions and their regional distribution.",
    link: null,
    embed: null,
  },
  {
    id: "russianoccupation",
    title: "Russian Occupation in Georgia",
    cat: "Political Geography",
    photo: "assets/photos/maps/russianoccupation.png",
    frameShape: "wide",
    description:
      "A map of Russian-occupied Abkhazia and South Ossetia within Georgia, meant to raise awareness of the ongoing territorial conflict despite international recognition of Georgian sovereignty.",
    link: null,
    embed: null,
  },
  {
    id: "driftless",
    title: "Driftless Hillshade with Blender",
    cat: "Realistic Hillshade",
    photo: "assets/photos/maps/driftless.png",
    frameShape: "hex",
    description:
      "A first attempt at a realistic hillshade built in Blender from GIS data. The Driftless Area of southwestern Wisconsin was chosen for its distinctive topography — no glacial deposits, and deeply carved river valleys.",
    link: null,
    embed: null,
  },
  {
    id: "wickerpark",
    title: "Vintage Wicker Park Map",
    cat: "Vintage Style Map",
    photo: "assets/photos/maps/wickerpark.png",
    frameShape: "hex",
    description:
      "A vintage-style map of Chicago's Wicker Park, drawing on the classic planning maps of Central Park. More about charm than navigation — an homage to the neighborhood after a weekend trip there.",
    link: null,
    embed: null,
  },
  {
    id: "trippy_terrain",
    title: "Trippy Terrain Visualizations",
    cat: "Trippy Terrain Visualization",
    photo: "assets/photos/maps/greatrange.png",
    photo2: "assets/photos/maps/fujimap.png",
    frameShape: "square",
    featured: true,
    description:
      "Two trippy terrain visualizations built from a tutorial by cartographer John Nelson — the Great Range Wilderness in New York's Adirondack Park, and Mt. Fuji in Japan.",
    link: null,
    embed: null,
  },
];

/* ---------- TIMELINE: PAID WORK ----------
   - dates / org / role / location / blurb: shown for each entry
   - icon: the small hand-drawn icon shown on the trail
   Newest should stay at the top. Copy a block to add a new role. */
const JOBS = [
  {
    dates: "Jan 2026 – Present",
    org: "Great Peninsula Conservancy",
    role: "Community Stewardship Fellow & AmeriCorps VISTA",
    location: "Bremerton, WA",
    blurb:
      "Preserve stewardship, visitor kiosk maps, and school outreach across GPC's conserved lands.",
    icon: "assets/icons/timeline/gpc-orca.png",
  },
  {
    dates: "Summer 2024, May–Jul 2025",
    org: "Adirondack Land Trust",
    role: "Stewardship / GIS Technician & Contractor",
    location: "Adirondacks, NY", // best guess — confirm exact office location
    blurb:
      "Trail maintenance, conservation easement mapping, and donor-facing cartography in ArcGIS Pro.",
    icon: "assets/icons/timeline/adirondack-trailmarker.png",
  },
  {
    dates: "Sep 2023 – May 2024",
    org: "USDA Rural Development",
    role: "Virtual Student Federal Service Intern",
    location: "Remote",
    blurb: "Built and launched public-facing geospatial maps for the agency.",
    icon: "assets/icons/timeline/usda-stamp.png",
  },
  {
    dates: "Summer 2023",
    org: "Fripp Island Resort",
    role: "Naturalist",
    location: "Fripp Island, SC",
    blurb:
      "Ran an independent alligator study with camera traps and GIS, led visitor education programs.",
    icon: "assets/icons/timeline/fripp-gator.png",
  },
  {
    dates: "May 2022 – May 2023",
    org: "Orrock Lab, UW–Madison",
    role: "Field Technician & Research Assistant",
    location: "Madison, WI",
    blurb:
      "Invasive species removal and field data collection across Wisconsin ecosystems.",
    icon: "assets/icons/timeline/orrock-deer.png",
  },
  {
    dates: "Summer 2022",
    org: "Pine View Wildlife Rehab Center",
    role: "Wildlife Rehabilitation Intern",
    location: "Wisconsin", // best guess — confirm exact city
    blurb:
      "Animal care and treatment for native and exotic species, including endangered animals.",
    icon: "assets/icons/timeline/pineview-hawk.png",
  },
  {
    dates: "Apr – May 2021",
    org: "WI National Primate Research Center",
    role: "Animal Care Technician",
    location: "Madison, WI",
    blurb: "Daily care for 50+ primate enclosures and enrichment builds.",
    icon: "assets/icons/timeline/primate-monkey.png",
  },
];

/* ---------- TIMELINE: VOLUNTEERING ---------- */
const VOLUNTEER = [
  {
    dates: "2026 – Present",
    org: "Kitsap Audubon Society",
    role: "Volunteer — Technology Committee & Next Gen Birders Founder",
    location: "Kitsap County, WA",
    blurb:
      "Built the interactive birding site map, founded the Next Gen Birders chapter, and leads community bird walks.",
    icon: "assets/icons/timeline/audubon-binoculars.png",
  },
  {
    dates: "2026 – Present",
    org: "Kitsap Youth Rugby",
    role: "Assistant Coach",
    location: "Kitsap County, WA",
    blurb: "Coaching the next generation of local ruggers.",
    icon: "assets/icons/timeline/rugby-ball.png",
  },
  {
    dates: "Summer 2023",
    org: "Fripp Island Turtle Team",
    role: "Volunteer",
    location: "Fripp Island, SC",
    blurb: "Sea turtle nest monitoring alongside the Fripp Island naturalist internship.",
    icon: "assets/icons/timeline/turtle.png",
  },
  {
    dates: "2021 – 2026",
    org: "Lumberjacks RFC",
    role: "Club Secretary",
    location: "Wisconsin", // best guess — confirm exact city
    blurb: "Five years with the club, helping secure its nonprofit status.",
    icon: "assets/icons/timeline/rugby-ball.png",
  },
  {
    dates: "2020 – 2024",
    org: "UW–Madison Rugby",
    role: "Player & Exec Board (Events, Merch, Fundraising)",
    location: "Madison, WI",
    blurb:
      "Four years on the team, three on the executive board — helped establish a team endowment.",
    icon: "assets/icons/timeline/rugby-ball.png",
  },
];

/* ---------- JOURNAL ----------
   - img: the photo (use a real, reasonably large JPG/PNG — a few MB is fine)
   - caption: shown under the photo and in the lightbox
   The tape + slight rotation are applied automatically and vary per photo —
   you never have to draw or position tape yourself. Just add a block. */
const JOURNAL = [
  { img: "assets/journal/beach.jpg", caption: "Olympic Coast with Friends" },
  { img: "assets/journal/rainier.jpg", caption: "Clear day views of Mt. Rainier from Gobbler's Knob" },
  { img: "assets/journal/lake.jpg", caption: "Doubtful Lake at North Cascades National Park" },
  { img: "assets/journal/ridge.jpg", caption: "Maple Pass with the Boys" },
  { img: "assets/journal/sunset.jpg", caption: "Sunrise from Sahale Glacier" },
  { img: "assets/journal/shishi.jpg", caption: "Rugged Rocks on Shi Shi Beach" },
  { img: "assets/journal/mountaingoat.jpg", caption: "Mountain Goat on Sahale Glacier" },
  { img: "assets/journal/atitlan.jpg", caption: "Kayaking on Lake Atitlan" },
  { img: "assets/journal/bigbuffalo.jpg", caption: "World's Largest Buffalo" },
  { img: "assets/journal/maggot.jpg", caption: "Maggotfest 2026" },
  { img: "assets/journal/marmot.jpg", caption: "Marmot at North Cascades National Park" },
  { img: "assets/journal/picrock.jpg", caption: "Kayaking at Pictured Rocks National Lakeshore" },
  { img: "assets/journal/sleepbear.jpg", caption: "Hiking at Sleeping Bear Dunes National Lakeshore" },
  { img: "assets/journal/teddy.jpg", caption: "Theodore Roosevelt National Park" },
  { img: "assets/journal/tikal.jpg", caption: "Exploring Tikal" },
  { img: "assets/journal/angelslanding.jpg", caption: "View from Angels Landing" },
  { img: "assets/journal/coast.jpg", caption: "Sunrise on the Olympic Coast" },
  { img: "assets/journal/concrete.jpg", caption: "Hanging out in Concrete, WA" },
  { img: "assets/journal/fairyland.jpg", caption: "Storybook vibes at Mt. Rainier National Park" },
  { img: "assets/journal/firetower.jpg", caption: "Gobblers Knob fire tower" },
  { img: "assets/journal/fishing.jpg", caption: "Slaying Blue Gill in the BWCA" },
  { img: "assets/journal/lakegeorge.jpg", caption: "Snowy day at Lake George" },
  { img: "assets/journal/lighthouse.jpg", caption: "Lighthouse at Pictured Rocks National Lakeshore" },
  { img: "assets/journal/pnp.jpg", caption: "Point No Point Lighthouse" },
  { img: "assets/journal/portage.jpeg", caption: "First Portage in the BWCA" },
  { img: "assets/journal/rockybeach.jpg", caption: "Rocky Beach on the Olympic Coast" },
  { img: "assets/journal/royalbasin.jpeg", caption: "Royal Basin in Olympic National Park" },
  { img: "assets/journal/sahalesunrise.jpg", caption: "Beautiful sunrise at Sahale Glacier" },
  { img: "assets/journal/skyline.jpg", caption: "Skyline hike in Mt. Rainier National Park" },
  { img: "assets/journal/stormking.jpg", caption: "Storm King in Olympic National Park" },
];

/* ---------- ABOUT ---------- */
const ABOUT = {
  heading: "A Little About Me",
  photo: "assets/photos/headshot.jpg",
  photoFrameShape: "hex",
  bio:
    "I'm a cartographer and conservationist based in the Pacific Northwest. I hold a B.S. in Wildlife Ecology and an M.S. in Cartography &amp; GIS, both from UW&ndash;Madison, and I spend my time somewhere between fieldwork and the map table &mdash; stewarding land, building GIS tools, and turning data into maps people actually want to look at. Outside of work: birding, hiking, rugby, and travel.",
  contactNote:
    "Got a map project in mind, a question, or just want to say hi? I'd love to hear from you &mdash; reach out through any of the links below.",
  // Add, remove, or reorder links freely. `icon` can point to any square icon.
  links: [
    { label: "Email", icon: "assets/icons/email.png", href: "mailto:willman.joey@gmail.com" },
    { label: "Instagram", icon: "assets/icons/instagram.png", href: "https://www.instagram.com/joeywillman" },
{ label: "LinkedIn", icon: "assets/icons/linkedin.png", href: "https://www.linkedin.com/in/josephwillman" },
  ],
  // Small decorative doodles scattered beside the bio on wide screens (hidden on mobile).
  doodles: [
    "assets/icons/compass.png",
    "assets/icons/timeline/turtle.png",
    "assets/icons/map.png",
    "assets/icons/timeline/orrock-deer.png",
    "assets/icons/camera.png",
    "assets/icons/timeline/gpc-orca.png",
    "assets/icons/timeline/audubon-binoculars.png",
    "assets/icons/timeline/fripp-gator.png",
  ],
};
