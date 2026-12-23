type HighlightTitleProps = {
  /** linhas do título; o trecho entre asteriscos (`*com IA*`) ganha o bloco laranja, dentro da linha */
  lines: string[]
  className?: string
}

/**
 * Título de display com uma linha destacada num bloco de gradiente, como o
 * `HighlightText` do app Perfecting Field: o resto do título fica no branco da
 * superfície e só a linha marcada recebe a cor. Feito para o Anton em caixa
 * alta, cuja entrelinha curta pede um respiro vertical dentro do bloco.
 */
export default function HighlightTitle({lines, className = ''}: HighlightTitleProps) {
  return (
    <span className={`flex flex-col items-center gap-[0.08em] ${className}`}>
      {lines.map((line) => (
        <span key={line} className="block">
          {line.split(/(\*[^*]+\*)/).map((part, i) =>
            part.startsWith('*') && part.endsWith('*') ? (
              <span
                key={i}
                className="bg-field-gradient inline-block px-[0.16em] pt-[0.06em] pb-[0.02em] text-white"
              >
                {part.slice(1, -1)}
              </span>
            ) : (
              <span key={i}>{part}</span>
            ),
          )}
        </span>
      ))}
    </span>
  )
}
