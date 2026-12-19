import Section from '../../Section.jsx'
import { LINKS } from '../../config/links.js'
import Scenery from './scenery/Scenery.jsx'
import Question from './Question.jsx'
import { QUESTIONS } from './questions.js'
import './Faq.css'

import faqTitle from './scenery/art/faq-title.webp'

const half = Math.ceil(QUESTIONS.length / 2)
const COLUMNS = [QUESTIONS.slice(0, half), QUESTIONS.slice(half)]

function Faq() {
  return (
    <Section id="faqs">
      <Scenery />
      <div className="faq-content">
        <h2 className="faq-title">
          <img src={faqTitle} alt="FAQs" draggable="false" />
        </h2>
        <div className="faq-list">
          {COLUMNS.map((column, i) => (
            <div className="faq-column" key={i}>
              {column.map((item) => (
                <Question key={item.question} {...item} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <a className="faq-conduct" href={LINKS.codeOfConduct} target="_blank" rel="noreferrer">
        MLH Code of Conduct
      </a>
    </Section>
  )
}

export default Faq
