function scoreAssessment(questions, submittedAnswers) {
  if (!Array.isArray(submittedAnswers) || submittedAnswers.length !== questions.length) {
    const error = new Error("Submit one answer for every quiz question");
    error.status = 400;
    throw error;
  }

  const questionById = new Map(questions.map((question) => [question._id.toString(), question]));
  const submittedIds = new Set();
  const answers = submittedAnswers.map(({ questionId, selectedAnswer }) => {
    const normalizedQuestionId = questionId.toLowerCase();
    if (submittedIds.has(normalizedQuestionId)) {
      const error = new Error("Duplicate question answers are not allowed");
      error.status = 400;
      throw error;
    }
    submittedIds.add(normalizedQuestionId);
    const question = questionById.get(normalizedQuestionId);
    if (!question || !Number.isInteger(selectedAnswer) || selectedAnswer < 0 || selectedAnswer >= question.options.length) {
      const error = new Error("An answer references an invalid question or option");
      error.status = 400;
      throw error;
    }
    return {
      questionId: question._id,
      selectedAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect: selectedAnswer === question.correctAnswer,
      explanation: question.explanation
    };
  });

  const correctCount = answers.filter(({ isCorrect }) => isCorrect).length;
  return {
    score: Math.round((correctCount / questions.length) * 100),
    totalQuestions: questions.length,
    answers
  };
}

function publicQuiz(quiz) {
  const value = quiz.toObject();
  value.questions = value.questions.map(({ _id, prompt, options }) => ({ _id, prompt, options }));
  return value;
}

module.exports = { publicQuiz, scoreAssessment };
