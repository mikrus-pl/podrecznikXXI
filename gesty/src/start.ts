/** `?temat=komorka` otwiera sam jeden temat na cały ekran, bez kamery; bez tego startuje pole treningowe. */
if (new URLSearchParams(location.search).has('temat')) void import('./topics/page');
else void import('./playground/main');

export {};
