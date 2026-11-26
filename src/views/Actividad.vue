<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Coordinación de labores mecanizables: del plan a la mejora.',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> verificar la comprensión y aplicación de los criterios para coordinar actividades agropecuarias mecanizables, orientados al cumplimiento de los objetivos productivos y al uso eficiente de los recursos.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO.',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál de las siguientes definiciones corresponde a una actividad agropecuaria mecanizable?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una labor que requiere maquinaria automatizada y excluye la intervención de operarios durante su ejecución.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Una labor que utiliza exclusivamente tractores para preparar el suelo antes del establecimiento del cultivo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Una labor que puede realizarse, total o parcialmente, mediante máquinas, equipos o implementos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Una labor que sustituye todas las tareas manuales, independientemente del terreno y los recursos disponibles.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            'Una unidad productiva distribuye la maquinaria y define las contrataciones necesarias para atender la temporada de siembra. ¿A qué nivel de planeación corresponde esta decisión?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Táctico.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Estratégico.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Operativo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'De contingencias.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto:
            'Se requiere rastrillar un área de 120 hectáreas con una capacidad efectiva estimada de 2,24 hectáreas por hora. ¿Cuánto tiempo de operación se necesita aproximadamente?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '26,9 horas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '48,0 horas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '60,0 horas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '53,6 horas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto:
            'Se prevé que una avería del único tractor compatible con la sembradora podría interrumpir la siembra. ¿Qué decisión corresponde a una planeación de contingencias?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Mantener la programación y definir un reemplazo cuando ocurra la avería.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Confirmar un equipo alternativo compatible y quién autorizaría su uso.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Asignar otro tractor del inventario sin comprobar sus condiciones técnicas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Reducir el mantenimiento para disponer de más horas durante la temporada.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            '¿Qué tipo de diagrama permite representar sobre un plano los desplazamientos entre la bodega, los lotes y los puntos de abastecimiento?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Diagrama de red.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Diagrama de recorrido.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Diagrama de causa y efecto.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Diagrama de Pareto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto:
            'El alistamiento dura una jornada; la preparación del lote, dos jornadas después del alistamiento; y la siembra, dos jornadas después de la preparación y la calibración. La calibración dura una jornada y puede realizarse durante la preparación con recursos independientes. ¿Cuál es la duración mínima del conjunto?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Tres jornadas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cuatro jornadas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Seis jornadas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Cinco jornadas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto:
            'Dos labores fueron programadas a la misma hora y requieren el único tractor disponible. ¿Qué ajuste corresponde a la nivelación de recursos?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Reprogramar las labores para evitar el uso simultáneo del tractor.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Mantener ambas asignaciones y registrar el conflicto al terminar.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Dividir las horas registradas entre las labores sin cambiar las fechas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Reducir la duración prevista de ambas labores sin revisar su capacidad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto:
            'Según la matriz de urgencia e importancia, ¿cómo se clasifica el mantenimiento preventivo que debe realizarse antes de una temporada y cuyo plazo permite programarlo con anticipación?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Urgente y de menor importancia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Ni urgente ni importante.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Importante y no urgente.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Urgente e importante.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto:
            '¿Cuál es la diferencia principal entre un cronograma y un plan operativo?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El cronograma define los costos, mientras que el plan operativo describe únicamente las fechas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El cronograma asigna responsables, mientras que el plan operativo excluye estas asignaciones.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El cronograma registra resultados, mientras que el plan operativo se limita al inventario de equipos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El cronograma ubica actividades en el tiempo; el plan integra también objetivos, recursos y costos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto:
            'Sembrar 20 hectáreas requiere 10 horas de servicio. La tarifa es de $150.000 por hora e incluye equipo, operario y combustible. ¿Cuál es el costo previsto de ese servicio?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '$3.000.000.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '$1.500.000.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '$750.000.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '$150.000.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto:
            'Antes de poner en marcha el plan operativo, ¿qué actuación permite comprobar que las asignaciones puedan ejecutarse?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Iniciar con los equipos presentes y verificar los insumos durante la jornada.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Entregar el cronograma y asumir que todos conocen las restricciones del trabajo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Verificar condiciones, recursos e instrucciones antes de autorizar el comienzo.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Autorizar la salida y resolver las dudas cuando aparezcan las interrupciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto:
            'Una avería obliga a sustituir un equipo y modificar la programación. ¿Qué información permite conservar la trazabilidad de la contingencia?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Equipo, falla, tiempo detenido y decisión autorizada.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Área total prevista y nombre del proveedor habitual de insumos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Inventario de implementos y presupuesto de la próxima temporada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Meta inicial y calendario de mantenimiento del año anterior.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto:
            'Al finalizar una semana se han sembrado 16 de las 20 hectáreas programadas. ¿Cuál es el porcentaje de cumplimiento del área prevista?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '75 %.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '80 %.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '100 %.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '125 %.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            'Un tractor consume 80 litros al trabajar 10 hectáreas y 60 litros al trabajar otras 5 hectáreas. ¿Cuál es el consumo conjunto por hectárea?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '8,00 L/ha.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '10,00 L/ha.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '12,00 L/ha.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '9,33 L/ha.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            '¿Qué actuación corresponde a la sistematización de experiencias?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Ordenar los archivos por fecha sin examinar las decisiones tomadas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Calcular el avance semanal sin consultar las condiciones de ejecución.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Reconstruir e interpretar lo ocurrido para recuperar aprendizajes.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Reunir los reportes finales sin contrastarlos con otras fuentes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            'Al calcular un indicador se encuentra que no existe un denominador válido. ¿Cómo debe tratarse esta situación?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Registrar y aclarar por qué no puede calcularse.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Asignar cero para completar el reporte del periodo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Reutilizar el resultado del periodo anterior sin observaciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Sustituir el dato faltante por una estimación no identificada.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto:
            'Un análisis de Pareto muestra que la espera de semilla concentra el 50 % del tiempo de interrupción registrado. ¿Qué conclusión está respaldada por ese resultado?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El responsable de logística incumplió sus funciones durante el periodo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La falta de existencias explica todas las interrupciones de la operación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Eliminar las esperas permitirá duplicar el área sembrada diariamente.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La espera de semilla es una prioridad para investigar sus causas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            '¿Cuál de las siguientes actuaciones corresponde a la evaluación del plan operativo?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Registrar diariamente las horas de funcionamiento del tractor.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Comunicar una nueva asignación durante la jornada de trabajo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Valorar los resultados frente a metas, calidad, costos y evidencias.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Confirmar la llegada de insumos antes de iniciar la siembra.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            'Se confirma que las esperas de semilla se repiten porque no existe una programación de abastecimiento. ¿Cuál sería una acción correctiva?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Establecer entregas y avisos anticipados para evitar la recurrencia.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Enviar una entrega extraordinaria para reanudar la jornada interrumpida.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Completar el registro de la interrupción al finalizar el trabajo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Solicitar al operario que continúe cuando llegue el insumo faltante.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto:
            'Se implementó una programación de entregas para reducir las esperas por semilla. ¿Qué evidencia permite verificar su efectividad?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El acta de la reunión donde se aprobó la programación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Los registros posteriores que muestran la reducción de las esperas.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'La lista de personas que recibieron las nuevas instrucciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El documento que asigna al responsable de las entregas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos y criterios necesarios para coordinar y mejorar las actividades agropecuarias mecanizables con seguridad, calidad y uso eficiente de los recursos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
    parrafo: {
      tema: 'Comprendiendo el diseño de presupuestos y estrategias de ahorro',
      titulo: 'Completar frases',
      introduccion:
        '<b> Objetivo:</b> identificar conceptos clave relacionados con el presupuesto personal, la cultura del ahorro y la planificación financiera.',
      instruccion:
        'Complete correctamente los enunciados con la palabra que falta según los contenidos estudiados en el componente formativo.',
      imagen: '@/assets/actividad/imagen1.png',
      barajarPreguntas: true,
      textos: [
        {
          id: 1,
          texto:
            'El [respuesta] personal es una herramienta que permite proyectar ingresos y egresos para mantener la estabilidad económica.',
          respuesta: 'presupuesto',
        },
        {
          id: 2,
          texto:
            'La constancia en el cumplimiento del presupuesto refleja un alto nivel de [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 3,
          texto:
            'Ahorrar no es lo que sobra, sino lo que se [respuesta] guardar antes de gastar.',
          respuesta: 'planifica',
        },
        {
          id: 4,
          texto:
            'Un gasto innecesario que puede eliminarse sin afectar la calidad de vida básica se denomina gasto [respuesta].',
          respuesta: 'discrecional',
        },
        {
          id: 5,
          texto:
            'La cultura del ahorro promueve el uso responsable de los [respuesta] disponibles.',
          respuesta: 'recursos',
        },
        {
          id: 6,
          texto:
            'El estado de [respuesta] personales permite analizar la relación entre ingresos y egresos en un periodo determinado.',
          respuesta: 'resultados',
        },
        {
          id: 7,
          texto:
            'Cuando los ingresos son mayores que los egresos se generan una [respuesta] que puede destinarse al ahorro.',
          respuesta: 'utilidad',
        },
        {
          id: 8,
          texto:
            'Uno de los beneficios de ejecutar un presupuesto es la reducción del [respuesta] financiero.',
          respuesta: 'estrés',
        },
        {
          id: 9,
          texto:
            'Evitar gastos impulsivos y mantener límites presupuestales refleja [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 10,
          texto:
            'Contar con un fondo de [respuesta] permite enfrentar gastos inesperados sin afectar el presupuesto.',
          respuesta: 'emergencia',
        },
      ],
    },
  }),
}
</script>
