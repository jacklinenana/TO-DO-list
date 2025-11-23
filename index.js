const questions= [
    {
        question:"which of the following is not an african country?",
        answers: [
            {text:"kenya", correct:false },
            {text:"uganda", correct:false },
            {text:"malawi", correct:false },
            {text:"united kingdom", correct:true}
        ]
    },
    {
        question:"which is the largest part of the body?",
        answers: [
            {text:"liver", correct:false },
            {text:"kidney", correct:false },
            {text:"skin", correct:true },
            {text:"heart", correct:false}
        ]
    },
    {
        question:"who was the first president of kenya?",
        answers: [
            {text:"kenyatta", correct:true },
            {text:"moi", correct:false },
            {text:"nyerere", correct:false },
            {text:"kasongo", correct:false}
        ]
    },
    {
        question:"who among the following was not among the kapenguria six?",
        answers: [
            {text:"kenyatta", correct:false },
            {text:"paul", correct:false },
            {text:"kung'u", correct:false },
            {text:"oginga", correct:true}
        ]
    }
];
const question= document.getElementById('question');
const answerButtons=document.getElementById("choice-btn");
const nextButton=document.getElementById("next-btn")


let currentQuestionIndex = 0
let score =0

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();


}
function showQuestion(){
    resetState()
let currentQuestion = questions[currentQuestionIndex]
let questionNo =currentQuestionIndex + 1;
question.innerHTML= questionNo+"." + currentQuestion.question
currentQuestion.answers.forEach(answer=>{
    const button=document.createElement("button");
    button.innerHTML=answer.text;
    button.classList.add("answer")
    answerButtons.appendChild(button)
    if(answer.correct){
        button.dataset.correct=answer.correct;
    }
    button.addEventListener("click",selectAnswer)
})
}
function resetState(){
   nextButton.style.display="none" 
   while(answerButtons.firstChild){
    answerButtons.removeChild(answerButtons.firstChild)
   }
}
function selectAnswer(e){
    const selectedBtn= e.target;
    const isCorrect=selectedBtn.dataset.correct==="true"
    if(isCorrect){
        selectedBtn.classList.add("correct")
        score++
    }else{
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerButtons.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct")
        }
        button.disabled=true;
    })
    nextButton.style.display="block"
}
function showScore(){
   resetState() ;
   question.innerHTML=`You have score ${score} out of ${questions.length}`;
   nextButton.innerHTML="play again"
   nextButton.style.display="block"
}
function handleNextButton(){
    currentQuestionIndex++
    if(currentQuestionIndex<questions.length){
       showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex<questions.length){
        handleNextButton();
    }else{
        startQuiz()
    }
})
 startQuiz()


