## CSS Cheat-sheet
- display: flex;: This is the key. It turns the main div into a "Flex Container". 
  By default, this aligns its direct children (the two inner divs) side-by-side in a row, rather than stacking them vertically like standard block elements.

- justify-content: space-between;: This tells the browser how to distribute space between  the items. It pushes the first child to the far left and the last child to the far right, putting any extra space in the middle.

- padding: 20px;: This adds internal breathing room inside the white box so the text   doesn't touch the edges.

1. Styling both inner divs equally
You use the > symbol to say "select every div that is a direct child of .inc-exp-container".

.inc-exp-container > div {
  flex: 1;            /* Makes them take up equal width */
  text-align: center; /* Centers the text inside them */
}

- This rule applies to both the "Income" div and the "Expenses" div because they are both 
direct children.

2. Styling only the first div (Income)
You want a border line between them, but you only need to draw it on one of them. You use :first-of-type to target only the first child div.

.inc-exp-container > div:first-of-type {
  border-right: 1px solid #dedede; /* Adds the vertical line separator */
}

onChange: it captures what the user types and updates the state variable text.

The value={text} part is what makes this a "Controlled Component". Here is what it does:

Single Source of Truth: It forces the input field to only display what is currently inside the React state variable text.
The Cycle:
You type a letter (e.g., "A").
onChange fires -> calls setText("A").
React re-renders the component.
The input sees value={text} (which is now "A") and displays "A".
Why do we need it?
If you didn't have value={text}, the input would still work for typing, but React wouldn't be in full control. By adding it, you can do things like:


Clear the input: If you call setText('') (like after submitting the form), the input field will actually empty out because it is bound to that state.
Modify
input on the fly:** You could force uppercase by doing value={text.toUpperCase()}