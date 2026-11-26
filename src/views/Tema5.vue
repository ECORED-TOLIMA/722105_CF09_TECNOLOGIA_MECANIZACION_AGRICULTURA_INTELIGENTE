<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema5-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 5
        h1 Análisis, seguimiento, evaluación y acciones de mejora

      .row.justify-content-center.recurso-intro-sin-img-console
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t5/img-01.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            .cajon.cajon.C01.color-secundario.px-4.py-4.mb-4
              p.mb-0 La coordinación de actividades agropecuarias mecanizables requiere comprobar cómo se ejecuta el plan operativo y qué resultados produce. La información registrada permite reconocer avances, detectar desviaciones y sustentar decisiones sobre los recursos, los procedimientos y la programación.
            .col-lg-auto.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t5/img-02.svg', alt='')
            .col-lg-10.col-12
              p El seguimiento aporta información durante la ejecución; la evaluación permite valorar el cumplimiento y los resultados en momentos definidos. Las herramientas de análisis ayudan a interpretar los datos y examinar las causas de las dificultades. A partir de estos hallazgos se formulan acciones de mejora, cuya efectividad debe verificarse para incorporar los aprendizajes a la siguiente planeación.
      
      Separador

      #t_5_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.1. Herramientas de análisis: definición, finalidad, tipos y características

      .bloque-texto-g.bloque-texto-g--inverso.cajon.C03.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-up")
        .bloque-texto-g__img.recurso-mantenimiento-img2
        .bloque-texto-g__texto.p-4
          p.mb-0(data-aos="fade-down") Las herramientas de análisis son métodos y representaciones que permiten organizar información, identificar patrones, comparar resultados y examinar posibles causas de un problema. Su finalidad es facilitar conclusiones sustentadas en evidencias y orientar las decisiones del plan operativo.

      p.mb-4 Cada herramienta responde a una necesidad diferente. Algunas ayudan a priorizar problemas; otras permiten explorar causas, observar la distribución de los datos o reconocer cambios en el tiempo. Por ello, su elección debe partir de una pregunta concreta.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-10.col-12
          .cajon.C05.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La tabla 10 presenta herramientas aplicables a las labores mecanizables y señala sus principales usos y limitaciones:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 10.
            span Herramientas de análisis para revisar el desempeño de las labores mecanizables
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Herramienta
                  th(data-aos="fade-down") Qué permite analizar
                  th(data-aos="fade-down") Aplicación en la unidad productiva
                  th(data-aos="fade-down") Precaución de uso
              tbody
                tr
                  td(data-aos="fade-down") #[b Diagrama de Pareto.]
                  td(data-aos="fade-down") Categorías ordenadas según su frecuencia, duración o costo.
                  td(data-aos="fade-down") Identificar qué tipos de interrupción acumulan más tiempo perdido.
                  td(data-aos="fade-down") Prioriza categorías, pero no demuestra por sí solo sus causas.
                tr
                  td(data-aos="fade-down") #[b Diagrama de causa y efecto.]
                  td(data-aos="fade-down") Posibles causas organizadas por grupos.
                  td(data-aos="fade-down") Examinar factores relacionados con fallas de siembra o retrasos.
                  td(data-aos="fade-down") Las causas propuestas deben comprobarse con evidencias.
                tr
                  td(data-aos="fade-down") #[b Cinco porqués.]
                  td(data-aos="fade-down") Relaciones sucesivas entre un problema y sus posibles causas.
                  td(data-aos="fade-down") Profundizar en las razones de un abastecimiento tardío.
                  td(data-aos="fade-down") La profundidad depende del problema; no exige exactamente cinco preguntas.
                tr
                  td(data-aos="fade-down") #[b Histograma.]
                  td(data-aos="fade-down") Distribución de una variable en intervalos.
                  td(data-aos="fade-down") Observar cómo se distribuye el consumo por hectárea en varias jornadas.
                  td(data-aos="fade-down") No muestra el orden temporal ni explica las causas de la variación.
                tr
                  td(data-aos="fade-down") #[b Gráfico de tendencia.]
                  td(data-aos="fade-down") Evolución de una variable en el tiempo.
                  td(data-aos="fade-down") Revisar cambios en productividad o tiempos de espera.
                  td(data-aos="fade-down") Un cambio observado requiere análisis antes de atribuirle una causa.
                tr
                  td(data-aos="fade-down") #[b Gráfico de control.]
                  td(data-aos="fade-down") Comportamiento de un proceso frente a límites calculados estadísticamente.
                  td(data-aos="fade-down") Investigar señales de variación inusual en una operación repetitiva.
                  td(data-aos="fade-down") Requiere seleccionar el método adecuado y contar con datos suficientes; sus límites no son metas.

      .row.justify-content-center
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") Una herramienta útil debe permitir comprender el análisis y reconocer de dónde provienen sus resultados. La complejidad de la representación debe corresponder a la información disponible y a las decisiones que se necesitan tomar.

      Separador

      #t_5_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.2. Selección de herramientas, aplicación a datos, interpretación y validación

      p.mb-4 La selección comienza con la definición del problema. Preguntar “¿qué interrupciones consumen más tiempo?” orienta hacia una clasificación y priorización de registros. Preguntar “¿por qué se repite la interrupción principal?” requiere examinar causas y contrastarlas con evidencias.

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t5/img-04.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 Antes de aplicar una herramienta, se revisa que los datos correspondan a la misma actividad y periodo, utilicen unidades consistentes y tengan el detalle necesario. Si los registros agrupan todas las paradas bajo la expresión “problemas operativos”, será difícil distinguir averías, esperas o ajustes.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C05.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para desarrollar un análisis sustentado, se consideran las siguientes acciones:

      .row.justify-content-center.mb-4
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          LineaTiempoD.color-acento-botones.especial
            .row(numero="1" titulo="Delimitar la pregunta")
              .col-12.mb-0
                p.mb-0 Precisar qué se necesita comprender, sobre qué actividad y durante qué periodo. La pregunta debe orientar el análisis hacia una situación concreta, como identificar las interrupciones que más retrasaron la siembra, evitando formulaciones demasiado generales.
            .row(numero="2" titulo="Revisar los datos")
              .col-12.mb-0
                p.mb-0 Comprobar que la información esté completa, provenga de fuentes identificables y mantenga unidades y criterios consistentes. Antes de analizarla, deben aclararse registros duplicados, valores incompatibles o datos faltantes que puedan alterar los resultados.
            .row(numero="3" titulo="Seleccionar la herramienta")
              .col-12.mb-0
                p.mb-0 Elegir el método según la pregunta planteada y el tipo de información disponible. Por ejemplo, un diagrama de Pareto permite priorizar interrupciones por su duración, mientras que un diagrama de causa y efecto ayuda a organizar posibles explicaciones del problema.
            .row(numero="4" titulo="Aplicar el procedimiento")
              .col-12.mb-0
                p.mb-0 Organizar y procesar los datos siguiendo criterios definidos de clasificación, agrupación y cálculo. Deben documentarse las decisiones tomadas para que otras personas puedan revisar el análisis y reproducirlo sin modificar el significado de los registros.
            .row(numero="5" titulo="Interpretar los resultados")
              .col-12.mb-0
                p.mb-0 Explicar qué muestran los datos y relacionarlos con las condiciones reales de ejecución, como el terreno, el clima, los equipos y la disponibilidad de insumos. Es necesario distinguir los hechos observados de las posibles causas que todavía requieren comprobación.
            .row(numero="6" titulo="Validar la conclusión")
              .col-12.mb-0
                p.mb-0 Contrastar la explicación con registros adicionales, observaciones y aportes de las personas involucradas. Debe verificarse si las evidencias respaldan lo concluido y señalar las limitaciones, evitando extender los hallazgos a situaciones que no fueron analizadas.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t5/img-05.png', alt='')

      .row.justify-content-center.g-0.mb-4.recurso-tiempo-ejemplo
        .col-lg-3.d-none.d-lg-block
          .recurso-tiempo-ejemplo__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t5/img-06.svg', alt='')

        .col-lg-7.col-12
          .recurso-tiempo-ejemplo__contenido

            h4.recurso-tiempo-ejemplo__titulo.recurso-tiempo-ejemplo__titulo--naranja Ejemplo aplicado: priorización de interrupciones:

            p Durante diez jornadas se registran 300 minutos de interrupción: 150 por espera de semilla, 90 por ajustes y 60 por otras causas. La espera de semilla representa el 50 % del tiempo registrado, por lo que constituye una prioridad de revisión.

            p Este resultado no demuestra que el responsable de logística haya incumplido. Es necesario comprobar si las solicitudes fueron oportunas, si existían insumos y si el transporte estaba disponible. El análisis permite orientar la investigación, pero la causa debe sustentarse con información adicional.

            p.mb-0 La validación también exige revisar si la conclusión se mantiene al considerar distintos lotes, equipos o jornadas. Si faltan datos relevantes, el hallazgo debe presentarse con esa limitación y completarse antes de tomar decisiones de mayor alcance.

      p.mb-4 Para desarrollar el análisis de Pareto con estos datos, primero se ordenan las categorías de mayor a menor duración. Después se calcula qué porcentaje representa cada una y se acumulan los resultados en ese mismo orden. Esta organización permite reconocer cuáles concentran la mayor proporción del tiempo perdido.

      .row.justify-content-center.recurso-intro-sin-img-console.mb-4
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t5/img-07.png', alt='')
        .col.col-lg-5.col-12.order-lg-2.order-2
          .row.mb-0
            p Los cálculos del ejemplo son los siguientes:
            ul.lista-ul--color.mt-4(data-aos="fade-down")
              li
                i.fas.fa-seedling
                p.mb-0 Espera de semilla: 150 ÷ 300 × 100 = 50 %.
              li
                i.fas.fa-seedling
                p.mb-0 Ajustes: 90 ÷ 300 × 100 = 30 %.
              li
                i.fas.fa-seedling
                p.mb-0 Otras causas: 60 ÷ 300 × 100 = 20 %.
            p El porcentaje acumulado es del 50 % para la primera categoría, del 80 % al incorporar los ajustes y del 100 % al incluir todas las categorías.
            p En el gráfico, las barras representan los minutos de cada categoría, ordenadas de mayor a menor; una línea muestra el porcentaje acumulado. La espera de semilla y los ajustes concentran, en este caso, el 80 % del tiempo registrado, por lo que constituyen una prioridad de revisión.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") Este resultado no implica que todos los problemas presenten una distribución exacta de 80 % y 20 %. Tampoco demuestra que todos los ajustes sean evitables: algunos pueden ser necesarios para mantener las condiciones técnicas de la labor.
      
      p.mb-0 La interpretación debe diferenciar las categorías registradas de sus causas. Identificar una espera por semilla no explica si ocurrió por solicitudes tardías, falta de existencias o dificultades de transporte. Estas posibilidades se investigan mediante evidencias adicionales. Cuando “otras causas” reúna información importante, conviene desagregarla para evitar que situaciones diferentes queden ocultas bajo una misma denominación.

      Separador

      #t_5_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.3. Seguimiento al plan operativo: concepto, finalidad, características y proceso

      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t5/img-09.svg', alt='')
                  .col
                    p.mb-0 El seguimiento es la revisión periódica de la ejecución para comparar lo realizado con lo programado. Su finalidad es detectar desviaciones a tiempo y proporcionar información para mantener o ajustar el trabajo.

                p.mb-0 Debe ser oportuno, sistemático y basado en evidencias. Su frecuencia depende de la duración y criticidad de las actividades: una labor concentrada en pocos días puede requerir revisión diaria, mientras que otros aspectos pueden consolidarse semanalmente.
              .col-lg-5.col-12.recurso-presupuesto__imagen
                img(src='@/assets/curso/temas/t5/img-08.png', alt='')

      p.mb-4 El seguimiento y la evaluación se complementan, pero responden a preguntas diferentes. La tabla a continuación, presenta sus principales diferencias.

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 11.
            span Diferencias entre seguimiento y evaluación del plan operativo
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Aspecto
                  th(data-aos="fade-down") Seguimiento
                  th(data-aos="fade-down") Evaluación
                  th(data-aos="fade-down") Ejemplo de aplicación
              tbody
                tr
                  td(data-aos="fade-down") #[b Momento.]
                  td(data-aos="fade-down") Durante la ejecución, con frecuencia definida.
                  td(data-aos="fade-down") En momentos establecidos, durante o al cierre del plan.
                  td(data-aos="fade-down") Revisar el avance diario y valorar los resultados al terminar la temporada.
                tr
                  td(data-aos="fade-down") #[b Pregunta central.]
                  td(data-aos="fade-down") ¿Cómo avanza el trabajo frente a lo programado?
                  td(data-aos="fade-down") ¿Qué se logró y bajo qué condiciones?
                  td(data-aos="fade-down") Comprobar hectáreas ejecutadas y valorar el cumplimiento de cantidad, calidad y plazo.
                tr
                  td(data-aos="fade-down") #[b Información utilizada.]
                  td(data-aos="fade-down") Registros de avance, novedades y disponibilidad de recursos.
                  td(data-aos="fade-down") Resultados consolidados, costos, calidad y evidencias del proceso.
                  td(data-aos="fade-down") Revisar paradas diarias y analizar su efecto acumulado.
                tr
                  td(data-aos="fade-down") #[b Decisiones principales.]
                  td(data-aos="fade-down") Ajustes oportunos de programación o recursos.
                  td(data-aos="fade-down") Continuidad, modificación de procedimientos y mejoras para nuevos ciclos.
                  td(data-aos="fade-down") Reorganizar una jornada o cambiar el procedimiento de abastecimiento.

      p.mb-4 El proceso de seguimiento comienza con la recolección y consolidación de registros. Después se calculan los indicadores, se comparan con lo previsto y se revisan las diferencias. Las decisiones deben indicar qué se hará, quién será responsable y cuándo se comprobará su cumplimiento.

      .row.justify-content-center
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") También es necesario conservar la programación original y registrar los ajustes autorizados. Reemplazar las metas anteriores sin dejar constancia impide conocer qué cambió y dificulta valorar el desempeño.

      Separador

      #t_5_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.4. Identificación y tratamiento de inconsistencias

      p.mb-4 Una inconsistencia es una diferencia, contradicción o dato incompatible que requiere aclaración. Puede encontrarse en la información registrada o entre lo documentado y lo ocurrido durante la operación.

      .bloque-texto-g.color-primario.tema5-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-03
        .bloque-texto-g__texto.p-4
          p Son ejemplos de inconsistencias los registros duplicados, cantidades incompatibles con el trabajo realizado, horas de operación que no coinciden con las lecturas del equipo o actividades reportadas como terminadas sin la verificación correspondiente.
          br
          br
          p Detectarlas no implica asumir una falta intencional. Pueden originarse en errores de transcripción, instrucciones poco claras o criterios diferentes de registro. El tratamiento debe centrarse en comprobar lo ocurrido y recuperar información confiable.

      .row.justify-content-center.g-0.mb-4.recurso-tiempo-ejemplo
        .col-lg-7.col-12
          .recurso-tiempo-ejemplo__contenido

            h4.recurso-tiempo-ejemplo__titulo.recurso-tiempo-ejemplo__titulo--naranja Ejemplo aplicado: verificación del área registrada:

            p Un reporte indica que un tractor con rastra de 3,5 metros trabajó a 8 kilómetros por hora durante 8 horas y ejecutó 38 hectáreas. La capacidad teórica sería:

            .recurso-tiempo-ejemplo__resultado
              p.mb-0 Capacidad teórica = 3,5 × 8 ÷ 10 = 2,8 ha/h

            p En ocho horas, incluso sin pérdidas de tiempo, el máximo teórico sería:

            .recurso-tiempo-ejemplo__resultado
              p.mb-0 2,8 ha/h × 8 h = 22,4 ha

            p.mb-0 Las 38 hectáreas requieren aclaración. Al revisar el reporte, se identifica que el operario anotó el área total del lote, aunque una parte había sido trabajada por otro equipo. Se corrige el registro y se aclara que debe reportarse únicamente el área ejecutada por ese equipo durante la jornada.
        .col-lg-3.d-none.d-lg-block
          .recurso-tiempo-ejemplo__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t5/img-11.svg', alt='')

      p.mb-0 Para tratar una inconsistencia, se identifica el registro, se consulta su fuente y se contrasta con evidencias disponibles. Si procede una corrección, deben conservarse el dato original, el ajuste, su motivo y la persona que lo autorizó. No deben completarse vacíos con valores supuestos presentados como reales.

      Separador

      #t_5_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.5. Formatos, registros, diagramas y matrices de seguimiento

      .row.justify-content-center.recurso-intro-sin-img-console.mb-4
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t5/img-12.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            .cajon.cajon.C01.color-secundario.px-4.py-4.mb-4
              p.mb-0 Los formatos establecen qué información se recogerá y cómo se organizará. Los registros son esos formatos diligenciados y constituyen evidencia de la ejecución. Su diseño debe facilitar el trabajo sin solicitar datos que no serán utilizados.
            .col-lg-auto.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t5/img-14.svg', alt='')
            .col-lg-10.col-12
              p Las matrices consolidan la información de varias actividades o periodos. Los diagramas y gráficos permiten visualizar secuencias, avances y diferencias, pero deben conservar relación con los registros de origen.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-10.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Basado en lo anterior, la tabla 12 presenta instrumentos que pueden complementarse durante el seguimiento:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 12.
            span Instrumentos para documentar el seguimiento del plan operativo
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Instrumento
                  th(data-aos="fade-down") Información principal
                  th(data-aos="fade-down") Uso en el seguimiento
                  th(data-aos="fade-down") Condición para su utilidad
              tbody
                tr
                  td(data-aos="fade-down") #[b Registro diario de labores.]
                  td(data-aos="fade-down") Fecha, lote, equipo, responsable, área, tiempos y novedades.
                  td(data-aos="fade-down") Reconstruir la ejecución y calcular indicadores.
                  td(data-aos="fade-down") Diligenciamiento oportuno y unidades claras.
                tr
                  td(data-aos="fade-down") #[b Reporte de interrupciones.]
                  td(data-aos="fade-down") Inicio, duración, motivo y respuesta aplicada.
                  td(data-aos="fade-down") Identificar pérdidas de tiempo y recurrencias.
                  td(data-aos="fade-down") Diferenciar hechos observados de causas aún no comprobadas.
                tr
                  td(data-aos="fade-down") #[b Matriz de seguimiento.]
                  td(data-aos="fade-down") Meta, avance, diferencia, estado y acciones.
                  td(data-aos="fade-down") Revisar varias actividades en conjunto.
                  td(data-aos="fade-down") Comparar información del mismo periodo y alcance.
                tr
                  td(data-aos="fade-down") #[b Cronograma con avance real.]
                  td(data-aos="fade-down") Fechas previstas y ejecutadas.
                  td(data-aos="fade-down") Reconocer retrasos y efectos sobre otras labores.
                  td(data-aos="fade-down") Conservar la programación de referencia y documentar cambios.
                tr
                  td(data-aos="fade-down") #[b Acta o registro de decisiones.]
                  td(data-aos="fade-down") Hallazgo, decisión, responsable, plazo y revisión.
                  td(data-aos="fade-down") Dar continuidad a los compromisos.
                  td(data-aos="fade-down") Asignaciones concretas y verificación posterior.

      p.mb-0 Los archivos deben identificarse por periodo, actividad o unidad de trabajo. También deben establecerse responsables de actualización, acceso y respaldo. Una matriz pierde utilidad si distintas personas consultan versiones diferentes sin conocer cuál está vigente.

      Separador

      #t_5_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.6. Evaluación del plan operativo y elaboración del informe de resultados

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t5/img-13.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 La evaluación valora el cumplimiento del plan y las condiciones en que se obtuvieron los resultados. Debe considerar las metas aprobadas, las modificaciones autorizadas y las evidencias disponibles.

      p.mb-4 No basta con comprobar la cantidad ejecutada. Una labor puede completar el área prevista y presentar deficiencias de calidad, sobrecostos o incumplimientos de las condiciones de seguridad. Por ello, la evaluación debe integrar las dimensiones pertinentes al objetivo del plan.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Antes de comenzar, se definen los criterios de valoración y las fuentes que permitirán aplicarlos. También se precisa el periodo y se diferencia lo que puede concluirse con los datos de aquello que requiere comprobación adicional.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C05.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La revisión debe abordar, según corresponda:

      .row.justify-content-center.align-items-center.mb-4.slyder-etapas-bg(data-aos="flip-up")
        SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-15.svg' alt='')
            h4.text-center Cumplimiento
            p.text-center Comparar las actividades, cantidades y plazos alcanzados con lo aprobado, identificando compromisos pendientes y ajustes autorizados.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-16.svg' alt='')
            h4.text-center Calidad
            p.text-center Verificar que la labor cumpla los requisitos técnicos establecidos, mediante inspecciones y registros de sus resultados.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-17.svg' alt='')
            h4.text-center Uso de recursos
            p.text-center Revisar la utilización de equipos, tiempos e insumos frente a los resultados, identificando esperas o consumos innecesarios.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-18.svg' alt='')
            h4.text-center Costos
            p.text-center Comparar el presupuesto con los gastos ejecutados, considerando los mismos conceptos y explicando las diferencias encontradas.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-19.svg' alt='')
            h4.text-center Condiciones de ejecución
            p.text-center Revisar restricciones, incidentes y cumplimiento de procedimientos, valorando su influencia en el desarrollo de las labores.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-20.svg' alt='')
            h4.text-center Aprendizajes
            p.text-center Identificar las prácticas que funcionaron y los aspectos que requieren ajustes para orientar la planeación de futuras actividades.

      .row.justify-content-center.mb-3
        .col.col-lg-10.col-12
          p La siguiente figura ilustra la revisión conjunta de resultados y la definición de mejoras a partir de la información del trabajo realizado:

      .row.justify-content-center.mb-4.figura-flujo-ajuste(data-aos="flip-up")
        .col-lg-10.col-12
          .titulo-sexto.color-acento-contenido
            h5 Figura 5.
            span Evaluación de resultados y definición de mejoras del plan operativo
        .col-10
          figure.desktop.mb-0
            img(src='@/assets/curso/temas/t5/img-21.png', alt='Figura 5 que muestra a personas analizando registros y gráficos de labores agrícolas para acordar mejoras, en un espacio de trabajo con un tractor y cultivos en el entorno.')
        .col-12
          figure.movil.mb-0
            img(src='@/assets/curso/temas/t5/img-22.png', alt='Figura 5 que muestra a personas analizando registros y gráficos de labores agrícolas para acordar mejoras, en un espacio de trabajo con un tractor y cultivos en el entorno.')

      .row.justify-content-center.mb-4
        .col.col-lg-1.col-6.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t5/img-23.svg', alt='')
        .col.col-lg-9.col-12.order-lg-2.order-2
          p.mb-0(data-aos="fade-down") El informe debe permitir que sus destinatarios comprendan los resultados y las decisiones requeridas. Puede organizarse con identificación del plan y periodo, resumen de hallazgos, resultados frente a las metas, análisis de desviaciones, conclusiones, recomendaciones y anexos de evidencia.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") Las conclusiones deben mantener relación con los hallazgos. Si no se dispone de información suficiente sobre una causa, corresponde indicarlo y proponer su verificación. Las recomendaciones deben precisar qué aspecto necesita intervención y por qué.

      .row.justify-content-center.g-0.recurso-tiempo-ejemplo
        .col-lg-8.col-12
          .recurso-tiempo-ejemplo__contenido

            h4.recurso-tiempo-ejemplo__titulo.recurso-tiempo-ejemplo__titulo--naranja Ejemplo aplicado: redacción de una conclusión evaluativa: 

            p Durante la semana evaluada se sembraron 16 de las 20 hectáreas programadas, con un cumplimiento del 80 % y una diferencia de 4 hectáreas pendientes. Los registros documentan interrupciones por espera de semilla y ajustes del equipo. Estos hechos deben analizarse junto con las horas disponibles y las condiciones del terreno para establecer su contribución al retraso.

            p Las inspecciones disponibles reportan conformidad con los parámetros técnicos en las áreas revisadas; esta conclusión se limita al alcance de dichas verificaciones. Se recomienda revisar la programación del abastecimiento y la preparación del equipo, y establecer una reprogramación viable del área pendiente dentro de la ventana de labor.

            p La redacción distingue lo comprobado de aquello que necesita análisis adicional. No atribuye todo el retraso a una sola causa ni extiende los resultados de calidad a áreas no inspeccionadas.

            p.mb-0 Las recomendaciones del informe se convierten en compromisos cuando se definen acciones, responsables, recursos y plazos. Su aprobación y seguimiento deben quedar documentados para comprobar posteriormente si fueron ejecutadas y qué resultados produjeron.
        
        .col-lg-4.d-none.d-lg-block
          .recurso-tiempo-ejemplo__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t5/img-24.svg', alt='')

      Separador

      #t_5_7.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.7. Acciones de mejora: concepto, tipos y técnicas de análisis de causas

      .row.justify-content-center.recurso-intro-sin-img-console.mb-4
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t5/img-25.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            .cajon.cajon.C01.color-secundario.px-4.py-4.mb-4
              p.mb-0 Las acciones de mejora son medidas dirigidas a corregir dificultades, reducir riesgos o aumentar el desempeño. Su formulación debe apoyarse en el seguimiento y la evaluación para responder a necesidades identificadas.
            .col-lg-auto.d-none.d-lg-block
              figure
                img(src='@/assets/curso/temas/t5/img-26.svg', alt='')
            .col-lg-10.col-12
              p Es importante distinguir entre resolver una situación inmediata y actuar sobre sus causas. Ambas respuestas pueden ser necesarias, pero cumplen funciones diferentes. A continuación, se presentan los tipos de respuesta que pueden aplicarse según los hallazgos y las condiciones del plan operativo:

      AcordionA.mb-4(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")
        .row(titulo="Corrección")
          .col-md-6.mb-4.mb-md-0
            p Atiende un problema detectado y busca recuperar la condición requerida para continuar el trabajo o completar una actividad. Se concentra en resolver la situación puntual y puede implicar ajustar una asignación, completar un registro o sustituir un recurso que no se encuentra disponible. Su aplicación debe considerar las condiciones técnicas y de seguridad, así como los efectos sobre las demás labores.
            p Por ejemplo, si la siembra se interrumpe por falta de semilla, gestionar una entrega extraordinaria permite reanudar la operación. Esta respuesta resuelve la necesidad inmediata, pero no explica por qué ocurrió el desabastecimiento. Después de atenderlo, se registra lo sucedido y se valora si su recurrencia o impacto justifican investigar las causas y establecer una acción adicional.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t5/img-27.png', alt='')

        .row(titulo="Acción correctiva")
          .col-md-6.mb-4.mb-md-0
            p Busca eliminar una causa comprobada de un problema ocurrido para evitar su repetición. Requiere analizar las evidencias y determinar qué condición del proceso debe modificarse. Puede intervenir en la programación, los procedimientos, la capacitación o la asignación de recursos, según lo que demuestre el análisis. Debe establecer responsables, plazos y criterios para verificar su efectividad.
            p Por ejemplo, si las entregas tardías se originan en la ausencia de una programación de abastecimiento, puede establecerse un procedimiento que defina cantidades previstas, horarios, responsables y avisos anticipados. Posteriormente, se revisan los tiempos de espera para comprobar si disminuyeron. Una indicación general como “tener más cuidado” resulta insuficiente porque no precisa qué cambiará ni cómo se verificará que la causa fue atendida.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t5/img-28.png', alt='')

        .row(titulo="Acción preventiva o tratamiento anticipado de riesgos")
          .col-md-6.mb-4.mb-md-0
            p Actúa sobre una situación potencial antes de que se materialice el problema. Parte de identificar qué podría afectar el cumplimiento del plan, valorar sus posibles consecuencias y definir medidas para reducir la probabilidad de ocurrencia o su impacto. La respuesta debe ser viable y proporcional al riesgo, considerando los recursos disponibles y la importancia de la actividad.
            p Por ejemplo, antes de una temporada de alta demanda se identifica que la falla del único tractor compatible con la sembradora podría retrasar toda la operación. Como respuesta, se programa una revisión técnica y se confirma la disponibilidad de un equipo alternativo. Estas medidas requieren responsables y verificaciones previas: mencionar un reemplazo en el plan no es suficiente si no se comprueba que podrá utilizarse cuando sea necesario.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t5/img-29.png', alt='')

        .row(titulo="Oportunidad de mejora")
          .col-md-6.mb-4.mb-md-0
            p Busca aumentar el desempeño de una actividad o proceso, aunque no exista un incumplimiento. Puede identificarse al revisar registros, comparar experiencias o recoger propuestas del personal. Su propósito es aprovechar posibilidades de simplificación, ahorro de tiempo o mejor coordinación, manteniendo las condiciones de calidad, seguridad y protección ambiental.
            p Por ejemplo, si los registros diarios se diligencian correctamente, pero su consolidación exige transcribir varias veces la misma información, puede evaluarse un formulario digital. Antes de adoptarlo, se revisan la conectividad, la facilidad de uso y los recursos necesarios. Una prueba permite comparar tiempos y errores con el método anterior para determinar si el cambio aporta beneficios y conviene mantenerlo.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t5/img-30.png', alt='')

      p.mb-4 Para examinar las causas pueden combinarse entrevistas, observación del trabajo, cinco porqués y diagramas de causa y efecto. La lluvia de ideas ayuda a proponer explicaciones; los registros y las verificaciones permiten determinar cuáles tienen sustento.

      .bloque-texto-g.color-primario.tema5-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-04
        .bloque-texto-g__texto.p-4
          p La técnica de los cinco porqués profundiza en un problema mediante preguntas sucesivas. No exige formular exactamente cinco preguntas: el análisis continúa hasta encontrar explicaciones suficientemente específicas y sustentadas para orientar una intervención. También puede revelar varias causas relacionadas.

      .row.justify-content-center.align-items-center
        .col-lg-10.col-12
          .row.align-items-center.mb-4(data-aos="zoom-in")
            .col-auto.pe-0(style="z-index:2")
              figure
                img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
            .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
              .p-1
                h3.mb-0.ms-3 Ejemplo aplicado: análisis de una interrupción por falta de semilla:
          
          p.mb-4 El problema inicial es que la sembradora se detuvo por falta de semilla. Para investigarlo, pueden plantearse las siguientes preguntas:
          ol.lista-ol--cuadro.lista-ol--separador
            li 
              .lista-ol--cuadro__vineta
                span 1
              | ¿Por qué se detuvo la sembradora? Porque se agotó la semilla disponible en el punto de trabajo.
            li 
              .lista-ol--cuadro__vineta
                span 2
              | ¿Por qué no llegó una entrega antes de agotarse? Porque la solicitud se realizó cuando quedaba poca cantidad.
            li 
              .lista-ol--cuadro__vineta
                span 3
              | ¿Por qué la solicitud se realizó en ese momento? Porque no se había establecido un aviso anticipado según el consumo previsto.
            li
              .lista-ol--cuadro__vineta
                span 4
              | ¿Por qué no existía ese aviso? Porque la programación del abastecimiento no relacionaba el consumo, el avance de los equipos y el tiempo requerido para entregar.
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Estas respuestas constituyen una explicación posible, no una causa demostrada. Para comprobarla deben revisarse los horarios de solicitud y entrega, las existencias, las instrucciones y la disponibilidad de transporte.
      
      .recurso-costos-fondo
        .row.justify-content-center.mb-4.recurso-intro-sin-img-console
          .col.col-lg-5.col-12.order-lg-1.order-2
            .row.mb-0
              p Si los registros muestran que la solicitud fue oportuna, se descarta o modifica esa explicación y se investigan otras posibilidades. La finalidad es comprender lo ocurrido, evitando orientar las preguntas hacia una conclusión previamente elegida.
              p El diagrama de causa y efecto complementa este análisis al organizar posibles factores relacionados con equipos, métodos, materiales, personal, medición y condiciones del entorno. La presencia de un factor en el diagrama no demuestra su participación: cada posibilidad relevante requiere comprobación.

          .col.col-lg-5.col-8.col-md-6.order-lg-2.order-1.mb-lg-0.mb-3.d-none.d-lg-block
            figure
              img(src='@/assets/curso/temas/t5/img-32.png', alt='')
        
        .row.justify-content-center.align-items-center
          .col-lg-10.col-12
            p Cuando las evidencias respalden una causa, se formula la acción correspondiente. Si se confirma la ausencia de programación del abastecimiento, la respuesta puede incluir cantidades previstas, horarios, responsables y avisos anticipados. Posteriormente se revisan los tiempos de espera para comprobar si la intervención produjo el efecto esperado.
      
      .row.justify-content-center
        .col-lg-12.col-12
          .recurso-tiempo__nota2
            p.mb-0 El análisis no debe detenerse en expresiones generales como “error del operario”. Es necesario revisar las instrucciones, la capacitación, las condiciones, los recursos y los controles relacionados con el hecho, sin atribuir responsabilidades que no estén demostradas.

      Separador

      #t_5_8.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.8. Formulación de acciones de mejora y características de la evidencia para verificar sus resultados

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t5/img-33.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 Una acción de mejora debe indicar qué se modificará, sobre qué hallazgo o causa actúa, quién será responsable y cuándo se ejecutará. También necesita recursos y un criterio para verificar su efecto.

      p.mb-4 La ejecución y la efectividad deben revisarse por separado. Haber realizado una capacitación demuestra que una actividad se cumplió; comprobar que disminuyeron los errores relacionados requiere revisar resultados posteriores.

      .row.justify-content-center.g-0.mb-4.recurso-tiempo-ejemplo
        .col-lg-4.d-none.d-lg-block
          .recurso-tiempo-ejemplo__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t5/img-34.svg', alt='')

        .col-lg-6.col-12
          .recurso-tiempo-ejemplo__contenido

            h4.recurso-tiempo-ejemplo__titulo.recurso-tiempo-ejemplo__titulo--naranja Ejemplo aplicado: reducción de esperas por semilla:

            p Los registros muestran un promedio de 50 minutos diarios de espera por semilla durante diez jornadas. La revisión de solicitudes y entregas confirma que no existe una programación común y que los pedidos se realizan cuando el insumo está próximo a agotarse.

            p.mb-0 Se acuerda establecer entregas según el consumo previsto y el avance de los equipos. 

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C05.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La siguiente tabla presenta cómo convertir esta decisión en una acción verificable: 

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 13.
            span Ejemplo de formulación y verificación de una acción de mejora
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Elemento
                  th(data-aos="fade-down") Definición para el caso
                  th(data-aos="fade-down") Evidencia prevista
                  th(data-aos="fade-down") Criterio de revisión
              tbody
                tr
                  td(data-aos="fade-down") #[b Acción.]
                  td(data-aos="fade-down") Programar entregas por zonas y establecer un aviso anticipado de necesidades.
                  td(data-aos="fade-down") Programación e instrucciones comunicadas.
                  td(data-aos="fade-down") Confirmar que el procedimiento se puso en marcha.
                tr
                  td(data-aos="fade-down") #[b Responsable y plazo.]
                  td(data-aos="fade-down") Responsable de logística, con implementación en tres días.
                  td(data-aos="fade-down") Registro de asignación y fecha de inicio.
                  td(data-aos="fade-down") Comprobar cumplimiento del plazo y disponibilidad de recursos.
                tr
                  td(data-aos="fade-down") #[b Resultado esperado.]
                  td(data-aos="fade-down") Reducir la espera promedio de 50 a un máximo de 15 minutos diarios.
                  td(data-aos="fade-down") Registros de interrupciones posteriores.
                  td(data-aos="fade-down") Comparar diez jornadas de operación con condiciones semejantes.
                tr
                  td(data-aos="fade-down") #[b Condiciones complementarias.]
                  td(data-aos="fade-down") Mantener calidad, seguridad y disponibilidad de insumos.
                  td(data-aos="fade-down") Reportes de novedades y comprobaciones de campo.
                  td(data-aos="fade-down") Verificar que la reducción no genere otros problemas.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-10.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La evidencia utilizada debe permitir sustentar la conclusión sobre la acción. Para ello, necesita las siguientes características:

      .row.justify-content-center.align-items-center.mb-4.slyder-etapas-bg(data-aos="flip-up")
        SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-35.svg' alt='')
            h4.text-center Pertinencia
            p.text-center Relacionarse directamente con lo que se busca comprobar. Para verificar una reducción de esperas, se requieren registros de tiempos y no solamente fotografías de entregas.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-36.svg' alt='')
            h4.text-center Suficiencia
            p.text-center Abarcar una cantidad de observaciones que permita valorar el resultado. Una sola jornada puede ser insuficiente para concluir que una dificultad recurrente quedó resuelta.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-37.svg' alt='')
            h4.text-center Confiabilidad
            p.text-center Proceder de fuentes verificables y utilizar criterios consistentes de registro. Los datos deben poder contrastarse y sus correcciones deben quedar documentadas.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-38.svg' alt='')
            h4.text-center Oportunidad
            p.text-center Corresponder al periodo en que la acción puede producir efectos. Medir demasiado pronto puede impedir observar el resultado esperado.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t5/img-39.svg' alt='')
            h4.text-center Trazabilidad
            p.text-center Permitir reconocer el origen de la información mediante fechas, equipos, actividades, responsables y documentos asociados.
          
      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          p Si la mejora se sostiene, puede incorporarse al procedimiento y a la siguiente planeación. Si el resultado es parcial o no se alcanza, deben revisarse la implementación, la causa identificada y las condiciones de comparación antes de modificar la respuesta.
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") El cierre del plan operativo debe conservar tanto los resultados como los compromisos pendientes. Esta información permite iniciar el siguiente ciclo con decisiones mejor sustentadas sobre actividades, recursos y formas de coordinación.





</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
