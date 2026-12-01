import "./filozofia.css";

/** Filozofia: znak zapytania, którego kropka jest jak kamyk wrzucony do wody – rozchodzą się od niej kręgi. */
export default function Filozofia() {
  return (
    <>
      <ellipse className="si-dim si-thin si-filozofia-krag2" cx="24" cy="36" rx="15" ry="5.5" />
      <ellipse className="si-dim si-thin si-filozofia-krag1" cx="24" cy="36" rx="9" ry="3.6" />
      <path d="M17 13a7 7 0 1 1 9.5 6.5c-1.6.7-2.5 2-2.5 3.8V26" />
      <circle className="si-fill" cx="24" cy="36" r="2.2" />
    </>
  );
}
