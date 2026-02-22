let count_span = document.querySelector(".quiz-app .count");
let bullet_spans = document.querySelector(".quiz-app .bullets .spans");
let con_quiz = document.querySelector(".quiz-area");
let con_answer = document.querySelector(".answers-area");
let subment = document.querySelector(".subment-btn");
let reasult = document.querySelector(".reasult");
let span_1 = document.querySelector(".txt span");
let span_2 = document.getElementById("span2");
let countdowndiv = document.querySelector(".countdown");
let countdownquizdiv = document.querySelector(".quizcountdown");
let minutes = document.querySelector(".minutes");
let seconds = document.querySelector(".seconds");
let quizminte = document.querySelector('.quizminute')
let quizseconds = document.querySelector('.quizsecond')
let current_index = 0;
let right_answers = 0;
let false_answers = 0;
let countdowninterval;
let countdowninterva;
let countclick =0
let getquiz = () => {
  let myre = new XMLHttpRequest();

  myre.onreadystatechange = () => {
    if (myre.readyState === 4 && myre.status === 200) {
      let quiz_object = JSON.parse(myre.responseText);
      let totalsecands = 120;
      creatbullets(quiz_object.length);

      add_date(quiz_object[current_index], quiz_object.length);

      countdown(totalsecands, quiz_object.length);
      countdownquiz((totalsecands/quiz_object.length), quiz_object.length);
        subment.onclick = () => {
       
        let right_answer = quiz_object[current_index].correct_answer;
       // console.log(right_answer)
        checAnswer(right_answer, quiz_object.length);
         clearInterval(countdowninterva)
        countdownquiz((totalsecands/quiz_object.length), quiz_object.length);  
        current_index++;
    
        
        con_quiz.innerHTML = "";
        con_answer.innerHTML = "";
        
        if (current_index === quiz_object.length) {
          // console.log(current_index)
          clearInterval(countdowninterva)
        // countdownquiz(0,current_index)
          endgame();
          $(function () {
            subment.remove()
            $(".reasult").slideDown(1000, () => {
              $(".yes").click(function (e) {
                e.preventDefault();
                $(".reasult").slideUp(1000);
                location.reload();
              });
            });
          });
        } else {
          add_date(quiz_object[current_index], quiz_object.length);
          
        }
      };
    }
  };
  myre.open("GET", "obj42.json", true);
  myre.send();
};
getquiz();

let creatbullets = (num) => {
  let temp = "";
  count_span.innerHTML = "<span>Quiz Count :" + num + "</span>";
  for (let i = 0; i < num; i++) {
    if (i === 0) {
      temp += "<span>" + (i + 1) + "</span>";
    } else {
      temp += "<span>" + (i + 1) + "</span>";
    }
  }
  bullet_spans.innerHTML = temp;
};

let add_date = (obj, count) => {
  //create quiz
  let quiz_title = document.createElement("h2");

  let quiz_txt = document.createTextNode(obj.title);

  quiz_title.appendChild(quiz_txt);
  con_quiz.appendChild(quiz_title);

  //create anwesr

  for (let i = 1; i <= 4; i++) {
    let div_anwser = document.createElement("div");
    div_anwser.className = "answer";

    let input = document.createElement("input");
    input.type = "radio";
    input.name = "questions";
    input.id = "answer_" + i;
    input.dataset.answer = obj["answer_" + i];
    let label = document.createElement("label");
    label.htmlFor = "answer_" + i;
    label.innerText = obj["answer_" + i];

    con_answer.appendChild(div_anwser);
    div_anwser.appendChild(input);
    div_anwser.appendChild(label);
  }
};
let checAnswer = (Answer, count) => {
  //console.log(count)
  //console.log(Answer)

  let answers = document.getElementsByName("questions");
  let theChooseAnswer;

  for (let i = 0; i < 4; i++) {
    if (answers[i].checked) {
      theChooseAnswer = answers[i].dataset.answer;
    }
  }
  if (theChooseAnswer === Answer) {
    right_answers++;
    handelbullets(1);
  } else {
    false_answers++;
    handelbullets(2);
  }
  //console.log(theChooseAnswer)
};
let handelbullets = (where) => {
  let bulletspan = document.querySelectorAll(".spans span");
  let arr_span = Array.from(bulletspan);
  arr_span.forEach((span, index) => {
    if (current_index === index) {
      if (where === 1) {
        span.className = "on";
      } else {
        span.className = "in";
      }
    }
  });
};

