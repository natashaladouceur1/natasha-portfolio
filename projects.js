/* ============================================================
   YOUR PROJECTS: edit the words here. Layout code is in script.js.

   Each project is one block { ... }. The order here is the order
   on the site, and the numbers (01, 02...) update automatically.

   title        big heading on the card and in the pop-up
   client       small capital line above the title in the pop-up
   dates        shown after the label on the card, e.g. 2021–2024
   label        your role and organisation, e.g. BA Psychology, Vancouver Island University
   sub          one-line description under the card title
   tags         which filters it shows under: social, events, communications
   context      first paragraph in the pop-up (what the project was)
   contribution second paragraph in the pop-up (what YOU did)
   image / alt  card photo (file in assets/) and its description for screen readers
   coverFit     "frame" shows a video in a taller centred frame over a blurred copy of itself; "contain" shows the whole photo (no cropping) on a white card
   coverVideo   a silent looping video used as the card cover instead of the photo (the photo is its still frame)
   coverPosition which part of the card photo to keep when it is cropped, e.g. "50% 22%" (left/right, top/bottom)
   gallery      older gallery list (still used by the Digital Marketing projects)
   feature      true puts the description beside the first photo, with an accent line (used by the Honours Thesis)
   groups       what the pop-up shows, in order. Each group can have:
                  slideshow true shows the lobby slideshow (slides come from slides-data.js)
                  carousels [{"title": "...", "slides": ["file.jpg", ...]}] swipeable multi-slide posts
                  reels     ["file.mp4", ...] vertical reels shown side by side (files in assets/)
                  intro     a short line of text under the heading (optional)
                  preview   image of the first document page, shown above the document link (optional)
                  heading   a small title above the group
                  profiles  [file, description] phone screenshots shown in a row (Digital Marketing)
                  posts     true shows the "Select posts" viewer (the post itself is in script.js)
                  photos    [file, description] pairs (add "full" as a third item to make a photo span the full width), shown as an aligned grid (first one is largest). The description is for screen readers and is not shown
                  hero      one large, inviting document card: file, preview image, kicker, title, stats, text, button
                  docsTitle a small title above the documents
                  docs      [file to open, label, button text (optional)], shown as simple links
                  videos    [video file, poster image]

   Keep the quotes and commas exactly as they are.
   After editing, save and refresh the page.
   ============================================================ */
const sections=[
  {"id": "social", "title": "Digital Marketing"},
  {"id": "events", "title": "Events & Workshops"},
  {"id": "communications", "title": "Communications"}
];

