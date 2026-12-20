// <details> opens, closes and handles the keyboard by itself. Sharing a `name`
// means opening one question closes the others.
function Question({ question, answer }) {
  return (
    <details className="faq-question" name="faq">
      <summary>{question}</summary>
      <p>{answer}</p>
    </details>
  )
}

export default Question
