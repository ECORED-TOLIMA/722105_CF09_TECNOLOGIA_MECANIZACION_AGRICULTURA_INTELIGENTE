<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p El componente formativo aborda la coordinación de actividades agropecuarias mecanizables mediante la planeación, la programación, la implementación, la evaluación y la mejora del plan operativo. Comprende la identificación de las labores, sus características y condiciones de ejecución, los niveles de planeación y la estimación de tiempos y capacidad de trabajo de las máquinas. Asimismo, desarrolla los diagramas, los cronogramas, la ruta crítica, la asignación de recursos y las técnicas de gestión del tiempo. Integra la formulación de objetivos y metas, la elaboración del presupuesto, la comunicación de responsabilidades, el registro de la ejecución y el manejo de contingencias. También contempla la selección y medición de indicadores, la interpretación de datos y la sistematización de experiencias para generar aprendizajes. Finalmente, incluye las herramientas de análisis, el seguimiento, la evaluación de resultados, la elaboración de informes y la formulación de acciones de mejora verificables mediante evidencias, con el propósito de sustentar decisiones y fortalecer la coordinación, la seguridad, la calidad y el uso eficiente de los recursos.

    .row.justify-content-center
      .col-lg-12.mb-5.bgs.p-4.brad
        figure
          img(src="@/assets/curso/sintesis.svg", alt="El mapa sintetiza la coordinación de actividades agropecuarias mecanizables en cinco temas: actividades agropecuarias mecanizables y fundamentos de planeación; herramientas para organizar y programar las actividades; elaboración e implementación del plan operativo; indicadores y sistematización de la información; y análisis, seguimiento, evaluación y acciones de mejora. Estos contenidos se articulan para orientar la toma de decisiones y fortalecer la gestión de las labores agropecuarias.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