const projects=[
  {
    "id": "restaurants",
    "topCta": ["View the sample content plan.pdf", "View the sample content plan"],
    "topBrands": true,
    "tags": ["social"],
    "groups": [
      {
        "brands": [
          ["embers-logo.png", "Embers Wine & Charcuterie Cellar", "Intimate, sophisticated", "Couples, friend groups, wine enthusiasts"],
          ["brand-logo-topnotch.png", "Top Notch Burgers", "Casual, lively", "Families, sports fans, business travellers"],
          ["brand-logo-theview.png", "The View Oceanside Grill", "Coastal, elevated", "Locals, tourists, special-occasion diners"]
        ]
      },
      {
        "heading": "Feed Snapshots",
        "profiles": [
          ["ig-embers.png", "Embers Instagram profile on a tablet", "For Embers, I balanced food and drink photography with more personal content, including group dining experiences, seasonal features, and guest-focused posts. I wanted the feed to show what was on the menu and what an evening at Embers could look like."],
          ["ig-topnotch.png", "Top Notch Instagram profile on a tablet", "At Top Notch, I mixed menu highlights and promotions with posts featuring the people behind the restaurant. Staff features and posts celebrating our beloved regulars brought the Top Notch community into the feed."],
          ["ig-theview.png", "The View Instagram profile on a tablet", "For The View, I focused on the food and the people preparing and serving it. The content included plated dishes, cocktails, staff features, and seasonal promotions, with an emphasis on clean photography and a consistent, polished presentation."]
        ]
      },
      {
        "heading": "Photo Posts",
        "posts": true
      },
      {
        "heading": "Reels",
        "reels": ["reel-1.mp4", "reel-2.mp4"]
      },
      {
        "heading": "Carousels",
        "carousels": [
          {"title": "Build Your Own Charcuterie Board", "cover": "carousel-cover-charcuterie.jpg", "slides": ["carousel-byob-1.jpg", "carousel-byob-2.jpg", "carousel-byob-3.jpg", "carousel-byob-4.jpg"]},
          {"title": "Zodiac Sign as Wine", "cover": "carousel-cover-wine.jpg", "slides": ["carousel-zodiac-1.jpg", "carousel-zodiac-2.jpg", "carousel-zodiac-3.jpg", "carousel-zodiac-4.jpg", "carousel-zodiac-5.jpg", "carousel-zodiac-6.jpg", "carousel-zodiac-7.jpg", "carousel-zodiac-8.jpg", "carousel-zodiac-9.jpg", "carousel-zodiac-10.jpg", "carousel-zodiac-11.jpg", "carousel-zodiac-12.jpg", "carousel-zodiac-13.jpg"]}
        ]
      }
    ],
    "title": "Social Media & Content",
    "client": "EMBERS · TOP NOTCH · THE VIEW",
    "category": "social",
    "dates": "2025–2026",
    "label": "Marketing Coordinator, Embers / Top Notch / The View",
    "sub": "Content calendars and weekly promotions.",
    "image": "social-cover.jpg",
    "alt": "A flaming mint cocktail with a blue flame on a lit ice cube",
    "coverVideo": "social-cover.mp4",
    "coverPosition": "50% 27%",
    "gallery": [
      [
        "image2.jpg",
        "Monday Date Night"
      ],
      [
        "image3.jpg",
        "Thursday Wine Night"
      ],
      [
        "content-page-2.webp",
        "Embers content plan, spring 2026: profile and posting schedule"
      ],
      [
        "content-page-3.webp",
        "Embers content plan, spring 2026: content categories and monthly targets"
      ]
    ],
    "context": "I managed organic social media for three restaurant brands under the same ownership, creating visually cohesive feeds that reflected each restaurant’s personality. Staff and guests appeared in the content alongside the food and drinks.",
    "contribution": ""
  },
  {
    "id": "lobby-display",
    "topDeck": true,
    "tags": ["social"],
    "groups": [
      {
        "slideshow": true
      }
    ],
    "title": "Hotel Lobby Signage",
    "client": "EMBERS · TOP NOTCH · THE VIEW",
    "category": "social",
    "dates": "2025–2026",
    "label": "Marketing Coordinator, Embers / Top Notch / The View",
    "sub": "Restaurant promotions for the hotel lobby screen.",
    "image": "lobby-cover.jpg",
    "alt": "A hotel lobby TV showing a Top Notch Burgers slide with the logo, wings, cocktails and happy hour times",
    "context": "The slides combined restaurant photography, branding, menu highlights, and practical dining information, giving each restaurant its own presence within the shared display.",
    "contribution": ""
  },
  {
    "id": "masquerade",
    "topLogo": ["embers-logo.png", "Embers Wine & Charcuterie Cellar"],
    "topCta": ["View the event proposal.pdf", "View the event proposal"],
    "lead": ["image24.jpg", "Two guests in masks at the Embers Halloween Masquerade"],
    "tags": ["events"],
    "groups": [
      {
        "docsAside": ["embers-logo.png", "Embers Wine & Charcuterie Cellar", 260],
        "docsTitle": "Event Materials",
        "photos": [
          ["masquerade-costumes.jpg", "Staff and guests in costume at the Masquerade"],
          ["image25.jpg", "An evening at Embers"],
          ["masquerade-ghost-bar.jpg", "A glowing ghost decoration and a masked guest at the bar"],
          ["masquerade-guests-table.jpg", "Guests in masks at a candlelit table at the Masquerade"]
        ],
        "arrange": ["featL:0,1", "pair:2,3"],
        "docs": [
          ["Campaign poster.jpg", "Campaign poster"],
          ["Cocktail menu.pdf", "Cocktail menu"],
          ["Halloween bingo card.pdf", "Halloween bingo card", "Open PDF"]
        ],
        "videos": [
          ["media1.mp4", "video-poster-1.jpg"],
          ["media2.mp4", "video-poster-2.jpg"]
        ]
      }
    ],
    "title": "Halloween Masquerade",
    "client": "EMBERS WINE & CHARCUTERIE CELLAR",
    "category": "events",
    "dates": "October 2025",
    "label": "Assistant Manager, Embers Wine & Charcuterie Cellar",
    "sub": "Embers Wine & Charcuterie Cellar",
    "image": "image4.jpeg",
    "alt": "Guests holding a ticket at the Embers masquerade",
    "gallery": [
      [
        "image20.jpg",
        "Campaign poster"
      ],
      [
        "image18.jpg",
        "Cocktail menu"
      ],
      [
        "image24.jpg",
        "Masquerade guests"
      ],
      [
        "image25.jpg",
        "Masquerade guests"
      ]
    ],
    "videos": true,
    "context": "The Halloween Masquerade was a sold-out, ticketed event filled with costumes, cocktails, and a little friendly competition! From proposal to final details, I planned the budget and itinerary, including a tasting passport, best-dressed contest, raffle, and Polaroid photo station.",
    "contribution": ""
  },
  {
    "id": "gala",
    "topLogo": ["slc-logo.png", "Student Leadership Circle"],
    "lead": ["slc-gala-team.jpg", "Student leaders celebrating at the gala"],
    "tags": ["events"],
    "groups": [
      {
        "docsAside": ["slc-logo.png", "Student Leadership Circle", 190],
        "docsTitle": "Event Materials",
        "photos": [
          ["gala-hall-setup.jpg", "The gala hall set up with tables and string lights"],
          ["gala-photobooth.jpg", "Student leaders at the Winter Appreciation Gala"],
          ["gala-team-smiles.jpg", "Student leaders smiling together at the gala"],
          ["image14.jpg", "Gala dinner"]
        ],
        "arrange": ["featL:0,1", "pair:2,3"],
        "docs": [
          ["Volunteer recruitment poster, 2022.pdf", "Volunteer recruitment poster, 2022"],
          ["Volunteer schedule, 2022.pdf", "Volunteer schedule, 2022"],
          ["Movie-night flyer, 2023.png", "Movie-night flyer, 2023"]
        ]
      }
    ],
    "title": "Winter Appreciation",
    "client": "VANCOUVER ISLAND UNIVERSITY",
    "category": "events",
    "dates": "2021–2024",
    "label": "Student Leadership Circle Chairperson, Vancouver Island University",
    "sub": "Student Leadership Circle",
    "image": "gala-photobooth.jpg",
    "alt": "Student leaders in festive props at the Winter Appreciation Gala photo booth",
    "coverPosition": "50% 30%",
    "gallery": [
      [
        "image14.jpg",
        "Gala dinner"
      ],
      [
        "image16.jpg",
        "Student leaders at the gala"
      ],
      [
        "gala-volunteer-poster.pdf#view=Fit",
        "Volunteer recruitment poster, 2022"
      ],
      [
        "gala-volunteer-briefing.png",
        "Volunteer briefing: setup, decorating and arrival times, 2022"
      ],
      [
        "gala-volunteer-schedule.pdf#view=Fit",
        "Volunteer schedule: roles and shifts for 13 volunteers, 2022"
      ],
      [
        "gala-movie-night-flyer.png",
        "Home Alone movie-night flyer, 2023"
      ]
    ],
    "context": "VIU’s Winter Appreciation Gala was an annual celebration recognizing student leaders. I organized the evening’s program, from opening remarks and awards to dinner and dancing, while handling invitations, registrations, seating arrangements, and volunteers.",
    "contribution": "On event day, I oversaw operations and supervised the staff and volunteers. After two years of hosting the gala, we switched things up with a cozy Home Alone movie night that welcomed the wider student community."
  },
  {
    "id": "leaders",
    "topLogo": ["slc-logo.png", "Student Leadership Circle"],
    "topCta": ["View the promotion plan.pdf", "View the promotion plan"],
    "lead": ["slc-getting-involved.jpg", "Workshop presentation"],
    "tags": ["events"],
    "groups": [
      {
        "heading": "Getting Students Involved",
        "photos": [
          ["image5.jpg", "Natasha at the recruitment table", "full"],
          ["image11.jpg", "Meeting student leaders"],
          ["image13.jpg", "Coffee at the recruitment table"]
        ]
      },
      {
        "heading": "Inside the Workshops",
        "docsAside": ["slc-logo.png", "Student Leadership Circle", 190],
        "docsTitle": "Workshop Spotlight: A Comprehensive Entrepreneurship Journey",
        "photos": [
          ["slc-goals-workshop.jpg", "Guest speaker session"],
          ["slc-workshop-discussion.jpg", "Workshop discussion"],
          ["slc-workshop-plants.jpg", "Workshop activity"],
          ["slc-workshop-introduction.jpg", "Workshop introduction"],
          ["slc-workshop-skateboard.jpg", "Workshop hands-on activity"],
        ],
        "arrange": ["full:0", "trio:1,2,3", "full:4"],
        "docs": [
          ["Promotion poster, 2024.jpg", "Promotion poster, 2024"],
          ["Slide deck, 2024.pdf", "Slide deck, 2024", "Open PDF"]
        ]
      }
    ],
    "title": "Professional Development Workshops",
    "client": "VANCOUVER ISLAND UNIVERSITY",
    "category": "communications",
    "dates": "2021–2024",
    "label": "Student Leadership Circle Chairperson, Vancouver Island University",
    "sub": "Four workshops per semester for three years.",
    "image": "slc-goals-workshop.jpg",
    "alt": "A student leader presenting a Student Leadership Circle workshop slide",
    "coverPosition": "78% 50%",
    "gallery": [
      [
        "student-leadership-workshop.png",
        "Workshop presentation: Student Leadership Circle introduction"
      ],
      [
        "student-leadership-pitch-activity.jpg",
        "Workshop activity: develop a startup pitch, exchange feedback and revise"
      ],
      [
        "image11.jpg",
        "Student leader recruitment"
      ],
      [
        "image12.jpg",
        "Campus recruitment table"
      ],
      [
        "image13.jpg",
        "Coffee at the recruitment table"
      ],
      [
        "slc-entrepreneurship-poster.jpg",
        "From Idea to Impact: entrepreneurship workshop poster"
      ],
      [
        "slc-idea-to-impact-deck.pdf",
        "From Idea to Impact: full workshop slide deck"
      ]
    ],
    "context": "I planned monthly professional development workshops and explored creative ways to encourage student participation. Our greatest initiative was Coffee in the Quad, a more personal approach to campus outreach that helped improve historically low attendance.",
    "contribution": "Beyond promotion, I worked with guest speakers to develop engaging workshops, prepared presentations and interactive activities, and facilitated sessions on the day."
  },
  {
    "id": "orientation",
    "topLogo": ["rockviu-logo.png", "RockVIU"],
    "lead": ["rockviu-welcome-desk.jpg", "A warm welcome"],
    "tags": ["events"],
    "groups": [
      {
        "docsAside": ["rockviu-logo.png", "RockVIU", 140],
        "docsTitle": "Orientation Programs",
        "photos": [
          ["rockviu-crew-heart.jpg", "The orientation crew"],
          ["rockviu-welcome-dj.jpg", "A DJ at the RockVIU welcome tent"],
          ["rockviu-daytime-games.jpg", "Students exploring the daytime activities"],
          ["rockviu-campus-fair.jpg", "Campus connections"],
          ["rockviu-evening-crowd.jpg", "Students dancing at an evening event"],
          ["rockviu-firepit.jpg", "Getting to know each other"],
          ["rockviu-orientation-activity.jpg", "Students gathering for an orientation activity"],
          ["rockviu-mascot.jpg", "The mascot joins the celebration"],
          ["rockviu-crew-photographer.jpg", "A crew leader on stage at the evening party"]
        ],
        "arrange": ["full:0", "trio:1,2,3", "featR:4,5,6", "featL:7,8"],
        "docs": [
          ["2021 orientation program.jpg", "2021 orientation program"],
          ["2022 orientation program.jpg", "2022 orientation program"],
          ["2023 orientation program.jpg", "2023 orientation program"]
        ]
      }
    ],
    "title": "New Student Orientations",
    "client": "VANCOUVER ISLAND UNIVERSITY",
    "category": "events",
    "dates": "2021–2023",
    "label": "RockVIU Event Lead, Vancouver Island University",
    "sub": "1,000 new students across three campuses.",
    "image": "rockviu-crew-heart.jpg",
    "alt": "RockVIU orientation crew making hearts with their hands",
    "gallery": [
      ["rockviu-campus-fair.jpg", "Campus connections"],
      ["rockviu-welcome-desk.jpg", "A warm welcome"],
      ["rockviu-firepit.jpg", "Getting to know each other"],
      ["rockviu-mascot.jpg", "The mascot joins the celebration"],
      ["rockviu-orientation-activity.jpg", "Students gathering for an orientation activity"],
      ["rockviu-daytime-games.jpg", "Students exploring the daytime activities"],
      [
        "image17.jpg",
        "2023 orientation program"
      ]
    ],
    "context": "For three summers, RockVIU gave me the opportunity to welcome over 1,000 new students across three campuses. My work covered budgets, vendor arrangements, scheduling, and activity planning.",
    "contribution": "A big part of the experience was making students feel connected from the start. I organized campus tours and supported student leaders in planning faculty Block Party Socials, where new students could meet their classmates. During orientation week, I helped run activities, festivals, and social events across the program."
  },
  {
    "id": "research",
    "honours": {"visual": ["honours-responses.jpg", "Where the survey responses came from: 1,313 responses and 747 completed"]},
    "tags": ["communications"],
    "feature": true,
    "groups": [
      {
        "photos": [
          ["image23.jpg", "Survey recruitment poster: Canadians' perceptions of police"]
        ],
        "hero": {
          "file": "Read the research brief.pdf",
          "preview": "perception-summary-page-1.png",
          "kicker": "Research brief · 2024 · 2 pages",
          "title": "The Power of Perception",
          "stats": [["1,313", "people responded"], ["747", "completed the survey"]],
          "text": "A two-page breakdown of the study and its key findings.",
          "button": "Read the research brief"
        }
      }
    ],
    "title": "Honours Thesis",
    "client": "PSYCHOLOGY · VANCOUVER ISLAND UNIVERSITY",
    "category": "communications",
    "dates": "2024",
    "label": "BA Psychology, Vancouver Island University",
    "sub": "1,300 survey responses across five channels.",
    "image": "honours-graduation.jpg",
    "alt": "Natasha Ladouceur in graduation regalia",
    "gallery": [
      ["research-summary.pdf", "The Power of Perception — research summary, 2024"],
      [
        "image23.jpg",
        "Survey recruitment poster"
      ]
    ],
    "context": "My Honours thesis explored why some Canadians trust the police more than others. Recruiting participants meant getting strangers to take a 20-minute survey seriously while meeting strict research ethics requirements.",
    "contribution": "The challenge was turning formal study information into something people would actually stop and read. I adapted the messaging across paid ads, community posts, print posters, and in-person outreach to acquire 1,313 responses."
  },
  {
    "id": "private-events",
    "topLogo": ["embers-logo.png", "Embers Wine & Charcuterie Cellar"],
    "lead": ["private-events-cover.jpg", "Embers private dining table set with leather booking folders"],
    "topCta": ["View the booking form.pdf", "View the booking form"],
    "tags": ["communications"],
    "groups": [
      {
        "photos": [
          ["private-events-group-dinner.jpg", "A group dinner in the Embers private dining room"]
        ],
        "arrange": ["full:0"]
      }
    ],
    "title": "Private Events Booking Form",
    "client": "EMBERS WINE & CHARCUTERIE CELLAR",
    "category": "communications",
    "dates": "2025",
    "label": "Assistant Manager, Embers Wine & Charcuterie Cellar",
    "sub": "Booking details collected in one form.",
    "gallery": [
      [
        "booking-page-1.webp",
        "Booking form: guest details and room choices"
      ],
      [
        "booking-page-2.webp",
        "Booking form: food, drinks and add-ons"
      ]
    ],
    "context": "I developed a private-event booking form to streamline communication between guests and staff. It collects package selections, guest preferences, and key event details in one place, so bookings are easier to coordinate.",
    "contribution": "",
    "image": "private-events-cover.jpg",
    "alt": "A private dining table at Embers set with menus, with fireplaces glowing behind",
    "coverPosition": "50% 100%",
    
  }
];

