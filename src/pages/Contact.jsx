import GlassPanel from '../components/GlassPanel'
import '../styles/pages.css'

const CONTACT_INFO = [
  { label: 'Email', value: 'hello@showcase.dev' },
  { label: 'Location', value: 'Remote' },
  { label: 'Hours', value: 'Mon–Fri, 9am–6pm' },
]

function Contact() {
  function handleSubmit(e) {
    e.preventDefault()
  }

  return (
    <div className="page">
      <h2>Contact</h2>
      <div className="contact-layout">
        <GlassPanel size="lg">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input type="text" name="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" required />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} required />
            </label>
            <button type="submit" className="btn">
              Send
            </button>
          </form>
        </GlassPanel>

        <div className="contact-info-list">
          {CONTACT_INFO.map(({ label, value }) => (
            <GlassPanel key={label} size="sm" tone="muted">
              <h3>{label}</h3>
              <p>{value}</p>
            </GlassPanel>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Contact
