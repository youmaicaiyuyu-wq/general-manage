<script lang="ts" setup>
import { useGeneralModal } from '@general/common-ui';

const [Modal] = useGeneralModal({
  draggable: true,
});
</script>
<template>
  <Modal title="拖拽示例"> modal content </Modal>
</template>
