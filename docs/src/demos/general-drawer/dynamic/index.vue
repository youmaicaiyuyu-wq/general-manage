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

function handleUpdateTitle() {
  drawerApi.setState({ title: '外部动态标题' }).open();
}
</script>

<template>
  <div>
    <Drawer />

    <GeneralButton @click="open">Open</GeneralButton>
    <GeneralButton class="ml-2" type="primary" @click="handleUpdateTitle">
      从外部修改标题并打开
    </GeneralButton>
  </div>
</template>
