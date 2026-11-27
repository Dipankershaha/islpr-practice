/* Content for the ISLPR Practice Hub — taken from Dipanker's own ISLPR preparation files */

const SPEAKING = [
  { set: "Set 1 · Immediate situation and warm-up", qs: [
    "How did you travel to the examination venue today?",
    "Did you come alone, or did someone accompany you?",
    "How long did it take you to reach the examination centre?",
    "Have you visited this area before?",
    "How are you feeling about your examination today?"] },
  { set: "Set 2 · Personal background and life in Australia", qs: [
    "Could you tell me about your hometown in Bangladesh?",
    "What do you miss most about living in Bangladesh?",
    "Why did you decide to move to Australia?",
    "What has been your experience of living in Sydney?",
    "What differences have you noticed between life in Bangladesh and Australia?"] },
  { set: "Set 3 · Educational background and career change", qs: [
    "Why did you choose Computer Science and Engineering for your undergraduate studies?",
    "What motivated you to pursue a Master's degree in Information Systems Management?",
    "Why did you decide to study a Master of Teaching after completing your IT qualifications?",
    "How has your background in Computer Science helped develop your mathematical and analytical skills?",
    "What motivated you to choose Mathematics as your secondary teaching subject?",
    "What have been the most valuable things you have learned during your Master of Teaching course?"] },
  { set: "Set 4 · Master of Teaching and professional experience", qs: [
    "Could you describe your Master of Teaching (Secondary) course at your university?",
    "What teaching methods have you learned during your course?",
    "Have you completed any school teaching placements? Could you describe your experience?",
    "What responsibilities do pre-service teachers have during a school placement?",
    "What challenges do you anticipate during your teaching placement?",
    "How has your teacher education course prepared you for working in an Australian secondary school?"] },
  { set: "Set 5 · Secondary mathematics teaching practice", qs: [
    "How would you explain algebra to Year 7 students who have never studied it before?",
    "How would you teach fractions and percentages using real-life examples?",
    "What strategies would you use to explain a difficult mathematical formula?",
    "How would you make Mathematics interesting for students who believe it is a difficult subject?",
    "How can technology and digital tools improve Mathematics teaching?",
    "How would you teach students to solve mathematical word problems?",
    "How would you assess students' understanding of a mathematical concept?",
    "How can you connect Mathematics with everyday situations such as shopping, budgeting and measurements?"] },
  { set: "Set 6 · Classroom management and practical scenarios", qs: [
    "What would you do if a student repeatedly disrupted your Mathematics lesson?",
    "How would you respond if a student refused to attempt a mathematical problem?",
    "What would you do if a student became frustrated after making repeated mistakes?",
    "How would you manage a classroom where some students understand mathematical concepts quickly while others need more support?",
    "What would you do if a student challenged your explanation of a mathematical formula?",
    "How would you respond if a parent complained about their child's poor Mathematics results?",
    "What would you do if students were using mobile phones during your lesson without permission?"] },
  { set: "Set 7 · Teaching strategies and student development", qs: [
    "Why do some students develop anxiety towards Mathematics?",
    "How would you build confidence among students who struggle with numerical concepts?",
    "How would you differentiate a Mathematics lesson for students with different abilities?",
    "Why is problem-based learning important in Mathematics education?",
    "How can teachers encourage students to explain their mathematical reasoning rather than simply memorising formulas?",
    "How would you support students from culturally and linguistically diverse backgrounds?"] },
  { set: "Set 8 · Bangladesh and Australia", qs: [
    "What are the main differences between the education systems in Bangladesh and Australia?",
    "How does Mathematics teaching in Australia differ from your own experience of studying in Bangladesh?",
    "What differences have you noticed in classroom participation and teacher-student relationships?",
    "Which teaching practices from Bangladesh could be useful in Australian secondary schools?"] },
  { set: "Set 9 · Australian education and professional responsibilities", qs: [
    "What do you understand about the Australian Curriculum for Mathematics?",
    "Why is inclusive education important in Australian secondary schools?",
    "How would you use digital technology responsibly in a Mathematics classroom?",
    "What are a teacher's responsibilities regarding student wellbeing and child protection?",
    "Why is collaboration with parents and other teachers important for student progress?"] },
  { set: "Set 10 · Professional goals and teacher registration", qs: [
    "Why do you want to become a registered Secondary Mathematics Teacher in Australia?",
    "How has your Computer Science background prepared you for teaching Mathematics?",
    "What challenges do you anticipate when transitioning from hospitality into secondary teaching?",
    "How will you balance completing your Master of Teaching with your current employment?",
    "What professional skills would you like to develop before completing your teaching degree?",
    "Where do you see yourself professionally in the next five years?"] }
];

