import { useState } from 'react'
import { Search, RotateCcw, BookOpen, User, Calendar, X, CheckCircle } from 'lucide-react'

export default function ActiveBorrowings({ borrowings, books, onReturnBook }) {
  const [search, setSearch] = useState('')
  const [confirmReturn, setConfirmReturn] = useState(null)
  const [justReturned, setJustReturned] = useState(null)

  const filtered = borrowings.filter(b =>
    b.studentName.toLowerCase().includes(search.toLowerCase()) ||
    b.bookName.toLowerCase().includes(search.toLowerCase()) ||
    b.class.toLowerCase().includes(search.toLowerCase())
  )

  const handleReturn = (id) => {
    onReturnBook(id)
    setJustReturned(id)
    setConfirmReturn(null)
    setTimeout(() => setJustReturned(null), 3000)
  }

  const getDaysElapsed = (issuedAt) => {
    const diff = Date.now() - new Date(issuedAt).getTime()
    return Math.floor(diff / (1000 * 60 * 60 * 24))
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={styles.header}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{borrowings.length}</strong> active borrowings
          </div>
        </div>
        <div style={styles.searchWrap}>
          <Search size={15} color="var(--text-muted)" style={styles.searchIcon} />
          <input
            className="form-input"
            style={{ paddingLeft: '36px' }}
            placeholder="Search by student, book, class…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {justReturned && (
        <div style={styles.successBanner} className="animate-in">
          <CheckCircle size={16} color="var(--green)" />
          <span>Book returned successfully! Inventory updated.</span>
        </div>
      )}

      {/* Empty state */}
      {borrowings.length === 0 ? (
        <div style={styles.empty}>
          <BookOpen size={36} color="var(--text-muted)" strokeWidth={1} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', marginTop: '12px' }}>No Active Borrowings</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>All books are currently available in the library.</p>
        </div>
      ) : filtered.length === 0 ? (
        <div style={styles.empty}>
          <Search size={28} color="var(--text-muted)" />
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '8px' }}>No results match your search.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {filtered.map(entry => {
            const days = getDaysElapsed(entry.issuedAt)
            const isOverdue = days > 14
            return (
              <div key={entry.id} style={{ ...styles.card, ...(isOverdue ? styles.cardOverdue : {}) }}>
                <div style={styles.cardHeader}>
                  <div style={styles.avatar}>{entry.studentName[0].toUpperCase()}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={styles.studentName}>{entry.studentName}</div>
                    <div style={styles.studentClass}>{entry.class}</div>
                  </div>
                  {isOverdue && <span className="badge badge-red">Overdue</span>}
                </div>

                <div style={styles.bookRow}>
                  <BookOpen size={14} color="var(--gold)" strokeWidth={1.5} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={styles.bookName}>{entry.bookName}</div>
                    <div style={styles.bookQty}>Qty: {entry.quantity} {entry.quantity > 1 ? 'copies' : 'copy'}</div>
                  </div>
                </div>

                <div style={styles.dateRow}>
                  <Calendar size={13} color="var(--text-muted)" />
                  <span style={styles.dateText}>
                    Issued: {entry.day}, {entry.date} {entry.month}
                  </span>
                  <span style={{ ...styles.daysBadge, color: isOverdue ? 'var(--red)' : 'var(--text-muted)' }}>
                    {days === 0 ? 'Today' : `${days}d ago`}
                  </span>
                </div>

                <button
                  className="btn btn-success"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '4px' }}
                  onClick={() => setConfirmReturn(entry)}
                >
                  <RotateCcw size={14} />
                  Mark as Returned
                </button>
              </div>
            )
          })}
        </div>
      )}

      {/* Return Confirm Modal */}
      {confirmReturn && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '440px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 className="modal-title" style={{ marginBottom: 0 }}>Confirm Return</h2>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => setConfirmReturn(null)}>
                <X size={20} />
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px' }}>
              Are you sure you want to mark this book as returned?
            </p>
            <div style={styles.confirmDetails}>
              {[
                ['Student', confirmReturn.studentName],
                ['Class', confirmReturn.class],
                ['Book', confirmReturn.bookName],
                ['Qty', `${confirmReturn.quantity} copy/copies`],
                ['Issued On', `${confirmReturn.day}, ${confirmReturn.date} ${confirmReturn.month}`],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{k}</span>
                  <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setConfirmReturn(null)}>Cancel</button>
              <button className="btn btn-success" style={{ flex: 2, justifyContent: 'center' }} onClick={() => handleReturn(confirmReturn.id)}>
                <RotateCcw size={14} /> Confirm Return
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  header: { display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' },
  searchWrap: { position: 'relative', flex: 1, maxWidth: '340px', minWidth: '200px' },
  searchIcon: { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' },
  successBanner: {
    display: 'flex', gap: '10px', alignItems: 'center',
    background: 'var(--green-dim)', border: '1px solid rgba(62,207,142,0.25)',
    color: 'var(--green)', padding: '10px 14px', borderRadius: '8px', fontSize: '13px',
  },
  empty: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    padding: '60px 20px', textAlign: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '16px',
  },
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '14px',
    padding: '20px',
    display: 'flex', flexDirection: 'column', gap: '14px',
    transition: 'border-color 0.2s',
  },
  cardOverdue: { borderColor: 'rgba(240,96,96,0.3)' },
  cardHeader: { display: 'flex', alignItems: 'flex-start', gap: '12px' },
  avatar: {
    width: '40px', height: '40px', borderRadius: '10px',
    background: 'var(--gold-dim)', color: 'var(--gold)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '16px', fontWeight: '700', flexShrink: 0,
  },
  studentName: { fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)' },
  studentClass: { fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' },
  bookRow: {
    display: 'flex', gap: '10px', alignItems: 'flex-start',
    background: 'var(--bg-elevated)', borderRadius: '8px',
    padding: '10px 12px', border: '1px solid var(--border)',
  },
  bookName: { fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)', lineHeight: 1.3 },
  bookQty: { fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' },
  dateRow: { display: 'flex', alignItems: 'center', gap: '6px' },
  dateText: { fontSize: '12px', color: 'var(--text-secondary)', flex: 1 },
  daysBadge: { fontSize: '11px', fontWeight: '500' },
  confirmDetails: { background: 'var(--bg-elevated)', borderRadius: '10px', padding: '4px 14px' },
}
