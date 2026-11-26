<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema1-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Actividades agropecuarias mecanizables y fundamentos de planeación

      .bloque-texto-g.color-primario.tema1-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-01
        .bloque-texto-g__texto.p-4
          p.mb-0(data-aos="fade-down") La coordinación de actividades agropecuarias mecanizables permite organizar las labores para realizarlas oportunamente, con los recursos disponibles y bajo condiciones adecuadas de seguridad y calidad. Comprende las operaciones agrícolas y pecuarias, así como las actividades de apoyo que permiten mantener la continuidad del trabajo.

      p.mb-0 Su punto de partida es reconocer qué labores pueden mecanizarse y cuáles son sus exigencias. La planeación relaciona esas necesidades con las condiciones del terreno, la maquinaria, el personal y el tiempo disponible para establecer qué hacer, cómo hacerlo y quién será responsable.

      Separador

      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.1. Actividades agropecuarias mecanizables: concepto, finalidad y tipos

      .row.justify-content-center.mb-5
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .cajon.cajon.C01.color-secundario.px-4.py-3.mb-4
            p.mb-0 Una actividad agropecuaria mecanizable es una labor que puede realizarse, total o parcialmente, mediante máquinas, equipos o implementos. Incluye operaciones de campo y labores como el bombeo de agua, el ordeño o la preparación de alimentos para animales.
          p Su finalidad es reducir el esfuerzo físico y mejorar la oportunidad, la capacidad de trabajo y la uniformidad de las operaciones. La mecanización debe responder a las necesidades de la producción y ser apropiada para el terreno, el área de trabajo y los recursos disponibles. No todas las labores requieren el mismo grado de mecanización.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t1/img-02.png', alt='')

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Según su función dentro de la unidad productiva, estas actividades se agrupan de la siguiente manera:

      .row.justify-content-center.align-items-center.mb-4.slyder-etapas-bg(data-aos="flip-up")
        SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-03.svg' alt='')
            h4.text-center Establecimiento de la producción
            p.text-center Adecuación de terrenos, preparación del suelo, siembra y establecimiento de praderas.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-04.svg' alt='')
            h4.text-center Manejo y sostenimiento
            p.text-center Fertilización, control mecánico de malezas, aplicación de agroinsumos, riego y mantenimiento de praderas.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-05.svg' alt='')
            h4.text-center Cosecha y poscosecha
            p.text-center Corte, recolección, trilla, limpieza, secado y movilización de productos.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-06.svg' alt='')
            h4.text-center Producción pecuaria
            p.text-center Conservación de forrajes, preparación y distribución de alimentos, ordeño mecánico y manejo del estiércol.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-07.svg' alt='')
            h4.text-center Apoyo a las operaciones
            p.text-center Transporte interno, alistamiento y mantenimiento de equipos.
      
      .row.justify-content-center
        .col-lg-10.col-12
          p.mb-0 Esta clasificación permite identificar las necesidades de maquinaria y reconocer las relaciones entre las labores principales y las de apoyo.

      Separador

      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.2. Características y aplicación de las actividades mecanizables

      p.mb-4 Las actividades mecanizables están condicionadas por el ambiente, la secuencia del proceso productivo y la disponibilidad de recursos. La humedad del suelo puede impedir el ingreso de maquinaria; una avería puede detener varias operaciones; y el retraso de una labor puede afectar a las siguientes.

      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t1/img-09.svg', alt='')
                  .col
                    p.mb-0 También presentan #[b estacionalidad], pues algunas se concentran en determinados momentos del ciclo productivo. Esto genera periodos de alta demanda de máquinas y operarios que deben anticiparse.

                p.mb-0 Las #[b ventanas de labor] son los periodos en los que una operación puede realizarse con las condiciones necesarias para obtener el resultado esperado. La programación debe comprobar que la capacidad de los equipos permita terminar dentro de esos plazos.
              .col-lg-5.col-12.recurso-presupuesto__imagen
                img(src='@/assets/curso/temas/t1/img-08.png', alt='')

      p.mb-4 Antes de asignar maquinaria, se revisan las exigencias de la actividad y las condiciones de ejecución. La siguiente tabla reúne los aspectos básicos de esta revisión:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-10
          .titulo-sexto.color-acento-contenido
            h5 Tabla 1.
            span Aspectos para coordinar las actividades agropecuarias mecanizables
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Aspecto
                  th(data-aos="fade-down") Verificación necesaria
              tbody
                tr
                  td(data-aos="fade-down") Verificación necesaria
                  td(data-aos="fade-down") Resultado esperado y condiciones técnicas de ejecución.
                tr
                  td(data-aos="fade-down") Terreno e infraestructura.
                  td(data-aos="fade-down") Pendientes, humedad, accesos y espacio de maniobra.
                tr
                  td(data-aos="fade-down") Compatibilidad.
                  td(data-aos="fade-down") Correspondencia entre tractor, implemento y exigencias de trabajo.
                tr
                  td(data-aos="fade-down") Capacidad de trabajo.
                  td(data-aos="fade-down") Cantidad que puede ejecutarse en el tiempo disponible.
                tr
                  td(data-aos="fade-down") Personal e insumos.
                  td(data-aos="fade-down") Operarios capacitados y materiales suficientes.
                tr
                  td(data-aos="fade-down") Seguridad y ambiente.
                  td(data-aos="fade-down") Riesgos, controles y restricciones de operación.

      .row.justify-content-center
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") La capacidad de las operaciones debe estar equilibrada. Si la cosechadora recolecta más producto del que puede transportarse, se generan esperas o acumulaciones. Coordinar implica ajustar los recursos del conjunto y verificar que el cumplimiento de las metas mantenga las condiciones de seguridad y calidad.

      Separador

      #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.3. Planeación: concepto, importancia y tipos

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t1/img-10.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 La planeación es el proceso de definir los resultados esperados y establecer anticipadamente las acciones y los recursos necesarios para alcanzarlos. Permite identificar dificultades, comparar alternativas y evitar conflictos, como asignar una máquina a dos labores simultáneas.
      
      p.mb-4 Aunque orienta la ejecución, admite ajustes frente a cambios del clima, fallas o nuevas necesidades. Estos cambios deben analizarse y comunicarse a los responsables.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Según su propósito, pueden reconocerse tres formas complementarias de planeación:

      .row.justify-content-center.mb-4
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          AcordionA(tipo="b" clase-tarjeta="tarjeta tarjeta--C03")
            .row(titulo="Planeación de las operaciones habituales")
              .col-12.mb-0.mb-md-0
                p Organiza las labores recurrentes del ciclo productivo, como la preparación del suelo, la siembra, el manejo del cultivo y la cosecha. Utiliza el calendario de producción y los registros de periodos anteriores para estimar tiempos, maquinaria, personal e insumos, considerando las condiciones actuales de la unidad productiva.
                p.mb-0 Por ejemplo, antes de una temporada de siembra se revisan las áreas por trabajar, la disponibilidad de tractores y sembradoras y las fechas previstas para cada lote. Esta preparación permite distribuir los recursos y coordinar las labores para que el retraso de una operación no afecte a las siguientes.
            .row(titulo="Planeación de actividades específicas o proyectos")
              .col-12.mb-0.mb-md-0
                p Atiende una necesidad delimitada, con un resultado esperado y un periodo de ejecución definido, como adecuar un terreno o instalar un sistema de riego. Requiere establecer las actividades, los responsables, los recursos y los criterios que permitirán verificar el cumplimiento de lo previsto.
                p.mb-0 Su programación debe coordinarse con las operaciones habituales para evitar interferencias. Por ejemplo, si se mejoran las vías internas durante la cosecha, es necesario acordar las fechas de intervención y prever rutas alternas para mantener el transporte de productos sin comprometer la seguridad.
            .row(titulo="Planeación de contingencias")
              .col-12.mb-0.mb-md-0
                p Prevé respuestas ante situaciones que pueden alterar lo programado, como averías, ausencia de operarios o lluvias que impidan ingresar a los lotes. Parte de identificar las posibles dificultades y valorar cómo afectarían los tiempos, los recursos y la continuidad de las labores.
                p.mb-0 Las alternativas deben ser viables e indicar qué recursos se utilizarán, quién autoriza los cambios y cómo se comunicarán. Por ejemplo, ante la falla de un tractor durante la siembra, puede contemplarse un equipo de reemplazo, siempre que sea compatible con el implemento y esté disponible oportunamente.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t1/img-11.png', alt='')

      .row.justify-content-center.g-0
        .col-lg-4.d-none.d-lg-block
          .recurso-labores__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t1/img-13.svg', alt='')

        .col-lg-6.col-12
          .recurso-labores__contenido
            h4.recurso-labores__titulo Ejemplo aplicado: planeación de labores de un cultivo semestral

            p.mb-3 En una finca con 200 hectáreas de arroz de riego y siembra prevista para marzo, se programan la adecuación del terreno en enero, la preparación del suelo en febrero y la siembra durante la primera quincena de marzo. Las aplicaciones y la cosecha se organizan según el desarrollo del cultivo y las condiciones de producción.

            p.mb-0 Esta distribución permite anticipar la demanda de tractores, implementos y operarios. Antes de aprobar la programación, se verifica que los equipos puedan atender el área dentro de los plazos establecidos y que existan alternativas ante interrupciones.

      Separador

      #t_1_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.4. Elementos y niveles de la planeación

      .row.justify-content-center.mb-4.recurso-intro-sin-img-console
        .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t1/img-12.png', alt='')
        .col.col-lg-8.col-12.order-lg-2.order-2
          p.mb-4 Para convertir una necesidad productiva en una propuesta ejecutable, es necesario precisar los resultados, los medios y las condiciones de cumplimiento. Los siguientes elementos organizan esa información:
          ul.lista-ul--color.mt-4(data-aos="fade-down")
            li
              i.fas.fa-seedling
              p.mb-0 Diagnóstico: situación inicial, necesidades y restricciones.
            li
              i.fas.fa-seedling
              p.mb-0 Objetivos y metas: resultados esperados, cantidades, calidad y plazos.
            li
              i.fas.fa-seedling
              p.mb-0 Actividades: acciones necesarias y relaciones de dependencia.
            li
              i.fas.fa-seedling
              p.mb-0 Recursos y responsables: medios humanos, técnicos y financieros, y personas encargadas.
            li
              i.fas.fa-seedling
              p.mb-0 Plazos: fechas de inicio y terminación.
            li
              i.fas.fa-seedling
              p.mb-0 Seguimiento: criterios para comparar lo programado con lo ejecutado.
            li
              i.fas.fa-seedling
              p.mb-0 Riesgos y alternativas: posibles dificultades y respuestas previstas.

      p.mb-4 Estos elementos se articulan en diferentes niveles. La tabla 2 muestra el alcance de las decisiones estratégicas, tácticas y operativas:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 2.
            span Niveles de planeación aplicados a las actividades mecanizables
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Nivel
                  th(data-aos="fade-down") Alcance
                  th(data-aos="fade-down") Ejemplo
              tbody
                tr
                  td(data-aos="fade-down") #[b Estratégico.]
                  td(data-aos="fade-down") Orientación general y prioridades de la organización.
                  td(data-aos="fade-down") Ampliar la capacidad de mecanización para atender nuevas áreas.
                tr
                  td(data-aos="fade-down") #[b Táctico.]
                  td(data-aos="fade-down") Organización de recursos y acciones de un área.
                  td(data-aos="fade-down") Distribuir maquinaria y definir contrataciones para la temporada.
                tr
                  td(data-aos="fade-down") #[b Operativo.]
                  td(data-aos="fade-down") Detalle de actividades, responsables y tiempos.
                  td(data-aos="fade-down") Asignar tractor, sembradora y operario a un lote.

      .row.justify-content-center
        .col.col-lg-10.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Los niveles se diferencian por el alcance y el detalle de sus decisiones. Si se proyecta ampliar el área sembrada, debe determinarse cómo se conseguirán los recursos y comprobar que las labores puedan ejecutarse dentro de los plazos disponibles.

      Separador

      #t_1_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.5. Proceso de planeación aplicado a las actividades mecanizables

      p.mb-4 El proceso de planeación transforma la información de la unidad productiva en una propuesta organizada de trabajo. Requiere reconocer las condiciones existentes, establecer resultados y comprobar la viabilidad de las decisiones.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-10.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La siguiente figura ilustra la revisión del terreno, los equipos y el tiempo disponible como parte de la preparación de las labores:

      .row.justify-content-center.mb-4.figura-flujo-ajuste(data-aos="flip-up")
        .col-lg-12.col-12
          .titulo-sexto.color-acento-contenido
            h5 Figura 1.
            span Planeación de actividades mecanizables en una unidad productiva
        .col-12
          figure.desktop.mb-0
            img(src='@/assets/curso/temas/t1/figura-1-1v.png', alt='Figura 1 que incluye dos personas revisando un plano de lotes junto a un calendario y una tableta. Al fondo se encuentra un tractor con sembradora y áreas de cultivo.')
        .col-12
          figure.movil.mb-0
            img(src='@/assets/curso/temas/t1/figura-1-2v.png', alt='Figura 1 que incluye dos personas revisando un plano de lotes junto a un calendario y una tableta. Al fondo se encuentra un tractor con sembradora y áreas de cultivo.')

      .row.justify-content-center.align-items-center
        .col-lg-10.col-12
          p Las siguientes son las acciones a llevar a cabo:

          .row.align-items-center.mb-4(data-aos="zoom-in")
            .col-auto.pe-0(style="z-index:2")
              figure
                img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
            .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
              .p-1
                h3.mb-0.ms-3 A. Reconocer las necesidades y condiciones de trabajo

          p Se identifican las labores, las áreas y los requisitos técnicos. También se revisan el calendario productivo, el terreno y la disponibilidad real de maquinaria, personal e insumos. Un equipo incluido en el inventario puede estar fuera de servicio o no ser apropiado para la actividad.

          .row.align-items-center.mb-4(data-aos="zoom-in")
            .col-auto.pe-0(style="z-index:2")
              figure
                img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
            .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
              .p-1
                h3.mb-0.ms-3 B. Definir resultados y ordenar actividades
          
          p Se establecen objetivos y metas, y se organizan las labores según su prioridad y dependencia. Por ejemplo, cuando la siembra requiere preparación previa del suelo, ambas operaciones deben programarse conjuntamente para evitar retrasos.

          .row.align-items-center(data-aos="zoom-in")
            .col-auto.pe-0(style="z-index:2")
              figure
                img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
            .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
              .p-1
                h3.mb-0.ms-3 C. Estimar tiempos y recursos
      
      .recurso-costos-fondo.recurso-costos-fondo--tiempo

        .row.justify-content-center.mb-4.recurso-intro-sin-img-console

          .col-lg-4.d-none.d-lg-block
            figure.recurso-tiempo__imagen
              img(src='@/assets/curso/temas/t1/img-14.png', alt='')

          .col-lg-6.col-12
            .recurso-tiempo__contenido

              p El tiempo se estima relacionando la cantidad de trabajo con la capacidad efectiva del equipo, que considera las pérdidas habituales de la operación:

              .recurso-tiempo__formula
                p.mb-0 Tiempo requerido = área por trabajar ÷ capacidad efectiva

              p Para comprender esta estimación, es necesario diferenciar la capacidad teórica de la capacidad efectiva. La capacidad teórica representa el área que podría trabajarse por hora si la máquina utilizara continuamente todo su ancho de trabajo, a una velocidad constante y sin interrupciones. Cuando el ancho se expresa en metros y la velocidad en kilómetros por hora, se calcula así:

              .recurso-tiempo__formula
                p.mb-0 Capacidad teórica (ha/h) = ancho de trabajo (m) × velocidad (km/h) ÷ 10

              p La capacidad efectiva considera que durante la operación se presentan giros, superposiciones, ajustes y otras pérdidas de campo. Para estimarla, se multiplica la capacidad teórica por una eficiencia de campo expresada en forma decimal.

              .recurso-tiempo__formula
                p.mb-0 Capacidad efectiva (ha/h) = capacidad teórica (ha/h) × eficiencia de campo

              p Por ejemplo, un implemento de 3,5 metros de ancho que trabaja a 8 kilómetros por hora tiene una capacidad teórica de 2,8 hectáreas por hora. Si se adopta una eficiencia hipotética del 80 %, equivalente a 0,80, su capacidad efectiva estimada es:

              .recurso-tiempo__formula
                p.mb-0 Capacidad efectiva = 2,8 × 0,80 = 2,24 ha/h

        .row.justify-content-center
          .col-lg-10.col-12
            .recurso-tiempo__nota
              p.mb-0 La eficiencia utilizada debe apoyarse en registros de operaciones comparables o referencias técnicas apropiadas. No corresponde aplicar el mismo porcentaje a todas las labores, equipos y condiciones del terreno. El ancho, la velocidad y la eficiencia influyen conjuntamente en la capacidad de trabajo.

      .row.justify-content-center.mb-4
        .col-lg-10.col-12
          p.mb-0 Una vez estimada la capacidad efectiva, se determina el tiempo requerido mediante la relación entre el área por trabajar y dicha capacidad.

      .row.justify-content-center.g-0.mb-4.recurso-tiempo-ejemplo
        .col-lg-4.d-none.d-lg-block
          .recurso-tiempo-ejemplo__imagen
            figure.mb-0
              img(src='@/assets/curso/temas/t1/img-15.svg', alt='')

        .col-lg-6.col-12
          .recurso-tiempo-ejemplo__contenido

            h4.recurso-tiempo-ejemplo__titulo Ejemplo aplicado: estimación del tiempo para una rastrillada:

            p Se requiere rastrillar 120 hectáreas y se dispone de un equipo con una capacidad efectiva estimada de 2,24 hectáreas por hora. El tiempo necesario se obtiene dividiendo el área entre esa capacidad:

            .recurso-tiempo-ejemplo__resultado
              p.mb-0 120 ha ÷ 2,24 ha/h ≈ 53,6 horas.

            p.mb-0 Con nueve horas diarias disponibles para la operación, se requieren aproximadamente seis jornadas de trabajo. Este resultado debe compararse con el plazo previsto y la disponibilidad de días aptos para determinar si el equipo es suficiente o si se necesita ajustar la programación.

      p.mb-4 El número de jornadas calculado debe contrastarse con los días realmente disponibles y aptos para trabajar. Las horas diarias utilizadas en la estimación deben ser coherentes con el criterio de capacidad efectiva, evitando descontar dos veces las mismas interrupciones. Si el tiempo requerido supera la ventana de labor, se revisan alternativas como redistribuir equipos, contratar un servicio adicional o modificar la programación, manteniendo las condiciones técnicas y de seguridad.

      .row.justify-content-center.mb-5
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .row.align-items-center.mb-4(data-aos="zoom-in")
            .col-auto.pe-0(style="z-index:2")
              figure
                img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
            .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
              .p-1
                h3.mb-0.ms-3 D. Organizar recursos y prever alternativas
          p Se asignan responsables, equipos, insumos y fechas, evitando comprometer un mismo recurso en actividades incompatibles. También se definen alternativas ante fallas o cambios del clima y se identifica quién autoriza los ajustes.
          .row.align-items-center.mb-4(data-aos="zoom-in")
            .col-auto.pe-0(style="z-index:2")
              figure
                img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
            .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
              .p-1
                h3.mb-0.ms-3 E. Validar, comunicar y establecer el seguimiento
          p La propuesta se revisa con los responsables para confirmar su viabilidad. Luego se comunican las asignaciones y se define qué datos se registrarán, como área trabajada, horas utilizadas e interrupciones. Esta información permite comparar lo previsto con lo realizado y ajustar las decisiones durante la ejecución.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t1/img-16.png', alt='')        

  </template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
