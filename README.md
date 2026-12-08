# Calculator

A browser calculator with a four-column keypad for addition, subtraction, multiplication, division and remainder. [Open the calculator](https://adityagit8009.github.io/Calculator/)

[Open the live demo on Vercel](https://adityagit-calculator.vercel.app)

## Run locally

Download or clone the repository and open [index.html](index.html) in your browser. The HTML, stylesheet and JavaScript run directly from disk, including offline.

## Use the keypad

- Enter an expression with the keypad or type it in the display, then select `=`. Multiplication, division and remainder run before addition and subtraction. For example, `2 + 3 * 4` gives `14`.
- `%` gives the remainder of a division. Try `17 % 5` to get `2`.
- `DEL` removes the last character, including from a result. `AC` clears the display. An incomplete expression stays in the display so you can finish it.

## Files

The root [index.html](index.html) opens the existing [calculator page](Calculator/index.html), which defines the display and keypad. [style.css](Calculator/style.css) sets their layout and colors. [script.js](Calculator/script.js) handles keypad input and evaluates arithmetic expressions.
