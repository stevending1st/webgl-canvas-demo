'use client';

import NextLink, { LinkProps } from 'next/link';
import { AnchorHTMLAttributes, MouseEvent, Ref, useCallback } from 'react';

type AnchorProps = LinkProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    linkRef?: Ref<HTMLAnchorElement>;
  };

export default function Link({ children, onClick, linkRef, ...props }: AnchorProps) {
  const handleOnClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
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
  _arg2: {
    href: string;
    hostname: string;
    origin: string;
    pathname: string;
    search: string;
  },
) {
  throw new Error('Function not implemented.');
}
