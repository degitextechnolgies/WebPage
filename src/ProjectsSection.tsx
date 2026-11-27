import { useState, useMemo, useEffect } from 'react'
import { ArrowUpRight, Search, Sparkles, X, Layers, Cpu, Code2, Bot, FlaskConical, Globe } from 'lucide-react'
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatus,
} from './projectsData'

const STATUS_CLASS: Record<ProjectStatus, string> = {
  Launched: 'status-launched',
  Completed: 'status-completed',
  'Active Dev': 'status-active',
  Academic: 'status-academic',
  Experimental: 'status-experimental',
}

function getCategoryIcon(category: ProjectCategory) {
  switch (category) {
    case 'AI & Vision':
      return <Sparkles size={13} />
    case 'Software & Web':
      return <Code2 size={13} />
    case 'IoT & Hardware':
      return <Cpu size={13} />
    case 'Robotics':
      return <Bot size={13} />
    case 'Demo & Web':
      return <Globe size={13} />
    case 'Experimental':
      return <FlaskConical size={13} />
  }
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Featured' | ProjectCategory>('Featured')
  const [selectedStatus, setSelectedStatus] = useState<'All' | ProjectStatus>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: PROJECTS.length,
      Featured: PROJECTS.filter((p) => p.featured).length,
    }
    for (const p of PROJECTS) {
      counts[p.category] = (counts[p.category] || 0) + 1
    }
    return counts
  }, [])

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return PROJECTS.filter((project) => {
      if (selectedCategory === 'Featured' && !project.featured) return false
      if (selectedCategory !== 'All' && selectedCategory !== 'Featured' && project.category !== selectedCategory) {
        return false
      }
      if (selectedStatus !== 'All' && project.status !== selectedStatus) return false
      if (!q) return true
      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q)) ||
        (project.highlight?.toLowerCase().includes(q) ?? false)
      )
    })
  }, [selectedCategory, selectedStatus, searchQuery])

  const visibleProjects = useMemo(() => {
    if (showAll || selectedCategory !== 'All' || searchQuery.trim() !== '' || selectedStatus !== 'All') {
      return filteredProjects
    }
    return filteredProjects.slice(0, 9)
  }, [filteredProjects, showAll, selectedCategory, searchQuery, selectedStatus])

  const hasHiddenProjects =
    selectedCategory === 'All' &&
    searchQuery.trim() === '' &&
    selectedStatus === 'All' &&
    filteredProjects.length > 9

  return (
    <section id="projects" className="ref-projects-section">
      <div className="ref-projects-header-row">
        <div>
          <span className="ref-about-purple-tag">PORTFOLIO &amp; ENGINEERING ARCHIVE</span>
          <h2 className="ref-projects-heading">
            37+ Builds Across AI, Software, IoT &amp; Robotics.
          </h2>
          <p className="ref-projects-subheading">
            Separated clearly into launched products, completed builds, academic research, active development, and experimental R&amp;D.
          </p>
        </div>

        <div className="ref-portfolio-summary-grid">
          <div className="ref-summary-pill">
            <span className="ref-summary-num">37+</span>
            <span className="ref-summary-lbl">Total Builds</span>
          </div>
          <div className="ref-summary-pill">
            <span className="ref-summary-num">8</span>
            <span className="ref-summary-lbl">AI &amp; Vision</span>
          </div>
          <div className="ref-summary-pill">
            <span className="ref-summary-num">15</span>
            <span className="ref-summary-lbl">Software &amp; Web</span>
          </div>
          <div className="ref-summary-pill">
            <span className="ref-summary-num">9</span>
            <span className="ref-summary-lbl">IoT &amp; Robotics</span>
          </div>
        </div>
      </div>

      {/* Controls: Category Tabs + Search & Status Filter */}
      <div className="ref-projects-controls">
        <div className="ref-category-tabs" role="tablist" aria-label="Project categories">
          {PROJECT_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(cat)
                  setShowAll(false)
                }}
                className={`ref-cat-tab ${isActive ? 'is-active' : ''}`}
              >
                <span>{cat === 'Featured' ? '★ Featured' : cat}</span>
                <span className="ref-cat-count">{categoryCounts[cat] ?? 0}</span>
              </button>
            )
          })}
        </div>

        <div className="ref-projects-filters">
          <div className="ref-search-box">
            <Search size={14} className="ref-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tech (e.g. ESP32, React, YOLO)..."
              className="ref-search-input"
              aria-label="Search projects"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="ref-search-clear"
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as 'All' | ProjectStatus)}
            className="ref-status-select"
            aria-label="Filter by project status"
          >
            <option value="All">All Statuses</option>
            <option value="Launched">Launched</option>
            <option value="Completed">Completed</option>
            <option value="Active Dev">Active Dev</option>
            <option value="Academic">Academic</option>
            <option value="Experimental">Experimental</option>
          </select>
        </div>
      </div>

      {/* Projects Grid */}
      {visibleProjects.length === 0 ? (
        <div className="ref-projects-empty">
          <Layers size={28} />
          <p>No projects match your current filter. Try clearing the search or switching categories.</p>
          <button
            className="ref-btn-reset-filter"
            onClick={() => {
              setSelectedCategory('All')
              setSelectedStatus('All')
              setSearchQuery('')
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="ref-projects-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={`ref-project-card ${project.featured ? 'is-featured' : ''}`}
              onClick={() => setActiveProject(project)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveProject(project)
                }
              }}
              role="button"
              aria-label={`View details for ${project.title}`}
            >
              <div className="ref-project-card-top">
                <div className="ref-project-meta-left">
                  <span className="ref-project-num">{project.number}</span>
                  <span className="ref-project-cat-chip">
                    {getCategoryIcon(project.category)}
                    <span>{project.category}</span>
                  </span>
                </div>
                <span className={`ref-project-status ${STATUS_CLASS[project.status]}`}>
                  {project.status}
                </span>
              </div>

              <h3 className="ref-project-title">{project.title}</h3>

              {project.highlight && (
                <div className="ref-project-highlight">{project.highlight}</div>
              )}

              <p className="ref-project-summary">{project.summary}</p>

              <div className="ref-project-card-footer">
                <div className="ref-project-tags">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="ref-tech-tag">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="ref-tech-tag ref-tech-more">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>
                <span className="ref-project-open-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Expand / Collapse button when viewing All */}
      {hasHiddenProjects && (
        <div className="ref-projects-show-more-wrap">
          <button
            className="ref-btn-show-more"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? 'Show Fewer Projects' : `View All ${filteredProjects.length} Projects`}
          </button>
        </div>
      )}

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="ref-project-modal-backdrop"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div className="ref-project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ref-modal-top">
              <div className="ref-project-meta-left">
                <span className="ref-project-num">#{activeProject.number}</span>
                <span className="ref-project-cat-chip">
                  {getCategoryIcon(activeProject.category)}
                  <span>{activeProject.category}</span>
                </span>
                <span className={`ref-project-status ${STATUS_CLASS[activeProject.status]}`}>
                  {activeProject.status}
                </span>
              </div>
              <button
                className="ref-modal-close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <h3 id="modal-project-title" className="ref-modal-title">
              {activeProject.title}
            </h3>

            {activeProject.highlight && (
              <div className="ref-modal-highlight">{activeProject.highlight}</div>
            )}

            <p className="ref-modal-details">{activeProject.details}</p>

            <div className="ref-modal-stack-block">
              <span className="ref-modal-stack-label">Technologies &amp; Architecture</span>
              <div className="ref-project-tags">
                {activeProject.techStack.map((tech) => (
                  <span key={tech} className="ref-tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
