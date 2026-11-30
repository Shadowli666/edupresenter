import { Module } from '../../types';

export const SISTEMAS_I_MODULE_9: Module = {
  id: 'sis-mod-9',
  title: '9. Caso de estudio del segundo corte',
  description:
    'Semana 11 (lunes 30/11): presentación de la actividad del 20 % del segundo corte. El caso de la Biblioteca Puertas Abiertas, los cinco apartados de la ficha, los criterios de evaluación y las condiciones de entrega.',
  evaluation: '20 % — Caso de estudio (escala de estimación)',
  slides: [
    {
      id: 'sis9-1',
      title: 'Sistemas I · Semana 11',
      contentHtml: `
        <div class="space-y-7">
          <p class="text-sm font-semibold tracking-widest text-sky-700 uppercase">Ingeniería de Sistemas · Sección A · 2026-2</p>
          <h1 class="text-3xl font-bold text-slate-900">Caso de estudio del segundo corte</h1>
          <p class="text-xl text-slate-700">Una biblioteca que registra préstamos en un cuaderno y en una lista impresa necesita decidir cómo encarar el desarrollo de una solución.</p>
          <div class="bg-sky-50 border-l-4 border-sky-600 rounded-xl p-5">
            <p class="text-lg text-slate-900">Actividad individual · <strong>20 %</strong> · <strong>20 puntos</strong> · entrega digital el <strong>lunes 07/12/2026</strong></p>
          </div>
        </div>
      `,
      notes: 'Presentar la actividad al inicio del bloque. Recordar que el caso y la ficha están publicados en Tareas de EduPresenter desde el 27/11 y que la fecha de entrega se fijó el 30/11. No dar por dictado el contenido de UML: la ficha no pide diagramas.'
    },
    {
      id: 'sis9-2',
      title: 'Qué se entrega',
      contentHtml: `
        <div class="space-y-4 text-lg">
          <p>Un <strong>documento digital</strong> con la ficha de análisis resuelta, identificado con nombre, apellido y cédula.</p>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-slate-100 rounded-xl p-4"><strong>Trabajo</strong><br/>Individual</div>
            <div class="bg-slate-100 rounded-xl p-4"><strong>Formato</strong><br/>PDF</div>
            <div class="bg-slate-100 rounded-xl p-4"><strong>Ponderación</strong><br/>20 % · 20 puntos</div>
            <div class="bg-slate-100 rounded-xl p-4"><strong>Entrega</strong><br/>Lunes 07/12/2026</div>
          </div>
          <p class="text-base text-slate-600">La ficha se completa en cinco apartados. No se solicita programar ni construir prototipos.</p>
        </div>
      `,
      notes: 'Modalidad individual. La entrega es digital el lunes 07/12/2026, al correo institucional 27758801@psm.edu.ve. No anuncie un canal distinto ni un correo personal.'
    },
    {
      id: 'sis9-3',
      title: 'La biblioteca y su registro actual',
      contentHtml: `
        <div class="space-y-4 text-lg">
          <p>La <strong>Biblioteca Puertas Abiertas</strong> presta libros a estudiantes y docentes. Tiene una sala de consulta y un mostrador, y de algunos títulos posee un solo ejemplar.</p>
          <div class="grid grid-cols-3 gap-4 text-base">
            <div class="bg-sky-50 rounded-xl p-4"><strong>Lista impresa</strong><br/>Catálogo de títulos, con una marca cuando el ejemplar sale.</div>
            <div class="bg-amber-50 rounded-xl p-4"><strong>Cuaderno</strong><br/>Nombre de quien recibe, código del ejemplar, fecha de préstamo y de devolución prevista.</div>
            <div class="bg-emerald-50 rounded-xl p-4"><strong>Dos turnos</strong><br/>Cada persona atiende con sus propias abreviaturas y consulta por teléfono a la del otro turno.</div>
          </div>
          <p>La coordinación revisa los cuadernos a fin de mes para contar préstamos: contar y verificar toma tiempo.</p>
        </div>
      `,
      notes: 'Leer el caso en voz alta o pedir que dos estudiantes lo resuman. Señalar que la biblioteca ya tiene un procedimiento: el problema no es la falta de reglas, sino que la información está repartida en dos soportes.'
    },
    {
      id: 'sis9-4',
      title: 'Dos registros que no coinciden',
      contentHtml: `
        <div class="space-y-4 text-lg">
          <table class="w-full text-left border-collapse text-base">
            <thead>
              <tr class="bg-slate-100"><th class="p-3">Situación</th><th class="p-3">Lista impresa</th><th class="p-3">Cuaderno</th></tr>
            </thead>
            <tbody>
              <tr class="border-t"><td class="p-3">Un ejemplar aparece marcado como disponible</td><td class="p-3">Disponible</td><td class="p-3">Prestado</td></tr>
              <tr class="border-t"><td class="p-3">Una devolución se anotó y el libro volvió al estante</td><td class="p-3">Fuera</td><td class="p-3">Devuelto</td></tr>
            </tbody>
          </table>
          <p>La anotación y el cambio de marca no siempre se hacen al mismo tiempo.</p>
          <p class="font-semibold text-slate-900">¿Qué decisión de la biblioteca queda mal informada cuando los dos registros discrepan?</p>
        </div>
      `,
      notes: 'Escuchar respuestas antes de continuar. Se espera: la decisión de prestar o no un ejemplar, y la de informar disponibilidad a quien consulta. Es el núcleo del apartado 1 de la ficha.'
    },
    {
      id: 'sis9-5',
      title: 'Lo que pide la coordinación',
      contentHtml: `
        <div class="space-y-4 text-lg">
          <p>Una solución que permita:</p>
          <ol class="list-decimal pl-7 space-y-2">
            <li>Consultar la disponibilidad de un título.</li>
            <li>Registrar el préstamo de un ejemplar, con identificación de la persona y del ejemplar, y las fechas de préstamo y de devolución prevista.</li>
            <li>Registrar la devolución.</li>
            <li>Obtener una relación de los préstamos de un período.</li>
          </ol>
          <div class="bg-amber-50 border-l-4 border-amber-500 rounded-xl p-4">
            <p>Si el ejemplar no está disponible, no se registra un nuevo préstamo y se informa la situación a quien atiende.</p>
          </div>
        </div>
      `,
      notes: 'Estas cuatro funciones son el alcance declarado. Mensajes de recordatorio y reservas por internet aparecen como propuesta sin decisión ni costo estimado: sirven para el apartado 5, no para ampliar el alcance.'
    },
    {
      id: 'sis9-6',
      title: 'Qué se evalúa',
      contentHtml: `
        <div class="space-y-3 text-lg">
          <table class="w-full text-left border-collapse text-base">
            <thead><tr class="bg-slate-100"><th class="p-3">Apartado</th><th class="p-3 text-right">Puntos</th></tr></thead>
            <tbody>
              <tr class="border-t"><td class="p-3">1. Situación y propósito</td><td class="p-3 text-right">4</td></tr>
              <tr class="border-t"><td class="p-3">2. Personas y decisiones</td><td class="p-3 text-right">3</td></tr>
              <tr class="border-t"><td class="p-3">3. Organización del desarrollo</td><td class="p-3 text-right">6</td></tr>
              <tr class="border-t"><td class="p-3">4. Análisis de una operación</td><td class="p-3 text-right">4</td></tr>
              <tr class="border-t"><td class="p-3">5. Riesgos y comprobación</td><td class="p-3 text-right">3</td></tr>
              <tr class="border-t bg-slate-50 font-bold"><td class="p-3">Total</td><td class="p-3 text-right">20</td></tr>
            </tbody>
          </table>
          <p class="text-base text-slate-600">Cada respuesta se apoya en datos del caso. Se distingue lo que el caso afirma de lo que usted propone.</p>
        </div>
      `,
      notes: 'El peso mayor está en el apartado 3. Si el grupo se angustia, recuerde que no se evalúa la extensión sino la justificación con datos del caso.'
    },
    {
      id: 'sis9-7',
      title: 'Apartados 1 y 2: situación y personas',
      contentHtml: `
        <div class="space-y-5 text-lg">
          <div class="bg-sky-50 rounded-xl p-5">
            <p class="font-bold text-slate-900">1. Situación y propósito</p>
            <p>El problema principal, con dos consecuencias para la biblioteca o sus usuarios. Luego, el propósito de la solución y dos funciones principales.</p>
          </div>
          <div class="bg-emerald-50 rounded-xl p-5">
            <p class="font-bold text-slate-900">2. Personas y decisiones</p>
            <p>Tres participantes o grupos, con la función que cumplen o el aporte que pueden hacer al desarrollo.</p>
          </div>
          <p class="text-base text-slate-600">Una consecuencia describe un efecto, no repite el problema con otras palabras.</p>
        </div>
      `,
      notes: 'En el apartado 2 el caso ofrece coordinación (aprueba proyecto y gastos), personal de ambos turnos (conoce los pasos diarios), estudiantes y docentes (opinan sobre la consulta). Aceptar otras agrupaciones si están justificadas con el texto.'
    },
    {
      id: 'sis9-8',
      title: 'Apartado 3: qué modelo organiza el proyecto',
      contentHtml: `
        <div class="space-y-4 text-lg">
          <p>Se elige entre <strong>cascada</strong>, <strong>cascada con prototipo</strong> o <strong>espiral</strong>, y se justifica con dos datos del caso.</p>
          <table class="w-full text-left border-collapse text-base">
            <thead><tr class="bg-slate-100"><th class="p-3">Dato del caso</th><th class="p-3">Qué exige del proceso</th></tr></thead>
            <tbody>
              <tr class="border-t"><td class="p-3">El presupuesto es limitado y el alcance debe aprobarse antes de comprometer gastos</td><td class="p-3">Conocer y cerrar el alcance temprano</td></tr>
              <tr class="border-t"><td class="p-3">Existen opiniones distintas sobre qué información mostrar primero</td><td class="p-3">Revisar pantallas con el personal antes de construir todo</td></tr>
              <tr class="border-t"><td class="p-3">El personal no quiere dejar de atender mientras aprende la herramienta</td><td class="p-3">Introducir el cambio sin detener la operación</td></tr>
              <tr class="border-t"><td class="p-3">No hay fecha de puesta en marcha acordada</td><td class="p-3">Avanzar por etapas verificables</td></tr>
            </tbody>
          </table>
        </div>
      `,
      notes: 'No hay una única respuesta correcta. Cascada se sostiene por el alcance acotado y aprobado; cascada con prototipo, por las opiniones sobre pantallas; espiral, por los riesgos y la falta de fecha. Exigir que las dos razones provengan del caso y que la limitación del apartado 3.3 sea coherente con el modelo elegido.'
    },
    {
      id: 'sis9-9',
      title: 'Apartado 4: un préstamo, paso a paso',
      contentHtml: `
        <div class="space-y-4 text-lg">
          <div data-diagram data-steps="C, C>D | D, D>E | D, D>F" data-flow>
flowchart LR
  C["Consulta por un título"] --> D{"¿Ejemplar disponible?"}
  D -->|"Sí"| E["Se registra el préstamo y se confirma"]
  D -->|"No"| F["Se informa y no se registra"]
          </div>
          <p>La secuencia se describe desde la consulta hasta el resultado, para los dos casos.</p>
          <p class="text-base text-slate-600">El caso considera válidos los identificadores que se proporcionan: no se añaden reglas sobre sanciones ni reservas.</p>
        </div>
      `,
      notes: 'Pedir a un estudiante que describa la rama «no disponible» en voz alta. Error típico: inventar validaciones o multas que el caso no menciona. El diagrama es apoyo; la respuesta se escribe en la ficha.'
    },
    {
      id: 'sis9-10',
      title: 'Apartado 5: riesgo y comprobación',
      contentHtml: `
        <div class="space-y-5 text-lg">
          <div class="bg-amber-50 rounded-xl p-5">
            <p class="font-bold text-slate-900">Riesgo</p>
            <p>Un hecho del caso que podría afectar el proyecto, con una acción para reducirlo.</p>
          </div>
          <div class="bg-sky-50 rounded-xl p-5">
            <p class="font-bold text-slate-900">Comprobación</p>
            <p>Una prueba concreta para saber si la solución maneja bien un préstamo o una devolución.</p>
          </div>
          <p class="text-base text-slate-600">Una comprobación se reconoce porque dice qué se hace y qué resultado se espera.</p>
        </div>
      `,
      notes: 'Riesgos presentes en el texto: personal que no quiere dejar de atender, presupuesto limitado, opiniones divergentes sobre la pantalla, abreviaturas distintas entre turnos, propuestas sin costo estimado. Una comprobación válida: registrar un préstamo con un ejemplar ya prestado y verificar que el sistema lo rechaza e informa.'
    },
    {
      id: 'sis9-11',
      title: 'Errores que bajan la nota',
      contentHtml: `
        <div class="space-y-3 text-lg">
          <ul class="list-disc pl-7 space-y-3">
            <li>Describir la biblioteca en general en lugar de responder lo que pide el apartado.</li>
            <li>Elegir un modelo y justificarlo con ideas generales, sin datos del caso.</li>
            <li>Proponer funciones que el caso no menciona como si fueran parte del alcance.</li>
            <li>Presentar una comprobación que no indica qué resultado se espera.</li>
            <li>Entregar sin nombre, apellido y cédula.</li>
          </ul>
        </div>
      `,
      notes: 'Estos cinco errores corresponden a los criterios con mayor peso. Si el grupo pregunta por la extensión, responder que manda la precisión: una ficha de pocas páginas bien fundamentada supera a una extensa sin datos.'
    },
    {
      id: 'sis9-12',
      title: 'Entrega',
      contentHtml: `
        <div class="space-y-4 text-lg">
          <div class="bg-sky-50 border-l-4 border-sky-600 rounded-xl p-5">
            <p class="text-xl font-bold text-slate-900">Lunes 07/12/2026</p>
            <p>Entrega digital en formato PDF al correo institucional <strong>27758801@psm.edu.ve</strong>, identificada con nombre, apellido y cédula.</p>
            <p class="text-base">Asunto: <em>Sistemas I · Caso 20 % · Apellido y cédula</em>.</p>
          </div>
          <p>Trabajo individual. Dos fichas iguales sobre el mismo caso se tratan como copia.</p>
          <p class="text-base text-slate-600">La consigna completa y el caso están en Tareas de EduPresenter.</p>
        </div>
      `,
      notes: 'Confirmar la fecha y el correo en voz alta. El envío debe salir el lunes 07/12; el asunto con asignatura, actividad y apellido evita mezclar las entregas del jueves 03/12 (SQL impreso y SRS de ADS). Recordar el plazo de cinco días hábiles para informar resultados y la carga de notas del 07 al 12/12.'
    },
    {
      id: 'sis9-13',
      title: 'Fuentes',
      contentHtml: `
        <div class="space-y-4 text-lg">
          <ul class="list-disc pl-7 space-y-2 text-base">
            <li>Programa analítico de SISTEMAS I, Unidad II: modelos de proceso.</li>
            <li>Pressman, R. S. (2010). <em>Ingeniería del software. Un enfoque práctico</em> (7.ª ed.). McGraw-Hill. Cap. 2: cascada (p. 33–35), hacer prototipos (p. 37–38), espiral (p. 39–40).</li>
            <li>El caso de la Biblioteca Puertas Abiertas es ficticio y se elaboró para esta actividad.</li>
          </ul>
        </div>
      `,
      notes: 'Las mismas fuentes de la semana 7, que es donde se estudiaron los tres modelos. No se citan fuentes nuevas porque la actividad no introduce contenido nuevo.'
    },
  ],
  tasks: [],
};
