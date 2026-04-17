import { BookOpen, BookMarked, Users, Clock, TrendingUp, ArrowRight } from 'lucide-react'

export default function Stats({ books, borrowings, history, onNavigate }) {
  const totalBooks = books.reduce((s, b) => s + b.total, 0)
  const availableBooks = books.reduce((s, b) => s + b.available, 0)
  const issuedBooks = totalBooks - availableBooks
  const activeBorrowers = borrowings.length
  const totalReturned = history.length

  const recentBorrowings = borrowings.slice(0, 5)
  const categories = [...new Set(books.map(b => b.category))]

  const statCards = [
    { label: 'Total Books', value: totalBooks, sub: `${books.length} titles`, icon: BookOpen, color: 'var(--gold)', bgColor: 'var(--gold-dim)' },
    { label: 'Available', value: availableBooks, sub: 'Ready to issue', icon: BookMarked, color: 'var(--green)', bgColor: 'var(--green-dim)' },
    { label: 'Currently Issued', value: issuedBooks, sub: `${activeBorrowers} active borrowers`, icon: Users, color: 'var(--blue)', bgColor: 'var(--blue-dim)' },
    { label: 'Total Returned', value: totalReturned, sub: 'All time', icon: TrendingUp, color: '#a78bfa', bgColor: 'rgba(167,139,250,0.12)' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Welcome */}
      <div style={styles.welcomeCard}>
        <div>
          <h2 style={styles.welcomeTitle}>Welcome back, Prof. Bhandwalkar 👋</h2>
          <p style={styles.welcomeSub}>Here's what's happening in the IT Department Library today.</p>
        </div>
        <button className="btn btn-gold" onClick={() => onNavigate('issue')}>
          Issue a Book <ArrowRight size={15} />
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        {statCards.map(card => {
          const Icon = card.icon
          return (
            <div key={card.label} className="card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <p style={styles.statLabel}>{card.label}</p>
                  <p style={{ ...styles.statValue, color: card.color }}>{card.value}</p>
                  <p style={styles.statSub}>{card.sub}</p>
                </div>
                <div style={{ ...styles.statIcon, background: card.bgColor }}>
                  <Icon size={20} color={card.color} strokeWidth={1.5} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Recent Borrowings */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title" style={{ fontSize: '15px' }}>Active Borrowings</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('active')}>
              View All
            </button>
          </div>
          {recentBorrowings.length === 0 ? (
            <div style={styles.empty}>
              <Clock size={24} color="var(--text-muted)" />
              <p>No active borrowings</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {recentBorrowings.map(b => (
                <div key={b.id} style={styles.borrowRow}>
                  <div style={styles.borrowAvatar}>{b.studentName[0]}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={styles.borrowName}>{b.studentName}</div>
                    <div style={styles.borrowBook}>{b.bookName}</div>
                  </div>
                  <span className="badge badge-blue">{b.class}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Category breakdown */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title" style={{ fontSize: '15px' }}>Book Categories</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('books')}>
              Manage
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {categories.slice(0, 7).map(cat => {
              const catBooks = books.filter(b => b.category === cat)
              const total = catBooks.reduce((s, b) => s + b.total, 0)
              const avail = catBooks.reduce((s, b) => s + b.available, 0)
              const pct = total > 0 ? Math.round((avail / total) * 100) : 100
              return (
                <div key={cat} style={styles.catRow}>
                  <span style={styles.catName}>{cat}</span>
                  <div style={styles.progressTrack}>
                    <div style={{ ...styles.progressBar, width: `${pct}%` }} />
                  </div>
                  <span style={styles.catCount}>{avail}/{total}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  welcomeCard: {
    background: 'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(91,156,246,0.06) 100%)',
    border: '1px solid var(--border-strong)',
    borderRadius: '16px',
    padding: '24px 28px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    gap: '16px', flexWrap: 'wrap',
  },
  welcomeTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '20px', fontWeight: '600',
    color: 'var(--text-primary)',
  },
  welcomeSub: { fontSize: '14px', color: 'var(--text-secondary)', marginTop: '4px' },
  statLabel: { fontSize: '12px', color: 'var(--text-muted)', fontWeight: '500', letterSpacing: '0.05em', textTransform: 'uppercase' },
  statValue: { fontSize: '32px', fontFamily: 'var(--font-display)', fontWeight: '700', margin: '4px 0' },
  statSub: { fontSize: '12px', color: 'var(--text-secondary)' },
  statIcon: { width: '44px', height: '44px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  empty: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', padding: '24px', color: 'var(--text-muted)', fontSize: '13px' },
  borrowRow: {
    display: 'flex', alignItems: 'center', gap: '10px',
    padding: '8px 12px',
    background: 'var(--bg-elevated)',
    borderRadius: '8px',
    border: '1px solid var(--border)',
  },
  borrowAvatar: {
    width: '30px', height: '30px', borderRadius: '6px',
    background: 'var(--gold-dim)', color: 'var(--gold)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '13px', fontWeight: '600', flexShrink: 0,
  },
  borrowName: { fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  borrowBook: { fontSize: '11px', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  catRow: { display: 'flex', alignItems: 'center', gap: '10px' },
  catName: { fontSize: '12px', color: 'var(--text-secondary)', width: '110px', flexShrink: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  progressTrack: { flex: 1, height: '6px', background: 'var(--bg-elevated)', borderRadius: '3px', overflow: 'hidden' },
  progressBar: { height: '100%', background: 'linear-gradient(90deg, #c9a84c, #e4c97e)', borderRadius: '3px', transition: 'width 0.3s' },
  catCount: { fontSize: '11px', color: 'var(--text-muted)', width: '36px', textAlign: 'right', flexShrink: 0 },
}