const READING = [
  { title: "Reading 1 · Meditation apps in schools", url: "https://www.abc.net.au/news/2019-09-29/apps-helping-children-impacted-by-trauma/11426328", note: "Read the first two passages only.",
    qa: [
    ["What is the purpose of using meditation apps in schools?", "Schools use meditation apps to stop bad behaviour and give children who have had trauma hope for a good future."],
    ["How many times have public schools in the Northern Territory been locked down due to student behaviour this year?", "Public schools in the Northern Territory closed 16 times this year because of student behaviour."],
    ["What is the name of the app being trialled at St Joseph's Catholic College in Katherine?", "The app is called Smiling Mind."],
    ["Who developed the Smiling Mind app?", "Psychologists made the Smiling Mind app."],
    ["What activities do teachers use the Smiling Mind app for at St Joseph's?", "Teachers use it to calm students down after lunch, recess, or other busy activities."],
    ["What are the benefits of teaching students mindfulness and emotional regulation?", "It helps students calm their bodies and manage their feelings better."],
    ["Why are apps like Smiling Mind particularly helpful for children with complex needs?", "They teach ways to control emotions and stay calm."],
    ["How many times were public schools in the NT locked down last year due to student behaviour?", "31 times last year."],
    ["What kind of support do teachers and families request from Dr Addie Wootten's organisation?", "They ask her group for more support."],
    ["What additional app is being trialled in schools in the ACT, New South Wales, and New Zealand?", "An app from the Australian Childhood Trauma Group."],
    ["What kind of data do students report in the app trialled by the Australian Childhood Trauma Group?", "Students write about their feelings, sleep, and eating every morning."],
    ["What are the goals of the app from the Australian Childhood Trauma Group?", "To check if students are ready to learn each day and find out what is stopping them."],
    ["How can the reports from the app help school welfare teams?", "Staff can talk to students early, before problems happen, or contact parents if needed."],
    ["What does Gregory Nicolau believe needs to change in dealing with students who show challenging behaviour?", "We should stop blaming and shaming children with difficult behaviour, and stop using old, unhelpful methods."],
    ["How can understanding student emotions and readiness for learning prevent disruptive behaviour?", "Understanding how students feel and whether they are ready to learn can stop bad behaviour before it starts."]
  ]},
  { title: "Reading 2 · Back-to-school costs", url: "https://www.abc.net.au/news/2023-01-10/help-for-parents-struggling-with-back-to-school-costs/101840342", note: "",
    qa: [
    ["What is Courtney Jarvis struggling with as the back-to-school shopping season begins?", "The high cost of back-to-school items like shirts, shorts, and hats, right after Christmas and New Year."],
    ["What additional challenges does Courtney Jarvis face with her son Silvester starting preschool?", "Silvester has muscular dystrophy, which is expensive to manage."],
    ["What is the School Savvy program, and who runs it?", "It helps parents buy cheap uniforms and school supplies. It is run by Centacare NQ."],
    ["How many families did the School Savvy program help last year?", "2,500 families."],
    ["In which regions is the School Savvy program expanding this year?", "The Burdekin, Mount Isa, and Cloncurry regions."],
    ["How does the School Savvy program help parents like Maria Tracey?", "It helps them spend less money on new school items."],
    ["Why did Maria Tracey find the program particularly helpful?", "It saved her a couple of hundred dollars, which matters with the high cost of living."],
    ["What did Alison Schutt and her husband Jan start in 2020, and why?", "Stationery Aid, to reuse leftover exercise books and stationery from their children's school supplies."],
    ["What inspired Alison Schutt to start Stationery Aid?", "Her children brought home leftover books and stationery that no group would take."],
    ["What does Stationery Aid do with leftover exercise books and stationery?", "It collects them, removes old pages and names, and fixes the covers so they look new."],
    ["Why did they decide to focus on helping students in Australia rather than sending items overseas?", "There is a huge need for this help in their own community."],
    ["How many Queensland students does Stationery Aid estimate need assistance?", "About 1 percent of Queensland students need some help to start the school year."],
    ["What process does Stationery Aid follow to ensure used books look new?", "They remove old pages and names and fix the covers."],
    ["What additional items do sewing groups contribute?", "Fabric pencil cases and library bags."],
    ["Why did Centacare notice an increased demand for discounted school supplies this year?", "The high cost of living is putting pressure on families."]
  ]},
  { title: "Reading 3 · Gooburrum school forest", url: "https://www.abc.net.au/news/2023-08-05/gooburrum-primary-students-restoring-school-forest/102682362", note: "",
    qa: [
    ["Where is Gooburrum Primary School located, and what unique feature does it have?", "On the outskirts of Bundaberg, 400 km north of Brisbane. It has a special pine forest."],
    ["How old is the pine forest, and how large is it?", "70 years old and 2 hectares."],
    ["What activities do students engage in within the forest?", "They play, have lessons, explore, and do science activities."],
    ["How did the students and school community react to the loss of 400 trees due to drought?", "Many students and staff were sad."],
    ["What role do students play in the regeneration of the forest?", "They plant and look after hundreds of new trees."],
    ["What is the significance of the copper tags that students attach to their trees?", "Each tag has the student's name. Every year students photograph their tree to see how much it, and they, have grown."],
    ["How does the forest benefit the students' emotional wellbeing?", "It is calm and relaxing and helps students feel happier (Sebastian Walz and Mechalle Kimber)."],
    ["What natural features and wildlife are found in the forest?", "Birds, lizards and insects. Students watch clouds and birds, find lizards, dig holes and play in the mud."],
    ["What changes were made during replanting, and what is the focus?", "Native trees replaced pines, to attract bush food, birds and small insects."],
    ["How does Costa Georgiadis describe the therapeutic benefits of nature and fractals?", "Looking at repeating patterns is very calming, like classical music; it makes people feel relaxed and at home."],
    ["What symbolic gesture does the school perform when students leave Year 6?", "They show photos of how the student and their tree have grown, and everyone forms a guard of honour."],
    ["Why did the school replant with native trees instead of pines?", "To help local plants and animals and make the forest stronger and healthier."],
    ["How does Mechalle Kimber describe the importance of outdoor learning?", "Not all children learn well in a normal classroom; the forest gives them another good place to learn."]
  ]},
  { title: "Reading 4 · Yoghurt in space", url: "https://www.theguardian.com/education/2021/dec/21/exhilarating-experiment-australian-students-send-bacteria-into-space-to-brew-yoghurt", note: "",
    qa: [
    ["What are Australian high school students sending into space?", "Bacteria, to make yoghurt."],
    ["Which university is collaborating with the students?", "Swinburne University of Technology."],
    ["How many students across Victoria are participating?", "40 students."],
    ["To where will the yoghurt cultures be delivered?", "The International Space Station (ISS)."],
    ["What rocket will be used?", "A SpaceX Falcon 9."],
    ["When is the rocket scheduled to launch?", "5:06 am US time on Tuesday, which is just after 9 pm in Australia."],
    ["From where will the rocket launch?", "The Kennedy Space Center in Florida."],
    ["Which high school in Melbourne has a team on this project?", "Haileybury, an independent high school."],
    ["What is the main focus of the students' experiment?", "How low gravity affects bacteria, and the best way for astronauts to make their own yoghurt."],
    ["How many vials will be sent to the ISS?", "36 vials."],
    ["What do the vials contain?", "Frozen milk and 'good' bacteria used to make yoghurt."],
    ["What types of milk are being used?", "Full cream cow's milk and soy milk."],
    ["How long will the yoghurt be fermented?", "24, 48, or 72 hours."],
    ["How long will it take for the samples to return to Australia?", "About 1.5 months."],
    ["What parameters will the students analyse in the resulting yoghurts?", "How thick it is, how healthy it is, and how much lactic acid it has."]
  ]}
];

