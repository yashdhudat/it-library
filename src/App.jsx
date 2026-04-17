import { useState, useEffect } from 'react'
import Login from './components/Login'
import Dashboard from './components/Dashboard'

// Actual books from PREC Loni — IT Dept Library (as per Ma'am's list)
const mk = (id, no, title, author, category, qty) => ({ id, bookNo: no, title, author, isbn: '', category, total: qty, available: qty })

const SEED_BOOKS = [
  mk(1,1,'Compiler Design','Doctor OG Kakde','Compiler',1),
  mk(2,2,'Problem Solving And Object Oriented Programming','Prajakta R Thakare','Programming',1),
  mk(3,3,'Database System','S.G. Date','Database',1),
  mk(4,4,'Compiler Principles & Techniques','Alfred V Aho','Compiler',1),
  mk(5,5,'Design and Analysis of Algorithm','Suraj Redekar','Algorithms',1),
  mk(6,6,'Unix Concepts and Programming','Morgan Sethuraman','OS',1),
  mk(7,7,'Programming and Problem Solving','Kavita Sultanpure','Programming',1),
  mk(8,8,'Higher Engineering Mathematics','B V Rammna','Mathematics',1),
  mk(9,9,'Wireless Communication','U S Shah','Networking',1),
  mk(10,10,'Software Engineering','M A Ansari','Software Engg',1),
  mk(11,11,'Engineering Mathematics','Bali, Succena, Iyengar','Mathematics',1),
  mk(12,12,'IBM PC and Clones','B Govindarajalu','Hardware',1),
  mk(13,13,'IBM PC Assembly Language and Programming','Peter Abel','Programming',1),
  mk(14,14,'Multimedia Technologies','A P Godse, D A Godse','Multimedia',1),
  mk(15,15,'Discrete Mathematical Structures','G Shankar Rao','Mathematics',1),
  mk(16,16,'Computer Algorithm','Ellis Horowitz','Algorithms',1),
  mk(17,17,'Theory of Computation','Dr. Parikshit','Theory',1),
  mk(18,18,'Fundamentals of Rational Rose','U Rational','Software Engg',1),
  mk(19,19,'Advanced Engineering Mathematics','H K Das','Mathematics',1),
  mk(20,20,'Applied Mathematics','P M Wartikar','Mathematics',1),
  mk(21,21,'Distributed Operating System','Pradeep K Sinha','OS',1),
  mk(22,22,'Discrete Mathematics and Structures','Satinder Bal Gupta','Mathematics',1),
  mk(23,23,'Principles of Compiler Design','Alphred Aho','Compiler',1),
  mk(24,24,'Structured COBOL Programming','Stern','Programming',1),
  mk(25,25,'Microprocessor and Microprocessor Based System Design','Mohamed Rafiquzzaman','Hardware',1),
  mk(26,26,'Visual Basic 6','Gary Cornell','Programming',1),
  mk(27,27,'Engineering Mathematics 2','Dr Shridhar Deo','Mathematics',1),
  mk(28,28,'Data Communication and Networking','Behrouz A Forouzan','Networking',1),
  mk(29,29,'Working with Windows 2000 Server','NIIT','OS',1),
  mk(30,30,'Human Computer Interface','Niesh Uke','HCI',1),
  mk(31,31,'Software Testing','M G Limaye','Software Engg',1),
  mk(32,32,'Organizational Behavior','Stephen P Robbins','Management',1),
  mk(33,33,'Data Structures','Seymour Lipschutz','Data Structures',1),
  mk(34,34,'Computer Networks','Andrew Tanenbaum','Networking',1),
  mk(35,35,'Microprocessor Architecture Programming','Ramesh S. Gaonkar','Hardware',1),
  mk(36,36,'Red Hat Fedora Linux 3','Christopher Negus','OS',1),
  mk(37,37,'JTO','Satya Prakashan','Reference',1),
  mk(38,38,'Numerical Method','M K Jain, R K Jain','Mathematics',1),
  mk(39,39,'Operating System Principles','Abraham Silberschatz','OS',1),
  mk(40,40,'Software Engineering','Roger Pressman','Software Engg',1),
  mk(41,41,'Visual Basic 6 Programming','Steven Holzner','Programming',1),
  mk(42,42,'C Programming','Aptech Computer Education','Programming',1),
  mk(43,43,'Master of Data Structures Through C Language','J B Dikshit','Data Structures',1),
  mk(44,44,'Multimedia and Multimedia Communication','C T Bhunia','Multimedia',1),
  mk(45,45,'SQL Server 2008','Michel Rishim','Database',1),
  mk(46,46,'Visual Basic 6','Steven Holzner','Programming',1),
  mk(47,47,'Data Mining, Data Warehousing and OLAP','Gajendra Sharma','Database',1),
  mk(48,48,'Object Oriented Programming with C++','E Balgurusamy','Programming',1),
  mk(49,49,'Essentials of Oracle','NIIT','Database',1),
  mk(50,50,'Advanced MS DOS Programming','Ray Duncan','Programming',1),
  mk(51,51,'Fundamentals of Programming Languages','Chaitanya Patil','Programming',1),
  mk(52,52,'Computer Networks','Andrew Tanenbaum','Networking',1),
  mk(53,53,'Fundamentals of Data Structures in Pascal','Ellis Horowitz','Data Structures',1),
  mk(54,54,'Notes for Computer Course','Fadke, Moghe','Reference',1),
  mk(55,55,'Winix System V/6830 Release 3','Wipro Information Technology','OS',1),
  mk(56,56,'Windows NT Server 4 in 21 Days','Peter T Davis','OS',1),
  mk(57,57,'Microprocessor Microcontroller Based Design','A P Godse','Hardware',1),
  mk(58,58,'Advanced Engineering Mathematics','Peter V O\'Neil','Mathematics',1),
  mk(59,59,'Introduction to Artificial Intelligence','Eugene Charniak','AI/ML',1),
  mk(60,60,'Object Oriented Modelling and Design','S D Joshi','Software Engg',1),
  mk(61,61,'Yashwant Kanetkar\'s C#.NET','Yashwant Kanetkar','Programming',1),
  mk(62,62,'Introduction to Data Structures','Bhagat Singh','Data Structures',1),
  mk(63,63,'Design and Analysis of Algorithm','A A Puntambekar','Algorithms',1),
  mk(64,64,'The Design of UNIX Operating System','Maurice J Bach','OS',1),
  mk(65,65,'Advanced Databases','S P Rangdale','Database',1),
  mk(66,66,'Advanced Computer Architecture','S R Bhupiyani','Architecture',1),
  mk(67,67,'Computer Network Technology','V S Bagad','Networking',1),
  mk(68,68,'Problem Solving And Object Oriented Programming','Sharmishtha Desai','Programming',1),
  mk(69,69,'Digital Signal Processing','R A Baraple','Electronics',1),
  mk(70,70,'Internet and Web Programming','Prakaj B Brahmankar','Web Dev',1),
  mk(71,71,'Digital Image Processing','Dhananjay K Theckedath','AI/ML',1),
  mk(72,72,'Operating System and Administration','Rajesh N Phursule','OS',1),
  mk(73,73,'Multimedia Systems','S Gawli','Multimedia',1),
  mk(74,74,'Software Engineering','M A Ansari','Software Engg',1),
  mk(75,75,'Neural Networks and Fuzzy Logic','A Vinod Kumar','AI/ML',1),
  mk(76,76,'Problem Solving And Object Oriented Programming','Prajakta R Thakare','Programming',1),
  mk(77,77,'Multimedia Techniques','A P Godse','Multimedia',1),
  mk(78,78,'Modern Digital Electronics','R P Jain','Electronics',1),
  mk(79,79,'Microprocessor and Microcontroller Technology','A P Godse, D A Godse','Hardware',1),
  mk(80,80,'Web Application Development','A A Puntambekar','Web Dev',1),
  mk(81,81,'Oracle Developer 2000','Ivan Bayross','Database',1),
  mk(82,82,'Web Engineering and Technology','A A Puntambekar','Web Dev',1),
  mk(83,83,'Machine Learning','Sushant R Gote','AI/ML',1),
  mk(84,84,'Object Oriented Modeling and Design','S D Joshi','Software Engg',1),
  mk(85,85,'Advanced Java Programming','Dr A S Arunachalam, Dr S Perumal, Dr R Gopinath','Programming',2),
  mk(86,86,'Quantitative Aptitude','Dr R S Aggarwal','Aptitude',13),
  mk(87,87,'Logical Reasoning','Dr R S Aggarwal, S Chand','Aptitude',5),
  mk(88,88,'Database System','S K Singh','Database',1),
  mk(89,89,'Computer Networking: A Top-Down Approach','James F Kurose, Keith W Ross','Networking',1),
  mk(90,90,'Quantitative Aptitude','MITCON','Aptitude',1),
  mk(91,91,'Let Us C','Yashwant Kanetkar','Programming',1),
  mk(92,92,'JAVA Programming','D Kavitha, M Neelamegan','Programming',1),
  mk(93,93,'Object-Oriented Programming in C++','Rajesh K Shukla','Programming',2),
  mk(94,94,'High Performance Computing','Chitrakant Banchhor','Architecture',1),
  mk(95,95,'Object Oriented Modeling and Design','M A Ansari','Software Engg',1),
  mk(96,96,'SQL, PL/SQL — The Programming Language of Oracle','Ivan Bayross','Database',1),
  mk(97,97,'IoT','I A Dhotre','Networking',1),
  mk(98,98,'Software Testing & Quality Assurance','Ms Jyoti J Malhotra, Mrs Bhavana S Tiple','Software Engg',1),
  mk(99,99,'Software Testing & Quality Assurance','Nihar Ranjan','Software Engg',1),
  mk(100,100,'DBMS Applications','Seema Kedar','Database',1),
  mk(101,101,'Network and Information Security','V S Bagad, I A Dhotre','Networking',1),
  mk(102,102,'Theory of Computation','Shirish S Sane','Theory',1),
  mk(103,103,'Software Design Methodologies and Testing','Ragib Nasri','Software Engg',1),
  mk(104,104,'Processor Architecture & Interface','U S Shah','Hardware',1),
  mk(105,105,'Logic Design and Computer Organization','Prof Baphana R M, Sandeep Wali, Prof Shrikant Velankar','Architecture',1),
  mk(106,106,'Theory of Computation','Dilip Kumar Sultania','Theory',1),
  mk(107,107,'Software Testing & Quality Assurance','Dr K S Wagh, Swapnil S Shibde','Software Engg',1),
  mk(108,108,'Software Modeling and Design','Tulshiram Sule, Poonam Sonwalkar-Sule, Swapnil N Patil','Software Engg',1),
  mk(109,109,'Theory of Computation','A A Puntambekar','Theory',1),
  mk(110,110,'Wireless Communication','Vilas S Bagad, Santosh V Purkar','Networking',1),
  mk(111,111,'Data Structure & Files','Pankaj B Brahmankar','Data Structures',1),
  mk(112,112,'Data Structure & Files','Dilip Kumar Sultania','Data Structures',1),
  mk(113,113,'Multimedia Technology','Rupali M Bora, Sunita N Chaudhari','Multimedia',1),
  mk(114,114,'Operating System and Administration','Rajesh N Phursule, Amol R Kalugade, Santosh A Darade','OS',1),
  mk(115,115,'Theory of Computation','A A Puntambekar','Theory',1),
  mk(116,116,'Design & Analysis of Algorithm','A A Puntambekar','Algorithms',1),
  mk(117,117,'Processor Architecture','A P Godse, Dr D A Godse','Hardware',1),
  mk(118,118,'Software Modeling and Design','A A Puntambekar','Software Engg',1),
  mk(119,119,'Generative AI for Everyone','Kartik Sabesan, Sivagamisundari, Nilip Dutta','AI/ML',1),
  mk(120,120,'UG-ET/JF/SET Solved PYQ Papers — Computer Science & Applications','Mr S P Sajjan','Reference',1),
  mk(121,121,'GATE Practice Booklet — Computer Science & Technology','Y V Gopala Krishna Murthy','Reference',1),
  mk(122,122,'Discrete Structures','Dr Purnima P Patwardhan','Mathematics',1),
]

