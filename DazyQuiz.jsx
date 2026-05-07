import React, { useState } from 'react';

const DazyQuiz = () => {
  const [stage, setStage] = useState('email'); // email, quiz, results
  const [email, setEmail] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({
    busyBrain: 0,
    guilt: 0,
    scroller: 0,
    restless: 0,
    anxious: 0,
  });

  const questions = [
    {
      text: "When you try to wind down at night, what usually happens?",
      answers: [
        { text: "My mind keeps churning with thoughts and ideas", type: "busyBrain", weight: 2 },
        { text: "I feel like I should be doing something more productive", type: "guilt", weight: 2 },
        { text: "I end up scrolling without realising 2 hours have passed", type: "scroller", weight: 2 },
        { text: "I feel physically restless, can't sit still", type: "restless", weight: 2 },
        { text: "Anxiety takes over and my body feels tense", type: "anxious", weight: 2 },
      ],
    },
    {
      text: "What does your evening routine actually look like?",
      answers: [
        { text: "I'm still thinking about work, conversations, or ideas", type: "busyBrain", weight: 1 },
        { text: "I try to optimise something: check emails, plan tomorrow, learn something", type: "guilt", weight: 2 },
        { text: "Phone in hand, jumping between apps, news, TikTok", type: "scroller", weight: 2 },
        { text: "I pace, fidget, can't find a comfortable position", type: "restless", weight: 1 },
        { text: "My shoulders are tense, I hold my breath without realising", type: "anxious", weight: 1 },
      ],
    },
    {
      text: "How do you feel about taking time to do nothing?",
      answers: [
        { text: "It makes me anxious: what if I miss something?", type: "scroller", weight: 1 },
        { text: "Guilty. Like I'm wasting time I could be using better", type: "guilt", weight: 2 },
        { text: "Uncomfortable. My mind fills the silence with everything I haven't done", type: "busyBrain", weight: 1 },
        { text: "Restless. I need to be doing something with my body or brain", type: "restless", weight: 2 },
        { text: "Panicky. It feels like I'm supposed to be handling something", type: "anxious", weight: 2 },
      ],
    },
    {
      text: "When you're supposed to be relaxing, what actually happens?",
      answers: [
        { text: "I'm mentally reviewing my day or planning tomorrow", type: "busyBrain", weight: 2 },
        { text: "I feel restless and end up doing something productive instead", type: "guilt", weight: 1 },
        { text: "I reach for my phone almost automatically: it's a habit now", type: "scroller", weight: 2 },
        { text: "I can't get comfortable no matter what position I try", type: "restless", weight: 2 },
        { text: "My mind spins with worries and worst-case scenarios", type: "anxious", weight: 2 },
      ],
    },
    {
      text: "How does your body feel in the evening?",
      answers: [
        { text: "Alert and energised, like I'm still 'on'", type: "busyBrain", weight: 1 },
        { text: "Tense from holding myself together all day", type: "anxious", weight: 2 },
        { text: "Restless: like I need to move or fidget", type: "restless", weight: 2 },
        { text: "Wired from the day's stimulation", type: "scroller", weight: 1 },
        { text: "Wound up, like I haven't actually taken a break", type: "guilt", weight: 1 },
      ],
    },
    {
      text: "What's the hardest part about trying to switch off?",
      answers: [
        { text: "My brain won't stop running through ideas and to-dos", type: "busyBrain", weight: 2 },
        { text: "The guilt that I should be using this time 'better'", type: "guilt", weight: 2 },
        { text: "Breaking the habit: I just automatically pick up my phone", type: "scroller", weight: 2 },
        { text: "My body feels like it needs to do something, go somewhere", type: "restless", weight: 2 },
        { text: "Feeling unsafe or uncertain, like something's still unresolved", type: "anxious", weight: 2 },
      ],
    },
    {
      text: "When you finally lie down to sleep, what's usually happening?",
      answers: [
        { text: "My mind is still active, replaying conversations or planning", type: "busyBrain", weight: 2 },
        { text: "I'm thinking about all the things I didn't get to today", type: "guilt", weight: 1 },
        { text: "I'm checking my phone one more time before sleep", type: "scroller", weight: 2 },
        { text: "I'm still feeling physically restless", type: "restless", weight: 2 },
        { text: "My nervous system hasn't actually settled down", type: "anxious", weight: 2 },
      ],
    },
    {
      text: "What would actually help you switch off?",
      answers: [
        { text: "Something to anchor my attention away from my racing thoughts", type: "busyBrain", weight: 2 },
        { text: "Permission to stop optimising and just... be", type: "guilt", weight: 2 },
        { text: "A ritual that interrupts the scrolling habit without judgment", type: "scroller", weight: 2 },
        { text: "Something physical to ground me: to feel, touch, hold", type: "restless", weight: 2 },
        { text: "A way to tell my nervous system it's safe to settle", type: "anxious", weight: 2 },
      ],
    },
  ];

  const resultTypes = {
    busyBrain: {
      title: "The Busy Brain",
      description:
        "Your mind is still running at full speed. Ideas, thoughts, replays: they don't stop just because the day did.",
      howDazyHelps:
        "Dazy gives your busy brain something to anchor on. The ritual of tapping the stone, the guided thought dump, the body check-in: they all interrupt the loop and give your mind permission to step off the hamster wheel.",
    },
    guilt: {
      title: "The Guilt-Driven",
      description:
        "Even at night, you feel like you should be optimising, improving, doing. Rest feels like wasted time.",
      howDazyHelps:
        "Dazy reframes evening time as essential, not wasted. It's a ritual that says: this pause is part of how you actually take care of yourself. Not another thing to optimise. Just something to do with intention.",
    },
    scroller: {
      title: "The Scroller",
      description:
        "You know the pattern: one more thing, one more scroll, and suddenly it's midnight and you're wired instead of tired.",
      howDazyHelps:
        "Dazy breaks the scroll loop with a physical, tactile ritual. Instead of reaching for your phone to numb out, you reach for the stone. It's a different kind of anchor: one that actually helps you wind down instead of keeping you wired.",
    },
    restless: {
      title: "The Restless",
      description:
        "Your body can't settle. You pace, fidget, shift. Sitting still feels impossible, and scrolling is just a way to occupy the restlessness.",
      howDazyHelps:
        "Dazy gives your body something to do: to hold, to feel, to be present with. The stone is warm, touchable, grounding. It's a somatic anchor that helps your nervous system actually settle, not just distract.",
    },
    anxious: {
      title: "The Anxious",
      description:
        "Your nervous system hasn't switched off. Even when you try to relax, you feel tense, alert, like something's waiting to go wrong.",
      howDazyHelps:
        "Dazy is co-regulation in physical form. The guided sequence, the body check-in, the tactile stone: they all signal safety to your nervous system. It's not about forcing yourself to relax. It's about gradually teaching your body it's safe to settle.",
    },
  };

  const handleAnswer = (answerType, weight) => {
    setScores((prev) => ({
      ...prev,
      [answerType]: prev[answerType] + weight,
    }));
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setStage('results');
      // Submit to MailerLite when results are displayed
      submitToMailerLite(answerType);
    }
  };

  const submitToMailerLite = async (resultType) => {
    try {
      const response = await fetch('/.netlify/functions/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          quizResult: resultType,
        }),
      });

      if (!response.ok) {
        console.error('Failed to subscribe:', response.status);
      }
    } catch (error) {
      console.error('Error subscribing:', error);
    }
  };

  const getTopResult = () => {
    const topType = Object.keys(scores).reduce((a, b) =>
      scores[a] > scores[b] ? a : b
    );
    return resultTypes[topType];
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setStage('quiz');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #faf6f1 0%, #f5ede4 100%)',
        fontFamily: '"Crimson Text", serif',
        padding: '2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '600px',
          width: '100%',
          background: 'white',
          borderRadius: '8px',
          boxShadow: '0 8px 32px rgba(139, 90, 43, 0.08)',
          padding: '3rem 2.5rem',
          animation: 'fadeIn 0.5s ease-out',
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:ital@0;1&family=DM+Sans:wght@400;500;600&display=swap');

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          button {
            font-family: 'DM Sans', sans-serif;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          button:hover {
            transform: translateY(-2px);
          }

          input {
            font-family: 'DM Sans', sans-serif;
          }
        `}</style>

        {/* EMAIL STAGE */}
        {stage === 'email' && (
          <div style={{ animation: 'slideUp 0.6s ease-out' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div
                style={{
                  marginBottom: '1rem',
                  fontSize: '2.5rem',
                  fontFamily: '"Crimson Text", serif',
                }}
              >
                <span style={{ color: '#3a3a3a' }}>Dazy</span>
                <span style={{ color: '#a89080', marginLeft: '0.5rem' }}>Co</span>
              </div>
              <h1
                style={{
                  fontSize: '2rem',
                  fontWeight: 'normal',
                  color: '#5a4a3a',
                  margin: '0 0 0.5rem 0',
                  fontStyle: 'italic',
                }}
              >
                Why can't you switch off at night?
              </h1>
              <p
                style={{
                  fontSize: '1rem',
                  color: '#8b7355',
                  margin: '1rem 0 0 0',
                  fontWeight: '300',
                }}
              >
                Let's find out what's actually keeping you wired.
              </p>
            </div>

            <form onSubmit={handleEmailSubmit} style={{ marginTop: '2rem' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.95rem',
                  color: '#5a4a3a',
                  marginBottom: '0.5rem',
                  fontWeight: '500',
                }}
              >
                Your email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '1px solid #d9ccc0',
                  borderRadius: '4px',
                  fontSize: '1rem',
                  color: '#5a4a3a',
                  boxSizing: 'border-box',
                  marginBottom: '1.5rem',
                  backgroundColor: '#fdfbf8',
                }}
              />
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: '#8b6f47',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  letterSpacing: '0.5px',
                }}
              >
                Start the Quiz
              </button>
            </form>

            <p
              style={{
                fontSize: '0.85rem',
                color: '#a89080',
                textAlign: 'center',
                marginTop: '1.5rem',
                margin: '1.5rem 0 0 0',
              }}
            >
              We'll never spam you. Just one email about Dazy when it's ready.
            </p>
          </div>
        )}

        {/* QUIZ STAGE */}
        {stage === 'quiz' && (
          <div style={{ animation: 'slideUp 0.6s ease-out' }}>
            <div style={{ marginBottom: '2rem' }}>
              <div
                style={{
                  fontSize: '0.85rem',
                  color: '#a89080',
                  marginBottom: '1rem',
                }}
              >
                Question {currentQuestion + 1} of {questions.length}
              </div>
              <div
                style={{
                  height: '4px',
                  background: '#e8dfd5',
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    background: '#8b6f47',
                    width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </div>

            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: 'normal',
                color: '#5a4a3a',
                margin: '0 0 2rem 0',
                lineHeight: '1.4',
              }}
            >
              {questions[currentQuestion].text}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {questions[currentQuestion].answers.map((answer, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(answer.type, answer.weight)}
                  style={{
                    padding: '1rem',
                    background: '#fdfbf8',
                    border: '1px solid #d9ccc0',
                    borderRadius: '4px',
                    textAlign: 'left',
                    fontSize: '1rem',
                    color: '#5a4a3a',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#f5ede4';
                    e.target.style.borderColor = '#8b6f47';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = '#fdfbf8';
                    e.target.style.borderColor = '#d9ccc0';
                  }}
                >
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* RESULTS STAGE */}
        {stage === 'results' && (
          <div style={{ animation: 'slideUp 0.6s ease-out' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div
                style={{
                  marginBottom: '1rem',
                  fontSize: '2.5rem',
                  fontFamily: '"Crimson Text", serif',
                }}
              >
                <span style={{ color: '#3a3a3a' }}>Dazy</span>
                <span style={{ color: '#a89080', marginLeft: '0.5rem' }}>Co</span>
              </div>
              <h2
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 'normal',
                  color: '#5a4a3a',
                  margin: '0 0 1rem 0',
                }}
              >
                You're {getTopResult().title}
              </h2>
            </div>

            <div
              style={{
                background: '#fdfbf8',
                padding: '1.5rem',
                borderRadius: '4px',
                marginBottom: '1.5rem',
                borderLeft: '3px solid #8b6f47',
              }}
            >
              <p
                style={{
                  fontSize: '1rem',
                  color: '#5a4a3a',
                  lineHeight: '1.6',
                  margin: '0 0 1rem 0',
                }}
              >
                {getTopResult().description}
              </p>
              <h3
                style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: '#8b6f47',
                  margin: '1.5rem 0 0.5rem 0',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  fontSize: '0.85rem',
                }}
              >
                How Dazy helps
              </h3>
              <p
                style={{
                  fontSize: '1rem',
                  color: '#5a4a3a',
                  lineHeight: '1.6',
                  margin: '0.5rem 0 0 0',
                }}
              >
                {getTopResult().howDazyHelps}
              </p>
            </div>

            <div
              style={{
                background: '#f0e8e0',
                padding: '1.5rem',
                borderRadius: '4px',
                textAlign: 'center',
              }}
            >
              <p
                style={{
                  fontSize: '0.95rem',
                  color: '#5a4a3a',
                  margin: '0 0 1rem 0',
                  fontWeight: '500',
                }}
              >
                Dazy is coming soon.
              </p>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: '#8b7355',
                  margin: '0 0 1.5rem 0',
                }}
              >
                You're on the waitlist at <strong>{email}</strong>. We'll let you know as soon as it's ready.
              </p>
              <button
                onClick={() => {
                  setStage('email');
                  setEmail('');
                  setCurrentQuestion(0);
                  setScores({
                    busyBrain: 0,
                    guilt: 0,
                    scroller: 0,
                    restless: 0,
                    anxious: 0,
                  });
                }}
                style={{
                  padding: '0.75rem 1.5rem',
                  background: '#8b6f47',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  letterSpacing: '0.5px',
                }}
              >
                Take Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DazyQuiz;
