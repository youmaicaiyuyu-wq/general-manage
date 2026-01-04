<script setup lang="ts">
import type { Recordable } from '@general/types';

import type { GeneralFormSchema } from '@general-core/form-ui';

import { computed, reactive } from 'vue';

import { useGeneralForm } from '@general-core/form-ui';
import { GeneralButton } from '@general-core/shadcn-ui';

interface Props {
  formSchema?: GeneralFormSchema[];
}

const props = withDefaults(defineProps<Props>(), {
  formSchema: () => [],
});

const emit = defineEmits<{
  submit: [Recordable<any>];
}>();

const [Form, formApi] = useGeneralForm(
  reactive({
    commonConfig: {
      // 所有表单项
      componentProps: {
        class: 'w-full',
      },
    },
    layout: 'horizontal',
    schema: computed(() => props.formSchema),
    showDefaultActions: false,
  }),
);

async function handleSubmit() {
  const { valid } = await formApi.validate();
  const values = await formApi.getValues();
  if (valid) {
    emit('submit', values);
  }
}

defineExpose({
  getFormApi: () => formApi,
});
</script>
<template>
  <div @keydown.enter.prevent="handleSubmit">
    <Form />
    <GeneralButton type="submit" class="mt-4" @click="handleSubmit">
      更新基本信息
    </GeneralButton>
  </div>
</template>
