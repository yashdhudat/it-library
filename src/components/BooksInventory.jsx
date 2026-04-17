import { useState } from 'react'
import { Plus, Search, Edit2, Trash2, BookOpen, X, Save } from 'lucide-react'

const CATEGORIES = ['Programming','Database','Networking','OS','Data Structures','Software Engg','Algorithms','Mathematics','Architecture','AI/ML','Web Dev','Compiler','Theory','Multimedia','Hardware','Electronics','HCI','Management','Aptitude','Reference','Other']

export default function BooksInventory({ books, borrowings, onAddBook, onUpdateBook, onDeleteBook }) {
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [editBook, setEditBook] = useState(null)
  const [form, setForm] = useState({ title: '', author: '', isbn: '', category: 'Computer Science', total: 1 })
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const categories = ['All', ...CATEGORIES]
  const filtered = books.filter(b =>
    (filterCat === 'All' || b.category === filterCat) &&
    (b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.isbn.includes(search))
  )

  const openAdd = () => {
    setEditBook(null)
    setForm({ title: '', author: '', isbn: '', category: 'Computer Science', total: 1 })
    setShowModal(true)
  }

  const openEdit = (book) => {
    setEditBook(book)
    setForm({ title: book.title, author: book.author, isbn: book.isbn, category: book.category, total: book.total })
    setShowModal(true)
  }

  const handleSave = () => {
    if (!form.title.trim() || !form.author.trim()) return
    if (editBook) {
      const diff = parseInt(form.total) - editBook.total
      onUpdateBook(editBook.id, {
        ...form,
        total: parseInt(form.total),
        available: Math.max(0, editBook.available + diff),
      })
    } else {
      onAddBook({ ...form, total: parseInt(form.total) })
    }
    setShowModal(false)
  }

  const handleDelete = (id) => {
    const isActive = borrowings.some(b => b.bookId === id)
    if (isActive) { alert('Cannot delete: book currently has active borrowings.'); return }
    onDeleteBook(id)
    setDeleteConfirm(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Controls */}
      <div style={styles.controls}>
        <div style={styles.searchWrap}>
          <Search size={15} color="var(--text-muted)" style={styles.searchIcon} />
          <input
            className="form-input"
            style={{ paddingLeft: '36px', maxWidth: '280px' }}
            placeholder="Search books, author, ISBN…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="form-select" style={{ maxWidth: '180px' }} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <button className="btn btn-gold" onClick={openAdd}>
          <Plus size={16} /> Add Book
        </button>
      </div>

      {/* Summary */}
      <div style={styles.summary}>
        <span className="text-muted" style={{ fontSize: '13px' }}>
          Showing <strong style={{ color: 'var(--text-primary)' }}>{filtered.length}</strong> of {books.length} books
        </span>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          Total copies: <strong className="text-gold">{books.reduce((s, b) => s + b.total, 0)}</strong> &nbsp;|&nbsp;
          Available: <strong className="text-green">{books.reduce((s, b) => s + b.available, 0)}</strong>
        </span>
      </div>

      {/* Table */}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Book No</th>
              <th>Book Title</th>
              <th>Author</th>
              <th>ISBN</th>
              <th>Category</th>
              <th>Total</th>
              <th>Available</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  <BookOpen size={24} style={{ display: 'block', margin: '0 auto 8px' }} />
                  No books found
                </td>
              </tr>
            ) : filtered.map((book, idx) => (
              <tr key={book.id}>
                <td style={{ color: 'var(--text-muted)', width: '70px', fontFamily: 'monospace', fontSize: '12px' }}>{book.bookNo || idx + 1}</td>
                <td style={{ maxWidth: '200px' }}>
                  <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: '500' }}>{book.title}</div>
                </td>
                <td style={{ color: 'var(--text-secondary)' }}>{book.author}</td>
                <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--text-muted)' }}>{book.isbn || '—'}</td>
                <td><span className="badge badge-gold">{book.category}</span></td>
                <td style={{ textAlign: 'center', fontWeight: '600' }}>{book.total}</td>
                <td style={{ textAlign: 'center' }}>
                  <strong style={{ color: book.available > 0 ? 'var(--green)' : 'var(--red)' }}>
                    {book.available}
                  </strong>
                </td>
                <td>
                  <span className={`badge ${book.available > 0 ? 'badge-green' : 'badge-red'}`}>
                    {book.available > 0 ? 'Available' : 'All Issued'}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn btn-ghost btn-sm" style={{ padding: '6px 10px' }} onClick={() => openEdit(book)}>
                      <Edit2 size={13} />
                    </button>
                    <button className="btn btn-danger btn-sm" style={{ padding: '6px 10px' }} onClick={() => setDeleteConfirm(book.id)}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <h2 className="modal-title" style={{ marginBottom: 0 }}>{editBook ? 'Edit Book' : 'Add New Book'}</h2>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Book Title *</label>
                <input className="form-input" placeholder="Enter book title" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Author *</label>
                <input className="form-input" placeholder="Author name" value={form.author} onChange={e => setForm(p => ({ ...p, author: e.target.value }))} />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">ISBN</label>
                  <input className="form-input" placeholder="ISBN number" value={form.isbn} onChange={e => setForm(p => ({ ...p, isbn: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Total Copies *</label>
                  <input className="form-input" type="number" min="1" value={form.total} onChange={e => setForm(p => ({ ...p, total: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-select" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
              <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="btn btn-gold" style={{ flex: 2, justifyContent: 'center' }} onClick={handleSave}>
                <Save size={15} /> {editBook ? 'Save Changes' : 'Add Book'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '380px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', marginBottom: '16px' }}>🗑️</div>
            <h2 className="modal-title" style={{ textAlign: 'center' }}>Delete Book?</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
              This action cannot be undone. The book will be permanently removed from the library.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn btn-danger" style={{ flex: 1, justifyContent: 'center' }} onClick={() => handleDelete(deleteConfirm)}>
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  controls: { display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' },
  searchWrap: { position: 'relative', flex: 1, minWidth: '200px' },
  searchIcon: { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' },
  summary: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' },
}
