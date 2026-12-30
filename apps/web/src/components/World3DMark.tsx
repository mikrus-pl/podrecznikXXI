export const world3DPath = "/swiat-3d";
export const world3DName = "Świat 3D";

export function World3DMark() {
  return (
    <svg className="world3d-mark" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 2 9 5v10l-9 5-9-5V7z" />
      <path d="m3 7 9 5 9-5M12 12v10" />
    </svg>
  );
}
