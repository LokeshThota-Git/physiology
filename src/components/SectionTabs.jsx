export default function SectionTabs({
  sections,
  activeSection,
  showSummary,
  onSelectSection,
  onShowSummary,
  chapterColor,
}) {
  return (
    <div className="section-tabs" aria-label="Section navigation">
      {sections.map((section, index) => (
        <button
          key={section.title}
          type="button"
          className={`section-tab ${activeSection === index ? "active" : ""}`}
          onClick={() => onSelectSection(index)}
          style={
            activeSection === index ? { backgroundColor: chapterColor } : null
          }
          aria-pressed={activeSection === index && !showSummary}
        >
          {section.title}
        </button>
      ))}
      <button
        type="button"
        className={`section-tab section-tab--summary ${showSummary ? "active" : ""}`}
        onClick={onShowSummary}
        aria-pressed={showSummary}
      >
        📋 Summary
      </button>
    </div>
  );
}
