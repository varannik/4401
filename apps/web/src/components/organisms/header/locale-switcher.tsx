'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useCurrentLocale } from 'next-i18n-router/client';
import { tv } from 'tailwind-variants';
import i18nConfig from '../../../../i18nConfig';

const languageSwitcher = tv({
  base: 'text-lg transition-colors duration-200 px-5 py-1 rounded-tr-[0.438rem] ui-rounded-bl-[0.438rem] border-2',
  variants: {
    isActive: {
      true: 'text-off-white !bg-canyon  border-canyon',
      false: 'bg-transparent  border-current text-current',
    },
  },
});

export default function LanguageChanger() {
  const router = useRouter();
  const currentPathname = usePathname();
  const currentLocale = useCurrentLocale(i18nConfig);

  const handleClick = (newLocale: string) => {
    // set cookie for next-i18n-router
    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${date.toUTCString()};path=/`;

    if (currentLocale === i18nConfig.defaultLocale && !i18nConfig.prefixDefault) {
      router.push(`/${newLocale}${currentPathname}`);
    } else {
      router.push(currentPathname.replace(`/${currentLocale}`, `/${newLocale}`));
    }

    router.refresh();
  };

  return (
    <div className="flex gap-x-4">
      <button
        className={languageSwitcher({
          isActive: currentLocale === 'en',
        })}
        onClick={() => {
          handleClick('en');
        }}
        type="button"
      >
        EN
      </button>
      <button
        className={languageSwitcher({
          isActive: currentLocale === 'ar',
        })}
        onClick={() => {
          handleClick('ar');
        }}
        type="button"
      >
        AR
      </button>
    </div>
  );
}
