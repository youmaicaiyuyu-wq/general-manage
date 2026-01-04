<script setup lang="ts">
import type { SupportedLanguagesType } from '@general/locales';

import { SUPPORT_LANGUAGES } from '@general/constants';
import { Languages } from '@general/icons';
import { loadLocaleMessages } from '@general/locales';
import { preferences, updatePreferences } from '@general/preferences';

import { GeneralDropdownRadioMenu, GeneralIconButton } from '@general-core/shadcn-ui';

defineOptions({
  name: 'LanguageToggle',
});

async function handleUpdate(value: string | undefined) {
  if (!value) return;
  const locale = value as SupportedLanguagesType;
  updatePreferences({
    app: {
      locale,
    },
  });
  await loadLocaleMessages(locale);
}
</script>

<template>
  <div>
    <GeneralDropdownRadioMenu
      :menus="SUPPORT_LANGUAGES"
      :model-value="preferences.app.locale"
      @update:model-value="handleUpdate"
    >
      <GeneralIconButton class="hover:animate-[shrink_0.3s_ease-in-out]">
        <Languages class="text-foreground size-4" />
      </GeneralIconButton>
    </GeneralDropdownRadioMenu>
  </div>
</template>
