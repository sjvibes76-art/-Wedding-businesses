import React from 'react';

export const FloralDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 my-6 ${className}`} aria-hidden="true">
    <span className="h-px w-16 sm:w-24 bg-[#4A2040]/15" />
    <svg
      width="32"
      height="20"
      viewBox="0 0 32 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#C98B8B] shrink-0"
    >
      <path
        d="M16 18C16 12 12 6 5 4C8 9 11 13 16 18Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 18C16 12 20 6 27 4C24 9 21 13 16 18Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 18V2M16 2C14.3 4.5 14.3 7.5 16 9.5C17.7 7.5 17.7 4.5 16 2Z"
        stroke="#4A2040"
        strokeOpacity="0.6"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <span className="h-px w-16 sm:w-24 bg-[#4A2040]/15" />
  </div>
);

interface SectionHeadingProps {
  scriptAccent?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  scriptAccent,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl';
  return (
    <div className={alignClasses}>
      {scriptAccent && (
        <p
          style={{ fontFamily: 'var(--font-script)' }}
          className={`text-2xl sm:text-3xl mb-1 leading-tight ${
            light ? 'text-[#F8E6E3]' : 'text-[#C98B8B]'
          }`}
        >
          {scriptAccent}
        </p>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] tracking-tight headline-balance ${
          light ? 'text-[#FFFAF5]' : 'text-[#4A2040]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            light ? 'text-[#FFFAF5]/85' : 'text-[#7A6E74]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

interface PageBannerProps {
  scriptAccent: string;
  title: string;
  subtitle: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({ scriptAccent, title, subtitle }) => (
  <section className="bg-[#F8E6E3]/65 border-b border-[#4A2040]/10 py-14 sm:py-20 px-4 sm:px-6">
    <div className="max-w-4xl mx-auto text-center">
      <p
        style={{ fontFamily: 'var(--font-script)' }}
        className="text-3xl sm:text-4xl text-[#C98B8B] mb-2"
      >
        {scriptAccent}
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#4A2040] leading-[1.1] headline-balance">
        {title}
      </h1>
      <p className="mt-4 text-base sm:text-lg text-[#7A6E74] max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
      <FloralDivider className="mt-7 mb-0" />
    </div>
  </section>
);
