import React from 'react';
import { EuiAvatar } from '@opensearch-project/oui';
import { useKeycloak } from './keycloak';

// Initials only: a Gravatar image would send a hash of the e-mail address to a
// third party for every page view.
export const Avatar = (): React.JSX.Element => {
  const { status, profile } = useKeycloak();
  const fullName = [profile?.firstName, profile?.lastName].filter(Boolean).join(' ');
  const name =
    status === 'anonymous' ? 'Demo' : fullName !== '' ? fullName : (profile?.username ?? 'Unknown');
  return <EuiAvatar size="m" name={name} />;
};
