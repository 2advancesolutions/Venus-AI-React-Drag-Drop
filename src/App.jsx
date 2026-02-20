import { useState } from 'react'
import { DragDropContext } from 'react-beautiful-dnd'
import Board from './components/Board'
import Header from './components/Header'
import TaskModal from './components/TaskModal'
import './App.css'

function App() {
  const [columns, setColumns] = useState({
    backlog: {
      id: 'backlog',
      title: 'Backlog',
      taskIds: []
    },
    todo: {
      id: 'todo',
      title: 'To Do',
      taskIds: []
    },
    inProgress: {
      id: 'inProgress',
      title: 'In Progress',
      taskIds: []
    },
    done: {
      id: 'done',
      title: 'Done',
      taskIds: []
    }
  })

  const [tasks, setTasks] = useState({})
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [nextTaskId, setNextTaskId] = useState(1)

  const handleCreateTask = (taskData) => {
    const newTaskId = `task-${nextTaskId}`
    const newTask = {
      id: newTaskId,
      ...taskData,
      createdAt: new Date().toISOString()
    }

    setTasks(prev => ({
      ...prev,
      [newTaskId]: newTask
    }))

    setColumns(prev => ({
      ...prev,
      backlog: {
        ...prev.backlog,
        taskIds: [...prev.backlog.taskIds, newTaskId]
      }
    }))

    setNextTaskId(prev => prev + 1)
    setIsModalOpen(false)
  }

  const handleDeleteTask = (taskId) => {
    // Remove task from tasks object
    const { [taskId]: deleted, ...remainingTasks } = tasks
    setTasks(remainingTasks)

    // Remove task from its column
    setColumns(prev => {
      const newColumns = { ...prev }
      Object.keys(newColumns).forEach(columnId => {
        newColumns[columnId] = {
          ...newColumns[columnId],
          taskIds: newColumns[columnId].taskIds.filter(id => id !== taskId)
        }
      })
      return newColumns
    })
  }

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result

    // Dropped outside a droppable area
    if (!destination) {
      return
    }

    // Dropped in the same position
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return
    }

    // Moving within the same column
    if (source.droppableId === destination.droppableId) {
      setColumns(prev => {
        const column = prev[source.droppableId]
        const newTaskIds = Array.from(column.taskIds)
        newTaskIds.splice(source.index, 1)
        newTaskIds.splice(destination.index, 0, draggableId)

        return {
          ...prev,
          [source.droppableId]: {
            ...column,
            taskIds: newTaskIds
          }
        }
      })
      return
    }

    // Moving from one column to another
    setColumns(prev => {
      const startColumn = prev[source.droppableId]
      const finishColumn = prev[destination.droppableId]

      const startTaskIds = Array.from(startColumn.taskIds)
      startTaskIds.splice(source.index, 1)

      const finishTaskIds = Array.from(finishColumn.taskIds)
      finishTaskIds.splice(destination.index, 0, draggableId)

      return {
        ...prev,
        [source.droppableId]: {
          ...startColumn,
          taskIds: startTaskIds
        },
        [destination.droppableId]: {
          ...finishColumn,
          taskIds: finishTaskIds
        }
      }
    })
  }

  return (
    <div className="app">
      <Header onCreateTask={() => setIsModalOpen(true)} />
      <DragDropContext onDragEnd={onDragEnd}>
        <Board 
          columns={columns} 
          tasks={tasks}
          onDeleteTask={handleDeleteTask}
        />
      </DragDropContext>
      {isModalOpen && (
        <TaskModal
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateTask}
        />
      )}
    </div>
  )
}

export default App
