<script lang="ts" setup>
import { GeneralSpinner } from '@general-core/shadcn-ui';

import { useContentSpinner } from './use-content-spinner';

defineOptions({ name: 'LayoutContentSpinner' });

const { spinning } = useContentSpinner();
</script>
<template>
  <GeneralSpinner :spinning="spinning" />
</template>
