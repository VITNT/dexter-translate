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
// The family signs were filmed in landscape.
const familyVideo = (file) => cslVideo(file, { width: 848, height: 464 });

const cslWords = [
  { id: "csl-1", word: "កម្ពុជា", translation: "Cambodia", media: [image("/images/csl/កម្ពុជា.gif")] },
  { id: "csl-2", word: "ត្រូវ", translation: "Right, correct", aliases: ["right", "correct"], media: [cslVideo("right_correct.mp4"), image("/images/csl/ត្រូវ.gif")] },
  { id: "csl-3", word: "ឆ្ងាញ់", translation: "Delicious", aliases: ["tasty"], media: [cslVideo("delicious.mp4"), image("/images/csl/ឆ្ងាញ់.gif")] },
  { id: "csl-4", word: "អរគុណ", translation: "Thank you", aliases: ["thanks"], media: [cslVideo("thank_you.mp4"), image("/images/csl/អរគុណ.gif")] },
  { id: "csl-5", word: "ខុស", translation: "Wrong", aliases: ["incorrect"], media: [cslVideo("wrong.mp4"), image("/images/csl/ខុស.gif")] },
  { id: "csl-6", word: "មនុស្សថ្លង់", translation: "Deaf people", aliases: ["deaf"], media: [cslVideo("deaf_people.mp4", { width: 600 }), image("/images/csl/reference/form_aa.jpg")] },
  { id: "csl-7", word: "មនុស្សស្តាប់លឺ", translation: "Hearing people", aliases: ["hearing"], media: [cslVideo("hearing_people.mp4", { width: 460 }), image("/images/csl/reference/form_ab.jpg")] },
  { id: "csl-8", word: "ផឹកទឹក", translation: "Drink water", aliases: ["drink"], media: [cslVideo("drink_water_1.mp4"), image("/images/csl/reference/form_ac.jpg")] },
  { id: "csl-9", word: "សុំធ្វើម្តងទៀត", translation: "Please repeat", media: [image("/images/csl/reference/form_u.jpg")] },
  { id: "csl-10", word: "ត្រឹមត្រូវ", translation: "Correct", media: [image("/images/csl/reference/form_v.jpg")] },
  { id: "csl-11", word: "ចងចាំ", translation: "Remember", media: [image("/images/csl/reference/form_x.jpg")] },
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
  { id: "csl-26", word: "ទឹក", translation: "Water", aliases: [], media: [cslVideo("water.mp4")] },
  { id: "csl-27", word: "ចៅហ្វាយ", translation: "Boss", aliases: ["manager", "ថៅកែ"], media: [cslVideo("boss.mp4")] },
  { id: "csl-28", word: "ទំនាក់ទំនង", translation: "Communications", aliases: ["communication", "contact"], media: [cslVideo("communications.mp4")] },
  { id: "csl-29", word: "បទពិសោធន៍", translation: "Experience", aliases: [], media: [cslVideo("experience.mp4")] },
  { id: "csl-30", word: "ផ្ចង់អារម្មណ៍", translation: "Focus", aliases: ["concentrate", "pay attention"], media: [cslVideo("focus.mp4")] },
  { id: "csl-31", word: "យ៉ាងម៉េច", translation: "How?", aliases: ["how", "របៀប"], media: [cslVideo("how.mp4")] },
  { id: "csl-32", word: "ព័ត៌មាន", translation: "Information", aliases: ["info", "news"], media: [cslVideo("information.mp4")] },
  { id: "csl-33", word: "ចំណេះដឹង", translation: "Knowledge", aliases: [], media: [cslVideo("knowledge.mp4")] },
  { id: "csl-34", word: "ប្រជុំ", translation: "Meeting", aliases: ["កិច្ចប្រជុំ", "meet"], media: [cslVideo("meeting.mp4")] },
  { id: "csl-35", word: "រៀបចំ", translation: "Prepare", aliases: ["get ready"], media: [cslVideo("prepare.mp4")] },
  { id: "csl-36", word: "សំណួរ", translation: "Question", aliases: ["ask"], media: [cslVideo("question.mp4")] },
  { id: "csl-37", word: "បុគ្គលិក", translation: "Staff", aliases: ["employee", "worker"], media: [cslVideo("staff.mp4")] },
  { id: "csl-38", word: "ថ្ងៃទីប៉ុន្មាន", translation: "What date?", aliases: ["what date", "date"], media: [cslVideo("what_date.mp4")] },
  { id: "csl-39", word: "ថ្ងៃអ្វី", translation: "What day?", aliases: ["what day", "day"], media: [cslVideo("what_day.mp4")] },
  { id: "csl-40", word: "ម៉ោងប៉ុន្មាន", translation: "What time?", aliases: ["what time", "time"], media: [cslVideo("what_time.mp4")] },
  { id: "csl-41", word: "ពេលណា", translation: "When?", aliases: ["when", "នៅពេលណា"], media: [cslVideo("when.mp4")] },
  { id: "csl-42", word: "នៅឯណា", translation: "Where?", aliases: ["where", "នៅណា"], media: [cslVideo("where.mp4")] },
  { id: "csl-43", word: "ខែណា", translation: "Which month?", aliases: ["which month", "month"], media: [cslVideo("which_month.mp4")] },
  { id: "csl-44", word: "ឆ្នាំណា", translation: "Which year?", aliases: ["which year", "year"], media: [cslVideo("which_year.mp4")] },
  { id: "csl-45", word: "នរណា", translation: "Who?", aliases: ["who", "អ្នកណា"], media: [cslVideo("who.mp4")] },
  { id: "csl-46", word: "ហេតុអ្វី", translation: "Why?", aliases: ["why", "ហេតុអី"], media: [cslVideo("why.mp4")] },
  { id: "csl-47", word: "ការងារ", translation: "Work", aliases: ["job", "ធ្វើការ"], media: [cslVideo("work.mp4")] },
  { id: "csl-48", word: "គ្រួសារ", translation: "Family", aliases: [], media: [familyVideo("family.mp4")] },
  { id: "csl-49", word: "ឪពុក", translation: "Dad", aliases: ["father", "ប៉ា"], media: [familyVideo("dad.mp4")] },
  { id: "csl-50", word: "ម្តាយ", translation: "Mom", aliases: ["mother", "ម៉ាក់"], media: [familyVideo("mom.mp4")] },
  { id: "csl-51", word: "ឪពុកម្តាយ", translation: "Parents", aliases: ["parent"], media: [familyVideo("parents.mp4")] },
  { id: "csl-52", word: "កូន", translation: "Child", aliases: ["kid", "children"], media: [familyVideo("child.mp4")] },
  { id: "csl-53", word: "កូនប្រុស", translation: "Son", aliases: [], media: [familyVideo("son.mp4")] },
  { id: "csl-54", word: "ទារក", translation: "Baby", aliases: ["infant", "កូនង៉ែត"], media: [familyVideo("baby.mp4")] },
  { id: "csl-55", word: "បងប្អូន", translation: "Siblings", aliases: ["brother", "sister", "sibling"], media: [familyVideo("siblings.mp4")] },
  { id: "csl-56", word: "ប្តី", translation: "Husband", aliases: [], media: [familyVideo("husband.mp4")] },
  { id: "csl-57", word: "ប្រពន្ធ", translation: "Wife", aliases: ["ភរិយា"], media: [familyVideo("wife.mp4")] },
  { id: "csl-58", word: "ភ្ជាប់ពាក្យ", translation: "Engaged", aliases: ["engage", "engagement"], media: [familyVideo("engage.mp4")] },
  { id: "csl-59", word: "រៀបការ", translation: "Married", aliases: ["marry", "wedding", "រៀបអាពាហ៍ពិពាហ៍"], media: [familyVideo("married.mp4")] },
  { id: "csl-60", word: "លែងលះ", translation: "Divorce", aliases: ["divorced"], media: [familyVideo("divorce.mp4")] },
  { id: "csl-61", word: "មានផ្ទៃពោះ", translation: "Pregnant", aliases: ["pregnancy", "ពពោះ"], media: [familyVideo("pregnant.mp4")] },
  { id: "csl-62", word: "បង្រៀន", translation: "Teach", aliases: ["teaching"], media: [cslVideo("teach.mp4")] },
  { id: "csl-63", word: "រៀន", translation: "Learn", aliases: ["learning"], media: [cslVideo("learn.mp4")] },
  { id: "csl-64", word: "សិក្សា", translation: "Study", aliases: ["studying"], media: [cslVideo("study.mp4")] },
  { id: "csl-65", word: "បន្ទប់រៀន", translation: "Classroom", aliases: ["class"], media: [cslVideo("classroom.mp4")] },
  { id: "csl-66", word: "ភាសា", translation: "Language", aliases: [], media: [cslVideo("language.mp4")] },
  { id: "csl-67", word: "គ្រូបង្រៀន", translation: "Teacher", aliases: ["គ្រូ"], media: [cslVideo("teacher.mp4")] },
  { id: "csl-68", word: "សិស្ស", translation: "Student", aliases: ["pupil"], media: [cslVideo("student.mp4")] },
  { id: "csl-69", word: "មិនចង់", translation: "Don't want", aliases: ["do not want"], media: [cslVideo("dont_want.mp4")] },
  { id: "csl-70", word: "មិនចូលចិត្ត", translation: "Don't like", aliases: ["do not like", "dislike"], media: [cslVideo("dont_like.mp4")] },
  { id: "csl-71", word: "ចាស់", translation: "Old", aliases: ["elderly"], media: [cslVideo("old.mp4")] },
  { id: "csl-72", word: "សមាជិក", translation: "Family member", aliases: ["member", "សមាជិកគ្រួសារ"], media: [cslVideo("family_member.mp4")] },
  { id: "csl-73", word: "ញាតិសន្តាន", translation: "Relatives", aliases: ["relative", "សាច់ញាតិ"], media: [cslVideo("relatives.mp4")] },
  { id: "csl-74", word: "មនុស្សប្រុស", translation: "Man", aliases: ["male", "men"], media: [cslVideo("man.mp4")] },
  { id: "csl-75", word: "ស្ត្រី", translation: "Woman", aliases: ["female", "women", "មនុស្សស្រី"], media: [cslVideo("woman.mp4")] },
  { id: "csl-76", word: "កូនភ្លោះ", translation: "Twin", aliases: ["twins"], media: [cslVideo("twin.mp4")] },
  { id: "csl-77", word: "ចៅប្រុស", translation: "Grandson", aliases: ["grandchild"], media: [cslVideo("grandson.mp4")] },
  { id: "csl-78", word: "ចៅស្រី", translation: "Granddaughter", aliases: ["grandchild"], media: [cslVideo("granddaughter.mp4")] },
  { id: "csl-79", word: "អ៊ុំប្រុស", translation: "Uncle (older)", aliases: ["uncle", "older uncle", "អ៊ំប្រុស"], media: [cslVideo("uncle_older.mp4")] },
  { id: "csl-80", word: "ពូ", translation: "Uncle (younger)", aliases: ["uncle", "younger uncle"], media: [cslVideo("uncle_younger.mp4")] },
  { id: "csl-81", word: "មីង", translation: "Aunt (younger)", aliases: ["aunt", "younger aunt"], media: [cslVideo("aunt_younger.mp4")] },
  { id: "csl-82", word: "បងប្អូនជីដូនមួយ", translation: "Cousin", aliases: ["cousins"], media: [cslVideo("cousin.mp4")] },
  { id: "csl-83", word: "ក្មួយស្រី", translation: "Niece", aliases: [], media: [cslVideo("niece.mp4")] },
  { id: "csl-84", word: "ក្មួយប្រុស", translation: "Nephew", aliases: [], media: [cslVideo("nephew.mp4")] },
  { id: "csl-85", word: "យាយ", translation: "Grandmother", aliases: ["grandma", "ជីដូន"], media: [cslVideo("grandmother.mp4")] },
  { id: "csl-86", word: "តា", translation: "Grandfather", aliases: ["grandpa", "ជីតា"], media: [cslVideo("grandfather.mp4")] }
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
