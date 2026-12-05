// Types for the OUI modules oui_icons.ts imports: OUI declares neither path.
declare module '@opensearch-project/oui/es/components/icon/icon' {
  export { appendIconComponentCache } from '@opensearch-project/oui/src/components/icon/icon';
}
declare module '@opensearch-project/oui/es/components/icon/assets/*' {
  import type { ComponentType } from 'react';
  export const icon: ComponentType;
}
declare module '@opensearch-project/oui/es/eui_components/icon/icon' {
  export {
    appendIconComponentCache,
    EuiIcon,
  } from '@opensearch-project/oui/src/components/icon/icon';
}
declare module '@opensearch-project/oui/es/eui_components/icon/assets/*' {
  import type { ComponentType } from 'react';
  export const icon: ComponentType;
}
