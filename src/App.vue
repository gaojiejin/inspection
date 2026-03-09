<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App'
};
</script>

<style>
html,
body,
#app {
  margin: 0;
  width: 100%;
  min-height: 100%;
}

body {
  font-family: 'Microsoft YaHei', 'PingFang SC', sans-serif;
  background: #04172f;
}

* {
  box-sizing: border-box;
}

button,
input,
textarea,
select {
  font: inherit;
}

a {
  color: inherit;
}
</style>
