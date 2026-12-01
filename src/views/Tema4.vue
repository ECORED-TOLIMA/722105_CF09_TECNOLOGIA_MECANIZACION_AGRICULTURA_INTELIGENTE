<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema4-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 4
        h1 Indicadores y sistematización de la información

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t4/img-01.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 La ejecución del plan operativo genera información sobre las labores realizadas, los recursos utilizados y las dificultades encontradas. Para aprovecharla, es necesario registrarla de manera organizada y convertirla en elementos que permitan conocer el avance y sustentar las decisiones.

      p.mb-0 Los indicadores ayudan a medir el desempeño, mientras que la sistematización permite reconstruir e interpretar la experiencia para obtener aprendizajes. Ambos se complementan: los resultados muestran qué ocurrió y el análisis de los registros y las experiencias contribuye a comprender por qué ocurrió y qué puede mejorarse.

      Separador

      #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.1. Indicadores: definición, características y criterios de selección

      .row.justify-content-center.mb-5
        .col-lg-7.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          p.mb-4 Un indicador es una medida que permite describir y valorar un aspecto del desempeño de una actividad o proceso. Puede expresar cantidades, proporciones, tiempos o niveles de cumplimiento. Su utilidad depende de que responda a una pregunta relacionada con los objetivos del plan.
          .cajon.cajon.C02.color-primario.px-4.py-3.mb-4
            p.mb-0 Por ejemplo, conocer cuántas hectáreas se sembraron permite describir la producción realizada. Relacionar esa cantidad con el área programada permite valorar el cumplimiento. Por ello, antes de seleccionar un indicador debe definirse qué se quiere conocer y para qué se utilizará el resultado.
          p En las actividades mecanizables pueden emplearse indicadores de avance, productividad, consumo, costos y calidad. Su selección debe considerar las siguientes características:
        .col-lg-5.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t4/img-02.png', alt='')

      .row.justify-content-center.mb-3(data-aos="fade-left")
        .col-lg-10
          .contenido-interno
            PasosA.color-primario.mb-5.pasos-texto-izquierda(tipo="n")
              .row.justify-content-center
                .col-lg-8.order-lg-1.order-2(data-aos="fade-right")
                  h3 Pertinencia
                  p.mb-0 Medir un aspecto relacionado con los objetivos y las decisiones del plan operativo. El indicador debe responder a una necesidad concreta, como conocer el avance de la siembra o controlar el consumo de combustible, y aportar información útil para orientar el trabajo.
                .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t4/img-03.svg', alt="")
              .row.justify-content-center
                .col-lg-2.col-8.mb-lg-0.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t4/img-04.svg', alt="")
                .col-lg-8(data-aos="fade-left")
                  h3.text-start Claridad
                  p.mb-0.text-start Contar con una definición y un método de cálculo comprensibles para quienes registran, procesan y consultan la información. Debe precisar qué se mide, cuáles datos se utilizan y en qué unidad se expresa el resultado, evitando interpretaciones diferentes.
              .row.justify-content-center
                .col-lg-8.order-lg-1.order-2(data-aos="fade-right")
                  h3 Confiabilidad
                  p.mb-0 Utilizar datos verificables y criterios consistentes de recolección y cálculo. La información debe poder contrastarse con registros de campo, reportes de operación u otras fuentes identificadas, revisando errores, duplicaciones o datos incompletos antes de obtener el resultado.
                .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t4/img-05.svg', alt="")
              .row.justify-content-center
                .col-lg-2.col-8.mb-lg-0.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t4/img-06.svg', alt="")
                .col-lg-8(data-aos="fade-left")
                  h3.text-start Oportunidad
                  p.mb-0.text-start Proporcionar resultados en el momento en que se necesitan para tomar decisiones. La frecuencia de actualización debe ajustarse al ritmo de las labores, de modo que permita detectar retrasos o dificultades y actuar antes de que afecten otras actividades.
              .row.justify-content-center
                .col-lg-8.order-lg-1.order-2(data-aos="fade-right")
                  h3 Comparabilidad
                  p.mb-0 Mantener definiciones, unidades y condiciones de cálculo que permitan contrastar periodos o actividades equivalentes. Al comparar resultados, deben considerarse diferencias de terreno, maquinaria y condiciones de operación, así como documentarse los cambios que puedan afectar la interpretación.
                .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t4/img-07.svg', alt="")
              .row.justify-content-center
                .col-lg-2.col-8.mb-lg-0.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t4/img-08.svg', alt="")
                .col-lg-8(data-aos="fade-left")
                  h3.text-start Viabilidad
                  p.mb-0.text-start Obtener y procesar la información con el personal, el tiempo y las herramientas disponibles. El esfuerzo de medición debe guardar relación con la utilidad del indicador, aprovechando los registros existentes y evitando solicitar datos que no contribuyan a las decisiones del plan.

      p.mb-4 La tabla 8 presenta indicadores que pueden utilizarse en la coordinación de labores. Cada uno responde a una necesidad diferente y requiere interpretar sus resultados según las condiciones de ejecución:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 8.
            span Indicadores aplicables al plan operativo de actividades mecanizables
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Indicador
                  th(data-aos="fade-down") Qué permite conocer
                  th(data-aos="fade-down") Cálculo y unidad
                  th(data-aos="fade-down") Precaución al interpretarlo
              tbody
                tr
                  td(data-aos="fade-down") #[b Cumplimiento del área programada.]
                  td(data-aos="fade-down") Avance frente a la meta del periodo.
                  td(data-aos="fade-down") Área ejecutada ÷ área programada × 100. Unidad: %.
                  td(data-aos="fade-down") Comparar datos de la misma labor y periodo.
                tr
                  td(data-aos="fade-down") #[b Productividad por tiempo de operación.]
                  td(data-aos="fade-down") Área realizada por cada hora registrada de operación.
                  td(data-aos="fade-down") Área ejecutada ÷ horas de operación. Unidad: ha/h.
                  td(data-aos="fade-down") Definir qué tiempos se incluyen y mantener ese criterio.
                tr
                  td(data-aos="fade-down") #[b Consumo de combustible por hectárea.]
                  td(data-aos="fade-down") Combustible utilizado para ejecutar una labor.
                  td(data-aos="fade-down") Litros consumidos ÷ área ejecutada. Unidad: L/ha.
                  td(data-aos="fade-down") Comparar labores y condiciones semejantes.
                tr
                  td(data-aos="fade-down") #[b Costo por hectárea.]
                  td(data-aos="fade-down") Costo asociado a cada unidad de superficie trabajada.
                  td(data-aos="fade-down") Costo de la labor ÷ área ejecutada. Unidad: $/ha.
                  td(data-aos="fade-down") Precisar los conceptos incluidos en el costo.
                tr
                  td(data-aos="fade-down") #[b Conformidad de la labor inspeccionada.]
                  td(data-aos="fade-down") Cumplimiento de los requisitos técnicos revisados.
                  td(data-aos="fade-down") Unidades conformes ÷ unidades inspeccionadas × 100. Unidad: %.
                  td(data-aos="fade-down") Definir la unidad de inspección y el criterio de aceptación.

      .row.justify-content-center.align-items-stretch.g-3
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/t4/img-09.svg', alt='')

        .col-lg-9.col-12
          .recurso-valores-texto
            p.mb-0(data-aos="fade-down") Seleccionar más indicadores no garantiza un mejor seguimiento. Conviene utilizar aquellos que aporten información para decidir y que puedan mantenerse actualizados.
      
      Separador

      #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.2. Medición y periodicidad de los indicadores

      p.mb-4 La medición exige definir qué datos se necesitan, de dónde se obtendrán y quién será responsable de registrarlos. También deben establecerse la fórmula, la unidad de medida, el periodo y el criterio de comparación.

      .bloque-texto-g.color-primario.tema4-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-02
        .bloque-texto-g__texto.p-4
          p Una ficha del indicador reúne estas definiciones y evita que distintas personas calculen resultados con procedimientos diferentes. Puede incluir el nombre, el propósito, la fórmula, la fuente de datos, el responsable, la frecuencia, la meta y las observaciones necesarias para interpretar el resultado.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-10.col-12
          .cajon.C05.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Por ejemplo, una ficha para medir el cumplimiento del área de siembra puede establecer las siguientes definiciones:

      .row.justify-content-center.mb-4
        .col-lg-10(data-aos="fade-right")
          ImagenInfografica.color-acento-botones.desktop
            template(v-slot:imagen)
              figure
                img(src='@/assets/curso/temas/t4/figura-1-1v.svg', alt='')
            .tarjeta.tarjeta--blanca.p-3(x="14%" y="11%" numero="+")(style="background-color:#E9D2A7")
              p Nombre
              p.mb-0 Cumplimiento del área de siembra programada.
            .tarjeta.tarjeta--blanca.p-3(x="14%" y="19%" numero="+")(style="background-color:#E9D2A7")
              p Propósito
              p.mb-0 Conocer el avance frente al área prevista para el periodo.
            .tarjeta.tarjeta--blanca.p-3(x="14%" y="28%" numero="+")(style="background-color:#E9D2A7")
              p Fórmula
              p.mb-0 Área ejecutada del periodo dividida entre el área programada del mismo periodo, multiplicada por cien.
            .tarjeta.tarjeta--blanca.p-3(x="14%" y="37%" numero="+")(style="background-color:#E9D2A7")
              p Unidad
              p.mb-0 Porcentaje que expresa la proporción del área ejecutada respecto al área programada para el mismo periodo.
            .tarjeta.tarjeta--blanca.p-3(x="14%" y="45%" numero="+")(style="background-color:#E9D2A7")
              p Fuente
              p.mb-0 Plan aprobado y registros diarios de siembra verificados.
            .tarjeta.tarjeta--blanca.p-3(x="14%" y="54%" numero="+")(style="background-color:#E9D2A7")
              p Responsable del registro
              p.mb-0 Persona designada para documentar la ejecución.
            .tarjeta.tarjeta--blanca.p-3(x="14%" y="63%" numero="+")(style="background-color:#E9D2A7")
              p Responsable de consolidación
              p.mb-0 Coordinador de campo.
            .tarjeta.tarjeta--blanca.p-3(x="14%" y="72%" numero="+")(style="background-color:#E9D2A7")
              p Frecuencia
              p.mb-0 Registro diario y consolidación semanal.
            .tarjeta.tarjeta--blanca.p-3(x="14%" y="80%" numero="+")(style="background-color:#E9D2A7")
              p Meta del ejemplo
              p.mb-0 Sembrar 20 hectáreas durante la semana, equivalentes al 100 % de lo programado.
            .tarjeta.tarjeta--blanca.p-3(x="14%" y="90%" numero="+")(style="background-color:#E9D2A7")
              p Criterio de interpretación
              p.mb-0 Comparar el resultado con la programación correspondiente al momento de revisión y examinar las diferencias.
          figure.movil
            img(src='@/assets/curso/temas/t4/figura-1-2v.svg', alt='')

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") La ficha permite que las personas involucradas utilicen las mismas definiciones. Si cambia la fórmula, la fuente o el alcance del indicador, debe documentarse el ajuste para reconocer su efecto sobre las comparaciones.
      
      p.mb-4 La periodicidad depende de la velocidad de las actividades y del momento en que se necesita decidir. Durante una siembra puede requerirse información diaria de avance; los costos pueden consolidarse semanalmente o al cierre, según la disponibilidad de los datos.

      .row.justify-content-center.g-0.mb-4.recurso-tiempo-ejemplo
        .col-lg-3.d-none.d-lg-block
          .recurso-tiempo-ejemplo__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t4/img-11.svg', alt='')

        .col-lg-7.col-12
          .recurso-tiempo-ejemplo__contenido

            h4.recurso-tiempo-ejemplo__titulo.recurso-tiempo-ejemplo__titulo--naranja Ejemplo aplicado: cumplimiento del área programada:

            p Para una semana se programó sembrar 20 hectáreas y se registraron 16 hectáreas ejecutadas. El cumplimiento se calcula así:

            .recurso-tiempo-ejemplo__resultado
              p.mb-0 Cumplimiento = 16 ha ÷ 20 ha × 100 = 80 %

            p El resultado indica que se ejecutó el 80 % de la meta semanal y quedaron pendientes 4 hectáreas. Antes de ajustar el plan, deben revisarse las causas y la posibilidad de completar el trabajo dentro de la ventana de siembra.
            p.mb-0 Los datos del cálculo deben corresponder al mismo periodo y alcance. Si no existe un denominador válido, el indicador no puede calcularse; esa situación debe registrarse y aclararse, sin asignarle automáticamente un valor de cero.

      .row.justify-content-center
        .col.col-lg-10.col-12
          p.mb-0 El momento de medición influye en la interpretación. Un avance de 16 hectáreas al terminar la semana representa un cumplimiento del 80 % de la meta semanal. Si ese mismo resultado se obtiene antes del cierre, debe revisarse cuánto se esperaba haber ejecutado hasta ese día, diferenciando el avance parcial del resultado final. Por ello, los reportes deben identificar claramente la fecha de corte.

      Separador

      #t_4_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.3. Análisis, interpretación y presentación visual de datos

      .row.justify-content-center.mb-5
        .col-lg-7.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          p.mb-4 Calcular un indicador es el inicio del análisis. La interpretación relaciona el resultado con la meta, el comportamiento anterior y las condiciones de trabajo. Una diferencia puede estar asociada con una dificultad operativa, una variación esperada o un error en los registros.
          .cajon.cajon.C02.color-primario.px-4.py-3.mb-4
            p.mb-0 También debe definirse el sentido del indicador. En el cumplimiento de una meta, un valor mayor suele representar más avance; en el consumo por hectárea, un aumento puede requerir revisión. Sin embargo, reducir el consumo no constituye una mejora si se obtiene incumpliendo la calidad de la labor.
          p Las comparaciones necesitan condiciones semejantes. No es adecuado atribuir diferencias de productividad al operario sin revisar el terreno, el equipo, la labor, los traslados y las interrupciones.
        .col-lg-5.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t4/img-12.png', alt='')

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-10.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La presentación visual facilita reconocer cambios y diferencias. La tabla 9 muestra algunas opciones y sus usos:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 9.
            span Formas de presentar los resultados de los indicadores
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Recurso visual
                  th(data-aos="fade-down") Uso principal
                  th(data-aos="fade-down") Ejemplo de aplicación
                  th(data-aos="fade-down") Cuidado necesario
              tbody
                tr
                  td(data-aos="fade-down") #[b Gráfico de barras.]
                  td(data-aos="fade-down") Comparar categorías o periodos.
                  td(data-aos="fade-down") Área ejecutada por lote durante una semana.
                  td(data-aos="fade-down") Utilizar unidades y escalas consistentes.
                tr
                  td(data-aos="fade-down") #[b Gráfico de líneas.]
                  td(data-aos="fade-down") Observar la evolución en el tiempo.
                  td(data-aos="fade-down") Avance acumulado real frente al programado.
                  td(data-aos="fade-down") Mantener el orden temporal e identificar las series.
                tr
                  td(data-aos="fade-down") #[b Tabla de resultados.]
                  td(data-aos="fade-down") Consultar valores exactos y sus diferencias.
                  td(data-aos="fade-down") Meta, resultado y desviación de cada indicador.
                  td(data-aos="fade-down") Indicar periodo, unidad y fuente.
                tr
                  td(data-aos="fade-down") #[b Tablero de control.]
                  td(data-aos="fade-down") Reunir indicadores prioritarios para su revisión.
                  td(data-aos="fade-down") Cumplimiento, consumo y calidad de las labores.
                  td(data-aos="fade-down") Mostrar la fecha de actualización y evitar información excesiva.
                tr
                  td(data-aos="fade-down") #[b Semáforo de cumplimiento.]
                  td(data-aos="fade-down") Resumir el estado frente a rangos definidos.
                  td(data-aos="fade-down") Clasificación de resultados según niveles de atención.
                  td(data-aos="fade-down") Establecer previamente los rangos y acompañar el color con una etiqueta.

      p.mb-4 Todo recurso visual debe permitir reconocer qué se está midiendo, a qué periodo corresponde y de dónde provienen los datos. Una presentación atractiva no compensa registros incompletos o criterios de cálculo poco claros.

      .row.justify-content-center.g-0.recurso-tiempo-ejemplo
        .col-lg-4.d-none.d-lg-block
          .recurso-tiempo-ejemplo__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t4/img-13.svg', alt='')

        .col-lg-8.col-12
          .recurso-tiempo-ejemplo__contenido

            h4.recurso-tiempo-ejemplo__titulo.recurso-tiempo-ejemplo__titulo--naranja Ejemplo aplicado: interpretación del avance acumulado:

            p Se programó sembrar 20 hectáreas durante cinco días, a razón de 4 hectáreas diarias. Al terminar el segundo día se habían ejecutado 7 hectáreas, frente a 8 programadas; al finalizar el tercero, 9 frente a 12; y al cierre de la semana, 16 frente a 20.

            p Para representar esta información mediante un gráfico de líneas, se ubican los días en el eje horizontal y las hectáreas acumuladas en el vertical. Se incorporan dos series: avance programado y avance ejecutado. La separación entre ambas permite observar cómo se modifica la diferencia durante el periodo.

            p En este caso, el atraso acumulado pasa de 1 hectárea al finalizar el segundo día a 3 hectáreas al terminar el tercero y a 4 hectáreas al cierre semanal. Esta lectura muestra cuándo aumentó la diferencia y orienta la consulta de los registros de operación correspondientes.

            p.mb-0 El gráfico no explica por sí solo las causas. Para comprenderlas deben revisarse las interrupciones, las condiciones del terreno, la disponibilidad de equipos y otros hechos registrados. La decisión posterior debe valorar si el área pendiente puede recuperarse dentro de la ventana de labor y con los recursos disponibles, manteniendo la calidad y la seguridad.

      Separador

      #t_4_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.4. Uso de los indicadores en la toma de decisiones

      p.mb-4 Los indicadores ayudan a identificar dónde se necesita atención y a sustentar ajustes en las actividades, los recursos o los procedimientos. Su función es orientar la revisión; por sí solos no demuestran la causa de un problema.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para utilizarlos en una decisión, conviene seguir esta secuencia:

      .row.justify-content-center.mb-4
        .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          LineaTiempoD.color-acento-botones.especial
            .row(numero="1" titulo="Comprobar el dato")
              .col-12.mb-0
                p.mb-0 Revisar que los registros estén completos, correspondan al periodo analizado y utilicen las unidades correctas. Confirmar el cálculo antes de interpretar el resultado.
            .row(numero="2" titulo="Comparar el resultado")
              .col-12.mb-0
                p.mb-0 Contrastarlo con la meta establecida o una referencia pertinente para identificar avances o desviaciones. Verificar que los datos comparados correspondan a condiciones equivalentes.
            .row(numero="3" titulo="Examinar el contexto")
              .col-12.mb-0
                p.mb-0 Identificar las condiciones que pudieron influir, como el clima, el terreno, la disponibilidad de equipos o las interrupciones. Revisar las evidencias antes de atribuir una causa.
            .row(numero="4" titulo="Definir la respuesta")
              .col-12.mb-0
                p.mb-0 Establecer una acción acorde con los hallazgos, indicando quién será responsable, qué recursos necesita y en qué plazo deberá ejecutarse.
            .row(numero="5" titulo="Verificar el efecto")
              .col-12.mb-0
                p.mb-0 Revisar los resultados posteriores a la acción y compararlos con la situación inicial. Comprobar si produjo la mejora esperada o si requiere ajustes.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t4/img-14.png', alt='')

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          p Por ejemplo, un consumo de combustible por hectárea superior al previsto puede relacionarse con las condiciones del suelo, el ajuste del implemento o tiempos de funcionamiento sin trabajo productivo. La respuesta requiere revisar evidencias antes de atribuir una causa.

      .row.justify-content-center
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") La decisión adoptada debe quedar registrada junto con su justificación. Así será posible conocer qué información se utilizó y evaluar posteriormente sus efectos.

      Separador

      #t_4_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.5. Sistematización: definición, metodología y diseño

      p.mb-4 La sistematización de experiencias es un proceso de reconstrucción e interpretación de lo vivido para comprender cómo se desarrolló una actividad, qué factores influyeron y qué aprendizajes pueden recuperarse.

      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido.order-lg-2
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t4/img-16.svg', alt='')
                  .col
                    p.mb-0 El registro y la organización de datos proporcionan insumos, pero la sistematización también requiere relacionarlos con las decisiones, las condiciones de ejecución y las perspectivas de las personas participantes. Su propósito es producir conocimiento útil para futuras actuaciones.

                p.mb-0 Por ejemplo, al finalizar una temporada de siembra pueden revisarse los registros de avance y las experiencias de operarios y responsables de logística para comprender por qué se repitieron las esperas de insumos.

              .col-lg-5.col-12.recurso-presupuesto__imagen.order-lg-1
                img(src='@/assets/curso/temas/t4/img-15.png', alt='')

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") El diseño de la sistematización debe precisar los siguientes aspectos:

      .tarjeta--BG01.bg-fix-bleed.tema4-slyder-catalogos.p-4.px-md-5.mb-4
        .tarjeta.tarjeta--FBG01.p-4.p-lg-5.slider-fix-bleed
          SlyderA(tipo="b" data-aos="zoom-in")
            .row.justify-content-center
              .col-lg-6.order-lg-1.order-2
                h4 Propósito
                p Define qué se espera comprender de la experiencia y para qué se utilizarán los aprendizajes. Orienta la selección de información y permite concentrar la sistematización en preguntas que aporten a la coordinación de las labores y a futuras decisiones.
                p Por ejemplo, se busca comprender por qué ocurrieron retrasos durante la siembra para mejorar la organización del abastecimiento en la siguiente temporada. El propósito incluye reconocer las dificultades y recuperar las prácticas que ayudaron a mantener el trabajo.
              .col-lg-6.col-12.order-lg-2.order-1.mb-lg-0.mb-4 
                figure
                  img.tema4-catalogos-imagen.m-auto(src='@/assets/curso/temas/t4/img-17.png' alt='')
            .row.justify-content-center
              .col-lg-6.order-lg-1.order-2
                h4 Experiencia y periodo
                p Delimita las labores, los lotes o las etapas que serán analizados y establece el intervalo de tiempo correspondiente. Esta precisión permite reconocer qué información debe incluirse y evita mezclar experiencias con condiciones diferentes sin considerar sus particularidades.
                p Por ejemplo, se analizará la siembra realizada en los lotes A y B durante las primeras dos semanas de marzo. La revisión incluirá el alistamiento, la ejecución y el abastecimiento de esos lotes, dejando otras actividades fuera del alcance definido.
              .col-lg-6.col-12.order-lg-2.order-1.mb-lg-0.mb-4   
                figure
                  img.tema4-catalogos-imagen.m-auto(src='@/assets/curso/temas/t4/img-18.png' alt='')
            .row.justify-content-center
              .col-lg-6.order-lg-1.order-2
                h4 Eje de análisis
                p Establece el aspecto central desde el cual se interpretará la experiencia. Ayuda a organizar las preguntas y relacionar los hallazgos, evitando que la sistematización se convierta en una descripción general de todo lo ocurrido durante la ejecución.
                p Por ejemplo, el eje puede ser la coordinación del abastecimiento de semilla. La revisión se concentrará en cómo se solicitaron los insumos, quién autorizó las entregas y qué relación tuvieron los tiempos de suministro con las interrupciones de la siembra.
              .col-lg-6.col-12.order-lg-2.order-1.mb-lg-0.mb-4 
                figure
                  img.tema4-catalogos-imagen.m-auto(src='@/assets/curso/temas/t4/img-19.png' alt='')
            .row.justify-content-center
              .col-lg-6.order-lg-1.order-2
                h4 Participantes y fuentes
                p Identifica a las personas que aportarán sus experiencias y los registros o documentos que permitirán reconstruir lo ocurrido. Es conveniente integrar distintas perspectivas y contrastarlas con evidencias para reconocer coincidencias, diferencias y vacíos de información.
                p Por ejemplo, pueden participar el coordinador de campo, los operarios y el responsable de logística. Sus aportes se contrastarán con los registros diarios de labores, las entregas de insumos y los reportes de interrupciones para comprender cómo se desarrolló el abastecimiento.
              .col-lg-6.col-12.order-lg-2.order-1.mb-lg-0.mb-4 
                figure
                  img.tema4-catalogos-imagen.m-auto(src='@/assets/curso/temas/t4/img-20.png' alt='')
            .row.justify-content-center
              .col-lg-6.order-lg-1.order-2
                h4 Procedimiento
                p Describe cómo se recopilará, organizará, contrastará e interpretará la información. Debe establecer una secuencia de trabajo, responsables y criterios de revisión que permitan pasar de la reconstrucción de los hechos a la identificación de aprendizajes sustentados.
                p Por ejemplo, primero se ordenarán los registros por fecha y lote; después se reconstruirán las interrupciones y se recogerán las explicaciones de los participantes. Finalmente, se contrastará la información para identificar qué condiciones favorecieron o dificultaron la continuidad de las labores.
              .col-lg-6.col-12.order-lg-2.order-1.mb-lg-0.mb-4 
                figure
                  img.tema4-catalogos-imagen.m-auto(src='@/assets/curso/temas/t4/img-21.png' alt='')
            .row.justify-content-center
              .col-lg-6.order-lg-1.order-2
                h4 Producto y destinatarios
                p Define cómo se presentarán los resultados y quiénes los utilizarán. El formato debe ajustarse a las necesidades de sus destinatarios y comunicar los hallazgos, las evidencias y los aprendizajes con suficiente claridad para apoyar decisiones o cambios en el trabajo.
                p Por ejemplo, puede elaborarse un informe breve para la coordinación y una guía de abastecimiento para operarios y personal de logística. El informe explicará los hallazgos, mientras que la guía recogerá las orientaciones acordadas para preparar la siguiente temporada.
              .col-lg-6.col-12.order-lg-2.order-1.mb-lg-0.mb-4 
                figure
                  img.tema4-catalogos-imagen.m-auto(src='@/assets/curso/temas/t4/img-22.png' alt='')

      p.mb-0 Una metodología puede comenzar con la delimitación de la experiencia, continuar con su reconstrucción y análisis, y concluir con aprendizajes y recomendaciones. La participación de quienes ejecutaron las labores ayuda a comprender situaciones que no siempre aparecen en los formatos.

      Separador

      #t_4_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.6. Recolección y organización de datos de la ejecución

      p.mb-4 La calidad de los indicadores y de la sistematización depende de la información disponible. La recolección debe integrarse al trabajo cotidiano mediante formatos comprensibles, con campos necesarios y responsables definidos.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Los datos básicos pueden incluir fecha, lote, actividad, equipo, operario, área ejecutada, tiempos, consumos y novedades. La selección debe responder al uso previsto: solicitar información que nadie revisará aumenta la carga de registro sin aportar valor.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-10.col-12
          .cajon.C05.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La siguiente figura ilustra la revisión y consolidación de registros de campo antes de utilizarlos en el análisis:

      .row.justify-content-center.mb-4.figura-flujo-ajuste(data-aos="flip-up")
        .col-lg-10.col-12
          .titulo-sexto.color-acento-contenido
            h5 Figura 4.
            span Revisión y organización de registros de las labores mecanizadas
        .col-10
          figure.desktop.mb-0
            img(src='@/assets/curso/temas/t4/img-23.png', alt='Figura 4 que muestra a personas revisando planillas y organizando información de labores agrícolas en un computador, con una tableta sobre la mesa y un tractor visible junto a los cultivos.')
        .col-12
          figure.movil.mb-0
            img(src='@/assets/curso/temas/t4/img-24.png', alt='Figura 4 que muestra a personas revisando planillas y organizando información de labores agrícolas en un computador, con una tableta sobre la mesa y un tractor visible junto a los cultivos.')

      p.mb-4 Antes de consolidar la información, deben comprobarse aspectos como registros duplicados, campos incompletos, unidades diferentes o cantidades incompatibles con la actividad. Un dato faltante no debe interpretarse como cero, y cualquier corrección debe conservar su justificación.

      .row.justify-content-center.g-0.recurso-tiempo-ejemplo
        .col-lg-3.d-none.d-lg-block
          .recurso-tiempo-ejemplo__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t4/img-25.svg', alt='')

        .col-lg-7.col-12
          .recurso-tiempo-ejemplo__contenido

            h4.recurso-tiempo-ejemplo__titulo.recurso-tiempo-ejemplo__titulo--naranja Ejemplo aplicado: consolidación del consumo:

            p Un tractor consume 80 litros para trabajar 10 hectáreas en una jornada y 60 litros para trabajar 5 hectáreas en otra. El consumo conjunto se calcula con los totales:

            .recurso-tiempo-ejemplo__resultado
              p.mb-0 Consumo por hectárea = (80 + 60) L ÷ (10 + 5) ha = 9,33 L/ha

            p Promediar directamente los resultados diarios de 8 y 12 L/ha daría 10 L/ha y no representaría el consumo total por hectárea, porque las áreas trabajadas son diferentes.
            p.mb-0 Para conservar la información, pueden utilizarse formularios, hojas de cálculo o sistemas de gestión. Deben existir criterios comunes para identificar archivos, controlar versiones, realizar respaldos y permitir el acceso a las personas autorizadas.

      Separador

      #t_4_7.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 4.7. Gestión del conocimiento y adaptabilidad de la sistematización

      p.mb-4 La gestión del conocimiento busca que los aprendizajes estén disponibles y puedan utilizarse en el trabajo. Una conclusión aporta valor cuando se convierte en una orientación, un ajuste del procedimiento o una referencia para nuevas decisiones.

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t4/img-26.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 Por ejemplo, si la experiencia demuestra que los retrasos se concentran en el abastecimiento de insumos, el aprendizaje puede incorporarse a las instrucciones de logística, la programación de entregas y la preparación de la siguiente temporada.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C05.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para facilitar ese aprovechamiento, los resultados pueden comunicarse mediante:

      .row.mb-4.tema4-tarjetas-programacion
        .col-md-6.col-xl.mb-4.mb-xl-0
          .tarjeta-numerada.color-primario.p-5.h-100
            .tarjeta-numerada__numero
              .h2 1
            p.text-center 
              b Lecciones aprendidas
            p.text-center Describen la situación, la respuesta aplicada, el resultado y las condiciones en que podría ser útil.

        .col-md-6.col-xl.mb-4.mb-xl-0
          .tarjeta-numerada.color-acento-contenido.p-5.h-100
            .tarjeta-numerada__numero
              .h2 2
            p.text-center 
              b Procedimientos y listas actualizadas
            p.text-center Incorporan ajustes que necesitan aplicarse de manera consistente.

        .col-md-6.col-xl.mb-4.mb-xl-0
          .tarjeta-numerada.color-acento-contenido.especial.p-5.h-100
            .tarjeta-numerada__numero
              .h2 3
            p.text-center 
              b Reuniones de intercambio
            p.text-center Permiten contrastar experiencias entre operarios, coordinadores y personal de apoyo.

        .col-md-6.col-xl.mb-4.mb-xl-0
          .tarjeta-numerada.color-acento-botones.especial.p-5.h-100
            .tarjeta-numerada__numero
              .h2 4
            p.text-center 
              b Repositorios organizados
            p.text-center Conservan informes, registros y orientaciones para su consulta.

      p.mb-4 La sistematización debe adaptarse a cambios en los equipos, los cultivos, las condiciones de trabajo y las herramientas de registro. Un procedimiento útil en una temporada puede necesitar revisión en otra.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Al modificar formatos o indicadores, debe documentarse qué cambió y cómo afecta las comparaciones. Esto permite conservar la trazabilidad de la información y utilizar los aprendizajes conociendo sus condiciones y límites de aplicación.

</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
