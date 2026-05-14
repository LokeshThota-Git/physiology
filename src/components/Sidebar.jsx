export default function Sidebar({
  chapters,
  activeChapter,
  activeSection,
  showSummary,
  onSelectChapter,
  onSelectSection,
  onShowSummary,
  sidebarOpen,
}) {
  return (
    <aside
      className={`app-sidebar ${sidebarOpen ? "app-sidebar--open" : "app-sidebar--collapsed"}`}
    >
      <div className="sidebar-brand">
        <span className="brand-tag">MBBS Physiology</span>
        <strong>Complete Guide</strong>
      </div>

      <nav className="sidebar-nav" aria-label="Chapters">
        {chapters.map((chapter, index) => (
          <div key={chapter.id} className="sidebar-chapter">
            <button
              type="button"
              className={`sidebar-chapter__button ${activeChapter === index ? "active" : ""}`}
              onClick={() => onSelectChapter(index)}
              aria-pressed={activeChapter === index}
            >
              <span className="chapter-icon" aria-hidden="true">
                {chapter.icon}
              </span>
              <span>{chapter.title}</span>
            </button>

            {activeChapter === index && (
              <div className="sidebar-sections">
                {chapter.sections.map((section, si) => (
                  <button
                    key={section.title}
                    type="button"
                    className={`sidebar-section__button ${activeSection === si && !showSummary ? "active" : ""}`}
                    onClick={() => onSelectSection(si)}
                    aria-pressed={activeSection === si && !showSummary}
                  >
                    {section.title}
                  </button>
                ))}
                <button
                  type="button"
                  className={`sidebar-summary__button ${showSummary ? "active" : ""}`}
                  onClick={onShowSummary}
                  aria-pressed={showSummary}
                >
                  📋 Chapter Summary
                </button>
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
