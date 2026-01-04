<script lang="ts" setup>
import { useGeneralDrawer, GeneralButton } from '@general/common-ui';

import ExtraDrawer from './drawer.vue';

const [Drawer, drawerApi] = useGeneralDrawer({
  // 连接抽离的组件
  connectedComponent: ExtraDrawer,
});

function open() {
  drawerApi.open();
}
</script>

<template>
  <div>
    <Drawer />
    <GeneralButton @click="open">Open</GeneralButton>
  </div>
</template>
