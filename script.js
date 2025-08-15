const   questions =[
    {
        question:"Mushtaaq waxee jirtaa?",
        answers:[
            { text:"9 sano", correct:false},
            { text:"11 sano", correct:true},
            { text:"10 sano", correct:false},
            { text:"12 sano", correct:false},

            
        ]
    },
    {
        question:"Mushtaaq waxee dhigata schoolka?",
        answers:[
            { text:"Aaran", correct:false},
            { text:"Ilays", correct:false},
            { text:"Syl", correct:true},
            { text:"Tawxiid", correct:false},

            
        ]
    },
    {
        question:"Mushtaaq hoyadeed magaceda waa?",
        answers:[
            { text:"Fardowso", correct:false},
            { text:"Deeqo", correct:false},
            { text:"Fartuun", correct:false},
            { text:"Najma", correct:true},

            
        ]
    },
    {
        question:"Mushtaaq Aabaheed magaciisu waa?",
        answers:[
            { text:"Sade", correct:true},
            { text:"Maxamed", correct:false},
            { text:"Zakariye", correct:false},
            { text:"Gulled", correct:false},

            
        ]
    },
    {
        question:"Mushtaaq Aabaheed magaciisu waa?",
        answers:[
            { text:"Sade", correct:true},
            { text:"Maxamed", correct:false},
            { text:"Zakariye", correct:false},
            { text:"Gulled", correct:false},

            
        ]
    },


];
const questionElement = document.getElementById("question");
const answerButton= document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex= 0;
let score= 0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex + 1;
    questionElement.innerHTML= questionNo + ". "+ currentQuestion.question;

    currentQuestion.answers.forEach(answer=> {
        const button= document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selecAnswer);
    });
}
function resetState(){
    nextButton.style.display="none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }};
function selecAnswer(e){
    const selectBtn=e.target;
    const isCorrect= selectBtn.dataset.correct==="true";
    if(isCorrect){
        selectBtn.classList.add("correct")
        score++;
    } else{
        selectBtn.classList.add("incorrect")
    }
    Array.from(answerButton.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled="true";
    });
    nextButton.style.display="block"
}
function showScore(){
    resetState();
    questionElement.innerHTML=`You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML="Play Again";
    nextButton.style.display="block";
}
 function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
 }
nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});
startQuiz();