const LISTENING = [
  { title: "Listening 1 · Nash Clark and school exclusion", url: "https://www.youtube.com/watch?v=lZhjg5d-Ttk",
    qa: [
    ["How did Nash Clark feel in primary school?", "Watched all the time and trapped."],
    ["What metaphor does Nash use to describe his experience in school?", "It felt like being put behind bars, like a kind of prison."],
    ["How old is Nash Clark now?", "14 years old."],
    ["What does Nash dream of working with in the future?", "Trains."],
    ["At what age did Nash leave school?", "10 years old."],
    ["How did Nash feel about his schoolwork and interaction with peers?", "Upset, left out by other kids and left out of schoolwork."],
    ["What alternative did Nash's mother have instead of picking him up from school?", "Nash had to sit in a sick room about the size of a small bathroom."],
    ["What does Nash's mother, Paula Kirk Clark, currently do to support families?", "She runs a weekly group for families going through similar things."],
    ["What types of children does Paula see in her community group?", "Children of all ages with complex needs who have been suspended or asked to leave public and private schools."],
    ["What does recent research from Adelaide show?", "Students with disabilities, First Nations children and children from lower-income families are suspended or excluded more often."],
    ["What term is used in the US for the path from school to prison?", "The 'school to prison pipeline'."],
    ["What do researchers suggest about suspensions as punishment?", "They don't fix behaviour and often make a child's situation worse."],
    ["By what percentage did suspensions increase in South Australian public schools between 2018 and 2022?", "About 10%."],
    ["What is the South Australian government doing to reduce suspensions?", "Adding autism inclusion teachers to every public primary school and hiring more mental health and learning specialists."],
    ["What is Nash's current mission?", "To help other children feel less alone so they have hope for a better experience."]
  ]},
  { title: "Listening 2 · School funding in Australia", url: "https://www.youtube.com/watch?v=epnTMNeUfeE",
    qa: [
    ["How much government funding does each student at Gray Stains Public School receive annually?", "About $9,000 a year."],
    ["How much more do students at the nearby private school receive?", "Almost $1,300 more."],
    ["What proportion of income does the public school operate on compared to the private school?", "Three-quarters."],
    ["What are the three types of schools in Australia?", "Public, Catholic private, and independent private."],
    ["How many schools are there in total?", "About 9,500."],
    ["What proportion of students are in private schools?", "More than one-third."],
    ["How does Australia's rate compare to other OECD countries?", "One of the highest."],
    ["How do private schools in the US, UK and Finland differ in funding?", "Their private school students get almost no public funding."],
    ["What historical event led to the government funding private schools?", "The post-war baby boom, when public schools could not fit all the new students."],
    ["What happened to the Catholic school system after World War II?", "It almost collapsed because demand for places was much higher."],
    ["How is total funding distributed between state/territory and federal governments?", "States and territories give three-quarters; the federal government gives almost all the rest."],
    ["What proportion of federal funding goes to private schools?", "Three out of every five federal dollars."],
    ["How much more public funding does each public school student get than each private school student?", "About 20% more on average."],
    ["What was the federal government's aim in increasing funding over the last 10 years?", "To help the poorest schools do better by giving them more funding."],
    ["Why did the redistribution from least to most needy schools not happen as planned?", "No one made sure schools actually got the extra funding they were promised."]
  ]},
  { title: "Listening 3 · Year 13 at Sunnybank High", url: "https://www.youtube.com/watch?v=0uiM6SAyS00",
    qa: [
    ["What career did Ally set his sights on after high school?", "Electrician."],
    ["Why did Ally feel uncertain about starting as an electrician?", "He didn't know how to start his career."],
    ["Who encouraged Ally to come back for Year 13?", "His former teachers."],
    ["What percentage of Sunnybank High graduates were not in full-time work or study six months after leaving?", "Half."],
    ["What is the purpose of the Year 13 program?", "To help graduates move successfully from school into work or further study."],
    ["What practical help do teachers provide?", "Job-hunting advice, interview practice and application support."],
    ["What specific skills do students learn?", "How to interview well, write resumes and search for jobs."],
    ["How does Year 13 help with job applications?", "It shows students how to write resumes and fill out forms."],
    ["What is the success rate of last year's cohort?", "96% are now in full-time work or study."],
    ["How many students from other schools have joined?", "Almost twenty."],
    ["What is Ally doing now?", "He is an apprentice electrician."],
    ["How do Ally's employers feel about his work ethic?", "They say he works hard and are happy with his work."],
    ["What minor issue does Ally face at his job?", "English is not his first language, and his employers are helping him."],
    ["What was Ally's situation in Afghanistan?", "He lived there with fewer opportunities before moving to Australia."],
    ["What is the broader impact of the Year 13 program?", "It helps build better futures for students beyond finishing school."]
  ]},
  { title: "Listening 4 · Camus Ellis on Year 7", url: "https://www.youtube.com/watch?v=2DjCQMo54Gk",
    qa: [
    ["What shows is Camus Ellis known for starring in?", "Nowhere Boys, Cleverman, Dance Academy and Bushwhacked."],
    ["How did Camus describe his experience in Year 7?", "A big turning point, when a lot changed and he became who he is now."],
    ["What significant change did Year 7 bring?", "He could really be himself instead of hiding who he was."],
    ["How did he approach making new friends?", "He let go of his worries, believed in himself, and talked to people to find shared interests."],
    ["What advice does he give about making friends?", "Go up and talk to people, find things you both like, and remember not everyone will become a friend, but it's worth trying."],
    ["How did his reserved nature affect his start?", "Being shy and quiet made it hard to make friends at first."],
    ["What was the biggest challenge in Year 7?", "Balancing acting work with school."],
    ["How did filming and performing affect school life?", "He often missed school for long periods, which made it hard to keep friends and grades."],
    ["How did he keep his grades up?", "By staying in touch through messages and using tutoring."],
    ["How did he stay in touch with friends while filming?", "Through messaging."],
    ["What was his funniest or happiest memory?", "Coming back from filming to welcome-back parties, like the farewell parties."],
    ["How did friends and teachers make him feel welcome?", "They held welcome-back parties, which made him feel warm and loved."],
    ["How did he feel about the farewell and welcome-back parties?", "Warm and loved; it made him feel good about coming back."],
    ["What impact did the parties have on leaving for work and returning?", "Leaving became easier because he knew people would welcome him back."],
    ["How did he describe his friends' support during absences?", "Very positive; it never made him feel bad about leaving or coming back."]
  ]}
];

