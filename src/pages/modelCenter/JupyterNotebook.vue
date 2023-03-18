<!-- JupyterNotebook -->
<template>
  <div></div>
</template>

<script>
import Api from '@/api/UserCenter'
export default {
  name: 'JupyterNotebook',
  created() {
    this.getUserAccessConf()
  },
  methods: {
    getUserAccessConf() {
      Api.getUserAccessConf({}).then((data) => {
        if (data.code === 0) {
          window.open(data.result)
          this.$router.push('/home')
        } else {
          this.$message({ message: data.msg, type: 'error' })
        }
      })
    }
  }
}
</script>

<style scoped></style>
