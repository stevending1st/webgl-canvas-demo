'use client';

import Link from 'next/link';
import { ResourceCardProps } from '../resourceTypes';

export default function ResourceCard({
  href,
  title,
  description,
  topLeft = null,
  topRight = null,
  classnames,
}: ResourceCardProps) {
  const resourceCardWrapperStyle = `
    group border-2 p-7 text-white
    duration-200
    hover:scale-105 hover:shadow-lg hover:shadow-gray-80
    ${classnames}
  `;

  return (
    <div key={href} className={resourceCardWrapperStyle}>
      <Link href={href}>
        <div className="flex w-full flex-row justify-between">
          {topLeft}
          {topRight}
        </div>
        <div className="mt-8">
          <h3 className="mb-4 font-mono text-lg uppercase sm:text-xl">{title}</h3>
          <p className="font-sans text-sm sm:text-base">{description}</p>
        </div>
      </Link>
    </div>
  );
}
