/**
 * Service catalogue. Each entry generates its own page at /treatments/[slug].
 *
 * Names and summaries come from the approved design. The steps, "how it feels"
 * lines and questions for every service except Infrared Sauna are starter copy:
 * the client should review them, and every health statement, before launch.
 * Session length and price stay null until the client confirms them.
 */

export type Group = "therapy" | "assessment" | "aesthetics";
export type Pillar = "Recovery" | "Wellness" | "Longevity" | "Aesthetics";

export type Service = {
  slug: string;
  group: Group;
  /** Small label above the name. */
  pillar: Pillar;
  name: string;
  /** One or two lines used on cards and under the page heading. */
  summary: string;
  /** Photo slot: what the picture should show, and the colour of the light until it arrives. */
  photo: { caption: string; tone: "warm" | "cool" };
  /** Leave null until the client confirms. */
  duration: string | null;
  price: string | null;
  /**
   * Cliniko booking link for this one appointment type, so choosing it on the
   * booking page opens its calendar directly. Without it the booking page
   * shows the clinic's general Cliniko booking link.
   */
  clinikoUrl?: string;
  /** What to expect, in order. */
  steps: string[];
  feel: { title: string; text: string };
  goodToKnow: string;
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
};

const membershipFaq = {
  q: "Is it included in a membership?",
  a: "What each membership includes is still being confirmed. We will publish the details before we open.",
};
const bringFaq = {
  q: "What should I bring?",
  a: "Swimwear and a bottle of water. We will confirm what is provided on site before we open.",
};
const heatColdCaution =
  "If you are pregnant, or have a heart or blood pressure condition, please speak to a healthcare professional before you book.";