/* ============================================================
   SELECTED POSTS (Social Media Content): edit the posts here.
   file     photo in assets/
   alt      description for screen readers
   likes / comments / dms   numbers shown on the post (leave out any you don't want shown)
   caption  the post text. Each line in the list is a new paragraph. Use \n for a line break.
   date     small date shown at the end of the caption (optional)
   ============================================================ */
const selectPosts=[
  {
    "file": "embers-signage.jpg",
    "restaurant": "Embers Wine & Charcuterie Cellar",
    "alt": "Embers exterior signage and entrance",
    "likes": 113, "comments": 7, "dms": 12,
    "caption": [
      "To our valued guests,",
      "Starting today, we are now open 7 days a week.",
      "Thank you for your continued support. We look forward to seeing you more often and hope to welcome you soon!",
      "\u23f0 New Hours:\nMonday\u2013Thursday: 4PM\u201311PM\nFriday\u2013Saturday: 4PM\u201312AM\nSunday: 4PM\u201310PM",
      "\ud83d\udccd 91 Front Street Unit 2C, Nanaimo BC"
    ]
  },
  {
    "file": "select-post-jackfrost.jpg",
    "restaurant": "Embers Wine & Charcuterie Cellar",
    "alt": "The Jackfrost Margarita: a blue cocktail with a frosted rim and rosemary",
    "likes": 40, "comments": 5, "dms": 1,
    "caption": [
      "The Jackfrost Margarita: a frosty, coconut-kissed winter indulgence \ud83d\udc99\u2744\ufe0f"
    ]
  },
  {
    "file": "select-post-gimlet.jpg",
    "restaurant": "Embers Wine & Charcuterie Cellar",
    "alt": "The Raincoast Peppermint Gimlet with a candy-cane rim in front of a lit tree",
    "likes": 27, "dms": 1,
    "caption": [
      "The Raincoast Peppermint Gimlet \ud83c\udf84",
      "Sheringham Raincoast Gin, housemade peppermint syrup, and lime; simple, festive, and perfectly balanced. Sip this holiday treat for just $10 during Happy Hour, available 4\u20135 pm and 9\u2013close at Embers."
    ]
  },
  {
    "file": "select-post-byob.jpg",
    "restaurant": "Embers Wine & Charcuterie Cellar",
    "alt": "A long Build Your Own Board with cheeses, meats, breads, dips and olives",
    "likes": 52, "comments": 1, "dms": 4,
    "caption": [
      "BYOB: Build Your Own Board \ud83e\uddc0\ud83c\udf77",
      "Your experience begins with a kitchen-selected baseboard: complete with crackers, bread, dips, and the perfect in-between items. From there, customize with curated cheeses, meats, and additional accompaniments. Enjoy house-made flavours, and feel free to add more as you go. Vegan and gluten free options are available.",
      "Come create your own board, bite by bite."
    ]
  },
  {
    "file": "select-post-glass.jpg",
    "restaurant": "Embers Wine & Charcuterie Cellar",
    "alt": "A guest holding a glass of wine at the Embers bar",
    "likes": 79, "dms": 2,
    "caption": [
      "Unwind with a glass in hand and something delicious on your curated board. Your table is waiting at Embers #Charcuterie #eatlocal #nanaimoeats #wineandcharcuterie #wineandcheese #vancouverisland"
    ]
  },
  {
    "file": "select-post-espressotini.jpg",
    "restaurant": "Embers Wine & Charcuterie Cellar",
    "alt": "An espresso martini on a dark tray with mini pumpkins, pine cones and a lit candle",
    "likes": 40, "dms": 7,
    "caption": [
      "National Coffee Day feels like the perfect time to share\u2026 house-made fall flavour additions are coming soon to our Ember\u2019s Espressotini \u2615",
      "Mark your calendar, our cellar just got a whole lot cozier \ud83c\udf42"
    ]
  },
  {
    "file": "select-post-welcome.jpg",
    "restaurant": "Top Notch Burgers",
    "alt": "A server carrying a Caesar and a stout on a tray at Top Notch Burgers",
    "likes": 24, "comments": 1, "dms": 4,
    "caption": [
      "A Top Notch kind of welcome. Come grab your next round with us \ud83c\udf7a\ud83c\udf79"
    ]
  },
  {
    "file": "select-post-ray.jpg",
    "restaurant": "Top Notch Burgers",
    "alt": "Two regulars sharing a toast with beers at a Top Notch Burgers table",
    "likes": 51, "comments": 9, "dms": 2,
    "caption": [
      "This post is dedicated to Ray, our daily Clausthaler enthusiast and a beloved friend to our restaurant family. A man of routine, his visits at 4 PM are a cherished tradition, bringing us warmth, laughter, and a sense of community. Ray\u2019s connection with our owners and staff is truly special, and we are grateful for the joy his family and friends bring to our tables. To more laughter, love, and Clausthalers ahead! \ud83c\udf7b"
    ]
  },
  {
    "file": "select-post-chef.jpg",
    "restaurant": "The View Oceanside Grill",
    "alt": "A sous chef smiling beside a plated blueberry crumble cheesecake",
    "likes": 36, "comments": 5,
    "caption": [
      "Meet Sous Chef Chris Smith.",
      "Chris has been with us for 7 years and is the creative mind behind all of our desserts across The View, Top Notch, and Embers. Our dessert this week is this scrumptious blueberry crumble cheesecake.",
      "From plated desserts to sweet finishes for special events, Chris brings care, creativity, and a whole lot of talent to everything he makes. He also leads the kitchen at The View, running his crew and helping deliver exceptional service every night."
    ]
  },
  {
    "file": "select-post-jazz.jpg",
    "restaurant": "The View Oceanside Grill",
    "alt": "A server standing beside The View sign and the Sunday Jazz Brunch poster",
    "likes": 28, "dms": 2,
    "caption": [
      "Only three Sundays left to join us for Jazz Brunch at The View \ud83c\udfb7",
      "June 7th, 14th, & 21st from 11am-2pm.",
      "$10 cover for the musicians.",
      "Reservations can be made by phone, email, Facebook, or Instagram. Walk-ins available as space allows. Please note: we cannot accept Tock reservations for this series.",
      "See you on Sunday \ud83c\udfb6"
    ]
  }
];
