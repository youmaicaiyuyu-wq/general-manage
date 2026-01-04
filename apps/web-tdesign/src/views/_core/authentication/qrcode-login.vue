<script lang="ts" setup>
import { AuthenticationQrCodeLogin } from '@general/common-ui';
import { LOGIN_PATH } from '@general/constants';

defineOptions({ name: 'QrCodeLogin' });
</script>

<template>
  <AuthenticationQrCodeLogin :login-path="LOGIN_PATH" />
</template>
