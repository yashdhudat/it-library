import { useState } from 'react'
import { Search, Clock, BookOpen, Download } from 'lucide-react'

export default function HistoryView({ history }) {
  const [search, setSearch] = useState('')

  const filtered = history.filter(h =>
    h.studentName.toLowerCase().includes(search.toLowerCase()) ||
    h.bookName.toLowerCase().includes(search.toLowerCase()) ||
    h.class.toLowerCase().includes(search.toLowerCase())
  )

  const exportCSV = () => {
    const header = ['Student Name', 'Class', 'Book', 'Quantity', 'Day', 'Date', 'Month', 'Issued At', 'Returned At']
    const rows = history.map(h => [
      h.studentName, h.class, h.bookName, h.quantity,
      h.day, h.date, h.month,
      new Date(h.issuedAt).toLocaleString('en-IN'),
      new Date(h.returnedAt).toLocaleString('en-IN'),
    ])
    const csv = [header, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `library-history-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={styles.controls}>
        <div style={styles.searchWrap}>
          <Search size={15} color="var(--text-muted)" style={styles.searchIcon} />
          <input
            className="form-input"
            style={{ paddingLeft: '36px' }}
            placeholder="Search history…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>{history.length}</strong> total returns
        </span>
        {history.length > 0 && (
          <button className="btn btn-outline btn-sm" onClick={exportCSV}>
            <Download size={14} /> Export CSV
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div style={styles.empty}>
          <Clock size={36} color="var(--text-muted)" strokeWidth={1} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', marginTop: '12px' }}>No Return History</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>Once books are returned, the history will appear here.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Class</th>
                <th>Book</th>
                <th>Qty</th>
                <th>Issue Date</th>
                <th>Returned On</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                    No results found
                  </td>
                </tr>
              ) : filtered.map((entry, idx) => {
                const duration = Math.round((new Date(entry.returnedAt) - new Date(entry.issuedAt)) / (1000 * 60 * 60 * 24))
                return (
                  <tr key={entry.id}>
                    <td style={{ color: 'var(--text-muted)', width: '40px' }}>{filtered.length - idx}</td>
                    <td style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{entry.studentName}</td>
                    <td><span className="badge badge-blue">{entry.class}</span></td>
                    <td style={{ maxWidth: '200px' }}>
                      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        <BookOpen size={12} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                        {entry.bookName}
                      </div>
                    </td>
                    <td style={{ textAlign: 'center' }}>{entry.quantity}</td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                      {entry.day}, {entry.date} {entry.month}
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                      {new Date(entry.returnedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td>
                      <span className={`badge ${duration <= 7 ? 'badge-green' : duration <= 14 ? 'badge-gold' : 'badge-red'}`}>
                        {duration === 0 ? 'Same day' : `${duration}d`}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

const styles = {
  controls: { display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' },
  searchWrap: { position: 'relative', flex: 1, maxWidth: '320px', minWidth: '180px' },
  searchIcon: { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' },
  empty: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', textAlign: 'center' },
}
