export function RevealWords({ children }) {
  return children.split(' ').map((word, index) => (
    <span className="reveal-token" key={index}>
      {index > 0 && ' '}<span className="reveal-word">{word}</span>
    </span>
  ))
}
