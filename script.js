
const gradoMap = {
  Primaria: ["1ro de Primaria","2do de Primaria","3ro de Primaria","4to de Primaria","5to de Primaria","6to de Primaria"],
  Secundaria: ["1ro de Secundaria","2do de Secundaria","3ro de Secundaria","4to de Secundaria","5to de Secundaria","6to de Secundaria"]
};

const nivelEl = document.getElementById('nivel');
const gradoEl = document.getElementById('grado');
const form = document.getElementById('plannerForm');
const demoBtn = document.getElementById('demoBtn');

nivelEl.addEventListener('change', populateGrades);

function populateGrades(selected = "") {
  const nivel = nivelEl.value;
  gradoEl.innerHTML = '<option value="">Seleccione...</option>';
  (gradoMap[nivel] || []).forEach(g => {
    const opt = document.createElement('option');
    opt.value = g; opt.textContent = g;
    if (g === selected) opt.selected = true;
    gradoEl.appendChild(opt);
  });
}

demoBtn.addEventListener('click', () => {
  nivelEl.value = 'Primaria';
  populateGrades('4to de Primaria');
  document.getElementById('asignatura').value = 'Matemática';
  document.getElementById('tema').value = 'Fracciones equivalentes y comparación de fracciones';
  document.getElementById('competencia').value = 'Resuelve problemas cotidianos utilizando representaciones gráficas y numéricas de fracciones.';
  document.getElementById('duracion').value = '90 minutos';
  document.getElementById('estilo').value = 'Participativo';
  document.getElementById('necesidad').value = 'Se requiere una clase activa, contextualizada al entorno escolar, con evaluación formativa, ejemplos claros, participación oral y trabajo cooperativo.';
  renderAll(getData());
});

form.addEventListener('reset', () => {
  setTimeout(() => {
    gradoEl.innerHTML = '<option value="">Seleccione...</option>';
    renderEmpty();
  }, 0);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  renderAll(getData());
});