/* Writing: task bank + structures */
const STRUCTURES = {
  email: {
    name: "Email (Task 1, about 150 words)",
    skeleton: ["To / From / Date / Subject (subject names the topic, no hyphen needed)",
      "Greeting: Dear Mr Smith, / Dear Parents and Carers,",
      "Introduction (2–3 sentences): why you are writing, plus short context",
      "Body paragraph (3–4 sentences): the facts, what, when, where, who, how much",
      "Second body paragraph (3–4 sentences): what you need from the reader, with a deadline and how to respond",
      "Closing line: I look forward to… then Kind regards, name and role"],
    phrases: [["Informing", "I am writing to inform you that… / I would like to update you on…"],
      ["Requesting", "I would be grateful if you could… / I would appreciate it if you could…"],
      ["Inviting", "I would like to invite you to… / You are warmly invited to…"],
      ["Complaining", "I am writing to express my concern regarding… / Unfortunately, I experienced…"],
      ["Apologising", "I sincerely apologise for… / Please accept my apologies for…"],
      ["Declining", "Unfortunately, I am unable to… / While I appreciate the offer, I regret that…"],
      ["Closing", "I look forward to your reply. / Please do not hesitate to contact me if you have any questions."]]
  },
  article: {
    name: "Article (Task 2, about 250 words)",
    skeleton: ["Title: 6–7 words",
      "Introduction (40–50 words, 2 sentences): a general line about the topic, then answer the question directly",
      "Body paragraph 1 (70–80 words, 4 sentences): main idea, reason (HOW), effect, example",
      "Body paragraph 2 (70–80 words, 4 sentences): main idea, reason (HOW), effect, example",
      "Conclusion (40–50 words, 2–3 sentences): rephrase the ideas, give a suggestion or a positive approach"]
  },
  speech: {
    name: "Speech (Task 2, about 250 words)",
    skeleton: ["Introduction (30–40 words): start with “Good morning, everyone.”, thank the audience, introduce the topic, say why it matters",
      "Body paragraph 1 (70–80 words, 4 sentences): main idea, reason (HOW), example, effect",
      "Body paragraph 2 (70–80 words, 4 sentences): main idea, reason (HOW), example, effect",
      "Conclusion (30–40 words): restate the main idea, encourage action, finish with “Thank you for listening.”"]
  },
  report: {
    name: "Report (Task 2, about 250 words)",
    skeleton: ["Heading block: To / From / Date / Subject",
      "Introduction: purpose of the report, one or two sentences",
      "Findings: what happened, in clear factual sentences (use headings or short paragraphs)",
      "Recommendations: numbered, each with a reason",
      "Conclusion: one sentence summarising and a next step"],
    general: true
  },
  proposal: {
    name: "Proposal (Task 2, about 250 words)",
    skeleton: ["Title and To / From / Date",
      "Purpose: what you propose and why it is needed",
      "How it would run: structure, timing, who is involved",
      "Resources needed: people, space, materials, cost",
      "Expected benefits: for students, staff and the school",
      "Conclusion: ask for approval and suggest a next step"],
    general: true
  },
  program: {
    name: "Program (Task 2)",
    skeleton: ["Title, dates and who the program is for",
      "Short introduction: aim of the program",
      "Day-by-day or session-by-session schedule with times",
      "Staff responsibilities for each session",
      "Closing note: contact person and arrangements"],
    general: true
  },
  letter: {
    name: "Formal letter (Task 1)",
    skeleton: ["Your address and the date",
      "Recipient name, title and address",
      "Greeting: Dear Dr Nguyen, (Yours sincerely) or Dear Sir or Madam, (Yours faithfully)",
      "Subject line, short and specific",
      "Introduction: who you are and why you are writing",
      "Body: details, background and what you request",
      "Closing: thanks, how to contact you, Yours sincerely, name and role"],
    general: true
  }
};

