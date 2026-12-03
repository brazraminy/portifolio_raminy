import {
  SiBootstrap,
  SiCss,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
  SiTypescript,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'

const iconesTecnologia = {
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  bootstrap: SiBootstrap,
  python: SiPython,
  java: FaJava,
  go: SiGo,
}

function Badge({ texto, cor = 'neutra' }) {
  const IconeTecnologia = iconesTecnologia[texto.toLowerCase()]

  return (
    <span className={`etiqueta etiqueta--${cor}`}>
      {IconeTecnologia && (
        <IconeTecnologia
          className="etiqueta__icone"
          size="1em"
          aria-hidden="true"
        />
      )}
      {texto}
    </span>
  )
}

export default Badge