function getData() {
  return {
    institucion: 'Unidad Educativa Boliviano Argentino',
    nivel: nivelEl.value,
    grado: gradoEl.value,
    asignatura: document.getElementById('asignatura').value.trim(),
    tema: document.getElementById('tema').value.trim(),
    competencia: document.getElementById('competencia').value.trim(),
    duracion: document.getElementById('duracion').value,
    estilo: document.getElementById('estilo').value,
    necesidad: document.getElementById('necesidad').value.trim()
  };
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderEmpty() {
  const message = `
    <div class="card">
      <h3>Bienvenido a PlanIA Docente</h3>
      <p>Complete el formulario de la izquierda para generar una planificación institucional orientada a docentes de primaria y secundaria.</p>
      <ul class="list-clean">
        <li>Plan de clase estructurado por momentos.</li>
        <li>Objetivos generales y específicos.</li>
        <li>Actividades, rúbricas, materiales y tareas.</li>
        <li>Contenido explicativo para desarrollar la clase.</li>
        <li>Secuencia de diapositivas, cuestionario y tarjetas de estudio.</li>
      </ul>
    </div>
  `;
  document.querySelectorAll('.tab-content').forEach(el => el.innerHTML = message);
}
renderEmpty();

function renderAll(data) {
  if (!data.nivel || !data.grado || !data.asignatura || !data.tema) {
    renderEmpty();
    return;
  }

  const enfoque = `${data.estilo} con énfasis en participación activa, contextualización y evaluación formativa`;
  const general = `Desarrollar en los estudiantes de ${data.grado} la capacidad de comprender y aplicar el tema "${data.tema}" en el área de ${data.asignatura}, fortaleciendo el razonamiento, la comunicación y la resolución de situaciones significativas.`;

  const especificos = [
    `Identificar conceptos fundamentales relacionados con ${data.tema} mediante ejemplos cercanos al contexto de ${data.grado.toLowerCase()}.`,
    `Aplicar procedimientos y estrategias propias del área de ${data.asignatura} para resolver ejercicios, preguntas y desafíos sobre ${data.tema}.`,
    `Expresar oralmente y por escrito conclusiones, procesos y aprendizajes logrados durante la clase.`,
    `Demostrar responsabilidad, participación y colaboración en las actividades propuestas por el docente.`
  ];

  const inicioActs = [
    `Recuperación de saberes previos mediante preguntas motivadoras sobre ${data.tema}.`,
    `Presentación del propósito de la clase, criterios de logro y relación con la vida cotidiana.`,
    `Dinámica breve de activación para despertar curiosidad y participación.`
  ];

  const desarrolloActs = [
    `Explicación guiada del contenido con ejemplos progresivos, apoyos visuales y lenguaje claro.`,
    `Trabajo individual y cooperativo con ejercicios graduados de menor a mayor complejidad.`,
    `Resolución comentada en plenaria, promoviendo argumentación, autoexplicación y corrección compartida.`,
    `Acompañamiento docente focalizado en estudiantes que requieren refuerzo.`
  ];

  const cierreActs = [
    `Síntesis colectiva de ideas clave sobre ${data.tema}.`,
    `Metacognición: ¿qué aprendí?, ¿cómo lo aprendí?, ¿dónde puedo aplicarlo?`,
    `Asignación de tarea breve y retroalimentación final del docente.`
  ];

  const planHtml = `
    <div class="card">
      <h3>Plan de clase institucional</h3>
      <div class="table-wrap">
        <table>
          <tr><th>Institución</th><td>${data.institucion}</td><th>Nivel</th><td>${escapeHtml(data.nivel)}</td></tr>
          <tr><th>Curso</th><td>${escapeHtml(data.grado)}</td><th>Área</th><td>${escapeHtml(data.asignatura)}</td></tr>
          <tr><th>Tema</th><td>${escapeHtml(data.tema)}</td><th>Duración</th><td>${escapeHtml(data.duracion)}</td></tr>
          <tr><th>Enfoque</th><td colspan="3">${escapeHtml(enfoque)}</td></tr>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>Secuencia metodológica</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Momento</th><th>Tiempo sugerido</th><th>Acciones docentes y estudiantiles</th><th>Evidencias</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Inicio</strong></td>
              <td>15 minutos</td>
              <td><ul class="list-clean">${inicioActs.map(i=>`<li>${escapeHtml(i)}</li>`).join('')}</ul></td>
              <td>Participación oral, ideas previas, preguntas generadoras.</td>
            </tr>
            <tr>
              <td><strong>Desarrollo</strong></td>
              <td>55 minutos</td>
              <td><ul class="list-clean">${desarrolloActs.map(i=>`<li>${escapeHtml(i)}</li>`).join('')}</ul></td>
              <td>Resolución de actividades, organización del cuaderno, trabajo cooperativo.</td>
            </tr>
            <tr>
              <td><strong>Cierre</strong></td>
              <td>20 minutos</td>
              <td><ul class="list-clean">${cierreActs.map(i=>`<li>${escapeHtml(i)}</li>`).join('')}</ul></td>
              <td>Conclusiones, ticket de salida, tarea domiciliaria.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  const objetivosHtml = `
    <div class="grid-2">
      <div class="card">
        <h3>Objetivo general</h3>
        <p>${escapeHtml(general)}</p>
      </div>
      <div class="card">
        <h3>Competencia / propósito</h3>
        <p>${escapeHtml(data.competencia || `Fortalecer aprendizajes significativos en ${data.asignatura} a través de experiencias didácticas estructuradas y contextualizadas.`)}</p>
      </div>
    </div>
    <div class="card">
      <h3>Objetivos específicos</h3>
      <ol class="list-clean">
        ${especificos.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
      </ol>
    </div>
  `;

  const actividadesHtml = `
    <div class="card">
      <h3>Actividades específicas sugeridas</h3>
      <div class="grid-3">
        <div class="kpi">
          <strong>1. Exploración</strong>
          Lluvia de ideas, observación de imágenes, preguntas detonadoras y activación de conocimientos previos.
        </div>
        <div class="kpi">
          <strong>2. Construcción</strong>
          Explicación dialogada, modelado paso a paso, ejemplos simples y complejos, uso de pizarra o diapositivas.
        </div>
        <div class="kpi">
          <strong>3. Aplicación</strong>
          Resolución de ejercicios, estaciones de trabajo, pares cooperativos y tareas de consolidación.
        </div>
      </div>
    </div>
    <div class="card">
      <h3>Secuencia detallada</h3>
      <ul class="list-clean">
        <li>Presentar una situación inicial relacionada con <strong>${escapeHtml(data.tema)}</strong>.</li>
        <li>Solicitar hipótesis o respuestas preliminares de los estudiantes.</li>
        <li>Explicar el contenido utilizando material visual, esquemas y lenguaje adecuado al nivel.</li>
        <li>Desarrollar ejercicios guiados en la pizarra y luego actividades semidirigidas.</li>
        <li>Promover participación de todos los estudiantes con preguntas diferenciadas.</li>
        <li>Aplicar una actividad de cierre con reflexión, síntesis y verificación rápida del aprendizaje.</li>
      </ul>
    </div>
  `;

  const rubricaHtml = `
    <div class="card">
      <h3>Rúbrica de evaluación</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Criterio</th>
              <th>Excelente</th>
              <th>Bueno</th>
              <th>En proceso</th>
              <th>Inicial</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Comprensión conceptual</td>
              <td>Explica con claridad el contenido y usa vocabulario apropiado.</td>
              <td>Comprende la mayor parte del contenido con pocas imprecisiones.</td>
              <td>Comprende parcialmente y requiere apoyo frecuente.</td>
              <td>Muestra dificultades marcadas para comprender el tema.</td>
            </tr>
            <tr>
              <td>Aplicación de procedimientos</td>
              <td>Resuelve actividades con autonomía, precisión y orden.</td>
              <td>Resuelve correctamente la mayoría de las actividades.</td>
              <td>Resuelve algunas actividades con errores de procedimiento.</td>
              <td>No logra resolver actividades sin acompañamiento constante.</td>
            </tr>
            <tr>
              <td>Participación</td>
              <td>Participa activamente, argumenta y coopera con respeto.</td>
              <td>Participa de forma adecuada en la mayoría de momentos.</td>
              <td>Participa de forma irregular o limitada.</td>
              <td>Participación escasa o nula.</td>
            </tr>
            <tr>
              <td>Presentación y responsabilidad</td>
              <td>Presenta trabajos completos, ordenados y puntuales.</td>
              <td>Presenta trabajos completos con detalles menores.</td>
              <td>Entrega incompleta o con poco orden.</td>
              <td>No entrega o presenta trabajo insuficiente.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  const materialesHtml = `
    <div class="grid-2">
      <div class="card">
        <h3>Materiales del docente</h3>
        <ul class="list-clean">
          <li>Plan de clase impreso o digital.</li>
          <li>Pizarra, marcadores y recursos visuales.</li>
          <li>Presentación en diapositivas sobre ${escapeHtml(data.tema)}.</li>
          <li>Ejercicios graduados, fichas o guías de trabajo.</li>
          <li>Rúbrica de evaluación y lista de cotejo.</li>
        </ul>
      </div>
      <div class="card">
        <h3>Materiales del estudiante</h3>
        <ul class="list-clean">
          <li>Cuaderno, lápiz, borrador y regla.</li>
          <li>Textos escolares o material de apoyo.</li>
          <li>Fichas de estudio, tarjetas de repaso y hojas de práctica.</li>
          <li>Recursos manipulativos o gráficos según el área.</li>
        </ul>
      </div>
    </div>
    <div class="card">
      <h3>Tarea sugerida</h3>
      <p>Solicitar una actividad corta de consolidación vinculada a <strong>${escapeHtml(data.tema)}</strong>, con al menos tres ejercicios de aplicación, una pregunta reflexiva y una evidencia en el cuaderno o ficha domiciliaria.</p>
    </div>
  `;

  const contenidoHtml = `
    <div class="card">
      <h3>Contenido explicativo para el docente</h3>
      <p>El desarrollo del tema <strong>${escapeHtml(data.tema)}</strong> en <strong>${escapeHtml(data.grado)}</strong> debe priorizar una explicación clara, progresiva y contextualizada. Se recomienda iniciar con una idea general que conecte el contenido con situaciones cercanas a la experiencia del estudiante. Luego, el docente debe presentar definiciones, elementos principales, características y ejemplos concretos, avanzando desde lo simple hacia lo complejo. Durante la explicación, es importante hacer pausas para verificar comprensión, formular preguntas de control y solicitar a los estudiantes que expliquen con sus propias palabras lo aprendido.</p>
      <p>En el segundo momento, conviene modelar procedimientos o estrategias paso a paso, mostrando cómo pensar, cómo resolver y cómo comprobar resultados. La explicación debe combinar lenguaje académico accesible con apoyos visuales, esquemas, comparaciones, analogías y demostraciones prácticas. Finalmente, se recomienda cerrar con una síntesis estructurada de ideas clave, reforzando conceptos esenciales, errores frecuentes y aplicaciones del tema en ejercicios, tareas, proyectos o situaciones de la vida cotidiana.</p>
      <p><strong>Orientación adicional:</strong> ${escapeHtml(data.necesidad || 'Adapte el contenido al ritmo del curso, incorpore evaluación formativa, ejemplos contextualizados e inclusión pedagógica.')}</p>
    </div>
  `;

  const slides = [
    ['Portada', `${data.asignatura} · ${data.grado}<br>Tema: ${escapeHtml(data.tema)}<br><small>${data.institucion}</small>`],
    ['Propósito de la clase', general],
    ['Saberes previos', 'Preguntas generadoras, observación de ejemplos y activación de conocimientos previos.'],
    ['Conceptos clave', `Definiciones, características y vocabulario esencial de ${escapeHtml(data.tema)}.`],
    ['Explicación guiada', 'Desarrollo paso a paso con apoyo visual, ejemplos simples y verificación de comprensión.'],
    ['Ejemplo 1', 'Resolución comentada de un ejercicio básico.'],
    ['Ejemplo 2', 'Aplicación intermedia con participación del curso.'],
    ['Ejemplo 3', 'Ejercicio de mayor complejidad con análisis de procedimiento.'],
    ['Práctica cooperativa', 'Trabajo en parejas o grupos pequeños con seguimiento docente.'],
    ['Cierre y evaluación', 'Síntesis, metacognición, ticket de salida y tarea domiciliaria.']
  ];

  const slidesHtml = slides.map((s, idx) => `
    <div class="slide">
      <div class="slide__title">Diapositiva ${idx + 1}: ${s[0]}</div>
      <div>${s[1]}</div>
    </div>
  `).join('');

  const cuestionarioItems = [
    `¿Cuál es la idea principal del tema "${data.tema}"?`,
    `Explique con sus palabras un concepto importante trabajado en la clase.`,
    `Resuelva un ejercicio relacionado con el contenido desarrollado.`,
    `¿Qué procedimiento o estrategia utilizó para llegar a su respuesta?`,
    `Mencione una aplicación de este aprendizaje en la vida diaria o en otra actividad escolar.`
  ];

  const cuestionarioHtml = `
    <div class="card">
      <h3>Cuestionario de verificación</h3>
      <ol class="list-clean">
        ${cuestionarioItems.map(q => `<li>${escapeHtml(q)}</li>`).join('')}
      </ol>
    </div>
  `;

  const tarjetas = [
    ['Tema central', data.tema],
    ['Objetivo general', general],
    ['Concepto clave', `Idea fundamental que el estudiante debe comprender sobre ${data.tema}.`],
    ['Procedimiento', `Secuencia de pasos para aplicar correctamente el contenido en ejercicios o actividades.`],
    ['Evaluación', 'Criterios: comprensión, aplicación, participación y responsabilidad.'],
    ['Tarea', 'Actividad breve de práctica y consolidación con evidencia escrita.']
  ];

  const tarjetasHtml = `
    <div class="flashcards">
      ${tarjetas.map(t => `
        <div class="flashcard">
          <div class="flashcard__inner">
            <div class="flashcard__face flashcard__face--front">
              <h3>${escapeHtml(t[0])}</h3>
              <p>Coloque el cursor para ver el contenido.</p>
            </div>
            <div class="flashcard__face flashcard__face--back">
              <h3>${escapeHtml(t[0])}</h3>
              <p>${escapeHtml(t[1])}</p>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  const resumenHtml = `
    <div class="grid-3">
      <div class="kpi"><strong>${escapeHtml(data.nivel)}</strong>Nivel educativo</div>
      <div class="kpi"><strong>${escapeHtml(data.grado)}</strong>Curso / grado</div>
      <div class="kpi"><strong>${escapeHtml(data.asignatura)}</strong>Área trabajada</div>
    </div>
    <div class="card">
      <h3>Síntesis institucional</h3>
      <p>Se ha generado una propuesta docente base para <strong>${escapeHtml(data.grado)}</strong> en el nivel <strong>${escapeHtml(data.nivel)}</strong>, correspondiente al área de <strong>${escapeHtml(data.asignatura)}</strong>, centrada en el tema <strong>${escapeHtml(data.tema)}</strong>. La propuesta integra planificación, evaluación, recursos y apoyo didáctico para una clase de <strong>${escapeHtml(data.duracion)}</strong>.</p>
      <p><strong>Enfoque metodológico:</strong> ${escapeHtml(enfoque)}.</p>
      <p><strong>Observación:</strong> esta aplicación funciona como generador base institucional. El docente puede adaptar los resultados a su contexto, currículo, ritmo del grupo y planificación oficial.</p>
    </div>
  `;

  document.getElementById('resumen').innerHTML = resumenHtml;
  document.getElementById('planes').innerHTML = planHtml;
  document.getElementById('objetivos').innerHTML = objetivosHtml;
  document.getElementById('actividades').innerHTML = actividadesHtml;
  document.getElementById('rubrica').innerHTML = rubricaHtml;
  document.getElementById('materiales').innerHTML = materialesHtml;
  document.getElementById('contenido').innerHTML = contenidoHtml;
  document.getElementById('diapositivas').innerHTML = slidesHtml;
  document.getElementById('cuestionario').innerHTML = cuestionarioHtml;
  document.getElementById('tarjetas').innerHTML = tarjetasHtml;
}

document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});