const WRITING = [
  { type: "email", task: 1, words: 150, text: "Write an email to parents about an excursion related to the curriculum. Include the information parents need and ask for volunteers to assist." },
  { type: "email", task: 1, words: 150, text: "Write to your principal requesting new maths materials, such as blocks and counters, for your classroom, explaining why they are needed." },
  { type: "email", task: 1, words: 150, text: "A student who recently joined your class has missed several important maths topics and lacks confidence during lessons. The parents would like to know how the student will catch up. Write an email explaining your support plan, the student's responsibilities, and how parents can assist at home." },
  { type: "email", task: 1, words: 150, text: "Write an email to a colleague in the mathematics faculty suggesting a joint unit where students collect and analyse real scientific data as part of both their science and maths programs this term. (Semi-formal)" },
  { type: "email", task: 1, words: 150, text: "You are a Year 8 teacher. Write an email to a parent whose child has missed three assignments this term. Explain the concern, describe the support you can offer, and ask the parent to meet you." },
  { type: "letter", task: 1, words: 150, text: "Write a formal letter to a local university requesting a scientist to visit your school as a guest speaker for Science Week. Include details about your school, the year levels involved, and what you would like the speaker to cover." },
  { type: "article", task: 2, words: 250, text: "Some students in Years 5 and 6 feel they are not good at maths and cannot do it. What strategies can you suggest in the school magazine to help them take an interest in the subject?" },
  { type: "article", task: 2, words: 250, text: "What are the challenges faced by students while learning maths, and how can parents help them at home? Write an article." },
  { type: "article", task: 2, words: 250, text: "Write an article for your school's parent magazine explaining what inquiry-based learning is and how it is used in your science classroom to develop students' critical thinking skills." },
  { type: "article", task: 2, words: 250, text: "Write an article for your school staff blog about a successful science experiment your class conducted and what students discovered through the process." },
  { type: "article", task: 2, words: 250, text: "Your school recently held a Maths Day. Write an article for the school newsletter describing the event and what students learned." },
  { type: "speech", task: 2, words: 250, text: "You have been invited to speak at a professional development meeting for teachers. Prepare a speech for your fellow educators highlighting the importance of teamwork and respect in a school setting." },
  { type: "speech", task: 2, words: 250, text: "You have been asked to speak at a careers evening for Year 10 students. Write a speech encouraging students to consider careers in science, technology, engineering and mathematics and explaining the pathways available to them." },
  { type: "report", task: 2, words: 250, text: "After completing a unit on chemical reactions with your Year 9 class, several students failed to follow laboratory safety procedures correctly. Write a report for your head of department summarising what occurred and recommending two measures to improve laboratory safety practices." },
  { type: "proposal", task: 2, words: 250, text: "Write a proposal to your principal recommending that the school introduce an annual Science Expo where students design and present their own investigations to the school community. Include the purpose, structure, resources needed, and expected benefits." },
  { type: "proposal", task: 2, words: 250, text: "Many students in your class enjoy maths puzzles and logic games but have no chance to explore them during regular lessons. Write a proposal to your principal recommending a weekly problem-solving session, describing how it would run, and explaining the expected benefits for reasoning and motivation." },
  { type: "proposal", task: 2, words: 250, text: "Your school is planning to organise a Maths Treasure Hunt to make learning mathematics more engaging and enjoyable. Write a proposal to the Principal suggesting how this event could be organised, outlining its activities, benefits for students, and the resources required." },
  { type: "program", task: 2, words: 250, text: "Your school is running a Science Week for students from Year 7 to Year 10. Write a program for the week including a daily theme, two student activities per day, a guest speaker session, and a closing award ceremony. Include times and staff responsibilities." }
];

