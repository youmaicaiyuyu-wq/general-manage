<script lang="ts" setup>
import { useGeneralModal, GeneralButton } from '@general/common-ui';

import ExtraModal from './modal.vue';

const [Modal, modalApi] = useGeneralModal({
  // 连接抽离的组件
  connectedComponent: ExtraModal,
});

function openModal() {
  modalApi.open();
}
</script>

<template>
  <div>
    <Modal />
    <GeneralButton @click="openModal">Open</GeneralButton>
  </div>
</template>
