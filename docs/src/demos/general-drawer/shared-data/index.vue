<script lang="ts" setup>
import { useGeneralDrawer, GeneralButton } from '@general/common-ui';

import ExtraDrawer from './drawer.vue';

const [Drawer, drawerApi] = useGeneralDrawer({
  // 连接抽离的组件
  connectedComponent: ExtraDrawer,
});

function open() {
  drawerApi
    .setData({
      content: '外部传递的数据 content',
      payload: '外部传递的数据 payload',
    })
    .open();
}
</script>

<template>
  <div>
    <Drawer />

    <GeneralButton @click="open">Open</GeneralButton>
  </div>
</template>
