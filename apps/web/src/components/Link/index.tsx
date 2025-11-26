'use client';
import { ActionType, ComponentType } from 'libs/base-ui/utils/logEvent';
import NextLink, { LinkProps } from 'next/link';
import { AnchorHTMLAttributes, MouseEvent, Ref, useCallback } from 'react';

type AnchorProps = LinkProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    linkRef?: Ref<HTMLAnchorElement>;
  };

export default function Link({ children, onClick, linkRef, ...props }: AnchorProps) {
  const handleOnClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const target = event.currentTarget;

      try {
        const url = new URL(target.href);
        const { href, hostname, origin, pathname, search } = url;

        // Log event if eventName is defined
        logEventWithContext('link_clicked', ActionType.click, {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
          componentType: ComponentType.link,
          href,
          hostname,
          origin,
          pathname,
          search,
        });
      } catch (error) {}

      // Default onClick event
      if (onClick) onClick(event);
    },
    [onClick, logEventWithContext],
  );

  return (
    <NextLink {...props} onClick={handleOnClick} ref={linkRef}>
      {children}
    </NextLink>
  );
}

function logEventWithContext(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _arg0: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _click: ActionType,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _arg2: {
    componentType: ComponentType;
    href: string;
    hostname: string;
    origin: string;
    pathname: string;
    search: string;
  },
) {
  throw new Error('Function not implemented.');
}
