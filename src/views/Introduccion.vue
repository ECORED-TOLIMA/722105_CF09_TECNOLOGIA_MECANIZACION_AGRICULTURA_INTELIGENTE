<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción

      .row.justify-content-center.mb-4.recurso-intro-sin-img-console
        .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/intro/img-01.png', alt='')
        .col.col-lg-8.col-12.order-lg-2.order-2
          .row.mb-0
            p La coordinación de actividades agropecuarias mecanizables requiere organizar las labores de acuerdo con las condiciones de la unidad productiva, la disponibilidad de recursos y los tiempos de ejecución. Además de identificar qué actividades pueden mecanizarse, es necesario establecer responsables, programar el trabajo y verificar que los resultados respondan a los objetivos previstos.
            .cajon.cajon.C02.color-primario.px-4.py-4.mb-4
              p.mb-0 En este contexto, la planeación, los diagramas, los cronogramas y las técnicas de gestión del tiempo permiten estructurar el trabajo y anticipar dificultades. Estas herramientas apoyan la elaboración e implementación del plan operativo, mientras que los indicadores y la sistematización de la información proporcionan elementos para conocer el avance de las actividades y sustentar las decisiones.
            p A lo largo de este componente formativo se abordarán las actividades agropecuarias mecanizables, los fundamentos de planeación y las herramientas de organización y programación. También se estudiarán la elaboración e implementación del plan operativo, los indicadores, la sistematización, las herramientas de análisis, el seguimiento y la evaluación. Estos conocimientos permitirán identificar desviaciones, analizar sus causas y formular acciones de mejora sustentadas en evidencias. 
      
      .row.justify-content-center.align-items-center.mb-4
        .col-lg-10.col-12
          .cajon.C04.cajon-metodologias.cajon-metodologias--grupos.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para complementar la comprensión de los temas abordados, se recomienda acceder al siguiente video:

      .row.justify-content-center.align-items-center           
        .col-lg-12
          figure
            .video
              iframe(width="560" height="315" src="https://www.youtube.com/embed/8jEhdPWIX3c" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
