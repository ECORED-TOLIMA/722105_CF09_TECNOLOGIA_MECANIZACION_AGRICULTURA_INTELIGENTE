<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema3-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 3
        h1 Elaboración e implementación del plan operativo

      .row.justify-content-center
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t3/img-02.svg', alt='')
                  .col
                    p.mb-0 El plan operativo reúne las decisiones necesarias para ejecutar las actividades agropecuarias mecanizables durante un periodo determinado. Integra los objetivos, las labores, los responsables, los recursos y los plazos, de manera que cada participante conozca su función y las condiciones de cumplimiento.

                p.mb-0 Su elaboración se apoya en la información de la unidad productiva y en las herramientas de organización y programación estudiadas anteriormente. Su implementación exige comprobar que los recursos estén disponibles, comunicar las instrucciones y registrar lo realizado. De esta manera, el plan se convierte en una guía para coordinar el trabajo y ajustar las decisiones durante la ejecución.
              .col-lg-5.col-12.recurso-presupuesto__imagen
                img(src='@/assets/curso/temas/t3/img-01.png', alt='')

      Separador

      #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 3.1. Plan operativo: concepto, finalidad y características

      p.mb-4 El plan operativo es un documento que concreta los objetivos de una organización o de un área en actividades ejecutables durante un periodo definido, como una temporada de siembra o un ciclo productivo. Establece qué se hará, quién lo realizará, cuándo se ejecutará y con qué recursos.

      .bloque-texto-g.color-primario.tema3-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-05
        .bloque-texto-g__texto.p-4
          p Su finalidad es orientar el trabajo, coordinar las asignaciones y proporcionar una referencia para verificar los resultados. En una unidad productiva puede organizar la preparación de los lotes, el alistamiento de las sembradoras, la siembra y el abastecimiento de insumos.
          br
          br
          p.mb-0(data-aos="fade-down") Aunque incorpora un cronograma, su alcance es más amplio: además de las fechas, define los resultados esperados, los recursos, los costos y las condiciones de ejecución.

      .row.justify-content-center.align-items-center.mb-5
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para que pueda utilizarse en la coordinación de las labores, debe reunir las siguientes características:

      .row.justify-content-center
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          LineaTiempoD.color-acento-botones.especial
            .row(numero="1" titulo="Coherencia")
              .col-12.mb-0
                p.mb-0 Relacionar las actividades con los objetivos productivos y las prioridades de la organización. Cada tarea debe contribuir a un resultado previsto.
            .row(numero="2" titulo="Viabilidad")
              .col-12.mb-0
                p.mb-0 Considerar la capacidad de los equipos, los recursos disponibles y las restricciones del terreno y del tiempo.
            .row(numero="3" titulo="Precisión")
              .col-12.mb-0
                p.mb-0 Describir las actividades y responsabilidades de forma comprensible, evitando asignaciones ambiguas o tareas sin responsable.
            .row(numero="4" titulo="Medición")
              .col-12.mb-0
                p.mb-0 Establecer metas y criterios que permitan valorar el avance y comprobar los resultados.
            .row(numero="5" titulo="Flexibilidad")
              .col-12.mb-0
                p.mb-0 Admitir ajustes justificados ante cambios en las condiciones de ejecución, considerando sus efectos sobre otras actividades.
            .row(numero="6" titulo="Participación")
              .col-12.mb-0
                p.mb-0 Incorporar la información de quienes conocen y realizan las labores para verificar que las decisiones sean aplicables.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t3/img-04.png', alt='')

      Separador

      #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 3.2. Objetivos y elementos del plan operativo

      p.mb-4 Los objetivos expresan los resultados que se busca alcanzar. Deben ser claros, pertinentes y compatibles con las posibilidades de la unidad productiva. Las metas precisan esos resultados mediante cantidades, condiciones de calidad o plazos.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Por ejemplo, “organizar la siembra” expresa una intención general. Una formulación más precisa sería: “Completar la siembra de 20 hectáreas del lote A durante la primera semana de labores, conforme a la densidad y profundidad establecidas en la ficha técnica”. La cantidad, el periodo y las condiciones permiten verificar su cumplimiento.

      p.mb-4 El plan debe relacionar los objetivos y las metas con los medios necesarios para lograrlos. La tabla 5 presenta sus elementos principales y la función que cumplen:

      .row.justify-content-center(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 5.
            span Elementos del plan operativo de actividades mecanizables
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Elemento
                  th(data-aos="fade-down") Información que debe precisar
                  th(data-aos="fade-down") Aplicación en la unidad productiva
                  th(data-aos="fade-down") Utilidad para la coordinación
              tbody
                tr
                  td(data-aos="fade-down") #[b Identificación y diagnóstico.]
                  td(data-aos="fade-down") Periodo, área de trabajo, situación inicial y restricciones.
                  td(data-aos="fade-down") Lotes disponibles, estado de equipos y condiciones de acceso.
                  td(data-aos="fade-down") Evita programar con información incompleta o desactualizada.
                tr
                  td(data-aos="fade-down") #[b Objetivos y metas.]
                  td(data-aos="fade-down") Resultados esperados, cantidades, calidad y plazos.
                  td(data-aos="fade-down") Área por sembrar y condiciones técnicas de la labor.
                  td(data-aos="fade-down") Define qué se espera conseguir y cómo reconocer su cumplimiento.
                tr
                  td(data-aos="fade-down") #[b Actividades y responsables.]
                  td(data-aos="fade-down") Acciones necesarias y persona encargada de cada una.
                  td(data-aos="fade-down") Inspección, calibración, siembra y abastecimiento.
                  td(data-aos="fade-down") Aclara las asignaciones y evita tareas sin responsable.
                tr
                  td(data-aos="fade-down") #[b Recursos y presupuesto.]
                  td(data-aos="fade-down") Equipos, personal, insumos y costos previstos.
                  td(data-aos="fade-down") Tractor, sembradora, operario, semilla y transporte.
                  td(data-aos="fade-down") Permite verificar disponibilidad y gestionar necesidades.
                tr
                  td(data-aos="fade-down") #[b Cronograma.]
                  td(data-aos="fade-down") Duración, fechas y dependencias.
                  td(data-aos="fade-down") Siembra posterior al alistamiento y a la verificación del lote.
                  td(data-aos="fade-down") Coordina la secuencia y el uso de recursos compartidos.
                tr
                  td(data-aos="fade-down") #[b Seguimiento y riesgos.]
                  td(data-aos="fade-down") Datos por registrar, criterios de revisión y respuestas previstas.
                  td(data-aos="fade-down") Área ejecutada, interrupciones y alternativas ante averías.
                  td(data-aos="fade-down") Facilita detectar desviaciones y decidir ajustes.
      
      Separador

      #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 3.3. Técnicas de elaboración del plan operativo

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t3/img-05.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 La técnica de elaboración debe facilitar la organización de la información y su consulta durante el trabajo. La elección depende del alcance del plan, de los requisitos de la organización y de las personas que lo utilizarán.

      p.mb-4 Para estructurar el plan pueden emplearse herramientas que permiten integrar las asignaciones, precisar las condiciones de cada actividad o relacionar los resultados con sus evidencias. A continuación, se presentan tres técnicas que pueden utilizarse de manera independiente o complementaria:

      AcordionA.mb-4(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")
        .row(titulo="Matriz de planificación")
          .col-md-6.mb-4.mb-md-0
            p Organiza los objetivos, las actividades, los responsables, los recursos, las fechas y las metas en filas y columnas. Esta disposición permite revisar si cada actividad contribuye a un resultado definido y cuenta con los medios necesarios para ejecutarse. También facilita identificar tareas sin responsable, recursos compartidos y asignaciones que requieren ajustes.
            p Es apropiada para coordinar labores de una temporada porque reúne la información en un formato que puede consultarse y actualizarse. Por ejemplo, una matriz de siembra puede indicar el lote, el área, el conjunto de maquinaria, el operario y el periodo asignado. Para conservar su utilidad, las actividades deben describirse con precisión y los cambios deben comunicarse a los responsables.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t3/img-06.png', alt='')

        .row(titulo="Preguntas clave: 5W2H")
          .col-md-6.mb-4.mb-md-0
            p Esta técnica utiliza siete preguntas para precisar una actividad: qué se hará, por qué, dónde, cuándo, quién será responsable, cómo se realizará y cuánto costará. Sus respuestas permiten aclarar el propósito, las condiciones de ejecución y los recursos requeridos. Resulta útil para detectar información faltante antes de incorporar una tarea al plan operativo.
            p Por ejemplo, planificar la calibración de una sembradora exige identificar el equipo, la semilla, los parámetros técnicos, el responsable y el momento de ejecución. También requiere definir dónde se realizará, qué materiales se utilizarán y qué costo tendrá. Las respuestas deben ser concretas y verificables para que puedan convertirse en instrucciones de trabajo.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t3/img-07.png', alt='')

        .row(titulo="Matriz de marco lógico")
          .col-md-6.mb-4.mb-md-0
            p Relaciona los objetivos y resultados de un proyecto con sus actividades, indicadores, medios de verificación y supuestos. Permite examinar si las acciones propuestas son suficientes para alcanzar los resultados y cómo se comprobarán los logros. Los supuestos expresan condiciones externas necesarias para el éxito del proyecto, cuyo cumplimiento no depende directamente del equipo ejecutor.
            p En una unidad productiva puede utilizarse para estructurar un proyecto de incorporación de un servicio de mecanización. En ese caso, ayuda a relacionar la adquisición de equipos, la capacitación y la organización del servicio con los resultados esperados. Su aplicación debe corresponder a la complejidad de la intervención, evitando incorporar formatos que no aporten información útil para gestionar el trabajo.
          .col-md-6
            figure
              img(src='@/assets/curso/temas/t3/img-08.png', alt='')

      p.mb-0 Las técnicas pueden complementarse. Las preguntas clave ayudan a precisar las tareas, mientras que la matriz permite integrarlas y revisar el conjunto.

      Separador

      #t_3_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 3.4. Integración de actividades, responsables, recursos, presupuesto y cronograma

      .row.justify-content-center.mb-4.recurso-intro-sin-img-console
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t3/img-09.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            p La integración consiste en comprobar que las decisiones del plan sean compatibles entre sí. Una actividad puede tener una fecha asignada y resultar inviable si el equipo está comprometido en otra labor o los insumos llegan después del inicio previsto.
            .cajon.cajon.C02.color-primario.px-4.py-4.mb-4
              p.mb-0 Para estimar los recursos, se parte de la cantidad de trabajo y de las condiciones de ejecución. Las horas de máquina se calculan con la capacidad efectiva; los insumos, con las cantidades técnicamente requeridas; y los costos, con los valores de compra, contratación u operación correspondientes.
            p El presupuesto debe indicar qué incluye cada valor. Si una tarifa de servicio incorpora operario y combustible, estos conceptos no deben contabilizarse nuevamente.

      p.mb-4 La tabla 6 presenta un extracto de plan para sembrar un lote de 20 hectáreas. Su propósito es mostrar cómo se relacionan las asignaciones y las condiciones de cumplimiento:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 6.
            span Ejemplo de integración de actividades en un plan operativo
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Actividad
                  th(data-aos="fade-down") Resultado esperado
                  th(data-aos="fade-down") Responsable principal
                  th(data-aos="fade-down") Recursos necesarios
                  th(data-aos="fade-down") Programación y condición de inicio
                  th(data-aos="fade-down") Verificación
              tbody
                tr
                  td(data-aos="fade-down") Revisar el lote.
                  td(data-aos="fade-down") Área y accesos verificados para la labor.
                  td(data-aos="fade-down") Coordinador de campo.
                  td(data-aos="fade-down") Plano, información del terreno y ficha de inspección.
                  td(data-aos="fade-down") Antes de movilizar el equipo.
                  td(data-aos="fade-down") Registro de condiciones y decisión de ingreso.
                tr
                  td(data-aos="fade-down") Inspeccionar y calibrar el conjunto de siembra.
                  td(data-aos="fade-down") Equipo disponible y ajustado a los parámetros definidos.
                  td(data-aos="fade-down") Operario de siembra, con apoyo técnico cuando corresponda.
                  td(data-aos="fade-down") Tractor, sembradora, semilla y herramientas de ajuste.
                  td(data-aos="fade-down") Antes de comenzar la siembra.
                  td(data-aos="fade-down") Lista de inspección y registro de calibración.
                tr
                  td(data-aos="fade-down") Ejecutar la siembra.
                  td(data-aos="fade-down") Veinte hectáreas sembradas conforme a la ficha técnica.
                  td(data-aos="fade-down") Operario de siembra.
                  td(data-aos="fade-down") Conjunto de siembra, combustible e insumos.
                  td(data-aos="fade-down") Dentro de la primera semana, con lote y equipo autorizados.
                  td(data-aos="fade-down") Área ejecutada y comprobaciones de calidad.
                tr
                  td(data-aos="fade-down") Abastecer y apoyar la operación.
                  td(data-aos="fade-down") Insumos disponibles durante la ejecución.
                  td(data-aos="fade-down") Responsable de logística.
                  td(data-aos="fade-down") Existencias, transporte y medios de comunicación.
                  td(data-aos="fade-down") Según consumo previsto y avance de la labor.
                  td(data-aos="fade-down") Registro de entregas y novedades.

      .row.justify-content-center.g-0.mb-4.recurso-tiempo-ejemplo
        .col-lg-4.d-none.d-lg-block
          .recurso-tiempo-ejemplo__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t3/img-10.svg', alt='')

        .col-lg-6.col-12
          .recurso-tiempo-ejemplo__contenido

            h4.recurso-tiempo-ejemplo__titulo.recurso-tiempo-ejemplo__titulo--naranja Ejemplo aplicado: presupuesto parcial de la siembra:

            p Si la capacidad efectiva estimada es de 2 hectáreas por hora, sembrar 20 hectáreas requiere 10 horas. Con una tarifa hipotética de servicio de $150.000 por hora, que incluye equipo, operario y combustible, el costo previsto del servicio es:

            .recurso-tiempo-ejemplo__resultado
              p.mb-0 10 horas × $150.000 por hora = $1.500.000

            p.mb-0 Este valor es parcial: deben agregarse los insumos y demás conceptos que correspondan. Antes de aprobar el plan, se comprueba que el presupuesto disponible cubra las necesidades y que las estimaciones no dupliquen costos.

      .row.justify-content-center(data-aos="flip-up")
        .col.col-10
          p Para integrar el presupuesto, el costo del servicio debe relacionarse con los demás recursos necesarios. Cada concepto se calcula multiplicando la cantidad requerida por su valor unitario y comprobando que no esté incluido en otro rubro.

      .recurso-costos-fondo.recurso-costos-fondo--tiempo

        .row.justify-content-center.mb-4.recurso-intro-sin-img-console

          .col-lg-5.d-none.d-lg-block
            figure.recurso-tiempo__imagen
              img(src='@/assets/curso/temas/t3/img-11.png', alt='')

          .col-lg-7.col-12
            .recurso-tiempo__contenido

              p En el ejemplo anterior, las 10 horas de servicio representan $1.500.000 e incluyen equipo, operario y combustible. Si, únicamente para ilustrar el cálculo, se requieren 400 kilogramos de semilla a $5.000 por kilogramo, el costo de este insumo sería:

              .recurso-tiempo__formula
                p.mb-0 Costo de semilla = 400 kg × $5.000/kg = $2.000.000

              p Si además se contrata un transporte de insumos por $200.000, no incluido en el servicio de maquinaria, el presupuesto de los conceptos considerados sería:

              .recurso-tiempo__formula
                p.mb-0 Presupuesto = $1.500.000 + $2.000.000 + $200.000 = $3.700.000

              p La cantidad de semilla es un supuesto del ejemplo. En una situación real se determina según el cultivo, el área y los parámetros de la ficha técnica. También deben incorporarse los demás conceptos aplicables y precisar cuáles quedan fuera del presupuesto.

      .row.justify-content-center
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Finalmente, se comprueba que los recursos puedan adquirirse o contratarse antes del inicio de la actividad. Tener un valor presupuestado no garantiza su disponibilidad: deben revisarse las fechas de entrega, las condiciones del servicio y las responsabilidades de abastecimiento. Los cambios en cantidades, tarifas o duración requieren actualizar el presupuesto y verificar sus efectos sobre el cronograma.

      Separador

      #t_3_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 3.5. Puesta en marcha del plan: comunicación, asignación de recursos y coordinación

      p.mb-4 La implementación comienza cuando el plan aprobado se traduce en asignaciones concretas. Antes de iniciar, se confirma que los responsables conozcan las instrucciones y que los equipos, insumos y condiciones de trabajo correspondan a lo previsto.

      .bloque-texto-g.bloque-texto-g--inverso.cajon.C03.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-up")
        .bloque-texto-g__img.recurso-mantenimiento-img
        .bloque-texto-g__texto.p-4
          p.mb-0(data-aos="fade-down") La comunicación debe precisar la labor, el lugar, el resultado esperado y las restricciones. También debe indicar a quién se reportan las novedades y quién puede autorizar cambios. Entregar el documento, por sí solo, no garantiza que las instrucciones se hayan comprendido.

      p.mb-4 La siguiente figura ilustra la comunicación de las asignaciones antes de iniciar una labor mecanizada. Este intercambio permite aclarar responsabilidades y confirmar que el personal conoce las condiciones de ejecución.

      .row.justify-content-center.mb-4.figura-flujo-ajuste(data-aos="flip-up")
        .col-lg-10.col-12
          .titulo-sexto.color-acento-contenido
            h5 Figura 3.
            span Comunicación de asignaciones para implementar el plan operativo
        .col-10
          figure.desktop.mb-0
            img(src='@/assets/curso/temas/t3/figura-1-1v.png', alt='Figura 3 que muestra a un grupo de personas coordinando labores agrícolas mediante la revisión de una planilla y una tableta, junto a un lote preparado y un tractor con sembradora.')
        .col-12
          figure.movil.mb-0
            img(src='@/assets/curso/temas/t3/figura-1-2v.png', alt='Figura 3 que muestra a un grupo de personas coordinando labores agrícolas mediante la revisión de una planilla y una tableta, junto a un lote preparado y un tractor con sembradora.')

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para organizar la puesta en marcha, se realizan las siguientes acciones:
      
      .row.justify-content-center.mb-4
        .col-lg-7.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          LineaTiempoD.color-acento-botones.especial.mb-4
            .row(numero="1" titulo="Confirmar las condiciones de inicio")
              .col-12.mb-0
                p.mb-0 Revisar el terreno, los accesos y las restricciones de seguridad y ambiente.
            .row(numero="2" titulo="Verificar los recursos")
              .col-12.mb-0
                p.mb-0 Comprobar la disponibilidad y el estado de equipos, personal e insumos.
            .row(numero="3" titulo="Comunicar las asignaciones")
              .col-12.mb-0
                p.mb-0 Precisar actividades, responsables, plazos y condiciones técnicas.
            .row(numero="4" titulo="Coordinar los apoyos")
              .col-12.mb-0
                p.mb-0 Acordar el abastecimiento, el transporte y la atención de fallas.
            .row(numero="5" titulo="Autorizar el comienzo")
              .col-12.mb-0
                p.mb-0 Iniciar cuando se hayan cumplido las verificaciones aplicables.
        .col-lg-3.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t3/img-13.png', alt='')

      p.mb-0 Durante la ejecución, el coordinador revisa que las actividades mantengan la secuencia prevista y que los recursos compartidos estén disponibles. Si una labor se retrasa, debe valorar su efecto sobre las siguientes antes de modificar las asignaciones.

      Separador

      #t_3_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 3.6. Registro de la ejecución y manejo de contingencias

      p.mb-4 El registro documenta lo realizado y permite compararlo con el plan. Debe identificar la fecha, la actividad, el lote, el equipo y el responsable, además de las cantidades ejecutadas, los tiempos y las novedades relevantes.

      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t3/img-15.svg', alt='')
                  .col
                    p.mb-0 Los datos deben diligenciarse oportunamente y con unidades claras. No es suficiente registrar “trabajo completo” si se necesita conocer el área ejecutada, las horas utilizadas o las condiciones de calidad. Las correcciones deben permitir reconocer qué dato cambió y por qué.

                p.mb-0 Las contingencias requieren valorar la situación antes de modificar el trabajo. Algunas pueden resolverse dentro de las atribuciones del responsable; otras exigen autorización porque afectan los costos, los plazos o las condiciones de seguridad.
              .col-lg-5.col-12.recurso-presupuesto__imagen
                img(src='@/assets/curso/temas/t3/img-14.png', alt='')

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La tabla 7 presenta ejemplos de respuesta y de la información que debe conservarse:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 7.
            span Manejo de contingencias durante la implementación del plan
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Situación
                  th(data-aos="fade-down") Respuesta inicial
                  th(data-aos="fade-down") Criterio para ajustar el plan
                  th(data-aos="fade-down") Registro necesario
              tbody
                tr
                  td(data-aos="fade-down") Avería del equipo.
                  td(data-aos="fade-down") Detener la operación cuando corresponda y reportar la falla.
                  td(data-aos="fade-down") Tiempo de atención, disponibilidad y compatibilidad de un reemplazo.
                  td(data-aos="fade-down") Equipo, falla, tiempo detenido y decisión autorizada.
                tr
                  td(data-aos="fade-down") Terreno sin condiciones apropiadas.
                  td(data-aos="fade-down") Aplazar el ingreso y revisar otras labores posibles.
                  td(data-aos="fade-down") Condiciones del suelo, ventana de labor y efectos sobre la secuencia.
                  td(data-aos="fade-down") Lote, condición observada y nueva programación.
                tr
                  td(data-aos="fade-down") Insumos insuficientes.
                  td(data-aos="fade-down") Verificar existencias y gestionar el abastecimiento.
                  td(data-aos="fade-down") Cantidad faltante, tiempo de llegada y posibilidad de continuar.
                  td(data-aos="fade-down") Insumo, cantidad, interrupción y entrega.
                tr
                  td(data-aos="fade-down") Ausencia de un operario.
                  td(data-aos="fade-down") Revisar la disponibilidad de personal competente.
                  td(data-aos="fade-down") Capacitación, autorización y asignaciones del reemplazo.
                  td(data-aos="fade-down") Cambio de responsable e instrucciones comunicadas.

      .row.justify-content-center
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") Cuando se modifica el plan, se actualizan las asignaciones y se comunica la decisión a las personas afectadas. La información registrada servirá posteriormente para analizar el cumplimiento, evaluar las causas de las desviaciones y sustentar acciones de mejora.

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
