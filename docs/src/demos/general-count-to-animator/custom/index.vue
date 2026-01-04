<script lang="ts" setup>
import { GeneralCountToAnimator } from '@general/common-ui';
</script>
<template>
  <GeneralCountToAnimator
    :duration="3000"
    :end-val="2000000"
    :start-val="1"
    prefix="$"
    separator="/"
  />
</template>
