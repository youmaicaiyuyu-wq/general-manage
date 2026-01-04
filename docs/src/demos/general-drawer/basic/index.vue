<script lang="ts" setup>
import { useGeneralDrawer, GeneralButton } from '@general/common-ui';

const [Drawer, drawerApi] = useGeneralDrawer();
</script>
<template>
  <div>
    <GeneralButton @click="() => drawerApi.open()">Open</GeneralButton>
    <Drawer class="w-[600px]" title="基础示例"> drawer content </Drawer>
  </div>
</template>