const SAMPLE_SPEECH = {
  title: "Model speech: teamwork and respect",
  paras: [
    "Good morning, everyone.",
    "Thank you for giving me the opportunity to speak about the importance of teamwork and respect in a school setting.",
    "Teamwork and respect lie at the heart of every effective classroom. When these values are modelled and reinforced, students not only learn better but also grow into responsible and compassionate individuals. As educators, it is our responsibility to nurture these qualities through our daily interactions and teaching practices.",
    "Teamwork in the classroom helps students recognise the power of collaboration. When we design group tasks that promote shared responsibility, students learn to communicate, negotiate, and value different viewpoints. For example, during project-based learning, children realise that each member's contribution is essential to achieving a common goal. As a result, students become more engaged, improve their problem-solving skills, and understand that success is more meaningful when it is achieved together.",
    "Respect forms the foundation of a positive learning environment. By listening attentively, valuing students' opinions, and resolving conflicts calmly, we model behaviours that students naturally imitate. For instance, when a teacher praises respectful behaviour or patiently guides students through a disagreement, children observe positive ways to interact with others. Consequently, behavioural issues decrease, while empathy, trust, and inclusion increase, creating a safe and supportive classroom for everyone.",
    "In conclusion, teamwork and respect are not simply classroom expectations; they are lifelong values that shape responsible citizens. By modelling these principles every day, we inspire our students to become confident, cooperative, and caring individuals. Let us continue working together to build classrooms where every learner feels valued, respected, and empowered.",
    "Thank you for listening."
  ]
};

