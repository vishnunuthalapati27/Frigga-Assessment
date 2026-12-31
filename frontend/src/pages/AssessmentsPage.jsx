import { useEffect, useState } from "react";
import { FiArrowLeft, FiArrowUpRight, FiCheckCircle, FiClock, FiPlay, FiXCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import Notice from "../components/common/Notice";
import PageHeader from "../components/common/PageHeader";
import api, { getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function AssessmentsPage() {
  const { user } = useAuth();
  const targetCareerId = typeof user?.targetCareer === "string" ? user.targetCareer : user?.targetCareer?._id || "";
  const [quizzes, setQuizzes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadHistory = () => api.get("/assessments/history").then(({ data }) => setHistory(data.data.history)).catch((requestError) => setError(getErrorMessage(requestError)));
  useEffect(() => {
    setLoading(true);
    setSelected(null);
    const requests = [loadHistory()];
    if (targetCareerId) requests.push(api.get("/assessments"));
    Promise.all(requests)
      .then((responses) => setQuizzes(targetCareerId ? responses[1].data.data.quizzes : []))
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, [targetCareerId]);

  const start = async (quiz) => {
    setError("");
    try {
      const { data } = await api.get(`/assessments/${quiz._id}`);
      setSelected(data.data.quiz); setAnswers({}); setResult(null);
    } catch (requestError) { setError(getErrorMessage(requestError)); }
  };
  const submit = async (event) => {
    event.preventDefault();
    if (Object.keys(answers).length !== selected.questions.length) { setError("Choose an answer for each question before submitting."); return; }
    setSubmitting(true); setError("");
    try {
      const payload = { quizId: selected._id, answers: selected.questions.map((question) => ({ questionId: question._id, selectedAnswer: answers[question._id] })) };
      const { data } = await api.post("/assessments/submit", payload);
      setResult(data.data.assessment);
      await loadHistory();
    } catch (requestError) { setError(getErrorMessage(requestError)); }
    finally { setSubmitting(false); }
  };

  if (loading) return <div className="loading-screen"><span className="spinner" />Loading assessments</div>;
  if (selected) {
    const resultById = new Map((result?.answers || []).map((answer) => [answer.questionId, answer]));
    return <div className="page-stack">
      <button className="subtle-action back-action" onClick={() => { setSelected(null); setResult(null); }}><FiArrowLeft /> Back to assessments</button>
      <div className="assessment-heading panel"><span className="career-icon"><FiClock /></span><div><span className="eyebrow">{selected.technology}</span><h2>{selected.title}</h2><p>{selected.description}</p></div><span className="assessment-question-count">{selected.questions.length} questions</span></div>
      {error && <Notice>{error}</Notice>}
      {result && <div className="assessment-result-banner"><div><span className="eyebrow">YOUR RESULT</span><strong>{result.score}%</strong><small>{result.answers.filter((answer) => answer.isCorrect).length} correct out of {result.totalQuestions}</small></div><span className="result-ring">{result.score}%</span></div>}
      <form className="quiz-form" onSubmit={submit}>
        {selected.questions.map((question, index) => {
          const review = resultById.get(question._id);
          return <section className="panel quiz-question" key={question._id}>
            <div className="question-label"><span>QUESTION {String(index + 1).padStart(2, "0")}</span>{review && (review.isCorrect ? <FiCheckCircle className="answer-correct" /> : <FiXCircle className="answer-incorrect" />)}</div>
            <h3>{question.prompt}</h3>
            <div className="answer-options">{question.options.map((option, optionIndex) => <label className={`answer-option${answers[question._id] === optionIndex ? " option-selected" : ""}${review && review.correctAnswer === optionIndex ? " option-right" : ""}${review && review.selectedAnswer === optionIndex && !review.isCorrect ? " option-wrong" : ""}`} key={optionIndex}><input type="radio" name={question._id} checked={answers[question._id] === optionIndex} disabled={Boolean(result)} onChange={() => setAnswers({ ...answers, [question._id]: optionIndex })} /><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span>{option}</span></label>)}</div>
            {review && <p className="answer-explanation">{review.explanation}</p>}
          </section>;
        })}
        {!result && <button className="button button-primary submit-quiz" disabled={submitting}>{submitting ? "Scoring your answers..." : "Submit answers"} <FiArrowUpRight /></button>}
      </form>
    </div>;
  }

  return <div className="page-stack">
    <PageHeader eyebrow="PRACTICE & REFLECT" title="Assessments" description="Short quizzes check understanding of topics associated with your target career." />
    {error && <Notice>{error}</Notice>}
    <div className="quiz-library-heading"><h3>Available quizzes</h3><span>{quizzes.length} topics</span></div>
    {quizzes.length ? <div className="quiz-grid">{quizzes.map((quiz) => <article className="panel quiz-card" key={quiz._id}><div className="quiz-card-top"><span className="quiz-topic">{quiz.technology}</span><span className="quiz-duration"><FiClock /> {quiz.questions.length} questions</span></div><h3>{quiz.title}</h3><p>{quiz.description}</p><button className="button button-secondary button-wide" onClick={() => start(quiz)}>Start quiz <FiPlay /></button></article>)}</div> : <div className="panel list-empty"><span className="empty-icon"><FiPlay /></span><h3>{targetCareerId ? "No assessments match this career yet" : "Choose a target career to see assessments"}</h3><p>{targetCareerId ? "Career-specific assessments will appear here when the quiz catalog has been seeded." : "Select a career to see quizzes relevant to your learning path."}</p>{!targetCareerId && <Link className="button button-secondary" to="/careers">Explore careers <FiArrowUpRight /></Link>}</div>}
    <section className="panel history-panel"><div className="panel-heading"><div><span className="eyebrow">YOUR PRACTICE</span><h3>Assessment history</h3></div></div>{history.length ? <div className="history-list">{history.map((item) => <div className="history-row" key={item._id}><div><strong>{item.quizId?.title || "Assessment"}</strong><span>{item.quizId?.technology || "Quiz"} · {new Date(item.completedAt).toLocaleDateString()}</span></div><b className="score-pill">{item.score}%</b></div>)}</div> : <p className="history-empty">Your submitted quizzes will appear here.</p>}</section>
  </div>;
}