let  countdownquiz = (duration,count)=>{
 if (current_index < count) {
    let min, sec;

          min = parseInt(duration / 60);
      sec = parseInt(duration % 60);

      if (sec < 10) {
        quizseconds.innerText = "0" + sec;
      } else {
        quizseconds.innerText = sec;
      }
      if (min < 10) {
        quizminte.innerText = "0" + min;
      } else {
        quizminte.innerText = min;
      }
      duration--;

    countdowninterva = setInterval(() => {
      min = parseInt(duration / 60);
      sec = parseInt(duration % 60);

      if (sec < 10) {
        quizseconds.innerText = "0" + sec;
      } else {
        quizseconds.innerText = sec;
      }
      if (min < 10) {
        quizminte.innerText = "0" + min;
      } else {
        quizminte.innerText = min;
      }
      duration--;

      //   countdowndiv.innerHTML = min + ":" + sec;
      if (duration < 0) {
       // subment.click()
        // console.log(current_index)
        clearInterval(countdowninterva)
       
        subment.click()
        
      }
    }, 1000);
  }
}
let countdown = (duration, count) => {
  if (current_index < count) {
    let min, sec;

      min = parseInt(duration / 60);
      sec = parseInt(duration % 60);

      if (sec < 10) {
        seconds.innerText = "0" + sec;
      } else {
        seconds.innerText = sec;
      }
      if (min < 10) {
        minutes.innerText = "0" + min;
      } else {
        minutes.innerText = min;
      }
      duration--;

    countdowninterval = setInterval(() => {
      min = parseInt(duration / 60);
      sec = parseInt(duration % 60);

      if (sec < 10) {
        seconds.innerText = "0" + sec;
      } else {
        seconds.innerText = sec;
      }
      if (min < 10) {
        minutes.innerText = "0" + min;
      } else {
        minutes.innerText = min;
      }
      duration--;

      //   countdowndiv.innerHTML = min + ":" + sec;
      if (duration < 0) {
        con_quiz.innerHTML = "";
        con_answer.innerHTML = "";

        // console.log(current_index)
        endgame();
        $(function () {
          $(".reasult").slideDown(1000, () => {
            $(".yes").click(function (e) {
              e.preventDefault();
              $(".reasult").slideUp(1000);
              location.reload();
            });
          });
        });
        clearInterval(countdowninterval);
        
      }
    }, 1000);
  }
};
let f = (count) => {};

let endgame = () => {
  if (right_answers == current_index) {
    span_1.className = "perfect";
    span_1.innerText = " Perfect, ";
    span_2.innerText =
      "You answered " +
      right_answers +
      " from " +
      current_index +
      ",Do You wont Play Again";
  } else if (
    right_answers < current_index &&
    right_answers >= current_index / 2
  ) {
    span_1.className = "good";
    span_1.innerText = " Good, ";
    span_2.innerText =
      "You answered " +
      right_answers +
      " from " +
      current_index +
      ",Do You wont Play Again";
  } else {
    span_1.className = "bad";
    span_1.innerText = " Bad, ";
    span_2.innerText =
      "You answered " +
      right_answers +
      " from " +
      current_index +
      ",Do You wont Play Again";
  }
};

// let fac =1;
// for(let i=1 ; i<330;i++){
//     fac *=i;
//     console.log(fac)
// }
