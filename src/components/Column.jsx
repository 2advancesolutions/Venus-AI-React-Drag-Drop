import { Droppable } from 'react-beautiful-dnd'
import Task from './Task'
import './Column.css'

function Column({ column, tasks, onDeleteTask }) {
  return (
    <div className="column">
      <div className="column-header">
        <h3 className="column-title">{column.title}</h3>
        <span className="column-count">{tasks.length}</span>
      </div>
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            className={`column-task-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.length === 0 ? (
              <div className="empty-column">
                <p>No tasks yet</p>
                <span>Drag tasks here or create a new one</span>
              </div>
            ) : (
              tasks.map((task, index) => (
                <Task
                  key={task.id}
                  task={task}
                  index={index}
                  onDelete={onDeleteTask}
                />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}

export default Column
