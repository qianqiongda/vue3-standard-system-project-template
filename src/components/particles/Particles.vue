<style scoped>
@import './style.css';
</style>
<template>
  <div class="particles-box">
    <div id="particles-js"></div>
  </div>
</template>

<script>
import particles from 'particles.js'
import particlesConfig from './particles.json'
export default {
  components: { particles },
  data() {
    return {}
  },
  mounted() {
    this.init()
  },
  methods: {
    init() {
      // particlesJs('particles-js', particlesConfig)
      window.particlesJS('particles-js', particlesConfig)
      document.body.style.overflow = 'hidden'
    }
  }
}
</script>
