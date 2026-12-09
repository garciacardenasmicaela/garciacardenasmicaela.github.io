// Para sumar un proyecto, agregá un objeto acá: la card y el detalle se arman solos.
// color: 'rosa' | 'violeta' | 'turquesa' | 'durazno'
// imagenes: rutas dentro de /public. La primera es la portada de la card.
export const projects = [
  {
    id: 'club-sharks',
    titulo: 'Club Sharks',
    etiqueta: 'En producción',
    color: 'turquesa',
    resumen:
      'Club de membresía para una cadena de ropa deportiva: los clientes suman puntos con cada compra, suben de nivel y canjean premios.',
    detalle:
      'Plataforma web completa para fidelizar clientes de Sharks, con tres sucursales. Cada socio tiene su credencial digital, acumula puntos con sus compras y avanza por cuatro niveles con beneficios crecientes. Incluye panel de gestión para el local y backend propio.',
    caracteristicas: [
      'Registro de socios con credencial digital y código QR',
      'Carga de puntos en el local con DNI o QR',
      'Cuatro niveles (Cobre, Silver, Gold y Elite) con beneficios propios',
      'Catálogo de premios y canjes',
      'Panel de gestión de socios con búsqueda y paginado',
      'Backend con Cloud Functions: correos automáticos y soporte técnico',
    ],
    stack: ['Angular', 'TypeScript', 'Firebase', 'Firestore', 'Cloud Functions'],
    links: [{ texto: 'Ver sitio', url: 'https://clubsharks.com.ar' }],
    imagenes: [
      { src: '/proyectos/club-sharks/1-inicio.webp', alt: 'Inicio de Club Sharks' },
      { src: '/proyectos/club-sharks/2-niveles.webp', alt: 'Niveles de membresía' },
      { src: '/proyectos/club-sharks/3-celular.webp', alt: 'Club Sharks en el celular' },
    ],
  },
  {
    id: 'casarecce-caja',
    titulo: 'Casarecce · Sistema de caja',
    etiqueta: 'Sistema de gestión',
    color: 'rosa',
    resumen:
      'Caja, stock, recetas y producción para una fábrica de pastas. Pensado para que lo use cualquiera: letra grande, pocos pasos y avisos claros.',
    detalle:
      'Sistema a medida para Casarecce Dulces & Pastas. Comparte la base de datos con la web de la tienda, así productos, precios y stock están siempre sincronizados. Funciona aunque se corte internet y calcula costos, márgenes y ganancias solo.',
    caracteristicas: [
      'Cobro en efectivo, transferencia, QR o tarjeta, con "Deshacer" en vez de confirmaciones',
      'Modo sin internet: las ventas se guardan y se envían solas al volver la conexión',
      'Recetas con costo por unidad, margen y precio sugerido',
      'Día de producción: calcula para cuánto alcanza la mercadería',
      'Historial por día, semana, mes o año con comparaciones',
      'Resumen diario por WhatsApp y cierre de caja automático',
      'Roles dueño y cajero, con permisos controlados desde la base de datos',
    ],
    stack: ['Angular 20', 'TypeScript', 'Supabase', 'PostgreSQL', 'IndexedDB'],
    links: [{ texto: 'Ver código', url: 'https://github.com/garciacardenasmicaela/casarecce-caja' }],
    imagenes: [
      { src: '/proyectos/casarecce-caja/1-inicio.webp', alt: 'Inicio de la caja con ventas del día y avisos' },
      { src: '/proyectos/casarecce-caja/2-venta.webp', alt: 'Pantalla de cobro con una venta armada' },
      { src: '/proyectos/casarecce-caja/3-stock.webp', alt: 'Stock de mercadería' },
      { src: '/proyectos/casarecce-caja/4-recetas.webp', alt: 'Recetas con costos y margen' },
      { src: '/proyectos/casarecce-caja/5-historial.webp', alt: 'Historial con gráfico de ventas' },
      { src: '/proyectos/casarecce-caja/6-ingreso.webp', alt: 'Ingreso con clave de 4 números' },
    ],
  },
  {
    id: 'casarecce-web',
    titulo: 'Casarecce · Web y catálogo',
    etiqueta: 'E-commerce',
    color: 'durazno',
    resumen:
      'Sitio y catálogo online de una fábrica de pastas: el cliente arma su pedido y lo envía por WhatsApp. Con panel de administración propio.',
    detalle:
      'Tienda online de Casarecce Dulces & Pastas. Los clientes ven el catálogo con stock real, arman el carrito y mandan el pedido por WhatsApp. El dueño maneja productos, precios, fotos y clientes desde un panel protegido.',
    caracteristicas: [
      'Catálogo por categorías con stock en tiempo real',
      'Carrito que arma el pedido y lo envía por WhatsApp',
      'Panel de administración: stock, precios, fotos y clientes',
      'Código de 10% OFF de un solo uso, controlado por DNI',
      'Fotos optimizadas automáticamente (WebP) al subirlas',
      'Copias de seguridad automáticas y tests unitarios',
    ],
    stack: ['Angular 20', 'Angular Material', 'Supabase', 'PostgreSQL'],
    links: [{ texto: 'Ver código', url: 'https://github.com/garciacardenasmicaela/casarecce-web' }],
    imagenes: [
      { src: '/proyectos/casarecce-web/1-catalogo.webp', alt: 'Catálogo con fotos, porciones y stock del día' },
      { src: '/proyectos/casarecce-web/2-pedido.webp', alt: 'Pedido armado listo para enviar por WhatsApp' },
    ],
  },
  {
    id: 'sistema-ledesma',
    titulo: 'Complejo Deportivo Ledesma',
    etiqueta: 'Proyecto final',
    color: 'violeta',
    resumen:
      'Sistema de gestión de un complejo deportivo municipal: inscripciones, pagos, carnets con QR, profesores, pileta, colonia y alquileres.',
    detalle:
      'Proyecto final de la Tecnicatura: un sistema completo para administrar el Complejo Deportivo Ledesma de San Miguel de Tucumán, con cuatro perfiles de acceso y tareas automáticas de cierre de temporada y de año.',
    caracteristicas: [
      'Cuatro perfiles: administración, profesor, usuario y portería',
      'Carnets digitales con QR verificable en la entrada',
      'Pagos con comprobantes, talonario y vencimientos',
      'Calendario semanal, pileta, colonia y alquileres',
      'Carga de alumnos de colegios mediante un link',
      'Cierres automáticos con historiales en PDF',
    ],
    stack: ['Angular 20', 'Angular Material', 'NestJS', 'TypeORM', 'MySQL', 'JWT'],
    links: [{ texto: 'Ver código', url: 'https://github.com/garciacardenasmicaela/sistema-ledesma' }],
    imagenes: [
      { src: '/proyectos/sistema-ledesma/1-inicio.webp', alt: 'Panel de administración con indicadores y pagos pendientes' },
      { src: '/proyectos/sistema-ledesma/2-calendario.webp', alt: 'Calendario semanal de actividades por espacio' },
      { src: '/proyectos/sistema-ledesma/3-ingreso.webp', alt: 'Ingreso por perfil: usuario, profesor o administración' },
    ],
  },
  {
    id: 'desafio-sharks',
    titulo: 'Desafío Sharks',
    etiqueta: 'En desarrollo',
    color: 'violeta',
    resumen:
      'App de desafíos deportivos: toma pasos y kilómetros de relojes y apps de salud y arma rankings entre participantes.',
    detalle:
      'App híbrida en desarrollo para los desafíos de la fundación de Sharks. Los participantes suman pasos caminando, corriendo y kilómetros en bicicleta desde sus relojes o apps de salud, y compiten en rankings.',
    caracteristicas: [
      'Lectura de actividad desde Apple Health y Health Connect',
      'Rankings por desafío entre participantes',
      'Ingreso al desafío con un código único',
    ],
    stack: ['Ionic', 'Angular', 'TypeScript', 'Firebase'],
    links: [],
    imagenes: [],
  },
];
