import { plansza, model, szereg, kolo, wezel, blekit, roz } from "../kit/Plansza";

export default model(0, 10, (rozpady) => {
  return plansza(
    "AB → A⁺ + B⁻",
    "α = " + rozpady + " / 10 = " + rozpady * 10 + "%",
    <>
      {szereg(10, (i) => (
        <g transform={"translate(" + (70 + 95 * (i % 5)) + " " + (119 + 123 * Math.floor(i / 5)) + ")"}>
          {i < rozpady ? (
            <>
              {wezel(-18, -24, "+", roz, 18)}
              {wezel(18, 24, "−", blekit, 18)}
            </>
          ) : (
            <>
              {kolo(-13, 0, 16, roz)}
              {kolo(13, 0, 16, blekit)}
            </>
          )}
        </g>
      ))}
    </>,
  );
});
