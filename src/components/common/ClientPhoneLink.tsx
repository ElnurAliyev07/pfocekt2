'use client';

import dynamic from 'next/dynamic';
import { PhoneLinkProps } from './PhoneLink';

// Dynamically import the PhoneLink component with SSR disabled
const PhoneLink = dynamic<PhoneLinkProps>(
  () => import('./PhoneLink'),
  { ssr: false }
);

const ClientPhoneLink: React.FC<PhoneLinkProps> = (props) => {
  return <PhoneLink {...props} />;
};

export default ClientPhoneLink;
