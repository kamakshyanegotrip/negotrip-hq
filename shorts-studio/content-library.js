// NegoTrip Shorts Studio: content library (single source of truth).
// Source: "Travel AI Video Studio" master spec v3, sections 3-5 (28 categories,
// 12 frameworks, 15 production rules). Used by the New video form, the AI Producer,
// the Auto-edit assistant and (later) the quality check.
// Fields marked "suggested" are production guidance added by us, not spec text:
// pace, typical length, and the framework choice where the spec gives none.
(function (root) {
  "use strict";

  var FRAMEWORKS = [
    { id: "AIDA", name: "AIDA", structure: "Attention, Interest, Desire, Action", bestUse: "Promotional videos, package sales and lead generation." },
    { id: "PAS", name: "PAS", structure: "Problem, Agitation, Solution", bestUse: "Travel pain points, planning challenges and problem-solution content." },
    { id: "BAB", name: "BAB", structure: "Before, After, Bridge", bestUse: "Transformation, experience and package-benefit storytelling." },
    { id: "FAB", name: "FAB", structure: "Features, Advantages, Benefits", bestUse: "Packages, hotels, transport and service explanations." },
    { id: "4Ps", name: "4Ps", structure: "Picture, Promise, Prove, Push", bestUse: "Offers and promotional content; proof must be genuine." },
    { id: "Hero's Journey", name: "Hero's Journey", structure: "Ordinary world, Call, Journey and challenges, Transformation, Return", bestUse: "Journey, adventure, spiritual and inspirational stories." },
    { id: "Fairytale", name: "Fairytale", structure: "Setting, Character or context, Conflict or mystery, Discovery, Resolution", bestUse: "Destination legends, history and cultural storytelling; label folklore accurately." },
    { id: "Pixar Story Spine", name: "Pixar Story Spine", structure: "Once upon a time, Every day, One day, Because of that, Until finally, Ever since", bestUse: "Human-centred travel experiences and behind-the-scenes stories." },
    { id: "Hook-Story-Offer", name: "Hook-Story-Offer", structure: "Hook, Story or value, Offer or next step", bestUse: "Short-form promotional and social videos." },
    { id: "5W1H", name: "5W1H", structure: "Who, What, When, Where, Why, How", bestUse: "Travel guides, itinerary explainers and educational videos." },
    { id: "Listicle", name: "Listicle", structure: "Hook, Numbered points, Supporting detail, Summary or CTA", bestUse: "Tips, attractions, FAQs and ranked lists; do not imply unsupported rankings." },
    { id: "SCQA", name: "SCQA", structure: "Situation, Complication, Question, Answer", bestUse: "Comparisons, explainers and complex travel decisions." }
  ];

  var RULES = [
    { id: "hook", name: "Hook rule", standard: "The first 3-5 seconds should create relevant attention; avoid misleading clickbait." },
    { id: "one-message", name: "One-message rule", standard: "Each video should have one primary message and a clear supporting narrative." },
    { id: "audience", name: "Audience rule", standard: "Define the target audience before writing the script." },
    { id: "story-flow", name: "Story-flow rule", standard: "Maintain logical, chronological and geographic continuity." },
    { id: "visual-proof", name: "Visual-proof rule", standard: "Show relevant visuals that support narration and claims." },
    { id: "emotion", name: "Emotion rule", standard: "Match emotional tone to the topic and audience; avoid artificial exaggeration." },
    { id: "accuracy", name: "Accuracy rule", standard: "Verify destinations, dates, prices, distances, historical claims, facilities and inclusions." },
    { id: "pacing", name: "Pacing rule", standard: "Avoid slow introductions, dead air and unnecessary repetition; pace according to video type." },
    { id: "simplicity", name: "Simplicity rule", standard: "Use natural, conversational language suitable for voice-over." },
    { id: "curiosity", name: "Curiosity rule", standard: "Create interest without misleading or withholding essential facts." },
    { id: "sound", name: "Sound rule", standard: "Use appropriate narration, ambience, music and effects with balanced levels." },
    { id: "subtitles", name: "Subtitle rule", standard: "Use accurate, synchronised, readable subtitles with safe positioning." },
    { id: "branding", name: "Branding rule", standard: "Apply the selected brand kit consistently without obscuring content." },
    { id: "cta", name: "CTA rule", standard: "Use one clear, relevant next action; not every video needs a sales CTA." },
    { id: "platform", name: "Platform rule", standard: "Adapt duration, aspect ratio, safe areas, text size and export settings to the chosen platform." }
  ];

  // Fact needs: trip = trip details from the Trip & offer panel; offer = verified price, validity, terms;
  // deadline = real booking deadline or departure date; seats = verified seats; consent = customer words + consent;
  // property = hotel or vehicle facts; source = sources for historical or factual claims; access = access and timing checks.
  // Group names are the ones requested for the New video picker.
  var CATEGORIES = [
    { id: "destination-introduction", num: 1, group: "Destination", name: "Destination Introduction", purpose: "Introduce a destination, its location, attractions, culture and reasons to visit.", frameworks: ["AIDA", "5W1H"], pace: "moderate", lengthSec: [30, 60], needs: [], editing: "Cinematic opening, varied wide, medium and detail shots, location labels." },
    { id: "story-behind-destination", num: 2, group: "Destination", name: "Story Behind the Destination", purpose: "Historical, cultural, architectural, mythological or origin stories; clearly distinguish verified history from legend.", frameworks: ["Fairytale", "Hero's Journey"], pace: "slow", lengthSec: [45, 60], needs: ["source"], editing: "Chronological sequencing, maps, archival references, labels that separate legend from fact." },
    { id: "culture-local-experiences", num: 3, group: "Destination", name: "Culture and Local Experiences", purpose: "Food, festivals, crafts, clothing, performing arts, customs and everyday life.", frameworks: ["Pixar Story Spine", "Listicle"], pace: "moderate", lengthSec: [30, 60], needs: [], editing: "Authentic local sound, respectful close-ups, context captions." },
    { id: "hidden-gems", num: 4, group: "Destination", name: "Hidden Gems and Offbeat Destinations", purpose: "Lesser-known places, unusual experiences and practical access information.", frameworks: ["Hook-Story-Offer", "Listicle"], pace: "fast", lengthSec: [30, 45], needs: ["access"], editing: "Curiosity-led reveals, location labels, practical access information." },
    { id: "itinerary-explanation", num: 5, group: "Package & sales", name: "Itinerary-Based Explanation", purpose: "Chronological day-wise explanation of routes, attractions, transfers, stays and experiences.", frameworks: ["5W1H", "AIDA"], pace: "moderate", lengthSec: [45, 60], needs: ["trip"], editing: "Day-wise chapters, route map, stop markers, overnight stay markers." },
    { id: "package-highlight", num: 6, group: "Package & sales", name: "Package Highlight", purpose: "Show package features, advantages, benefits, inclusions and differentiators.", frameworks: ["FAB", "AIDA"], pace: "fast", lengthSec: [30, 45], needs: ["trip"], editing: "Concise feature demonstrations, inclusion and exclusion labels, CTA." },
    { id: "customer-segment-package", num: 7, group: "Package & sales", name: "Customer-Segment-Based Package", purpose: "Packages tailored to families, couples, senior travellers, pilgrims, students, groups or other segments.", frameworks: ["PAS", "BAB"], pace: "moderate", lengthSec: [30, 60], needs: ["trip"], editing: "Audience-relevant scenes, needs and benefits; avoid generic montage." },
    { id: "fixed-departure", num: 8, group: "Package & sales", name: "Fixed Departure Promotion", purpose: "Promote group departure dates, duration, price, inclusions, group size and booking details.", frameworks: ["AIDA", "4Ps"], pace: "fast", lengthSec: [30, 45], needs: ["trip", "offer", "deadline", "seats"], editing: "Date cards, group visuals, itinerary highlights, booking CTA." },
    { id: "travel-tips", num: 9, group: "Guides & tips", name: "Travel Tips", purpose: "Practical, actionable advice for planning and travelling.", frameworks: ["Listicle", "Hook-Story-Offer"], pace: "fast", lengthSec: [30, 60], needs: [], editing: "Numbered text, demonstrations, quick cuts, readable screen time." },
    { id: "travel-guide", num: 10, group: "Guides & tips", name: "Travel Guide", purpose: "Comprehensive destination guide including attractions, access, accommodation areas, food and practical information.", frameworks: ["5W1H", "SCQA"], pace: "moderate", lengthSec: [45, 60], needs: ["source", "access"], editing: "Chapter headings, maps, practical labels, explanatory pacing." },
    { id: "best-time-to-visit", num: 11, group: "Guides & tips", name: "Best Time to Visit", purpose: "Seasonal comparison of weather, activities, festivals, accessibility and crowd patterns.", frameworks: ["5W1H", "SCQA"], pace: "moderate", lengthSec: [45, 60], needs: ["source"], editing: "Seasonal comparisons, month labels, accurate climate caveats." },
    { id: "travel-mistakes", num: 12, group: "Guides & tips", name: "Travel Mistakes to Avoid", purpose: "Common planning or on-trip mistakes, consequences and practical prevention.", frameworks: ["PAS", "Listicle"], pace: "fast", lengthSec: [30, 60], needs: [], editing: "Problem and correction contrast, clear captions, practical advice." },
    { id: "travel-comparisons", num: 13, group: "Guides & tips", name: "Travel Comparisons", purpose: "Objective comparison of destinations, routes, hotels, transport or travel options.", frameworks: ["SCQA", "FAB"], pace: "moderate", lengthSec: [45, 60], needs: ["source"], editing: "Split screen or matched sequences using the same criteria." },
    { id: "pov-travel", num: 14, group: "Stories & experiences", name: "POV Travel Videos", purpose: "Immersive first-person travel experiences.", frameworks: ["Pixar Story Spine"], frameworkNote: "Suggested: the spec names no framework for POV.", pace: "slow", lengthSec: [30, 60], needs: [], editing: "Immersive movement, natural sound, minimal overlays." },
    { id: "travel-experience", num: 15, group: "Stories & experiences", name: "Travel Experience Videos", purpose: "Show what a traveller experiences across the full trip.", frameworks: ["BAB", "Pixar Story Spine"], pace: "slow", lengthSec: [45, 60], needs: [], editing: "Chronological sequence and emotional pacing." },
    { id: "journey-storytelling", num: 17, group: "Stories & experiences", name: "Journey-Based Storytelling", purpose: "Chronological journey from departure through destination experiences and return.", frameworks: ["Hero's Journey", "Pixar Story Spine"], pace: "moderate", lengthSec: [45, 60], needs: [], editing: "Route progression, continuity and connected travel stages." },
    { id: "emotional-inspirational", num: 18, group: "Stories & experiences", name: "Emotional and Inspirational Travel Videos", purpose: "Family bonding, spiritual fulfilment, nature, adventure and personal discovery.", frameworks: ["Hero's Journey", "BAB"], pace: "slow", lengthSec: [45, 60], needs: [], editing: "Slower cuts, ambient audio, restrained music." },
    { id: "customer-testimonials", num: 16, group: "Trust & proof", name: "Customer Testimonials", purpose: "Use genuine, authorised customer feedback and footage; never fabricate endorsements.", frameworks: ["BAB"], frameworkNote: "The spec's 'Social Proof' is not one of the 12 frameworks; BAB is used.", pace: "moderate", lengthSec: [30, 45], needs: ["consent"], editing: "Genuine customer audio, consented footage, clean cuts, accurate identification." },
    { id: "behind-the-scenes", num: 19, group: "Trust & proof", name: "Behind-the-Scenes", purpose: "Real travel planning, supplier coordination, operations and ground handling.", frameworks: ["Pixar Story Spine", "5W1H"], pace: "slow", lengthSec: [45, 60], needs: ["consent"], editing: "Documentary style, real operations, contextual captions." },
    { id: "hotel-property-review", num: 20, group: "Trust & proof", name: "Hotel and Property Reviews", purpose: "Property location, rooms, facilities, dining, surroundings and suitability; distinguish review from sponsored showcase.", frameworks: ["FAB", "5W1H"], pace: "moderate", lengthSec: [45, 60], needs: ["property", "trip"], editing: "Exterior, reception, actual room categories, facilities and location labels." },
    { id: "transport-service", num: 21, group: "Package & sales", name: "Transport and Service Explanation", purpose: "Vehicle or service features, capacity, luggage suitability, comfort and use cases.", frameworks: ["FAB"], pace: "moderate", lengthSec: [30, 45], needs: ["property"], editing: "Vehicle demonstrations, verified capacity and specification graphics." },
    { id: "travel-faqs", num: 22, group: "Guides & tips", name: "Travel FAQs", purpose: "Concise, accurate answers to common destination and package questions.", frameworks: ["5W1H"], frameworkNote: "Suggested: the spec names no framework for FAQs.", pace: "fast", lengthSec: [30, 60], needs: ["source"], editing: "Question cards, concise answers, relevant supporting footage." },
    { id: "myth-vs-reality", num: 23, group: "Guides & tips", name: "Myth vs Reality", purpose: "Compare misconceptions with verified facts and clearly identify opinions or uncertainty.", frameworks: ["PAS"], frameworkNote: "The spec's 'contrast' is not a framework; PAS is used.", pace: "fast", lengthSec: [30, 45], needs: ["source"], editing: "Clear contrast, source or evidence cues, careful wording." },
    { id: "offer-discount", num: 24, group: "Package & sales", name: "Offer and Discount Videos", purpose: "Present verified price, discount, eligibility, validity, inclusions and exclusions.", frameworks: ["AIDA", "4Ps"], pace: "fast", lengthSec: [30, 45], needs: ["offer", "trip"], editing: "Readable offer graphics, verified terms, CTA." },
    { id: "problem-solution", num: 25, group: "Package & sales", name: "Problem-Solution Videos", purpose: "Explain a genuine traveller problem and a practical service or planning solution.", frameworks: ["PAS", "BAB"], pace: "moderate", lengthSec: [30, 60], needs: [], editing: "Problem visual followed by a demonstrated practical solution." },
    { id: "urgency", num: 26, group: "Package & sales", name: "Urgency-Based Videos", purpose: "Use genuine booking deadlines, departure dates, limited inventory or verified availability only.", frameworks: ["AIDA", "4Ps"], pace: "fast", lengthSec: [30, 45], needs: ["deadline", "seats"], editing: "Verified dates and deadlines, legible information, direct CTA." },
    { id: "lead-generation", num: 27, group: "Package & sales", name: "Lead Generation Videos", purpose: "Create relevant enquiries through a clear benefit proposition and CTA.", frameworks: ["AIDA"], frameworkNote: "Suggested: the spec names no framework for lead generation.", pace: "moderate", lengthSec: [30, 45], needs: ["contact"], editing: "Benefit-led sequence, trust evidence, prominent contact CTA." },
    { id: "remarketing", num: 28, group: "Package & sales", name: "Remarketing Videos", purpose: "Address common objections and provide relevant reassurance without intrusive or unsupported personal assumptions.", frameworks: ["BAB", "AIDA"], pace: "moderate", lengthSec: [30, 45], needs: [], editing: "Objection-specific scenes, reassurance and a clear next step." }
  ];

  var GROUPS = ["Destination", "Package & sales", "Guides & tips", "Stories & experiences", "Trust & proof"];
  var AUDIENCES = ["Families", "Couples", "Senior travellers", "Pilgrims", "Students", "Corporate groups", "Travel agents", "Adventure travellers", "General travellers"];
  var OBJECTIVES = ["Awareness", "Education", "Engagement", "Trust", "Enquiry", "Conversion"];
  var PLATFORMS = ["YouTube Shorts", "Instagram Reels", "YouTube", "Facebook", "WhatsApp Status"];

  // Old videos stored an "angle" (10 values). Each maps to the closest category.
  var ANGLE_TO_CATEGORY = {
    "Discovery": "destination-introduction",
    "Spiritual": "emotional-inspirational",
    "Beach": "destination-introduction",
    "Heritage": "story-behind-destination",
    "Weekend getaway": "package-highlight",
    "Hidden places": "hidden-gems",
    "Budget": "package-highlight",
    "Food & culture": "culture-local-experiences",
    "Family": "customer-segment-package",
    "Honeymoon": "customer-segment-package"
  };
  // The angle sent to the existing engine and used for music moods: the closest old angle.
  var CATEGORY_TO_ANGLE = {
    "destination-introduction": "Discovery", "story-behind-destination": "Heritage", "culture-local-experiences": "Food & culture",
    "hidden-gems": "Hidden places", "itinerary-explanation": "Weekend getaway", "package-highlight": "Weekend getaway",
    "customer-segment-package": "Family", "fixed-departure": "Weekend getaway", "travel-tips": "Discovery",
    "travel-guide": "Discovery", "best-time-to-visit": "Discovery", "travel-mistakes": "Discovery", "travel-comparisons": "Discovery",
    "pov-travel": "Beach", "travel-experience": "Discovery", "journey-storytelling": "Discovery", "emotional-inspirational": "Spiritual",
    "customer-testimonials": "Discovery", "behind-the-scenes": "Discovery", "hotel-property-review": "Weekend getaway",
    "transport-service": "Weekend getaway", "travel-faqs": "Discovery", "myth-vs-reality": "Discovery", "offer-discount": "Budget",
    "problem-solution": "Discovery", "urgency": "Weekend getaway", "lead-generation": "Weekend getaway", "remarketing": "Discovery"
  };

  var byId = {};
  CATEGORIES.forEach(function (c) { byId[c.id] = c; });

  function category(id) { return byId[id] || null; }
  // Old video: has an angle but no category -> closest category. Unknown -> null.
  function categoryForAngle(angle) { return category(ANGLE_TO_CATEGORY[angle] || ""); }
  function angleForCategory(id) { return CATEGORY_TO_ANGLE[id] || "Discovery"; }
  function framework(id) { return FRAMEWORKS.filter(function (f) { return f.id === id; })[0] || null; }

  // Short brief line sent with the engine request (carried inside notes, see Step 1 notes).
  function briefLine(catId, audience, objective, platform) {
    var c = category(catId);
    if (!c) return "";
    var parts = ["Category id: " + c.id + ".", "Type: " + c.name + ".", "Frameworks: " + c.frameworks.join(" or ") + ".", "Pace: " + c.pace + ".", "Length: " + c.lengthSec[0] + "-" + c.lengthSec[1] + " s."];
    if (audience) parts.push("Audience: " + audience + ".");
    if (objective) parts.push("Objective: " + objective + ".");
    if (platform) parts.push("Platform: " + platform + ".");
    return parts.join(" ");
  }

  root.CONTENT_LIBRARY = {
    version: 1,
    frameworks: FRAMEWORKS, rules: RULES, categories: CATEGORIES, groups: GROUPS,
    audiences: AUDIENCES, objectives: OBJECTIVES, platforms: PLATFORMS,
    angleToCategory: ANGLE_TO_CATEGORY, categoryToAngle: CATEGORY_TO_ANGLE,
    category: category, categoryForAngle: categoryForAngle, angleForCategory: angleForCategory,
    framework: framework, briefLine: briefLine
  };
})(typeof window !== "undefined" ? window : globalThis);
