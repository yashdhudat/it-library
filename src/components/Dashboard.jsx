import { useState } from 'react'
import {
  BookOpen, LayoutDashboard, BookCopy, UserCheck,
  History, LogOut, Menu, X, ChevronRight, GraduationCap
} from 'lucide-react'
import BooksInventory from './BooksInventory'
import IssueBook from './IssueBook'
import ActiveBorrowings from './ActiveBorrowings'
import HistoryView from './HistoryView'
import Stats from './Stats'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'books', label: 'Books Inventory', icon: BookCopy },
  { id: 'issue', label: 'Issue Book', icon: UserCheck },
  { id: 'active', label: 'Active Borrowings', icon: GraduationCap },
  { id: 'history', label: 'Return History', icon: History },
]

export default function Dashboard(props) {
  const [tab, setTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const { books, borrowings, history, onLogout, ...rest } = props

  const renderContent = () => {
    switch (tab) {
      case 'dashboard':
        return <Stats books={books} borrowings={borrowings} history={history} onNavigate={setTab} />
      case 'books':
        return <BooksInventory books={books} borrowings={borrowings} onAddBook={rest.onAddBook} onUpdateBook={rest.onUpdateBook} onDeleteBook={rest.onDeleteBook} />
      case 'issue':
        return <IssueBook books={books} onIssueBook={rest.onIssueBook} onNavigate={setTab} />
      case 'active':
        return <ActiveBorrowings borrowings={borrowings} books={books} onReturnBook={rest.onReturnBook} />
      case 'history':
        return <HistoryView history={history} books={books} />
      default:
        return null
    }
  }

  const currentNav = NAV.find(n => n.id === tab)

  return (
    <div style={styles.layout}>
      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div style={styles.overlay} onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside style={{ ...styles.sidebar, ...(sidebarOpen ? styles.sidebarOpen : {}) }}>
        <div style={styles.sidebarHeader}>
          <div style={styles.logoRow}>
            <div style={styles.logoIcon}>
              <BookOpen size={20} color="#c9a84c" strokeWidth={1.5} />
            </div>
            <div>
              <div style={styles.logoTitle}>IT Library</div>
              <div style={styles.logoSub}>PREC, Loni</div>
            </div>
          </div>
          <button style={styles.closeBtn} onClick={() => setSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav style={styles.nav}>
          {NAV.map(item => {
            const Icon = item.icon
            const active = tab === item.id
            return (
              <button
                key={item.id}
                style={{ ...styles.navItem, ...(active ? styles.navActive : {}) }}
                onClick={() => { setTab(item.id); setSidebarOpen(false) }}
              >
                <Icon size={17} strokeWidth={active ? 2.2 : 1.8} />
                <span>{item.label}</span>
                {active && <ChevronRight size={14} style={{ marginLeft: 'auto' }} />}
              </button>
            )
          })}
        </nav>

        <div style={styles.sidebarFooter}>
          <div style={styles.adminCard}>
            <div style={styles.adminAvatar}>KB</div>
            <div>
              <div style={styles.adminName}>Prof. K. Bhandwalkar</div>
              <div style={styles.adminRole}>Library Incharge</div>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'center', gap: '8px' }} onClick={onLogout}>
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={styles.main}>
        {/* Topbar */}
        <header style={styles.topbar}>
          <div style={styles.topLeft}>
            <button style={styles.menuBtn} onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            <div>
              <h1 style={styles.pageTitle}>{currentNav?.label}</h1>
            </div>
          </div>
          <div style={styles.topRight}>
            <span style={styles.topDate}>{new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
            <button className="btn btn-outline btn-sm" onClick={onLogout} style={{ gap: '6px' }}>
              <LogOut size={14} />
              <span style={{ display: 'none' }}>Logout</span>
            </button>
          </div>
        </header>

        {/* Content */}
        <div style={styles.content} className="animate-in" key={tab}>
          {renderContent()}
        </div>
      </main>
    </div>
  )
}

const styles = {
  layout: {
    display: 'flex',
    minHeight: '100vh',
    background: 'var(--bg-base)',
  },
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.5)',
    zIndex: 49,
    display: 'none',
  },
  sidebar: {
    width: '260px',
    minWidth: '260px',
    background: 'var(--bg-surface)',
    borderRight: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    position: 'sticky',
    top: 0,
    zIndex: 50,
    transition: 'transform 0.3s ease',
  },
  sidebarOpen: {},
  sidebarHeader: {
    padding: '20px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoRow: { display: 'flex', alignItems: 'center', gap: '12px' },
  logoIcon: {
    width: '40px', height: '40px',
    background: 'var(--gold-dim)',
    border: '1px solid var(--border-strong)',
    borderRadius: '10px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  logoTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '15px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  logoSub: { fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' },
  closeBtn: {
    background: 'none', border: 'none', cursor: 'pointer',
    color: 'var(--text-muted)', display: 'none', padding: '4px',
  },
  nav: {
    flex: 1,
    padding: '16px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    overflowY: 'auto',
  },
  navItem: {
    display: 'flex', alignItems: 'center', gap: '10px',
    padding: '10px 12px',
    borderRadius: '8px',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-secondary)',
    fontSize: '14px',
    fontFamily: 'var(--font-body)',
    fontWeight: '400',
    width: '100%',
    textAlign: 'left',
    transition: 'all 0.2s',
  },
  navActive: {
    background: 'var(--gold-dim)',
    color: 'var(--gold)',
    fontWeight: '500',
    border: '1px solid rgba(201,168,76,0.2)',
  },
  sidebarFooter: {
    padding: '16px',
    borderTop: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  adminCard: {
    display: 'flex', alignItems: 'center', gap: '10px',
    padding: '10px 12px',
    background: 'var(--bg-elevated)',
    borderRadius: '8px',
    border: '1px solid var(--border)',
  },
  adminAvatar: {
    width: '34px', height: '34px',
    background: 'linear-gradient(135deg, #c9a84c, #e4c97e)',
    borderRadius: '8px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '12px', fontWeight: '700', color: '#080d17',
    flexShrink: 0,
  },
  adminName: { fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)' },
  adminRole: { fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
    overflow: 'hidden',
  },
  topbar: {
    height: '64px',
    padding: '0 24px',
    background: 'var(--bg-surface)',
    borderBottom: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    flexShrink: 0,
    position: 'sticky', top: 0, zIndex: 10,
  },
  topLeft: { display: 'flex', alignItems: 'center', gap: '12px' },
  menuBtn: {
    background: 'none', border: 'none',
    cursor: 'pointer', color: 'var(--text-secondary)',
    display: 'none', padding: '6px',
    borderRadius: '6px',
  },
  pageTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '18px', fontWeight: '600',
    color: 'var(--text-primary)',
  },
  topRight: { display: 'flex', alignItems: 'center', gap: '12px' },
  topDate: { fontSize: '13px', color: 'var(--text-muted)' },
  content: {
    flex: 1,
    padding: '24px',
    overflowY: 'auto',
  },
}
