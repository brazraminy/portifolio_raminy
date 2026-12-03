const classesIconesTecnologia = {
  JavaScript: 'devicon-javascript-plain colored',
  TypeScript: 'devicon-typescript-plain colored',
  Python: 'devicon-python-plain colored',
  Java: 'devicon-java-plain colored',
  Go: 'devicon-go-plain colored',
}

function FiltroTecnologias({ tecnologias, selecionada, onSelecionar }) {
  return (
    <div>
      <p className="filtros__titulo">tecnologia</p>
      <div className="filtros">
        <button
          type="button"
          className={
            selecionada === 'Todas' ? 'filtro filtro--ativo' : 'filtro'
          }
          aria-pressed={selecionada === 'Todas'}
          onClick={() => onSelecionar('Todas')}
        >
          Todas
        </button>
        {tecnologias.map((tec) => (
          <button
            key={tec}
            type="button"
            className={selecionada === tec ? 'filtro filtro--ativo' : 'filtro'}
            aria-pressed={selecionada === tec}
            onClick={() => onSelecionar(tec)}
          >
            {classesIconesTecnologia[tec] && (
              <i
                className={`filtro__icone ${classesIconesTecnologia[tec]}`}
                aria-hidden="true"
              />
            )}
            {tec}
          </button>
        ))}
      </div>
    </div>
  )
}

export default FiltroTecnologias