# Brief PDF font

`Archivo-Variable.ttf` is the full **Archivo** variable font from Google Fonts, licensed under
the SIL Open Font License 1.1 (`OFL.txt`). It is used only server-side by
`lib/brief/pdf.tsx` for the PDF budget value cell, because the Latin-subset
`app/fonts/archivo-var.woff2` and the built-in PDF fonts do not include the Naira
sign (`₦`, U+20A6). The site itself still uses the four families in `app/fonts/`.
