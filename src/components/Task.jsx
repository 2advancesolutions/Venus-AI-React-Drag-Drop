import { Draggable } from 'react-beautiful-dnd'
import './Task.css'

function Task({ task, index, onDelete }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ff5630'
      case 'medium':
        return '#ff991f'
      case 'low':
        return '#36b37e'
      default:
        return '#6b778c'
    }
  }

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`task ${snapshot.isDragging ? 'dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <div className="task-header">
            <h4 className="task-title">{task.title}</h4>
            <button 
              className="task-delete"
              onClick={() => onDelete(task.id)}
              title="Delete task"
            >
              ×
            </button>
          </div>
          
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}

          <div className="task-footer">
            <span 
              className="task-priority"
              style={{ backgroundColor: getPriorityColor(task.priority) }}
            >
              {task.priority}
            </span>
            {task.assignee && (
              <span className="task-assignee" title={task.assignee}>
                {task.assignee.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
        </div>
      )}
    </Draggable>
  )
}

export default Task
