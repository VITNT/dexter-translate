const image = (src) => ({ type: "image", src });
const video = (src, { width, height, signer }) => ({ type: "video", src, width, height, signer });
const aslVideo = (file) => video(`/videos/asl/${file}`, { width: 320, height: 240 });

const aslAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((word) => ({
  id: `asl-letter-${word.toLowerCase()}`,
  word,
  translation: `Letter ${word}`,
  category: "Alphabet",
  aliases: ["fingerspelling", "letter", `letter ${word}`],
  media: [image(`/images/asl/${word.toLowerCase()}.${["J", "Z"].includes(word) ? "gif" : "png"}`)]
}));

const aslWords = [
  { id: "asl-about", word: "About", category: "Common words", aliases: ["regarding", "concerning"], media: [aslVideo("about.webm")] },
  { id: "asl-book", word: "Book", category: "Common words", aliases: ["books", "read"], media: [aslVideo("book.webm")] },
  { id: "asl-hello", word: "Hello", category: "Greetings", aliases: ["hi", "greeting"], media: [aslVideo("hello.webm")] }
];

// CSL sign videos live in the "dexter" Cloudflare R2 bucket under signs/csl/.
// Switch this to https://media.visott.com/signs/csl once that domain's DNS resolves.
const CSL_MEDIA_BASE_URL = "https://pub-73fbcf005cdd455c8aacb9fae028092a.r2.dev/signs/csl";
const cslVideo = (file, { width = 720, height = 1280, signer } = {}) =>
  video(`${CSL_MEDIA_BASE_URL}/${file}`, { width, height, signer });

const cslWords = [
  { id: "csl-1", word: "កម្ពុជា", media: [image("/images/csl/កម្ពុជា.gif")] },
  { id: "csl-2", word: "ត្រូវ", translation: "Right, correct", aliases: ["right", "correct"], media: [cslVideo("right_correct.mp4"), image("/images/csl/ត្រូវ.gif")] },
  { id: "csl-3", word: "ឆ្ងាញ់", translation: "Delicious", aliases: ["tasty"], media: [cslVideo("delicious.mp4"), image("/images/csl/ឆ្ងាញ់.gif")] },
  { id: "csl-4", word: "អរគុណ", translation: "Thank you", aliases: ["thanks"], media: [cslVideo("thank_you.mp4"), image("/images/csl/អរគុណ.gif")] },
  { id: "csl-5", word: "ខុស", translation: "Wrong", aliases: ["incorrect"], media: [cslVideo("wrong.mp4"), image("/images/csl/ខុស.gif")] },
  { id: "csl-6", word: "មនុស្សថ្លង់", translation: "Deaf people", aliases: ["deaf"], media: [cslVideo("deaf_people.mp4", { width: 600 }), image("/images/csl/reference/form_aa.jpg")] },
  { id: "csl-7", word: "មនុស្សស្តាប់លឺ", translation: "Hearing people", aliases: ["hearing"], media: [cslVideo("hearing_people.mp4", { width: 460 }), image("/images/csl/reference/form_ab.jpg")] },
  { id: "csl-8", word: "ផឹកទឹក", translation: "Drink water", aliases: ["drink"], media: [cslVideo("drink_water_1.mp4"), image("/images/csl/reference/form_ac.jpg")] },
  { id: "csl-9", word: "សុំធ្វើម្តងទៀត", media: [image("/images/csl/reference/form_u.jpg")] },
  { id: "csl-10", word: "ត្រឹមត្រូវ", media: [image("/images/csl/reference/form_v.jpg")] },
  { id: "csl-11", word: "ចងចាំ", media: [image("/images/csl/reference/form_x.jpg")] },
  { id: "csl-12", word: "អាយុ", translation: "Age", aliases: ["how old"], media: [cslVideo("age.mp4", { width: 504 })] },
  { id: "csl-13", word: "ទះដៃ", translation: "Clap hands", aliases: ["clap", "applause"], media: [cslVideo("clap_hands.mp4")] },
  { id: "csl-14", word: "អបអរសាទរ", translation: "Congratulations", aliases: ["congrats"], media: [cslVideo("congratulations.mp4")] },
  { id: "csl-15", word: "មិនយល់", translation: "Don't understand", aliases: ["do not understand"], media: [cslVideo("dont_understand.mp4")] },
  { id: "csl-16", word: "មកពី", translation: "From", aliases: ["where from"], media: [cslVideo("from.mp4")] },
  { id: "csl-17", word: "ជម្រាបសួរ", translation: "Hello (formal)", aliases: ["hello", "greeting"], media: [cslVideo("hello_formal.mp4", { width: 636 })] },
  { id: "csl-18", word: "សុខសប្បាយទេ", translation: "How are you?", aliases: ["how are you"], media: [cslVideo("how_are_you.mp4")] },
  { id: "csl-19", word: "ឈ្មោះ", translation: "Name", aliases: ["what is your name"], media: [cslVideo("name.mp4", { width: 676 })] },
  { id: "csl-20", word: "ល្អ", translation: "Nice", aliases: ["good"], media: [cslVideo("nice.mp4")] },
  { id: "csl-21", word: "មិនអីទេ", translation: "No problem", aliases: ["គ្មានបញ្ហា", "it's okay"], media: [cslVideo("no_problem.mp4")] },
  { id: "csl-22", word: "រំលឹក", translation: "Review", aliases: ["revise"], media: [cslVideo("review.mp4")] },
  { id: "csl-23", word: "សញ្ញា", translation: "Sign", aliases: ["ភាសាសញ្ញា", "sign language"], media: [cslVideo("sign.mp4")] },
  { id: "csl-24", word: "បង្គន់", translation: "Toilet", aliases: ["bathroom", "restroom"], media: [cslVideo("toilet.mp4")] },
  { id: "csl-25", word: "យល់", translation: "Understand", aliases: ["understood"], media: [cslVideo("understand.mp4")] },
  { id: "csl-26", word: "ទឹក", translation: "Water", aliases: [], media: [cslVideo("water.mp4")] }
].map((entry) => ({
  category: "CSL",
  aliases: [],
  ...entry
}));

export const featuredCslSigns = new Set(["csl-4", "csl-17", "csl-18"]);

export const signDictionary = {
  asl: [...aslAlphabet, ...aslWords],
  csl: cslWords
};
