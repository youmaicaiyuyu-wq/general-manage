<script lang="ts" setup>
import { useGeneralModal, GeneralButton } from '@general/common-ui';

const [Modal, modalApi] = useGeneralModal({
  draggable: true,
  onCancel() {
    modalApi.close();
  },
  onConfirm() {
    console.info('onConfirm');
  },
  title: '动态修改配置示例',
});

const state = modalApi.useStore();

function handleUpdateTitle() {
  modalApi.setState({ title: '内部动态标题' });
}

function handleToggleFullscreen() {
  modalApi.setState((prev) => {
    return { ...prev, fullscreen: !prev.fullscreen };
  });
}
</script>
<template>
  <Modal>
    <div class="flex-col-center">
      <GeneralButton class="mb-3" type="primary" @click="handleUpdateTitle()">
        内部动态修改标题
      </GeneralButton>
      <GeneralButton class="mb-3" @click="handleToggleFullscreen()">
        {{ state.fullscreen ? '退出全屏' : '打开全屏' }}
      </GeneralButton>
    </div>
  </Modal>
</template>