export const services: Service[] = [
  {
    slug: "infrared-sauna",
    group: "therapy",
    pillar: "Recovery",
    name: "Infrared Sauna",
    summary: "Experience restorative infrared heat designed to encourage relaxation, ease muscular tension and support recovery.",
    photo: { caption: "infrared sauna", tone: "warm" },
    duration: null,
    price: null,
    steps: [
      "Arrive a few minutes early to change and settle in.",
      "Take your time in the infrared heat, at your own pace.",
      "Step out whenever you need to, and drink plenty of water.",
      "Add a cold plunge afterwards to turn it into a contrast session.",
    ],
    feel: { title: "Warm, quiet and unhurried.", text: "Low light, steady heat and time that is only yours." },
    goodToKnow: heatColdCaution,
    faqs: [
      {
        q: "Can I combine it with the cold plunge?",
        a: "Yes. Contrast Therapy pairs infrared heat with cold-water immersion in one session.",
      },
      bringFaq,
      membershipFaq,
    ],
    metaTitle: "Infrared Sauna",
    metaDescription:
      "Infrared sauna sessions at The Longevity Room, Rossington Hall. Restorative infrared heat designed to encourage relaxation, ease muscular tension and support recovery.",
  },
  {
    slug: "cold-plunge",
    group: "therapy",
    pillar: "Recovery",
    name: "Cold Plunge",
    summary: "An invigorating cold-water experience supporting post-exercise recovery, alertness and revitalisation.",
    photo: { caption: "cold plunge", tone: "cool" },
    duration: null,
    price: null,
    steps: [
      "Arrive a few minutes early to change and settle in.",
      "Step in slowly and let your breathing settle.",
      "Stay for as long as feels right, and step out whenever you need to.",
      "Warm up gradually afterwards, at your own pace.",
    ],
    feel: { title: "Cold, clear and brief.", text: "A short immersion, with as much time as you need to warm up after." },
    goodToKnow: heatColdCaution,
    faqs: [
      {
        q: "I have never done cold water before. Is that OK?",
        a: "Yes. Start with a short time in the water and build up over later visits.",
      },
      {
        q: "Can I combine it with the infrared sauna?",
        a: "Yes. Contrast Therapy pairs infrared heat with cold-water immersion in one session.",
      },
      membershipFaq,
    ],
    metaTitle: "Cold Plunge",
    metaDescription:
      "Cold plunge sessions at The Longevity Room, Rossington Hall. An invigorating cold-water experience supporting post-exercise recovery, alertness and revitalisation.",
  },
  {
    slug: "contrast-therapy",
    group: "therapy",
    pillar: "Recovery",
    name: "Contrast Therapy",
    summary: "A combination of infrared heat and cold-water immersion, designed to support recovery and restore a sense of balance.",
    photo: { caption: "sauna and plunge", tone: "warm" },
    duration: null,
    price: null,
    steps: [
      "Arrive a few minutes early to change and settle in.",
      "Start in the infrared heat.",
      "Move to the cold plunge for a short immersion.",
      "Rest, then repeat the two at your own pace.",
    ],
    feel: { title: "Heat, then cold, then calm.", text: "Two opposites in one session, with rest in between." },
    goodToKnow: heatColdCaution,
    faqs: [
      {
        q: "Which comes first, heat or cold?",
        a: "Sessions start in the infrared heat and move to the cold plunge. You can repeat the two at your own pace.",
      },
      bringFaq,
      membershipFaq,
    ],
    metaTitle: "Contrast Therapy: Infrared Sauna and Cold Plunge",
    metaDescription:
      "Contrast therapy at The Longevity Room, Rossington Hall: infrared heat and cold-water immersion in one session, designed to support recovery and restore a sense of balance.",
  },
  {
    slug: "lymphatic-body-roller",
    group: "therapy",
    pillar: "Recovery",
    name: "Lymphatic Body Roller Therapy",
    summary:
      "A rhythmic full-body massage using rotating wooden rollers, designed to ease muscular tension, stimulate local circulation and promote relaxation.",
    photo: { caption: "body roller", tone: "warm" },
    duration: null,
    price: null,
    steps: [
      "Arrive a few minutes early to settle in.",
      "We set up the roller and show you how to position yourself.",
      "Work through each area of the body in turn, at a pressure that suits you.",
      "Take a few minutes to rest and drink some water afterwards.",
    ],
    feel: { title: "Rhythmic, firm and steady.", text: "Rotating wooden rollers working along the body, one area at a time." },
    goodToKnow:
      "If you are pregnant, or have a circulatory or skin condition, please speak to a healthcare professional before you book.",
    faqs: [
      {
        q: "Can I book it with other therapies?",
        a: "Yes. It pairs well with the infrared sauna and the cold plunge.",
      },
      membershipFaq,
    ],
    metaTitle: "Lymphatic Body Roller Therapy",
    metaDescription:
      "Lymphatic body roller therapy at The Longevity Room, Rossington Hall. A rhythmic full-body massage using rotating wooden rollers to ease muscular tension and promote relaxation.",
  },
  {
    slug: "hydrogen-inhalation",
    group: "therapy",
    pillar: "Wellness",
    name: "Hydrogen Inhalation Therapy",
    summary:
      "An innovative wellness experience using molecular hydrogen, an emerging area of research in oxidative stress and cellular health.",
    photo: { caption: "hydrogen therapy", tone: "cool" },
    duration: null,
    price: null,
    steps: [
      "Arrive a few minutes early to settle in.",
      "Take a seat and we will set up the equipment for you.",
      "Breathe normally and rest for the length of the session.",
      "Carry on with your day afterwards.",
    ],
    feel: { title: "Still, seated and quiet.", text: "Time to sit and breathe, with nothing else asked of you." },
    goodToKnow:
      "Hydrogen inhalation is a wellness experience, not a medical treatment. If you have a heart or lung condition, please speak to a healthcare professional before you book.",
    faqs: [
      {
        q: "Is there evidence behind it?",
        a: "Molecular hydrogen is an emerging area of research in oxidative stress and cellular health. We offer it as a wellness experience, not as a treatment for any condition.",
      },
      membershipFaq,
    ],
    metaTitle: "Hydrogen Inhalation Therapy",
    metaDescription:
      "Hydrogen inhalation therapy at The Longevity Room, Rossington Hall. A wellness experience using molecular hydrogen, an emerging area of research in oxidative stress and cellular health.",
  },
  {
    slug: "body-composition-scan",
    group: "assessment",
    pillar: "Longevity",
    name: "Advanced Body Composition Scan",
    summary:
      "Go beyond the scales with detailed insights into muscle mass, body fat, visceral fat and selected cardiovascular indicators.",
    photo: { caption: "assessment", tone: "cool" },
    duration: null,
    price: null,
    steps: [
      "Arrive a few minutes early to settle in.",
      "We take your measurements with the scanner.",
      "We talk you through your results: muscle mass, body fat, visceral fat and selected cardiovascular indicators.",
      "Repeat the scan over time to see what is changing.",
    ],
    feel: { title: "Clear, measured and private.", text: "Your numbers explained in plain language, with time for questions." },
    goodToKnow: "This assessment gives wellness insights. It is not a medical diagnosis.",
    faqs: [
      {
        q: "How often should I repeat it?",
        a: "That depends on your goals. Repeating the scan lets you track meaningful changes over time.",
      },
      membershipFaq,
    ],
    metaTitle: "Advanced Body Composition Scan",
    metaDescription:
      "Advanced body composition scan at The Longevity Room, Rossington Hall. Detailed insights into muscle mass, body fat, visceral fat and selected cardiovascular indicators.",
  },
  {
    slug: "vo2-max",
    group: "assessment",
    pillar: "Longevity",
    name: "VO₂ Max Measurement",
    summary:
      "Understand your aerobic fitness through VO₂ max, one of the strongest established predictors of long-term health and mortality risk.",
    photo: { caption: "assessment", tone: "cool" },
    duration: null,
    price: null,
    steps: [
      "Arrive in clothing and trainers you can exercise in.",
      "We fit the equipment and explain the test.",
      "Exercise at a gradually increasing effort while we measure your breathing.",
      "We go through your result and what it means.",
    ],
    feel: { title: "Hard work, briefly.", text: "A short, guided effort that ends with a number you can track." },
    goodToKnow:
      "This is an exercise test. If you are pregnant, or have a heart, lung or blood pressure condition, please speak to a healthcare professional before you book.",
    faqs: [
      {
        q: "Do I need to be fit to take the test?",
        a: "No. The test measures where you are today, whatever your starting point.",
      },
      {
        q: "What should I wear?",
        a: "Clothing and trainers you can exercise in.",
      },
      membershipFaq,
    ],
    metaTitle: "VO₂ Max Measurement",
    metaDescription:
      "VO₂ max measurement at The Longevity Room, Rossington Hall. Understand your aerobic fitness, one of the strongest established predictors of long-term health.",
  },
  {
    slug: "vald-strength-testing",
    group: "assessment",
    pillar: "Longevity",
    name: "VALD Strength Testing",
    summary:
      "Measure your physical strength and function using advanced assessment technology, helping you understand key indicators of healthy ageing.",
    photo: { caption: "assessment", tone: "cool" },
    duration: null,
    price: null,
    steps: [
      "Arrive in clothing you can move in.",
      "We explain each test before you start.",
      "Complete a short series of strength and movement tests.",
      "We go through your results and what they show.",
    ],
    feel: { title: "Short efforts, clear numbers.", text: "A handful of tests, each explained before you begin." },
    goodToKnow: "Tell us about any injury before your test so we can adapt it.",
    faqs: [
      {
        q: "What does it measure?",
        a: "Physical strength and function, using VALD assessment technology, to help you understand key indicators of healthy ageing.",
      },
      membershipFaq,
    ],
    metaTitle: "VALD Strength Testing",
    metaDescription:
      "VALD strength testing at The Longevity Room, Rossington Hall. Measure your physical strength and function and understand key indicators of healthy ageing.",
  },
  {
    slug: "hrv-breathwork",
    group: "assessment",
    pillar: "Longevity",
    name: "HRV & Breathwork",
    summary:
      "Gain insights into your body’s stress and recovery patterns through heart rate variability monitoring and structured breathing techniques.",
    photo: { caption: "assessment", tone: "cool" },
    duration: null,
    price: null,
    steps: [
      "Arrive a few minutes early to settle in.",
      "We measure your heart rate variability at rest.",
      "We guide you through structured breathing techniques.",
      "Take the techniques away to practise between visits.",
    ],
    feel: { title: "Slow, steady and calm.", text: "Quiet time to breathe, with your own data in front of you." },
    goodToKnow: "Heart rate variability is a wellness measure. It is not a medical diagnosis.",
    faqs: [
      {
        q: "What is heart rate variability?",
        a: "The small variation in time between heartbeats. It gives insight into your body’s stress and recovery patterns.",
      },
      membershipFaq,
    ],
    metaTitle: "HRV & Breathwork",
    metaDescription:
      "HRV and breathwork at The Longevity Room, Rossington Hall. Insights into your stress and recovery patterns through heart rate variability monitoring and structured breathing.",
  },
  {
    slug: "advanced-aesthetics",
    group: "aesthetics",
    pillar: "Aesthetics",
    name: "Advanced Aesthetics",
    summary: "Personalised aesthetic treatments focused on subtle, natural-looking results and confidence at every age.",
    photo: { caption: "aesthetics clinic", tone: "warm" },
    duration: null,
    price: null,
    steps: [
      "Start with a consultation with our nurse prescriber.",
      "Talk through what you would like and what is suitable for you.",
      "Agree a personalised treatment plan.",
      "Have your treatment, with aftercare advice to take home.",
    ],
    feel: { title: "Subtle, natural and personal.", text: "Treatments planned around you, with nothing overdone." },
    goodToKnow: "Every treatment starts with a consultation. Suitability is assessed by our nurse prescriber.",
    faqs: [
      {
        q: "Who carries out the treatments?",
        a: "An experienced nurse prescriber, with over 15 years of experience.",
      },
      {
        q: "Which treatments are available?",
        a: "The full treatment list will be published before we open.",
      },
    ],
    metaTitle: "Advanced Aesthetics",
    metaDescription:
      "Nurse-led advanced aesthetics at The Longevity Room, Rossington Hall. Personalised treatments focused on subtle, natural-looking results and confidence at every age.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const byGroup = (g: Group) => services.filter((s) => s.group === g);
/** "Discover treatment" for therapies and aesthetics, "Discover assessment" for assessments. */
export const kindOf = (s: Service) => (s.group === "assessment" ? "assessment" : "treatment");
