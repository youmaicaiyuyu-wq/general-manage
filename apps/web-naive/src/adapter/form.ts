import type {
  GeneralFormSchema as FormSchema,
  GeneralFormProps,
} from '@general/common-ui';

import type { ComponentType } from './component';

import { setupGeneralForm, useGeneralForm as useForm, z } from '@general/common-ui';
import { $t } from '@general/locales';

async function initSetupGeneralForm() {
  setupGeneralForm<ComponentType>({
    config: {
      // naive-ui组件的空值为null,不能是undefined，否则重置表单时不生效
      emptyStateValue: null,
      baseModelPropName: 'value',
      modelPropNameMap: {
        Checkbox: 'checked',
        Radio: 'checked',
        Upload: 'fileList',
      },
    },
    defineRules: {
      required: (value, _params, ctx) => {
        if (value === undefined || value === null || value.length === 0) {
          return $t('ui.formRules.required', [ctx.label]);
        }
        return true;
      },
      selectRequired: (value, _params, ctx) => {
        if (value === undefined || value === null) {
          return $t('ui.formRules.selectRequired', [ctx.label]);
        }
        return true;
      },
    },
  });
}

const useGeneralForm = useForm<ComponentType>;

export { initSetupGeneralForm, useGeneralForm, z };

export type GeneralFormSchema = FormSchema<ComponentType>;
export type { GeneralFormProps };
