'use client';

import { ButtonWithLink, ButtonWithLinkProps } from './ButtonWithLink';
import { IconProps } from 'apps/web/src/components/Icon/Icon';

type ButtonWithLinkAndEventLogProps = Omit<ButtonWithLinkProps, 'onClick'> & {
  eventName: string;
  iconSize?: IconProps['width'];
};

export function ButtonWithLinkAndEventLogging({
  eventName,
  ...buttonWithLinkProps
}: ButtonWithLinkAndEventLogProps) {
  return <ButtonWithLink {...buttonWithLinkProps} />;
}
