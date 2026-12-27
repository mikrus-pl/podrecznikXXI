import { plansza, model, szereg, kolo, krzywa, tekst, zielen, zloto, mieta, szary } from "../kit/Plansza";

function oczko(x: number, y: number) {
  return kolo(x, y, 10, "#432921", zielen, 3);
}
export default model(0, 2, (etap) => {
  if (etap === 0)
    return plansza(
      "Bulwa ziemniaka",
      "Oczko zawiera pąk",
      <>
        {krzywa("M79 211C45 70 240 143 347 114S503 269 351 280S102 308 79 211Z", zloto, 3, "#815531")}
        {oczko(142, 151)}
        {oczko(241, 183)}
        {oczko(357, 142)}
        {oczko(305, 234)}
        {oczko(154, 249)}
      </>,
    );
  return plansza(
    "Dwa fragmenty bulwy",
    etap === 1 ? "Gdzie pojawi się pęd?" : "Pęd wyrasta z pąka w oczku",
    <>
      {szereg(2, (i) => (
        <g transform={"translate(" + (139 + 242 * i) + " 171)"}>
          {krzywa("M-92 32Q-95 -46 -6 -37T92 32L76 87H-80Z", zloto, 3, "#815531")}
          {krzywa("M-92 32Q0 41 92 32L76 87H-80Z", zloto, 3, "#b58a54")}
          {i === 0 && oczko(0, -35)}
          {i === 0 && etap === 2 && (
            <>
              {krzywa("M0 -35Q-20 -66 11 -107", mieta, 7)}
              {krzywa("M2 -82Q12 -110 44 -99Q29 -77 2 -82", zielen, 2, mieta)}
            </>
          )}
          {tekst(0, 127, i ? "bez oczka" : "z oczkiem", i ? szary : zielen)}
        </g>
      ))}
    </>,
  );
});
