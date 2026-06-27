const startBtn = document.getElementById("btn")
const showAllQuestions = document.getElementById("questions")
const count=document.getElementById("count")


const questions = [
   
    {
        id: 1,
        question: "tell me about yourself?",
        answer: "Sujith SureshFrom Kerala, IndiaHigher Secondary at VHSS Brahmamangalam5 years experience in e- commerce food delivery operationsDeveloped interest in software developmentImproving technical and communication skills"
    },
{
    id: 2,
        question: "why malta",
            answer: " International educationPractical learning approachGlobal exposureEnglish-speaking environmentShort-duration course"
},

{
    id: 3,
        question: "why not india?",
            answer: "Respect Indian education systemWant international exposurePractical learning approachAffordable tuition and living costsEnglish-speaking environment"
},
{
    id: 4,
        question: "why this course..?",
            answer: "Interest in software developmentLearning JavaScript alreadyCourse covers programming and development fundamentalsPractical industry-oriented course"
},
{
    id: 5,
        question: "why now...?",
            answer: "Clear career goalPassion for software developmentNeed formal educationRight time to upgrade skills "
},
{
    id: 6,
        question: "what is your financial background",
            answer: "my family financially supporting me, they are covering my tution fees and other living expences"
},
{
    id: 7,
        question: "what is your course modules?",
            answer: "Academic WritingMathematicsProgrammingWeb Design & DevelopmentComputing Systems ArchitectureData AnalyticsOperating SystemsClient-Server ComputingComputer NetworksSoftware Development Lifecycle "
},
{
    id: 8,
        question: "what is your future plan..?",
            answer: "after completing my course i will return to my country india"
},
{
    id: 9,
        question: "What do you know about Malta?",
            answer: "Island countryMediterranean SeaCapital: VallettaCities: Mdina, Floriana, SliemaLanguages: Maltese and English"
},
{
    id: 10,
        question: "Malta's History and Culture ?",
            answer: "Rich historyRomans, Arabs, Knights of St. JohnTraditional festivalsFamily and cultural values"
},
{
    id: 11,
        question: "Course Duration and Tuition Fee?",
            answer: "Duration: 12 monthsTuition Fee: €7,950, 60 ECTS Credits"
},
{
    id: 12,
        question: "Why did you choose IDEA College?",
            answer: "Practical learningStrong fundamentalsMatches your professional backgroundEnglish-speaking environment"
},


];

function startButton() {
    count.innerHTML=`<h4>${currentQuestion-1} of ${questions.length}</h4>`;
        showAllQuestions.innerHTML = `
    <h1>${questions[currentQuestion-1].question}</h1>`;
}
let currentQuestion = 1;
function nextQuestion() {
    count.innerHTML=`<h4>${currentQuestion} of ${questions.length}</h4>`;
    if (currentQuestion <= questions.length) {
        showAllQuestions.innerHTML = `
    <h1>${questions[currentQuestion].question}</h1>`;

    }if(currentQuestion==showAllQuestions.length){
        alert("good  attempt, you completed the whole questions")

    }
    currentQuestion++;
}
  function answerButton() {
showAllQuestions.innerHTML += `<h3>${currentQuestion-1}</h3><h1>${questions[currentQuestion-1].answer}</h1>`;
}
 function hideAnswer() {
  showAllQuestions.innerHTML=`<h1>${questions[currentQuestion-1].question}</h1>`
}