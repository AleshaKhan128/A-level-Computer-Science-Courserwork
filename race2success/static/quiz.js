var myQuestions = [
  {
    question: "Hybrids networks uses a combination of any _____ or more topologies.",
    answers: {
      a: 'One',
      b: 'Two',
      c: 'None',
      d: 'One and a half'
    },
    correctAnswer: 'b'
  },
  {
    question: "True or false, a bus topology requires more cable length than a star topology?",
    answers: {
      a: 'True',
      b: 'False'
    },
    correctAnswer: 'b'
  },
  {
    question: "True or false, a mesh topology requires more cable length than a star topology?",
    answers: {
      a: 'True',
      b: 'False'
    },
    correctAnswer: 'a'
  },
  {
    question: "True or false, a star topology requires more cable length than a mesh topology?",
    answers: {
      a: 'True',
      b: 'False'
    },
    correctAnswer: 'b'
  },
  {
    question: "In a star network, the _____ is the only node that can send and receive data.",
    answers: {
      a: 'Hub',
      b: 'Spoke',
      c: 'Switch',
      d: 'Router'
    },
    correctAnswer: 'a'
  },
  {
    question: "What is a computer network?",
    answers: {
      a: 'A network of computers',
      b: 'A network of computers connected together',
      c: 'A network of computers connected together with cables',
      d: 'A network of computers connected together with wires'
    },
    correctAnswer: 'b'
  },
  
  {
    question: "What done WAN stand for?",
    answers:{
      a: 'Wide Area Network',
      b: 'World Area Network',
      c: 'World Wide Network',
      d: 'website Area Network'
    },
    correctAnswer: 'a'
  }
];

var quizContainer = document.getElementById('quiz');
var resultsContainer = document.getElementById('results');
var submitButton = document.getElementById('submit');
var quizSubmitted = false;
var userScore = 0;
var timerFlag = true;

generateQuiz(myQuestions, quizContainer, resultsContainer, submitButton);

function generateQuiz(questions, quizContainer, resultsContainer, submitButton) {

  function showQuestions(questions, quizContainer) {
    var output = [];
    var answers;

    for (var i = 0; i < questions.length; i++) {
      answers = [];

      for (letter in questions[i].answers) {
        answers.push(
          '<label>'
          + '<input type="radio" name="question' + i + '" value="' + letter + '">'
          + letter + ': '
          + questions[i].answers[letter]
          + '</label>'
        );
      }

      output.push(
        '<div class="question">' + questions[i].question + '</div>'
        + '<div class="answers">' + answers.join('') + '</div>'
      );
    }

    quizContainer.innerHTML = output.join('');
  }

  function showResults(questions, quizContainer, resultsContainer) {
    if (!quizSubmitted) { // Check if the quiz is not already submitted
      var answerContainers = quizContainer.querySelectorAll('.answers');
      var userAnswer = '';
      userScore = 0; // Reset user's score

      for (var i = 0; i < questions.length; i++) {
        userAnswer = (answerContainers[i].querySelector('input[name=question' + i + ']:checked') || {}).value;

        if (userAnswer === questions[i].correctAnswer) {
          userScore++;
          answerContainers[i].style.color = 'ForestGreen';
        } else {
          answerContainers[i].style.color = 'red';
        }
      }

      resultsContainer.innerHTML = 'Score: ' + userScore + ' out of ' + questions.length;
      updateMainHTMLWithScore(userScore); // Update main.html with the user's score
      timerFlag = false;
      quizSubmitted = true; // Set quiz as submitted
      submitButton.disabled = true; // Disable submit button
    }
  }

  function updateMainHTMLWithScore(score) {
    
    var userScoreElement = parent.document.getElementById('userScore');

    if (userScoreElement) {
      userScoreElement.innerHTML = 'Your Score: ' + score + ' out of ' + myQuestions.length;
    }
  }

  showQuestions(questions, quizContainer);

  submitButton.onclick = function () {
    showResults(questions, quizContainer, resultsContainer);
  };

  showResultsFunction = function () {
    showResults(questions, quizContainer, resultsContainer);
  };
}

window.onload = function begin() {
  document.getElementById('timer').innerHTML = "2:00"; // Set initial timer to 2 minutes
  startTimer();
}

function startTimer() {
  if (timerFlag) {
    var presentTime = document.getElementById('timer').innerHTML;
    var timeArray = presentTime.split(/[:]+/);
    var m = timeArray[0];
    var s = checkSecond((timeArray[1] - 1));
    if (s == 59) { 
      m = m - 1;
    }
    if (m < 0) {
      m = 0; // Set minutes to 0 if it becomes negative
      s = 0; // Set seconds to 0 if it becomes negative
      showResultsFunction(); // Call the function to show results
      timerFlag = false;
    }
    document.getElementById('timer').innerHTML = m + ":" + s;
    setTimeout(startTimer, 1000);
  }
}

function checkSecond(sec) {
  if (sec < 10 && sec >= 0) { sec = "0" + sec }; // add zero in front of numbers < 10
  if (sec < 0) { sec = "59" };
  return sec;
}
function redirectToLeaderboard() {
    window.location.href = '/leaderboard';
}