# 07 — Lookalikes and reference products (Plan B)

Each product below was confirmed to exist through web search on 2026-12-05 (app-store listings,
company newsroom or help-center pages). Feature notes come from those listings and from press
coverage. Where a claim is the developer's own marketing, it is labelled "per listing".
Group A covers date/plan products. Group B covers best-in-class consumer apps used as UI pattern references.

## Group A — date and outing planners (direct and adjacent)

### 1. Dateful — Date Night Planner (iOS)
URL: https://apps.apple.com/app/id6768337441
- **What it is:** you describe a vibe and get an itinerary with venue details, a walkable
  route and the option to swap stops. Per listing, it uses Ticketmaster/venue calendars.
  The free tier is 3 plans per week, and it is focused on one city (Madison, WI).
- **Borrow:** *swap a single stop inside a generated itinerary.* This validates our lock & swap
  over full reroll. Also the "vibe in, plan out" framing.
- **Avoid:** plan quotas and paywalls on the core loop. Avoid AI-generated venue facts without
  provenance. Avoid a city-wide dependency on live event APIs.

### 2. Cupple | Date Planner (iOS)
URL: https://apps.apple.com/us/app/-/id6757566178
- **What it is:** per listing, a full itinerary with real venues tailored to city, budget and
  mood. Free with in-app purchases.
- **Borrow:** the three inputs (city/budget/mood) as **optional** chips, which map to our
  preferences sheet.
- **Avoid:** making those inputs a mandatory upfront form. Avoid unverifiable "real venue"
  claims.

### 3. DateMatch: Date Ideas App (iOS)
URL: https://apps.apple.com/us/app/-/id6759534445
- **What it is:** both partners swipe on date ideas and schedule matches. Free tier + shared
  subscription.
- **Borrow:** partner agreement as a first-class moment. For us, that means a share link that
  opens the same plan, plus "Sent to partner" as a commitment signal.
- **Avoid:** swipe loops. They maximise volume, which is our anti-goal, and they separate
  ideas from doable local plans.

### 4. Fever: Events & Tickets
URLs: https://apps.apple.com/us/app/-/id497702817 · https://feverup.com/en/los-angeles/search
- **What it is:** city experience discovery (immersive shows, candlelight concerts, museum
  tickets) with an event map and personalised picks. Strong LA presence.
- **Borrow:** category browsing with rich imagery. The "this week" framing for time-relevant
  ideas.
- **Avoid:** ticket-first commerce for every suggestion. Our core is free/low-cost everyday
  dates. Avoid promotional ranking.

### 5. Airbnb Experiences (relaunched May 2025)
URL: https://news.airbnb.com/en-uk/2025-summer-release-now-you-can-airbnb-more-than-an-airbnb
- **What it is:** vetted local-host experiences in 650 cities at relaunch, inside a redesigned
  app. It suggests nearby experiences after a stay is booked.
- **Borrow:** photography-led cards with consistent aspect ratios. Soft, layered elevation.
  The heart/wishlist interaction. Filter sheets that show the result count on the apply button.
  Contextual suggestion ("since you're doing X, try Y"), which matches our Pair it.
- **Avoid:** booking/price as the headline. Avoid photo standards we cannot meet honestly. We
  use branded illustration rather than imitation photography.

### 6. The Infatuation (editorial guides)
URL: https://www.theinfatuation.com/los-angeles/guides/the-best-date-night-restaurants-in-los-angeles
- **What it is:** opinionated city guides with "perfect for" tags (date night and others).
- **Borrow:** a short, confident voice. One-line "why it works" for each place. "Perfect for"
  style tags, which feed our "Why this date?" copy.
- **Avoid:** restaurant-only scope. Avoid long editorial reads on mobile in the core flow.

## Group B — UI pattern references

### 7. Spotify — Home feed
URLs: https://newsroom.spotify.com/tag/home-feed/ ·
https://techcrunch.com/2022/08/09/spotify-updates-home-screen-with-new-personalized-discovery-feeds-music-podcasts
- **Pattern:** time-of-day greeting and personal shortcuts at the top, with discovery feeds
  below. `CLAUDE.md` names Spotify as the model: one obvious core value, with power options
  still available.
