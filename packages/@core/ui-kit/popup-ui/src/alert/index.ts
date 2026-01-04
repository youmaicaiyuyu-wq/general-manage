export type {
  AlertProps,
  BeforeCloseScope,
  IconType,
  PromptProps,
} from './alert';
export { useAlertContext } from './alert';
export { default as Alert } from './alert.vue';
export {
  generalAlert as alert,
  clearAllAlerts,
  generalConfirm as confirm,
  generalPrompt as prompt,
} from './AlertBuilder';
