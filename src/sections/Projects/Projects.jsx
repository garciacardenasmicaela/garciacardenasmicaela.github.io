import { useCallback, useState } from 'react';
import Panel from '../../components/ui/Panel/Panel';
import ProjectCard from '../../components/cards/ProjectCard/ProjectCard';
import ProjectModal from '../../components/cards/ProjectModal/ProjectModal';
import { projects } from '../../data/projects';
import './Projects.css';

export default function Projects() {
  const [abierto, setAbierto] = useState(null);
  const cerrar = useCallback(() => setAbierto(null), []);

  return (
    <section>
      <Panel id="proyectos" etiqueta="Trabajo" titulo="Proyectos destacados">
        <div className="catalogo">
          {projects.map((proyecto) => (
            <ProjectCard key={proyecto.id} proyecto={proyecto} onAbrir={() => setAbierto(proyecto)} />
          ))}
        </div>
      </Panel>
      {abierto && <ProjectModal key={abierto.id} proyecto={abierto} onCerrar={cerrar} />}
    </section>
  );
}
