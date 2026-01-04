<script lang="ts" setup>
import { useGeneralModal, GeneralButton } from '@general/common-ui';

const [Modal, modalApi] = useGeneralModal();
</script>
<template>
  <div>
    <GeneralButton @click="() => modalApi.open()">Open</GeneralButton>
    <Modal class="w-[600px]" title="基础示例"> modal content </Modal>
  </div>
</template>
