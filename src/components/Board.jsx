import Column from './Column'
import './Board.css'

function Board({ columns, tasks, onDeleteTask }) {
  const columnOrder = ['backlog', 'todo', 'inProgress', 'done']

  return (
    <div className="board">
      <div className="board-content">
        {columnOrder.map(columnId => {
          const column = columns[columnId]
          const columnTasks = column.taskIds.map(taskId => tasks[taskId])

          return (
            <Column
              key={column.id}
              column={column}
              tasks={columnTasks}
              onDeleteTask={onDeleteTask}
            />
          )
        })}
      </div>
    </div>
  )
}

export default Board
