<script lang="ts" setup>
import type { DropdownMenuProps } from '@general-core/shadcn-ui';

import { ChevronDown } from '@general-core/icons';
import { GeneralDropdownMenu } from '@general-core/shadcn-ui';

defineProps<DropdownMenuProps>();
</script>

<template>
  <GeneralDropdownMenu :menus="menus" :modal="false">
    <div
      class="flex-center h-full cursor-pointer border-l border-border px-2 text-lg font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      <ChevronDown class="size-4" />
    </div>
  </GeneralDropdownMenu>
</template>
