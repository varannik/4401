import React from 'react';

export function ChevronRight({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={`${className} fill-current`}
      viewBox="0 0 21 21"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M13.7009 10.5095L7.00211 17.2553L10.2227 20.5L20.1484 10.5L10.2227 0.5L7.01208 3.7346L13.7009 10.5095Z" />
      <path d="M7.22168 10.5005L3.68542 6.93774L0.149165 10.5005L3.68542 14.0632L7.22168 10.5005Z" />
    </svg>
  );
}

export function LogoMark({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 21 26" {...props}>
      <path d="M10.257 4.96274L15.3907 10.1025L17.8583 7.63196L10.2516 0.0136719L2.64221 7.63196L5.10447 10.0944L10.257 4.96274Z" />
      <path d="M10.2513 20.4839L0 10.2206V15.2368L10.2513 25.5001L20.5 15.2368V10.2206L10.2513 20.4839Z" />
      <path d="M10.2487 9.93484L7.58777 12.5989L10.2487 15.2629L12.9096 12.5989L10.2487 9.93484Z" />
    </svg>
  );
}
