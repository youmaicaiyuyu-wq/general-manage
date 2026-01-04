<script lang="ts" setup>
import { useGeneralModal, GeneralButton } from '@general/common-ui';

import ExtraModal from './modal.vue';

const [Modal, modalApi] = useGeneralModal({
  // 连接抽离的组件
  connectedComponent: ExtraModal,
});

function openModal() {
  modalApi
    .setData({
      content: '外部传递的数据 content',
      payload: '外部传递的数据 payload',
    })
    .open();
}
</script>

<template>
  <div>
    <Modal />

    <GeneralButton @click="openModal">Open</GeneralButton>
  </div>
</template>