const LINKERS = [
  ["Adding", "In addition, / Furthermore, / Moreover, / As well as this,"],
  ["Contrasting", "However, / On the other hand, / Although… / While…"],
  ["Giving a reason", "because / since / as / owing to / due to"],
  ["Giving an effect", "As a result, / Consequently, / Therefore, / This means that…"],
  ["Giving an example", "For example, / For instance, / such as / a case in point is…"],
  ["Concluding", "In conclusion, / To sum up, / Overall, / Let us…"],
  ["Sequencing", "Firstly, / Secondly, / Following this, / Finally,"]
];

const VOCAB = [
  ["attend", "go to (an event, a class)"],
  ["supervision", "watching over students to keep them safe"],
  ["confirm", "say that something is certain or agreed"],
  ["differentiate", "adjust teaching for different abilities"],
  ["inclusive", "welcoming and supporting every learner"],
  ["scaffold", "give temporary support so a student can do harder work"],
  ["formative assessment", "checking understanding during learning"],
  ["summative assessment", "judging learning at the end of a unit"],
  ["pastoral care", "looking after student wellbeing"],
  ["engagement", "how interested and involved students are"],
  ["resilience", "ability to keep going after difficulty"],
  ["misconception", "a wrong idea a student has about a concept"],
  ["collaborate", "work together with others"],
  ["curriculum", "the planned content students learn"],
  ["inquiry-based learning", "learning by asking questions and investigating"],
  ["wellbeing", "health, happiness and safety"],
  ["mandatory reporting", "the legal duty to report child-protection concerns"],
  ["feedback", "information that helps a student improve"],
  ["reasoning", "explaining why an answer is correct"],
  ["numeracy", "using mathematics in everyday life"],
  ["rapport", "a positive relationship between teacher and students"],
  ["equity", "giving each student what they need to succeed"],
  ["proofread", "read carefully to find and fix errors"],
  ["resources", "materials, people and money needed for a task"]
];

const GRAMMAR = [
  ["Match the tone to the reader", "Parents and colleagues: polite, semi-formal. A principal or official body: fully formal. Avoid contractions such as don't in formal writing."],
  ["Use precise vocabulary", "Write supervision instead of looking after, attend instead of go, confirm instead of tell me."],
  ["Vary sentence structures", "Mix short sentences with longer ones using which, as, so that or while. Example: …as additional supervision will make the trip safer."],
  ["Be specific", "Dates, times, costs and deadlines make a piece complete. Assessors reward completeness."],
  ["Edit for accuracy", "Check articles (a/the), tenses, plurals and punctuation. Small errors keep many writers at level 3+."],
  ["One job per paragraph", "Each paragraph has one clear purpose. State your request clearly, with a deadline."],
  ["Use the Reason, Effect, Example pattern", "Main idea, then how (reason), then example, then effect. Use As a result, For example and Consequently to show each step."]
];
