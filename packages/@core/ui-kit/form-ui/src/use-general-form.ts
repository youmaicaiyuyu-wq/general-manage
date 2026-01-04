import type {
  BaseFormComponentType,
  ExtendedFormApi,
  GeneralFormProps,
} from './types';

import { defineComponent, h, isReactive, onBeforeUnmount, watch } from 'vue';

import { useStore } from '@general-core/shared/store';

import { FormApi } from './form-api';
import GeneralUseForm from './general-use-form.vue';

export function useGeneralForm<
  T extends BaseFormComponentType = BaseFormComponentType,
>(options: GeneralFormProps<T>) {
  const IS_REACTIVE = isReactive(options);
  const api = new FormApi(options);
  const extendedApi: ExtendedFormApi = api as never;
  extendedApi.useStore = (selector) => {
    return useStore(api.store, selector);
  };

  const Form = defineComponent(
    (props: GeneralFormProps, { attrs, slots }) => {
      onBeforeUnmount(() => {
        api.unmount();
      });
      api.setState({ ...props, ...attrs });
      return () =>
        h(GeneralUseForm, { ...props, ...attrs, formApi: extendedApi }, slots);
    },
    {
      name: 'GeneralUseForm',
      inheritAttrs: false,
    },
  );
  // Add reactivity support
  if (IS_REACTIVE) {
    watch(
      () => options.schema,
      () => {
        api.setState({ schema: options.schema });
      },
      { immediate: true },
    );
  }

  return [Form, extendedApi] as const;
}
