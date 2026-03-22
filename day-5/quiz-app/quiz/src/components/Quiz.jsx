import React, { useState } from "react";

const Quiz = () => {
  const Questions = [
    {
      QuestionText: "Who is the Prime Minister of India?",
      AnswerOptions: [
        { AnswerText: "Vijay Rupani", isCorrect: false },
        { AnswerText: "Manmohan Singh", isCorrect: false },
        { AnswerText: "Narendra Modi", isCorrect: true },
        { AnswerText: "Deep Patel", isCorrect: false },
      ],
    },

    {
      QuestionText: "Who is CEO of Tata?",
      AnswerOptions: [
        { AnswerText: "Jeff Bezos", isCorrect: false },
        { AnswerText: "Ratan Tata", isCorrect: true },
        { AnswerText: "Mukesh Ambani", isCorrect: false },
        { AnswerText: "Gautam Adani", isCorrect: false },
      ],
    },

    {
      QuestionText: "Who is richest person in the world?",
      AnswerOptions: [
        { AnswerText: "Jeff Bezos", isCorrect: false },
        { AnswerText: "Elon Musk", isCorrect: true },
        { AnswerText: "Mukesh Ambani", isCorrect: false },
        { AnswerText: "Warren Buffett", isCorrect: false },
      ],
    },

    {
      QuestionText: "How many countries are in the world?",
      AnswerOptions: [
        { AnswerText: "120", isCorrect: false },
        { AnswerText: "183", isCorrect: false },
        { AnswerText: "170", isCorrect: false },
        { AnswerText: "195", isCorrect: true },
      ],
    },
  ];

  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showscore, setShowscore] = useState(false);

  const Buttonclick = (isCorrect) => {
    if (isCorrect === true) {
      setScore(score + 1);
    }
    const nextquestion = currentQuestion + 1; //0+1
    if (nextquestion < Questions.length) //if (1<4)
    {
      setCurrentQuestion(nextquestion);
    } else {
      setShowscore(true);
    }
  };
  return (
    <>
      <div className="min-h-screen bg-gradient-to-r from-purple-400 to-blue-500 flex items-center justify-center">
        <div className="bg-white text-yellow-500 shadow-xl rounded-xl  text-center w-[400px] p-8">
          <h1 className=" text-red-500 mb-6 rounded-xl text-3xl font-bold ">
            Quiz App start
          </h1>
          {/* use js in {} */}

          {showscore === true ? (
            <div className="text-2xl text-red-600 mb-3">
              U have scored {score} out of {Questions.length}
            </div>
          ) : (
            <>
              <div className="QuestionSection">
                {/* display 1/4 */}
                <div className="text-2xl text-red-600 mb-3">
                  question {currentQuestion + 1} / {Questions.length}
                </div>
                {/* display 1st questions */}
                <div className="text-lg font-semibold">
                  {Questions[currentQuestion].QuestionText}
                </div>
              </div>
              <div className="AnswerSection">
                <div className="grid gap-3">
                  {Questions[currentQuestion].AnswerOptions.map(
                    (answeroption, index) =>  
                       
                      (<button
                          key={index}
                          onClick={() => Buttonclick(answeroption.isCorrect)}
                          className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
                        >
                          {answeroption.AnswerText}
                        </button>
                      )
                    
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Quiz;
