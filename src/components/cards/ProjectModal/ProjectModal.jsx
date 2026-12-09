import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import GemIcon from '../../ui/GemIcon/GemIcon';
import Button from '../../ui/Button/Button';
import Chip from '../../ui/Chip/Chip';
import './ProjectModal.css';

/** Detalle de un proyecto: galería de capturas, descripción, funcionalidades, stack y links. */
export default function ProjectModal({ proyecto, onCerrar }) {
  const { titulo, etiqueta, color, detalle, caracteristicas, stack, links, imagenes } = proyecto;
  const [actual, setActual] = useState(0);
  const botonCerrar = useRef(null);
  const total = imagenes.length;

  const mover = (paso) => setActual((i) => (i + paso + total) % total);

  useEffect(() => {
    const alTeclado = (e) => {
      if (e.key === 'Escape') onCerrar();
      if (total > 1 && e.key === 'ArrowRight') mover(1);
      if (total > 1 && e.key === 'ArrowLeft') mover(-1);
    };
    const scrollAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // la página de atrás no se mueve
    window.addEventListener('keydown', alTeclado);
    botonCerrar.current?.focus();
    return () => {
      document.body.style.overflow = scrollAnterior;
      window.removeEventListener('keydown', alTeclado);
    };
  }, [onCerrar, total]);

  return createPortal(
    <div className="modal" onClick={onCerrar}>
      <div
        className={`modal__panel vidrio tinte-${color}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal__encabezado">
          <div>
            <span className="modal__etiqueta">{etiqueta}</span>
            <h2 id="modal-titulo">{titulo}</h2>
          </div>
          <button ref={botonCerrar} type="button" className="modal__cerrar" onClick={onCerrar} aria-label="Cerrar">
            ✕
          </button>
        </header>

        <div className="modal__galeria">
          {total ? (
            <>
              <img key={imagenes[actual].src} className="modal__imagen" src={imagenes[actual].src} alt={imagenes[actual].alt} />
              {total > 1 && (
                <>
                  <button type="button" className="modal__flecha modal__flecha--izq" onClick={() => mover(-1)} aria-label="Captura anterior">‹</button>
                  <button type="button" className="modal__flecha modal__flecha--der" onClick={() => mover(1)} aria-label="Captura siguiente">›</button>
                </>
              )}
            </>
          ) : (
            <div className="modal__sin-imagen">
              <GemIcon size={72} />
              <span>Capturas próximamente</span>
            </div>
          )}
        </div>

        {total > 1 && (
          <div className="modal__miniaturas">
            {imagenes.map((img, i) => (
              <button
                key={img.src}
                type="button"
                className={`modal__miniatura ${i === actual ? 'modal__miniatura--activa' : ''}`}
                onClick={() => setActual(i)}
                aria-label={img.alt}
              >
                <img src={img.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}

        <div className="modal__contenido">
          <p className="modal__detalle">{detalle}</p>

          <h3>Qué hace</h3>
          <ul className="modal__lista">
            {caracteristicas.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <h3>Tecnologías</h3>
          <div className="modal__stack">
            {stack.map((tec) => (
              <Chip key={tec} color={color}>{tec}</Chip>
            ))}
          </div>

          {links.length > 0 && (
            <div className="modal__links">
              {links.map((l, i) => (
                <Button key={l.url} href={l.url} variante={i === 0 ? 'primario' : 'vidrio'} target="_blank" rel="noopener noreferrer">
                  {l.texto} →
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
