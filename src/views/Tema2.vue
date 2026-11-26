<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Herramientas para organizar y programar las actividades

      .row.justify-content-center.recurso-intro-sin-img-console
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-01.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            .cajon.cajon.C01.color-secundario.px-4.py-4.mb-4
              p.mb-0 La organización de las actividades agropecuarias mecanizables requiere establecer el orden de las labores, estimar su duración y coordinar los recursos necesarios. Los diagramas, los cronogramas y las técnicas de gestión del tiempo permiten representar estas decisiones y convertirlas en una programación comprensible para quienes participan en el trabajo.
            p Cada herramienta cumple una función diferente. Los diagramas muestran procesos y relaciones; los cronogramas ubican las actividades en el tiempo; y las técnicas de gestión del tiempo ayudan a establecer prioridades y aprovechar la jornada. Su aplicación conjunta permite anticipar conflictos y ajustar la programación cuando cambian las condiciones de ejecución.

      Separador
      
      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.1. Diagramas: concepto, finalidad y características

      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--diagramas
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido
                p.mb-4 Un diagrama es una representación gráfica de un proceso, una secuencia o una relación entre actividades. Utiliza símbolos, líneas, flechas u otros elementos para presentar información que puede resultar difícil de comprender mediante una descripción extensa.

                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t2/img-03.svg', alt='')
                  .col
                    p.mb-0 En las labores mecanizadas, su finalidad es facilitar la comprensión del trabajo, identificar dependencias y reconocer puntos donde se toman decisiones. Por ejemplo, puede mostrar las verificaciones previas al ingreso de una máquina al lote o las actividades que deben completarse antes de iniciar la siembra.
                    
              .col-lg-5.col-12.recurso-presupuesto__imagen
                img(src='@/assets/curso/temas/t2/img-02.png', alt='')

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para que el diagrama sea útil, debe reunir las siguientes características:

      .tarjeta.tarjeta--BG02.p-md-5.p-4.mb-4(data-aos="flip-down")
        .tarjeta.tarjeta--blanca.p-4.p-md-5
          PasosB.color-acento-botones 
            .row.justify-content-center.p-4(titulo="")
              .col-lg-5.order-lg-2.order-2
                h4 Claridad
                p Presentar las actividades con nombres breves y comprensibles, utilizando términos conocidos por quienes consultarán el diagrama. Cada nombre debe expresar una acción concreta, como inspeccionar el tractor o verificar el lote, para evitar interpretaciones ambiguas.
              .col-lg-7.col-10.order-lg-1.order-1.mb-lg-0.mb-4
                figure
                  img(src='@/assets/curso/temas/t2/img-04.png', alt='')
            .row.justify-content-center.p-4(titulo="")
              .col-lg-5.order-lg-2.order-2
                h4 Orden
                p Permitir reconocer dónde comienza el proceso, cómo avanzan las actividades y cuándo termina. Las conexiones deben mostrar la secuencia de trabajo y distinguir los recorridos que dependen de una decisión, sin dejar pasos aislados o sin continuidad.
              .col-lg-7.col-10.order-lg-1.order-1.mb-lg-0.mb-4
                figure
                  img(src='@/assets/curso/temas/t2/img-05.png', alt='')
            .row.justify-content-center.p-4(titulo="")
              .col-lg-5.order-lg-2.order-2
                h4 Coherencia
                p Utilizar los símbolos y las conexiones con un mismo significado en todo el diagrama. Si un rombo representa una decisión, debe conservar esa función; asimismo, las flechas deben señalar la dirección del proceso y las salidas deben identificarse cuando existan alternativas.
              .col-lg-7.col-10.order-lg-1.order-1.mb-lg-0.mb-4
                figure
                  img(src='@/assets/curso/temas/t2/img-06.png', alt='')
            .row.justify-content-center.p-4(titulo="")
              .col-lg-5.order-lg-2.order-2
                h4 Pertinencia
                p Incluir la información necesaria para comprender el proceso y cumplir el propósito de la representación. El nivel de detalle debe ajustarse a sus destinatarios, evitando datos que dificulten la lectura y conservando las acciones y decisiones relevantes para coordinar el trabajo.
              .col-lg-7.col-10.order-lg-1.order-1.mb-lg-0.mb-4
                figure
                  img(src='@/assets/curso/temas/t2/img-07.png', alt='')
            .row.justify-content-center.p-4(titulo="")
              .col-lg-5.order-lg-2.order-2
                h4 Correspondencia con la operación
                p Reflejar cómo se desarrolla realmente el trabajo, considerando sus condiciones, verificaciones y restricciones. El diagrama debe revisarse con quienes ejecutan las labores y actualizarse cuando cambien los equipos, las responsabilidades o el procedimiento. 
              .col-lg-7.col-10.order-lg-1.order-1.mb-lg-0.mb-4
                figure
                  img(src='@/assets/curso/temas/t2/img-08.png', alt='')
            
      p.mb-0 Antes de elaborarlo, se define qué se quiere representar, dónde comienza y termina el proceso y quién utilizará la información. Un diagrama destinado a orientar al operario requiere un detalle distinto de otro empleado para analizar la coordinación de varias labores.

      Separador

      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.2. Tipos de diagramas y aplicación en las actividades mecanizables

      p.mb-4 La elaboración del cronograma comienza con la lista de actividades y sus dependencias. Después se estima la duración de cada labor, se revisan los recursos disponibles y se asignan fechas. Programar únicamente a partir del plazo deseado puede producir un calendario imposible de cumplir.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-12.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La tabla 3 compara algunos diagramas aplicables a la coordinación de actividades mecanizables y explica qué información aporta cada uno:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 3.
            span Diagramas utilizados en la organización de actividades mecanizables
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Tipo de diagrama
                  th(data-aos="fade-down") Qué representa
                  th(data-aos="fade-down") Aplicación en la unidad productiva
                  th(data-aos="fade-down") Qué permite identifica 
              tbody
                tr
                  td(data-aos="fade-down") #[b De flujo.]
                  td(data-aos="fade-down") Secuencia de acciones y decisiones mediante símbolos conectados por flechas.
                  td(data-aos="fade-down") Representar la inspección, el alistamiento y la autorización de salida de un equipo.
                  td(data-aos="fade-down") Verificaciones omitidas, decisiones sin criterio definido o pasos repetidos.
                tr
                  td(data-aos="fade-down") #[b De red.]
                  td(data-aos="fade-down") Actividades y relaciones de dependencia entre ellas.
                  td(data-aos="fade-down") Relacionar la preparación del terreno, el alistamiento de equipos y la siembra.
                  td(data-aos="fade-down") Qué actividades pueden avanzar simultáneamente y cuáles deben esperar.
                tr
                  td(data-aos="fade-down") #[b De recorrido.]
                  td(data-aos="fade-down") Desplazamientos sobre un plano o esquema del espacio de trabajo.
                  td(data-aos="fade-down") Mostrar los trayectos entre bodega, taller, zonas de abastecimiento y lotes.
                  td(data-aos="fade-down") Traslados innecesarios, cruces y puntos de congestión.
                tr
                  td(data-aos="fade-down") #[b De proceso.]
                  td(data-aos="fade-down") Operaciones, transportes, inspecciones, esperas y almacenamientos.
                  td(data-aos="fade-down") Analizar el abastecimiento de insumos o la movilización del producto cosechado.
                  td(data-aos="fade-down") Tiempos de espera y movimientos que pueden reducirse.

      p.mb-4 El diagrama debe incluir decisiones relevantes, además de acciones. Si las condiciones del terreno no permiten trabajar, la representación debe mostrar qué ocurre después: aplazar el ingreso, revisar otra actividad o consultar al responsable.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-10.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Como complemento, la siguiente figura presenta un ejemplo de esta lógica antes de iniciar una labor mecanizada:

      .row.justify-content-center.mb-4.figura-flujo-ajuste(data-aos="flip-up")
        .col-lg-10.col-12
          .titulo-sexto.color-acento-contenido
            h5 Figura 2.
            span Decisión de ingreso de maquinaria al lote
        .col-10
          figure.desktop.mb-0
            img(src='@/assets/curso/temas/t2/figura-1-1v.svg', alt='Figura 2 que contiene un diagrama de flujo que comienza con la verificación del lote. Si las condiciones son aptas, se autoriza el ingreso y se ejecuta la labor. Si no lo son, se aplaza, se reprograma y se realiza una nueva verificación.')
        .col-12
          figure.movil.mb-0
            img(src='@/assets/curso/temas/t2/figura-1-2v.svg', alt='Figura 2 que contiene un diagrama de flujo que comienza con la verificación del lote. Si las condiciones son aptas, se autoriza el ingreso y se ejecuta la labor. Si no lo son, se aplaza, se reprograma y se realiza una nueva verificación.')

      p.mb-4 Para elaborar un diagrama de flujo como el presentado, primero se delimita el proceso: qué situación lo inicia, qué resultado se espera y dónde termina. Después se identifican las actividades y las decisiones necesarias, se ordenan y se conectan mediante flechas.

      .row.justify-content-center.mb-4 
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") La revisión del diagrama debe comprobar que ninguna actividad quede aislada, que las decisiones tengan salidas claras y que los recorridos correspondan al procedimiento real. Esta validación se realiza con las personas que conocen y ejecutan la labor.

      .row.justify-content-center.align-items-center.mb-5
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Los demás diagramas requieren información diferente:

      .row.mb-4.recurso-caracteristicas-cortas
        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-09.svg', alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Diagrama de red
                p.text-center.mb-0 Se identifican las dependencias entre actividades.

        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-10.svg', alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Diagrama de recorrido
                p.text-center.mb-0 Se utiliza un plano o esquema del espacio.

        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-11.svg', alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Diagrama de proceso
                p.text-center.mb-0 Se distinguen operaciones, transportes, inspecciones, esperas y almacenamientos.

      .row.justify-content-center.g-0.recurso-seleccion
        .col-lg-1.d-none.d-lg-flex.recurso-seleccion__icono
          figure.mb-0
            img(src='@/assets/curso/temas/t2/img-12.svg', alt='')

        .col-lg-7.col-12.recurso-seleccion__texto
          p.mb-0 La selección depende de la información necesaria para coordinar o mejorar el trabajo.
      
      Separador

      #t_2_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.3. Cronogramas de trabajo: concepto, finalidad, tipos y características

      p.mb-4 Un cronograma de trabajo es una representación de las actividades de un plan distribuidas en el tiempo. Indica cuándo deben realizarse, cuánto se espera que duren y, según su nivel de detalle, quiénes son responsables y qué recursos requieren.

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t2/img-13.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 Su finalidad es coordinar la ejecución y proporcionar una referencia para verificar el avance. También permite anticipar periodos de alta demanda de maquinaria y detectar asignaciones incompatibles.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Los cronogramas pueden adoptar distintas formas según el alcance del trabajo:[

      .tarjeta--BG01.bg-fix-bleed.tema4-slyder-catalogos.p-4.px-md-5.mb-4
        .tarjeta.tarjeta--FBG01.p-4.p-lg-5.slider-fix-bleed
          SlyderA(tipo="b" data-aos="zoom-in")
            .row.justify-content-center
              .col-lg-6.order-lg-1.order-2
                h4 Calendario de labores
                p Distribuye las actividades por semanas, meses o temporadas, de acuerdo con el ciclo productivo y las condiciones de la unidad agropecuaria. Permite reconocer cuándo se concentran las labores y prever las necesidades generales de maquinaria, personal e insumos.
                p Por ejemplo, puede mostrar que la preparación del suelo y la siembra coinciden con la cosecha de otro cultivo. Esta información ayuda a anticipar la demanda de equipos y decidir si es necesario reorganizar las labores o contratar servicios adicionales.
              .col-lg-6.col-12.order-lg-2.order-1.mb-lg-0.mb-4 
                figure
                  img.tema4-catalogos-imagen.m-auto(src='@/assets/curso/temas/t2/img-14.png' alt='')
            .row.justify-content-center
              .col-lg-6.order-lg-1.order-2
                h4 Diagrama de Gantt
                p Representa las actividades mediante barras horizontales ubicadas sobre una escala de tiempo. Cada barra indica el inicio, la duración y la terminación previstos, lo que facilita observar la secuencia del trabajo y las actividades que se desarrollan simultáneamente.
                p Durante la ejecución, puede incorporar el avance real para compararlo con lo programado e identificar retrasos. Por ejemplo, si la preparación de un lote termina después de la fecha prevista, permite visualizar la necesidad de revisar la programación de la siembra y comunicar los ajustes.
              .col-lg-6.col-12.order-lg-2.order-1.mb-lg-0.mb-4   
                figure
                  img.tema4-catalogos-imagen.m-auto(src='@/assets/curso/temas/t2/img-15.png' alt='')
            .row.justify-content-center
              .col-lg-6.order-lg-1.order-2
                h4 Programación diaria o semanal
                p Detalla las asignaciones inmediatas de actividades, lotes, equipos y operarios. Precisa qué se realizará durante la jornada o la semana, quién será responsable y qué recursos deberán estar disponibles para ejecutar el trabajo.
                p Su utilidad depende de que se comunique oportunamente y se actualice cuando cambien las condiciones de operación. Ante lluvias, averías o ausencia de personal, permite reorganizar las asignaciones, verificar alternativas y mantener informados a los responsables sobre las nuevas prioridades.
              .col-lg-6.col-12.order-lg-2.order-1.mb-lg-0.mb-4 
                figure
                  img.tema4-catalogos-imagen.m-auto(src='@/assets/curso/temas/t2/img-16.png' alt='')

      p.mb-0 Un cronograma debe ser realista, comprensible y verificable. Las fechas necesitan apoyarse en estimaciones de capacidad y disponibilidad, mientras que las actividades deben describirse con suficiente precisión para reconocer cuándo comienzan y cuándo terminan.

      Separador

      #t_2_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.4. Elaboración y uso de cronogramas para programar labores y recursos

      p.mb-4 La elaboración del cronograma comienza con la lista de actividades y sus dependencias. Después se estima la duración de cada labor, se revisan los recursos disponibles y se asignan fechas. Programar únicamente a partir del plazo deseado puede producir un calendario imposible de cumplir.

      .row.justify-content-center.align-items-center.mb-5
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para organizar esta información, se desarrolla la siguiente secuencia:

      .row.justify-content-center.mb-3
        .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          LineaTiempoD.color-acento-botones.especial.mb-4
            .row(numero="A" titulo="Precisar las actividades")
              .col-12.mb-0
                p.mb-0 Comprobar la disponibilidad de máquinas, implementos, operarios e insumos.
            .row(numero="B" titulo="Establecer dependencias")
              .col-12.mb-0
                p.mb-0 Reconocer qué debe terminar antes de iniciar otra labor.
            .row(numero="C" titulo="Estimar duraciones")
              .col-12.mb-0
                p.mb-0 Utilizar la cantidad de trabajo y la capacidad efectiva de los equipos.
            .row(numero="D" titulo="Asignar recursos")
              .col-12.mb-0
                p.mb-0 Comprobar la disponibilidad de máquinas, implementos, operarios e insumos.
            .row(numero="E" titulo="Ubicar las actividades en el tiempo")
              .col-12.mb-0
                p.mb-0 Ajustar las fechas a las ventanas de labor y a las restricciones identificadas.
            .row(numero="F" titulo="Validar y comunicar")
              .col-12.mb-0
                p.mb-0 Revisar la viabilidad de la programación con los responsables.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-17.png', alt='')

      p.mb-4 La tabla 4 muestra una programación hipotética. Para simplificar el ejemplo, se supone que las actividades ocupan jornadas completas y que cada recurso está disponible durante el periodo indicado:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 4.
            span Ejemplo de programación de labores y recursos
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Actividad
                  th(data-aos="fade-down") Duración estimada
                  th(data-aos="fade-down") Dependencia
                  th(data-aos="fade-down") Recurso principal
                  th(data-aos="fade-down") Responsable
                  th(data-aos="fade-down") Periodo
              tbody
                tr
                  td(data-aos="fade-down") Inspección y alistamiento del conjunto de preparación.
                  td(data-aos="fade-down") 1 jornada.
                  td(data-aos="fade-down") Ninguna.
                  td(data-aos="fade-down") Tractor e implemento de preparación.
                  td(data-aos="fade-down") Operario y personal de mantenimiento.
                  td(data-aos="fade-down") Día 1.
                tr
                  td(data-aos="fade-down") Preparación del lote A.
                  td(data-aos="fade-down") 2 jornadas.
                  td(data-aos="fade-down") Alistamiento terminado.
                  td(data-aos="fade-down") Conjunto de preparación.
                  td(data-aos="fade-down") Operario de preparación.
                  td(data-aos="fade-down") Días 2 y 3.
                tr
                  td(data-aos="fade-down") Calibración de la sembradora.
                  td(data-aos="fade-down") 1 jornada.
                  td(data-aos="fade-down") Equipo e insumos disponibles.
                  td(data-aos="fade-down") Conjunto de siembra independiente.
                  td(data-aos="fade-down") Operario de siembra.
                  td(data-aos="fade-down") Día 2.
                tr
                  td(data-aos="fade-down") Siembra del lote A.
                  td(data-aos="fade-down") 2 jornadas.
                  td(data-aos="fade-down") Preparación y calibración terminadas.
                  td(data-aos="fade-down") Conjunto de siembra.
                  td(data-aos="fade-down") Operario de siembra.
                  td(data-aos="fade-down") Días 5 y 4.

      p.mb-4 El ejemplo muestra que algunas actividades pueden realizarse en paralelo. Sin embargo, si la preparación y la calibración requieren el mismo tractor, sus fechas deben ajustarse. La nivelación de recursos consiste en revisar y modificar las asignaciones para evitar que la demanda simultánea supere la disponibilidad.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") También es necesario reconocer la ruta crítica, es decir, la secuencia de actividades dependientes que determina la duración total del trabajo. En este ejemplo, alistamiento, preparación y siembra suman cinco jornadas. Si alguna se retrasa y no se recupera ese tiempo, se modifica la terminación prevista.

      .row.justify-content-center.recurso-intro-sin-img-console.mb-4
        .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-18.png', alt='')
        .col.col-lg-6.col-12.order-lg-2.order-2
          .row.mb-0
            p Para comprender el cálculo de la ruta crítica, se identifican las rutas que conectan el inicio con la terminación del trabajo y se suman las duraciones de sus actividades. En el ejemplo de la tabla, pueden reconocerse dos rutas principales:
            ul.lista-ul--color.mt-4(data-aos="fade-down")
              li
                i.fas.fa-seedling
                p.mb-0 Inspección y alistamiento, preparación del lote y siembra: 1 + 2 + 2 = 5 jornadas.
              li
                i.fas.fa-seedling
                p.mb-0 Calibración y siembra: 1 + 2 = 3 jornadas.
            p La primera ruta determina la duración mínima de cinco jornadas, siempre que los recursos estén disponibles y la calibración pueda ejecutarse de manera independiente. La siembra solo comienza cuando han terminado tanto la preparación del lote como la calibración.
            .col-12
              .row.g-2.align-items-start.recurso-ruta-critica
                .col-lg-2.d-none.d-lg-block
                  figure.mb-0
                    img.recurso-ruta-critica__icono(src='@/assets/curso/temas/t2/img-19.svg', alt='')
                .col-lg-10.col-12
                  p.mb-0 La holgura total indica cuánto puede desplazarse una actividad sin retrasar la terminación del conjunto. Se calcula como la diferencia entre su inicio más tardío permitido y su inicio más temprano posible.
    
      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--diagramas
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido
                p.mb-4 Si el equipo y los insumos para calibrar estuvieran disponibles desde el día 1, esta actividad podría realizarse ese día y tendría que terminar, como máximo, al finalizar el día 3. Su holgura total sería de dos jornadas. En la programación presentada se ubicó en el día 2, por lo que todavía podría desplazarse al día 3 sin modificar el comienzo de la siembra.

                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t2/img-21.svg', alt='')
                  .col
                    p.mb-0 Este margen cambia cuando existen restricciones de recursos. Si la calibración necesita el mismo tractor utilizado en la preparación y no puede realizarse antes, debe esperar a que termine esa labor. En tal situación, ocuparía el día 4 y la siembra se trasladaría a los días 5 y 6.

              .col-lg-5.col-12.recurso-presupuesto__imagen
                img(src='@/assets/curso/temas/t2/img-20.png', alt='')

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") El ejemplo muestra que una programación viable exige revisar tanto las dependencias como la disponibilidad de recursos. La nivelación puede modificar las fechas y prolongar el plazo; por ello, después de cualquier ajuste deben revisarse nuevamente la secuencia y la ruta que determina la terminación.

      p.mb-4 La programación de labores mecanizadas requiere relacionar las actividades, los tiempos y los recursos disponibles. El siguiente video presenta un ejemplo de elaboración de un cronograma de trabajo, explica cómo se identifica la ruta crítica y muestra cómo la disponibilidad de maquinaria puede modificar las fechas previstas. Su contenido permite comprender la importancia de coordinar las labores y ajustar la programación para cumplir los objetivos establecidos:

      .row.justify-content-center.align-items-center           
        .col-lg-12
          figure
            .video
              iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

      Separador

      #t_2_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.5. Técnicas de gestión del tiempo: concepto, clases y usos

      p.mb-4 La gestión del tiempo consiste en organizar las actividades y la atención disponible para cumplir los objetivos de trabajo. Incluye establecer prioridades, reducir interrupciones evitables y distribuir las tareas de acuerdo con sus exigencias.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") En la coordinación de labores mecanizadas, no basta con mantener ocupados los equipos. Es necesario utilizar el tiempo en actividades que contribuyan al resultado esperado y evitar esperas por falta de instrucciones, insumos o preparación.

      .row.justify-content-center.align-items-center.mb-5
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Las siguientes técnicas pueden aplicarse de manera complementaria:

      .row.justify-content-center.mb-3(data-aos="fade-left")
        .col-lg-10
          .contenido-interno
            PasosA.color-primario.mb-5.pasos-texto-izquierda(tipo="n")
              .row.justify-content-center
                .col-lg-8.order-lg-1.order-2(data-aos="fade-right")
                  h3 Matriz de urgencia e importancia
                  p.mb-0 Clasifica las actividades según la rapidez con que requieren atención y su efecto sobre los objetivos. Una condición insegura exige respuesta inmediata; el mantenimiento programado es importante y debe atenderse antes de convertirse en una urgencia.
                .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t2/img-22.svg', alt="")
              .row.justify-content-center
                .col-lg-2.col-8.mb-lg-0.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t2/img-23.svg', alt="")
                .col-lg-8(data-aos="fade-left")
                  h3 Bloques de tiempo
                  p.mb-0 Reserva periodos para actividades específicas, como inspecciones, abastecimiento o revisión de registros. Ayuda a evitar que las tareas de apoyo queden sin espacio en la jornada.
              .row.justify-content-center
                .col-lg-8.order-lg-1.order-2(data-aos="fade-right")
                  h3 Listas de verificación
                  p.mb-0 Ordena acciones que deben comprobarse antes, durante o después de una labor. Reduce omisiones y repeticiones, especialmente en el alistamiento y cierre.
                .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t2/img-24.svg', alt="")
              .row.justify-content-center
                .col-lg-2.col-8.mb-lg-0.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t2/img-25.svg', alt="")
                .col-lg-8(data-aos="fade-left")
                  h3 Agrupación de tareas compatibles
                  p.mb-0 Reúne actividades que comparten ubicación o recursos para reducir desplazamientos. Su aplicación debe respetar las condiciones técnicas de los materiales y equipos.
              .row.justify-content-center
                .col-lg-8.order-lg-1.order-2(data-aos="fade-right")
                  h3 Delegación
                  p.mb-0 Asigna tareas con un resultado, un plazo y un responsable definidos. Requiere comprobar la competencia y autoridad de la persona, además de establecer cuándo debe informar dificultades.
                .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t2/img-26.svg', alt="")

      .row.justify-content-center
        .col-lg-12.col-12
          .recurso-tiempo__nota
            p.mb-0 La técnica se selecciona según el problema. Si predominan las omisiones, puede ser útil una lista de verificación; si existen desplazamientos repetidos, conviene revisar la agrupación de tareas y los recorridos.
      
      Separador

      #t_2_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.6. Aplicación de las técnicas de gestión del tiempo en la coordinación de labores

      .row.justify-content-center.mb-5
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .cajon.cajon.C02.color-primario.px-4.py-3.mb-4
            p.mb-0 La gestión del tiempo comienza antes de la salida de los equipos. Revisar las asignaciones, comprobar los insumos y comunicar las condiciones de ejecución permite prevenir interrupciones que después afectan toda la jornada.
          p Una reunión breve de inicio puede precisar qué labor realizará cada equipo, en qué lote, con qué recursos y a quién debe informar novedades. Su propósito es resolver necesidades de coordinación y confirmar que las instrucciones se comprendieron.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-27.png', alt='')

      .row.justify-content-center.g-0.mb-4.recurso-tiempo-ejemplo
        .col-lg-3.d-none.d-lg-block
          .recurso-tiempo-ejemplo__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t2/img-28.svg', alt='')

        .col-lg-7.col-12
          .recurso-tiempo-ejemplo__contenido
            h4.recurso-tiempo-ejemplo__titulo.recurso-tiempo-ejemplo__titulo--naranja Ejemplo aplicado: organización del abastecimiento:
            p Durante varias jornadas, los tractores interrumpen el trabajo porque cada operario solicita combustible cuando está próximo a agotarse. Las solicitudes llegan en momentos distintos y el vehículo de abastecimiento repite desplazamientos entre la bodega y los lotes.
            p El coordinador revisa los consumos esperados y organiza el abastecimiento por zonas y franjas horarias, bajo condiciones seguras. Además, asigna un responsable y establece cómo comunicar necesidades adicionales. Así combina bloques de tiempo, agrupación de tareas y delegación para reducir esperas.
            p.mb-0 La programación debe conservar flexibilidad. Si cambian las condiciones del terreno o aparece una falla, se revisan las prioridades y se comunica el ajuste. Para valorar si la organización funciona, se pueden revisar los tiempos de espera, las interrupciones y las actividades pendientes al cierre de la jornada.

</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
