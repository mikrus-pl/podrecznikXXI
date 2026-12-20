import "./TopicsMark.css";

export const topicsPath = "/tematy";
export const topicsName = "Sięgając dalej";

export function TopicsMark() {
  return (
    <svg className="topics-mark" viewBox="0 0 32 32" width="24" height="24" fill="currentColor" aria-hidden="true">
      <g className="topics-needle">
        <path fillRule="evenodd" d="M16 0 19 13 32 16 19 19 16 32 13 19 0 16 13 13Z M16 12 12 16 16 20 20 16Z"/>
        <circle cx="16" cy="16" r="1.2"/>
      </g>
      <g className="topics-sparks">
        <path d="m6 5 1 3 3 1-3 1-1 3-1-3-3-1 3-1zm19 15 1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>
        <circle cx="24" cy="6" r="1.5"/>
        <circle cx="7" cy="24" r="1.3"/>
      </g>
    </svg>
  );
}