// Bump this string any time SEED_BOOKS changes — forces a localStorage reset
const SEED_VERSION = 'v2-prec-122books'

function loadData(key, fallback) {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : fallback
  } catch { return fallback }
}

function saveData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
}

// If seed version changed, wipe old book cache and load fresh SEED_BOOKS
function initBooks() {
  const storedVersion = localStorage.getItem('lib_seed_version')
  if (storedVersion !== SEED_VERSION) {
    localStorage.removeItem('lib_books')
    localStorage.setItem('lib_seed_version', SEED_VERSION)
    return SEED_BOOKS
  }
  return loadData('lib_books', SEED_BOOKS)
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => loadData('lib_auth', false))
  const [books, setBooks] = useState(() => initBooks())
  const [borrowings, setBorrowings] = useState(() => loadData('lib_borrowings', []))
  const [history, setHistory] = useState(() => loadData('lib_history', []))

  useEffect(() => { saveData('lib_auth', isLoggedIn) }, [isLoggedIn])
  useEffect(() => { saveData('lib_books', books) }, [books])
  useEffect(() => { saveData('lib_borrowings', borrowings) }, [borrowings])
  useEffect(() => { saveData('lib_history', history) }, [history])

  const handleLogin = () => setIsLoggedIn(true)
  const handleLogout = () => setIsLoggedIn(false)

  const addBook = (book) => {
    const newBook = { ...book, id: Date.now(), available: book.total }
    setBooks(prev => [...prev, newBook])
  }

  const updateBook = (id, updates) => {
    setBooks(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b))
  }

  const deleteBook = (id) => {
    setBooks(prev => prev.filter(b => b.id !== id))
  }

  const issueBook = (entry) => {
    const id = Date.now()
    const newEntry = { ...entry, id, issuedAt: new Date().toISOString(), status: 'active' }
    setBorrowings(prev => [...prev, newEntry])
    setBooks(prev => prev.map(b =>
      b.id === entry.bookId ? { ...b, available: b.available - entry.quantity } : b
    ))
    return newEntry
  }

  const returnBook = (borrowingId) => {
    const entry = borrowings.find(b => b.id === borrowingId)
    if (!entry) return
    const returned = { ...entry, returnedAt: new Date().toISOString(), status: 'returned' }
    setHistory(prev => [returned, ...prev])
    setBorrowings(prev => prev.filter(b => b.id !== borrowingId))
    setBooks(prev => prev.map(b =>
      b.id === entry.bookId ? { ...b, available: b.available + entry.quantity } : b
    ))
  }

  if (!isLoggedIn) return <Login onLogin={handleLogin} />

  return (
    <Dashboard
      books={books}
      borrowings={borrowings}
      history={history}
      onAddBook={addBook}
      onUpdateBook={updateBook}
      onDeleteBook={deleteBook}
      onIssueBook={issueBook}
      onReturnBook={returnBook}
      onLogout={handleLogout}
    />
  )
}