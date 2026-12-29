import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Logo from '../../components/Logo/Logo'
import './Home.css'

const NAV_LINKS = [
  ['#environments', 'Environments'],
  ['#adaptive', 'Adaptive AI'],
  ['#institutes', 'Institutes'],
  ['#faq', 'FAQ']
]

const ROLES = [
  {
    key: 'learner',
    title: 'Learner',
    sub: 'Learn, take tests, track performance & follow personalised paths',
    link: '/register?role=learner'
  },
  {
    key: 'teacher',
    title: 'Teacher',
    sub: 'Organise learning content, create assessments & monitor learners',
    link: '/register?role=teacher'
  },
  {
    key: 'institute',
    title: 'Institute',
    sub: 'Manage institute profile, teachers, learners & academic activities',
    link: '/register?role=institute'
  }
]

const ENVIRONMENTS = [
  {
    title: 'Individual Learning',
    desc: 'Study independently without joining an institute. Manage your own courses, track personal progress, and learn at your own pace.'
  },
  {
    title: 'Institutional Learning',
    desc: 'Join your college or school inside EduAarova. Teachers and institutes organise batches, materials, assessments, and monitor student progress.'
  }
]

const ADAPTIVE_CYCLE = [
  { step: '01', title: 'Learn a topic', desc: 'Complete a lesson or study material in your subject.' },
  { step: '02', title: 'Take a topic-wise test', desc: 'Check understanding right after finishing the topic.' },
  { step: '03', title: 'AI analyses performance', desc: 'Identifies strong and weak areas using your results.' },
  { step: '04', title: 'Recommends next target', desc: 'Factors in your available study time to suggest what to study next.' },
  { step: '05', title: 'Tracks & adapts again', desc: 'Continuously updates your learning path as you improve.' }
]

const ECOSYSTEM_ROWS = [
  {
    label: 'Beyond a traditional LMS',
    desc: 'Rather than only storing notes and tests, EduAarova connects learning activity, performance analysis, and available study time.'
  },
  {
    label: 'For teachers',
    desc: 'See how individual learners are performing across topics—not just an overall class score.'
  },
  {
    label: 'For institutes',
    desc: 'Manage departments, teachers, learners, notices, and structured academic learning from one panel.'
  }
]

const FAQS = [
  {
    q: 'How is EduAarova different from a regular LMS?',
    a: 'A regular LMS mainly hosts courses, materials, and tests. EduAarova is built to connect those activities with performance analysis and available study time so it can help learners decide what to learn next.'
  },
  {
    q: 'Can a learner use both individual and institutional learning?',
    a: 'Yes. Learners can study independently and also join their institute, switching between both environments from the same account.'
  },
  {
    q: 'Is the AI adaptive learning engine live right now?',
    a: 'The core individual, institutional, and assessment workflows are in place. The AI-powered adaptive cycle—combining test performance and study time to recommend next targets—is our next planned phase.'
  },
  {
    q: 'Who can sign up on EduAarova?',
    a: 'Learners, teachers, and institutes can each create a free account tailored to their responsibilities.'
  }
]

function Home() {
  const { isAuthenticated, user } = useAuth()
  const dashboardPath = user?.accountType ? `/${user.accountType}` : '/learner'

  return (
    <div className="ea">
      <main>
        {/* Hero */}
        <section className="ea-hero">
          <div className="container px-3 px-sm-4 ea-hero-grid">
            <div>
              <h1>Every learner is different. Their learning path should be too.</h1>
              <p>
                EduAarova is an adaptive education ecosystem connecting individual study,
                institutional learning, and performance analysis—helping learners decide what
                to learn next.
              </p>
              <div className="ea-hero-cta">
                <Link to={isAuthenticated ? dashboardPath : '/register'} className="ea-btn ea-btn-primary">
                  {isAuthenticated ? 'Open dashboard' : 'Create free account'}
                </Link>
                {!isAuthenticated && (
                  <Link to="/login" className="ea-btn ea-btn-outline">
                    Sign in
                  </Link>
                )}
              </div>
            </div>

            <div className="ea-picker">
              <div className="ea-picker-head">Choose your role</div>
              {ROLES.map((role) => (
                <Link key={role.key} to={role.link} className="ea-picker-item">
                  <div>
                    <div className="ea-picker-title">{role.title}</div>
                    <div className="ea-picker-sub">{role.sub}</div>
                  </div>
                  <i className="bi bi-arrow-right text-muted"></i>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Two Learning Environments */}
        <section id="environments" className="ea-section">
          <div className="container px-3 px-sm-4">
            <div className="ea-head">
              <h2>Two learning environments, one account</h2>
              <p>Switch seamlessly between self-paced study and structured institute classes.</p>
            </div>
            <div className="ea-grid-2">
              {ENVIRONMENTS.map((env) => (
                <div key={env.title} className="ea-cell">
                  <h3>{env.title}</h3>
                  <p>{env.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Adaptive Learning Cycle */}
        <section id="adaptive" className="ea-section ea-section-tint">
          <div className="container px-3 px-sm-4">
            <div className="ea-head">
              <h2>The adaptive learning cycle</h2>
              <p>
                Planned next phase—analysing performance, respecting available study time, and
                guiding what to study next instead of forcing every learner down the same syllabus.
              </p>
            </div>
            <ol className="ea-cycle">
              {ADAPTIVE_CYCLE.map((item) => (
                <li key={item.step} className="ea-cycle-step">
                  <span className="ea-cycle-num">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Institutes & Vision */}
        <section id="institutes" className="ea-section">
          <div className="container px-3 px-sm-4 ea-split">
            <div className="ea-split-copy">
              <h2>Built for the whole ecosystem</h2>
              <p>
                One platform linking learners, teachers, and institutes—eventually unifying
                individual and institutional data into a complete picture of progress.
              </p>
              <Link to="/register?role=institute" className="ea-btn ea-btn-primary ea-btn-sm">
                Register institute
              </Link>
            </div>
            <div className="ea-rows">
              {ECOSYSTEM_ROWS.map((row) => (
                <div key={row.label} className="ea-row">
                  <strong>{row.label}</strong>
                  <span>{row.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="ea-section ea-section-tint">
          <div className="container px-3 px-sm-4 ea-split">
            <div className="ea-split-copy">
              <h2>Common questions</h2>
              <p>About the EduAarova vision and how it works today.</p>
            </div>
            <div className="ea-faq">
              {FAQS.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="ea-footer">
        <div className="container px-3 px-sm-4 ea-footer-inner">
          <div className="d-flex align-items-center gap-3 flex-wrap">
            <Logo size={24} />
            <span>© {new Date().getFullYear()} EduAarova</span>
          </div>
          <nav aria-label="Footer navigation">
            {NAV_LINKS.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
            <Link to="/login">Sign in</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}

export default Home
