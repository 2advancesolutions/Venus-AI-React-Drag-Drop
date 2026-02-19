import './Header.css'

function Header({ onCreateTask }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="header-title">🚀 Venus Task Board</h1>
          <span className="header-subtitle">Jira-Style Sprint Management</span>
        </div>
        <button className="create-task-btn" onClick={onCreateTask}>
          + Create Task
        </button>
      </div>
    </header>
  )
}

export default Header
