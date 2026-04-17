import { useState } from 'react'
import { BookOpen, User, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react'

const CLASSES = [
  'FE', 'SE', 'TE', 'BE'
]

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

export default function IssueBook({ books, onIssueBook, onNavigate }) {
  const today = new Date()
  const [form, setForm] = useState({
    studentName: '',
    class: 'FY B.Tech IT',
    bookId: '',
    quantity: 1,
    date: today.getDate(),
    month: MONTHS[today.getMonth()],
    day: DAYS[today.getDay() === 0 ? 5 : today.getDay() - 1],
  })
  const [success, setSuccess] = useState(null)
  const [error, setError] = useState('')

  const availableBooks = books.filter(b => b.available > 0)
  const selectedBook = books.find(b => b.id === parseInt(form.bookId))

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.studentName.trim()) { setError('Student name is required.'); return }
    if (!form.bookId) { setError('Please select a book.'); return }
    if (!selectedBook) { setError('Book not found.'); return }
    if (form.quantity < 1) { setError('Quantity must be at least 1.'); return }
    if (form.quantity > selectedBook.available) {
      setError(`Only ${selectedBook.available} copies available.`); return
    }
    const entry = onIssueBook({
      studentName: form.studentName.trim(),
      class: form.class,
      bookId: parseInt(form.bookId),
      bookName: selectedBook.title,
      quantity: parseInt(form.quantity),
      date: form.date,
      month: form.month,
      day: form.day,
    })
    setSuccess(entry)
    setForm({
      studentName: '', class: 'FY B.Tech IT', bookId: '', quantity: 1,
      date: today.getDate(), month: MONTHS[today.getMonth()],
      day: DAYS[today.getDay() === 0 ? 5 : today.getDay() - 1],
    })
  }

  if (success) {
    return (
      <div style={styles.successWrap} className="animate-in">
        <div style={styles.successCard}>
          <div style={styles.successIcon}>
            <CheckCircle size={40} color="var(--green)" strokeWidth={1.5} />
          </div>
          <h2 style={styles.successTitle}>Book Issued Successfully!</h2>
          <div style={styles.receiptCard}>
            <div style={styles.receiptHeader}>
              <span style={styles.receiptLabel}>ISSUE RECEIPT</span>
              <span style={styles.receiptId}>#{success.id.toString().slice(-6)}</span>
            </div>
            <div style={styles.receiptDivider} />
            {[
              ['Student Name', success.studentName],
              ['Class', success.class],
              ['Book', success.bookName],
              ['Quantity', success.quantity],
              ['Day', success.day],
              ['Date', `${success.date} ${success.month}`],
              ['Issued At', new Date(success.issuedAt).toLocaleTimeString('en-IN')],
            ].map(([k, v]) => (
              <div key={k} style={styles.receiptRow}>
                <span style={styles.receiptKey}>{k}</span>
                <span style={styles.receiptVal}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button className="btn btn-outline" onClick={() => setSuccess(null)}>Issue Another Book</button>
            <button className="btn btn-gold" onClick={() => onNavigate('active')}>
              View Active Borrowings <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.page}>
      <div style={styles.formWrap}>
        <div style={styles.formHeader}>
          <div style={styles.formIconWrap}>
            <BookOpen size={22} color="var(--gold)" strokeWidth={1.5} />
          </div>
          <div>
            <h2 style={styles.formTitle}>Issue Book to Student</h2>
            <p style={styles.formSub}>Fill in the details to create a new borrowing entry</p>
          </div>
        </div>

        {availableBooks.length === 0 && (
          <div style={styles.warningBanner}>
            <AlertCircle size={15} />
            <span>No books are currently available in the library.</span>
          </div>
        )}

        {error && (
          <div style={styles.errorBanner}>
            <AlertCircle size={15} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Student Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}><User size={14} /> Student Details</h3>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Student Full Name *</label>
                <input
                  className="form-input"
                  placeholder="e.g. Rahul Sharma"
                  value={form.studentName}
                  onChange={e => set('studentName', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Class *</label>
                <select className="form-select" value={form.class} onChange={e => set('class', e.target.value)}>
                  {CLASSES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div style={styles.divider} />

          {/* Date Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>📅 Issue Date</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1.5fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  className="form-input"
                  type="number" min="1" max="31"
                  value={form.date}
                  onChange={e => set('date', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Month</label>
                <select className="form-select" value={form.month} onChange={e => set('month', e.target.value)}>
                  {MONTHS.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Day</label>
                <select className="form-select" value={form.day} onChange={e => set('day', e.target.value)}>
                  {DAYS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div style={styles.divider} />

          {/* Book Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}><BookOpen size={14} /> Book Details</h3>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Select Book *</label>
                <select
                  className="form-select"
                  value={form.bookId}
                  onChange={e => set('bookId', e.target.value)}
                  required
                >
                  <option value="">— Choose a book —</option>
                  {availableBooks.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.title} ({b.available} avail.)
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Quantity *</label>
                <input
                  className="form-input"
                  type="number" min="1"
                  max={selectedBook?.available || 1}
                  value={form.quantity}
                  onChange={e => set('quantity', e.target.value)}
                  required
                />
              </div>
            </div>

            {selectedBook && (
              <div style={styles.bookPreview}>
                <div style={styles.bookPreviewIcon}>📚</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '14px' }}>{selectedBook.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{selectedBook.author} · {selectedBook.category}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--green)', fontFamily: 'var(--font-display)' }}>{selectedBook.available}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>available</div>
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-gold btn-lg"
            style={{ marginTop: '8px', justifyContent: 'center' }}
            disabled={availableBooks.length === 0}
          >
            <BookOpen size={17} />
            Issue Book to Student
          </button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  page: { display: 'flex', justifyContent: 'center' },
  formWrap: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '16px',
    padding: '32px',
    width: '100%',
    maxWidth: '700px',
  },
  formHeader: { display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '28px' },
  formIconWrap: {
    width: '48px', height: '48px', borderRadius: '12px',
    background: 'var(--gold-dim)', border: '1px solid var(--border-strong)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  formTitle: { fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: '600' },
  formSub: { fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' },
  warningBanner: {
    display: 'flex', gap: '8px', alignItems: 'center',
    background: 'rgba(240,96,96,0.08)', border: '1px solid rgba(240,96,96,0.2)',
    color: 'var(--red)', padding: '10px 14px', borderRadius: '8px',
    fontSize: '13px', marginBottom: '20px',
  },
  errorBanner: {
    display: 'flex', gap: '8px', alignItems: 'center',
    background: 'var(--red-dim)', border: '1px solid rgba(240,96,96,0.25)',
    color: 'var(--red)', padding: '10px 14px', borderRadius: '8px',
    fontSize: '13px', marginBottom: '20px',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  section: { display: 'flex', flexDirection: 'column', gap: '16px' },
  sectionTitle: {
    display: 'flex', alignItems: 'center', gap: '8px',
    fontSize: '13px', fontWeight: '600',
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em', textTransform: 'uppercase',
  },
  divider: { height: '1px', background: 'var(--border)' },
  bookPreview: {
    display: 'flex', alignItems: 'center', gap: '14px',
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    padding: '14px',
  },
  bookPreviewIcon: { fontSize: '28px', flexShrink: 0 },
  successWrap: { display: 'flex', justifyContent: 'center', padding: '20px 0' },
  successCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '480px',
    width: '100%',
    textAlign: 'center',
  },
  successIcon: {
    width: '80px', height: '80px',
    background: 'var(--green-dim)',
    borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 20px',
  },
  successTitle: { fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '700', marginBottom: '24px' },
  receiptCard: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '20px',
    textAlign: 'left',
  },
  receiptHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  receiptLabel: { fontSize: '10px', letterSpacing: '0.15em', fontWeight: '700', color: 'var(--gold)', textTransform: 'uppercase' },
  receiptId: { fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'monospace' },
  receiptDivider: { height: '1px', background: 'var(--border)', margin: '12px 0' },
  receiptRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', padding: '5px 0' },
  receiptKey: { fontSize: '12px', color: 'var(--text-muted)', flexShrink: 0 },
  receiptVal: { fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)', textAlign: 'right' },
}
