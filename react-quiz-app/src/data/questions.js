// Each question: { q, options[4], answer (index of correct option) }
export const quizData = {
  JavaScript: [
    { q: "Which keyword declares a block-scoped variable that can be reassigned?", options: ["var", "let", "const", "static"], answer: 1 },
    { q: "What does `typeof null` return?", options: ["\"null\"", "\"undefined\"", "\"object\"", "\"number\""], answer: 2 },
    { q: "Which array method returns a new array of items that pass a test?", options: ["map", "reduce", "filter", "forEach"], answer: 2 },
    { q: "What is the result of `'5' + 3`?", options: ["8", "\"53\"", "NaN", "TypeError"], answer: 1 },
    { q: "Which method converts a JSON string into an object?", options: ["JSON.stringify", "JSON.parse", "JSON.object", "JSON.decode"], answer: 1 },
  ],
  React: [
    { q: "Which hook adds state to a function component?", options: ["useEffect", "useRef", "useState", "useMemo"], answer: 2 },
    { q: "What must every list of elements rendered with map() have?", options: ["An id attribute", "A unique key prop", "A class name", "A ref"], answer: 1 },
    { q: "When does `useEffect(() => {...}, [])` run?", options: ["On every render", "Only after the first render", "Before every render", "Never"], answer: 1 },
    { q: "How do child components receive data from a parent?", options: ["Props", "Cookies", "Global variables", "Refs only"], answer: 0 },
    { q: "What does JSX compile to?", options: ["HTML strings", "React.createElement calls", "CSS modules", "Web components"], answer: 1 },
  ],
  "Web basics": [
    { q: "Which HTML tag is used for the largest heading?", options: ["<head>", "<h6>", "<h1>", "<header>"], answer: 2 },
    { q: "Which CSS property changes the text color?", options: ["font-color", "color", "text-style", "foreground"], answer: 1 },
    { q: "What does HTTP status 404 mean?", options: ["Server error", "Forbidden", "Not found", "Redirect"], answer: 2 },
    { q: "Which CSS layout system arranges items in rows and columns?", options: ["Grid", "Float", "Inline", "Table-cell only"], answer: 0 },
    { q: "Where does localStorage keep its data?", options: ["On the server", "In the browser", "In a cookie header", "In RAM only"], answer: 1 },
  ],
};
