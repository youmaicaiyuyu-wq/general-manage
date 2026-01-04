<script lang="ts" setup>
import { useGeneralDrawer } from '@general/common-ui';

const [Drawer] = useGeneralDrawer();
</script>
<template>
  <Drawer title="组件抽离示例"> extra drawer content </Drawer>
</template>
