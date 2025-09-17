<template>
  <i class="material-icons">{{ name }}</i>
</template>

<script>
export default {
  name: 'QIcon',
  props: {
    name: {
      default: "",
      type: String
    }
  }
}
</script>
