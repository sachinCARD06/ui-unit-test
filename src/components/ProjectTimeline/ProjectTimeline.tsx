import { useState } from 'react'
import './ProjectTimeline.css'

// Define types for our timeline data
type Status = 'completed' | 'in-progress' | 'pending'

interface Phase {
  name: string
  status: Status
}

const ProjectTimeline = () => {
  // Timeline data
  const [phases] = useState<Phase[]>([
    { name: 'Early Work', status: 'completed' },
    { name: 'POC', status: 'completed' },
    { name: 'AA Document', status: 'completed' },
    { name: 'Business Mgmt', status: 'completed' },
    { name: 'Internal Review', status: 'completed' },
    { name: 'Gypsum Plaster', status: 'completed' },
    { name: 'External Review', status: 'completed' },
    { name: 'Water proofing', status: 'completed' },
    { name: 'Water proofing', status: 'completed' },
    { name: 'Flooring', status: 'in-progress' },
    { name: 'Fabrication CRT', status: 'pending' },
    { name: 'Door Frame', status: 'pending' },
    { name: 'Internal Painting', status: 'pending' },
    { name: 'External painting', status: 'pending' },
    { name: 'Electrical', status: 'pending' },
    { name: 'Plumbing', status: 'pending' },
    { name: 'Solar System', status: 'pending' },
    { name: 'Lift Elevators', status: 'pending' },
    { name: 'Fire Fighting', status: 'pending' },
    { name: 'Garbage Chute', status: 'pending' },
    { name: 'Cleaning', status: 'pending' },
  ])

  // Calculate percentages
  const completedCount = phases.filter(phase => phase.status === 'completed').length
  const inProgressCount = phases.filter(phase => phase.status === 'in-progress').length
  const pendingCount = phases.filter(phase => phase.status === 'pending').length
  
  const completedPercentage = Math.round((completedCount / phases.length) * 100)
  const inProgressPercentage = Math.round((inProgressCount / phases.length) * 100)
  const pendingPercentage = Math.round((pendingCount / phases.length) * 100)

  return (
    <div className="timeline-container">
      {/* Header Section */}
      <div className="header-section">
        <div className="title-section">
          <h1 className="project-title">Project Timeline</h1>
          <div className="date-info">
            <span className="date-range">📅 2/1/2024 - 29/5/2025</span>
            <span className="duration">⏱️ <span className='duration-value'>185</span>/ 392 Days</span>
          </div>
        </div>
        <div className="status-section">
          <div className="status-item">
            Planned vs Actual : <span className="negative-value">-10%</span>
          </div>
          <div className="status-item">
            Delayed by: <span className="delay-value">20 Days</span>
          </div>
        </div>
      </div>

      {/* Progress Legend */}
      <div className="progress-legend">
        <div className="legend-item">
          <span className="legend-dot in-progress-dot"></span>
          <span className="legend-text">In progress: <strong>{inProgressPercentage}%</strong></span>
        </div>
        <div className="legend-item">
          <span className="legend-dot completed-dot"></span>
          <span className="legend-text">Completed: <strong>{completedPercentage}%</strong></span>
        </div>
        <div className="legend-item">
          <span className="legend-dot pending-dot"></span>
          <span className="legend-text">Pending: <strong>{pendingPercentage}%</strong></span>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="timeline-section">
        {/* START and END labels */}
        <div className="timeline-labels">
          <span className="start-label">START</span>
          <span className="end-label">END</span>
        </div>

        {/* Timeline Track */}
        <div className="timeline-track">
          {/* Background Timeline Line */}
          <div className="timeline-line-background"></div>
          
          {/* Progress Timeline Line */}
          <div className="timeline-line-progress"></div>
          
          {/* Timeline Points */}
          <div className="timeline-points">
            {phases.map((phase, index) => (
              <div 
                key={`${phase.name}-${index}`} 
                className={`timeline-point ${phase.status}`}
                title={phase.name}
              />
            ))}
          </div>
        </div>

        {/* Phase Labels */}
        <div className="phase-labels">
          {phases.map((phase, index) => (
            <div 
              key={`label-${phase.name}-${index}`}
              className="phase-label"
            >
              {phase.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectTimeline;
