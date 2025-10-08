import './TaskManager.css'
import { useState } from 'react'
import { useAppSelector } from '../store/hooks'
import type { rootStateType } from '../store/store'

export default function TaskManager() {
  const tasks = useAppSelector((state: rootStateType) => state.tasks.data);
  const [completedTasks, setCompletedTasks] = useState<Set<number>>(new Set());
  
  const handleCheckboxChange = (taskId: number) => {
    setCompletedTasks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return newSet;
    });
  };
  
  console.log(tasks);
  return (
    <div className="task-manager">
      {/* Header Section */}
      <div className="task-manager-header">
        <div className="header-content">
          <span className="task-icon">📋</span>
          <h1 className="header-title">Task Manager</h1>
        </div>
      </div>

      {/* Input Form Section */}
      <div className="input-form-section">
        <div className="input-form">
          <input
            type="text"
            className="task-input"
            placeholder="Công việc mới"
          />
          <select className="priority-select">
            <option value="">Ưu tiên</option>
            <option value="cao">Cao</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button className="add-button">THÊM</button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="filter-controls">
          <select className="status-filter">
            <option value="">Trạng thái</option>
            <option value="all">Tất cả</option>
            <option value="completed">Hoàn thành</option>
            <option value="incomplete">Chưa hoàn thành</option>
          </select>

          <select className="priority-filter">
            <option value="">Ưu tiên</option>
            <option value="all">Tất cả</option>
            <option value="high">Cao</option>
            <option value="medium">Medium</option>
            <option value="low">Thấp</option>
          </select>

          <input type="text" className="search-input" placeholder="Tìm kiếm" />
        </div>
      </div>

      {/* Task List Section */}
      <div className="task-list-section">
        <div className="task-list">
          {tasks.map((t) => (
            <div 
              className={`task-item ${completedTasks.has(t.id) ? 'completed' : ''}`} 
              key={t.id}
            >
              <input 
                type="checkbox" 
                className="task-checkbox" 
                checked={completedTasks.has(t.id)}
                onChange={() => handleCheckboxChange(t.id)}
              />
              <span className="task-name">{t.name}</span>
                <span className={`priority-badge ${t.priority.toLowerCase()}`}>
                {t.priority.toUpperCase()}
                </span>
              <div className="task-actions">
                <button className="delete-button">🗑️</button>
                <button className="edit-button">✏️</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
