import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

const personalities = {
  'bold-adventurer': {
    name: 'Bold Adventurer',
    coffee: 'Double Espresso',
    tagline: 'You live for intensity',
    description: "You're fearless, energetic, and always ready for the next challenge."
  },
  'night-owl': {
    name: 'Night Owl',
    coffee: 'Red Eye (coffee + espresso shot)',
    tagline: 'Sleep is optional',
    description: 'You come alive after dark and need serious fuel to power through.'
  },
  'indulgent-treat': {
    name: 'Indulgent Treat',
    coffee: 'Mocha with Whip',
    tagline: 'Coffee is dessert',
    description: "You believe in treating yourself and savoring life's sweet moments."
  },
  'zen-minimalist': {
    name: 'Zen Minimalist',
    coffee: 'Black Coffee, Single Origin',
    tagline: 'Simple. Clean. Perfect.',
    description: 'You appreciate simplicity, quality, and finding peace in the essentials.'
  }
}

const questions = [
  {
    question: 'How do you start your morning?',
    answers: [
      { text: 'Jump out of bed ready to conquer the day', personality: 'bold-adventurer' },
      { text: 'What morning? I\'m a night person', personality: 'night-owl' },
      { text: 'Slow, cozy wake-up with extra pillows', personality: 'indulgent-treat' },
      { text: 'Peaceful meditation and stillness', personality: 'zen-minimalist' }
    ]
  },
  {
    question: 'Your ideal weekend activity?',
    answers: [
      { text: 'Hiking, rock climbing, something outdoorsy', personality: 'bold-adventurer' },
      { text: 'Gaming marathon until 4am', personality: 'night-owl' },
      { text: 'Brunch, spa day, treating yourself', personality: 'indulgent-treat' },
      { text: 'Quiet reading in a calm space', personality: 'zen-minimalist' }
    ]
  },
  {
    question: 'How do you handle stress?',
    answers: [
      { text: 'Power through with pure determination', personality: 'bold-adventurer' },
      { text: 'Procrastinate until the last minute, then panic-work', personality: 'night-owl' },
      { text: 'Self-care and comfort foods', personality: 'indulgent-treat' },
      { text: 'Deep breaths and finding inner peace', personality: 'zen-minimalist' }
    ]
  },
  {
    question: 'Your travel style?',
    answers: [
      { text: 'Backpacking, adventure sports, off the beaten path', personality: 'bold-adventurer' },
      { text: 'Cities that never sleep, nightlife exploration', personality: 'night-owl' },
      { text: 'Luxury resorts with all-inclusive pampering', personality: 'indulgent-treat' },
      { text: 'Quiet retreats, nature, digital detox', personality: 'zen-minimalist' }
    ]
  },
  {
    question: 'Your social preference?',
    answers: [
      { text: 'Leading the group, making things happen', personality: 'bold-adventurer' },
      { text: 'Late-night hangouts, after-hours crew', personality: 'night-owl' },
      { text: 'Intimate dinners with close friends', personality: 'indulgent-treat' },
      { text: 'One-on-one deep conversations', personality: 'zen-minimalist' }
    ]
  },
  {
    question: 'Pick a superpower:',
    answers: [
      { text: 'Super strength and fearlessness', personality: 'bold-adventurer' },
      { text: 'Never need sleep', personality: 'night-owl' },
      { text: 'Everything you touch turns luxurious', personality: 'indulgent-treat' },
      { text: 'Perfect inner calm, nothing bothers you', personality: 'zen-minimalist' }
    ]
  }
]

function App() {
  const [screen, setScreen] = useState('welcome') // welcome, quiz, results
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])

  // Trigger confetti when results screen shows
  useEffect(() => {
    if (screen === 'results') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      })
    }
  }, [screen])

  const handleStart = () => {
    setScreen('quiz')
    setCurrentQuestion(0)
    setAnswers([])
  }

  const handleAnswer = (personality) => {
    const newAnswers = [...answers, personality]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Calculate result
      setScreen('results')
    }
  }

  const calculateResult = () => {
    const counts = {}
    answers.forEach(answer => {
      counts[answer] = (counts[answer] || 0) + 1
    })

    let maxCount = 0
    let result = 'bold-adventurer'

    Object.keys(counts).forEach(key => {
      if (counts[key] > maxCount) {
        maxCount = counts[key]
        result = key
      }
    })

    return personalities[result]
  }

  const handleRestart = () => {
    setScreen('welcome')
    setCurrentQuestion(0)
    setAnswers([])
  }

  if (screen === 'welcome') {
    return (
      <div className="app">
        <div className="card welcome-card">
          <h1>Coffee Quiz</h1>
          <p className="subtitle">Find your perfect brew</p>
          <p className="description">
            Welcome to Basecamp Coffee! Take our quick personality quiz to discover
            which coffee matches your vibe.
          </p>
          <button onClick={handleStart} className="start-button">
            Start Quiz
          </button>
        </div>
      </div>
    )
  }

  if (screen === 'quiz') {
    const question = questions[currentQuestion]
    const progressPercentage = ((currentQuestion + 1) / questions.length) * 100

    return (
      <div className="app">
        <div className="card quiz-card">
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <div className="progress-text">
              Question {currentQuestion + 1} of {questions.length}
            </div>
          </div>
          <h2 className="question">{question.question}</h2>
          <div className="answers">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(answer.personality)}
                className="answer-button"
              >
                {answer.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (screen === 'results') {
    const result = calculateResult()
    return (
      <div className="app">
        <div className="card results-card">
          <h1 className="result-title">You're a {result.name}!</h1>
          <div className="coffee-name">{result.coffee}</div>
          <p className="tagline">"{result.tagline}"</p>
          <p className="result-description">{result.description}</p>
          <p className="cta">Visit your local Basecamp Coffee to try your perfect match!</p>
          <button onClick={handleRestart} className="restart-button">
            Take Quiz Again
          </button>
        </div>
      </div>
    )
  }
}

export default App