- **Borrow:** a "resume/ready now" slot at the very top (our date hero). Chips to scope the
  feed (our context chips).
- **Avoid:** the vertical, TikTok-style discovery feed direction. Infinite scrolling
  contradicts our anti-goals.

### 8. Headspace — Today tab
URLs: https://help.headspace.com/hc/en-us/articles/51443842967195-Refreshed-Today-Tab-Experience-June-2026 ·
https://apps.apple.com/us/app/headspace-sleep-meditation/id493145008
- **Pattern:** a single guided "today" sequence (morning / afternoon / evening) presented as a
  vertical timeline of cards.
- **Borrow:** a calm, single-recommendation home that changes daily (our seeded daily date) and
  a timeline layout for the plan. Reassuring, plain copy.
- **Avoid:** a heavy personalization questionnaire before value appears.

### 9. Wanderlog — Travel Planner
URL: https://apps.apple.com/app/id1476732439
- **Pattern:** itinerary with per-stop start/end times, drag-and-drop reordering, and a map
  with connected pins. Per listing, it works offline.
- **Borrow:** the Build timeline structure (time ranges, reorder, notes), "gap" rows between
  stops, and an offline-first attitude.
- **Avoid:** an "optimize route" button. We have no coordinates or routing service, so it would
  be fake. Avoid map-first layouts that need a maps SDK/API key, and Pro-gated export.

### 10. Partiful — invites
URLs: https://apps.apple.com/us/app/id1662982304 ·
https://www.nbcnewyork.com/news/business/money-report/meet-partiful-the-gen-z-party-planning-staple-thats-taking-on-apple/6231135/
- **Pattern:** phone-first invites with poster-style visuals. Guests open a link without
  installing anything.
- **Borrow:** our share-by-link opens a full, good-looking plan without an install. The
  existing poster export becomes a "date card" share image in the brand style.
- **Avoid:** meme/novelty tone. Our brand is calm, accessible luxury.

### 11. Beli — restaurant rankings
URL: https://apps.apple.com/us/app/beli/id1478375386
- **Pattern:** personal ranking by pairwise comparison ("which did you prefer?") and a
  friends-based score. "Want to try" list.
- **Borrow (P2):** after "We went", a one-tap "Better / Same / Worse than your last date"
  prompt builds private preference data without star-rating fatigue. Our existing favorites
  could act as "Want to try".
- **Avoid:** competitive, gamified leaderboards (anti-goal). Avoid presenting private ratings
  as public scores (`CLAUDE.md`).

### 12. Google Maps URLs (handoff reference)
URL: https://developers.google.com/maps/documentation/urls/get-started
- **Pattern:** a documented cross-platform directions URL with `api=1`, `destination` and
  pipe-separated ordered `waypoints`.
- **Borrow:** a documented multi-stop fallback next to the existing Apple Maps `route()`.
  Apple's legacy Map Links doc
  (https://developer.apple.com/library/prerelease/ios/featuredarticles/iPhoneURLScheme_Reference/MapLinks/MapLinks.html)
  documents only `saddr`/`daddr`/`dirflg`. The newer page is
  https://developer.apple.com/documentation/mapkit/unified-map-urls.
- **Avoid:** claiming ETA or optimised order.

## Summary: what we take

| Pattern | From | Where in Date Creator |
|---|---|---|
| One ready recommendation first | Spotify, Headspace | Home date hero |
| Swap a single stop | Dateful | Lock & swap sheet |
| Optional city/budget/mood chips | Cupple | Context chips + preferences sheet |
| Photo-led cards, soft elevation, wishlist heart | Airbnb | Card + image system |
| Timeline with time ranges and gaps | Wanderlog, Headspace | Build |
| Link that opens without an install | Partiful | Share by link |
| Short "why it works" voice | The Infatuation | "Why this date?" |
| Pairwise private preference (later) | Beli | Post-date feedback (P2) |
