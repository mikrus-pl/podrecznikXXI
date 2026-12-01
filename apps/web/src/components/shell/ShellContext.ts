import { createContext, useContext } from "react";

/** To, co powłoka portalu udostępnia stronom: na razie otwarcie wyszukiwarki (okno należy do `Layout`). */
export const ShellContext = createContext<{ openSearch(): void }>({ openSearch() {} });
export const useShell = () => useContext(ShellContext);
