import GemIcon from '../../ui/GemIcon/GemIcon';
import './ProjectCard.css';

const MAX_TECNOLOGIAS = 4;

/** Card de proyecto: portada con captura, resumen y stack. Al tocarla abre el detalle. */
export default function ProjectCard({ proyecto, onAbrir }) {
  const { titulo, resumen, etiqueta, color, stack, imagenes } = proyecto;
  const portada = imagenes[0];
  const extras = stack.length - MAX_TECNOLOGIAS;

  return (
    <article className={`tarjeta vidrio tinte-${color}`}>
      <button type="button" className="tarjeta__portada" onClick={onAbrir} aria-label={`Ver detalles de ${titulo}`}>
        {etiqueta && <span className="tarjeta__etiqueta">{etiqueta}</span>}
        {portada ? (
          <img className="tarjeta__imagen" src={portada.src} alt={portada.alt} loading="lazy" />
        ) : (
          <GemIcon size={64} />
        )}
        {imagenes.length > 1 && <span className="tarjeta__contador">{imagenes.length} capturas</span>}
      </button>

      <div className="tarjeta__cuerpo">
        <h3>{titulo}</h3>
        <p>{resumen}</p>
        <ul className="tarjeta__stack">
          {stack.slice(0, MAX_TECNOLOGIAS).map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
          {extras > 0 && <li>+{extras}</li>}
        </ul>
      </div>

      <button type="button" className="tarjeta__accion" onClick={onAbrir}>
        Ver detalles →
      </button>
    </article>
  );
}
