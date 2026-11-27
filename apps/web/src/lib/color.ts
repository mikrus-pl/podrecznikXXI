/**
 * Kolor przedmiotu w interfejsie — lekko przygaszony.
 *
 * Kolory w katalogu przedmiotów są nasycone (dobre na małe symbole), ale jako kolor przewodni całej
 * strony lekcji męczą oczy. Mieszamy je z jasną szarością, żeby portal był spokojniejszy;
 * sam katalog zostaje bez zmian.
 */
export function subjectTint(color: string): string {
  return `color-mix(in oklab, ${color} 80%, #d4d2e2)`;
}
