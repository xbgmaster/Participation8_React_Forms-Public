import { useState } from 'react'
import './App.css'
import PhoneField from './PhoneField'
import FeedbackField from './FeedbackField'
import CountrySelect from './CountrySelect'
import CheckboxForm from './CheckboxForm'
import SkillLevel from './SkillLevel'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        <PhoneField />
      </div>

      <div className="container">
        <FeedbackField />
      </div>

      <div className="container">
        <CountrySelect />
      </div>

      <div className="container">
        <CheckboxForm />
      </div>

      <div className="container">
        <SkillLevel />
      </div>
     
    </>
  )
}

export default App
