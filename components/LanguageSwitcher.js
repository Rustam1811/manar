import { useRouter } from 'next/router';
import { useState } from 'react';

export default function LanguageSwitcher() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'ru', name: 'RU', fullName: 'Русский' },
    { code: 'kk', name: 'KZ', fullName: 'Қазақша' },
    { code: 'en', name: 'EN', fullName: 'English' },
  ];

  const currentLang = languages.find(lang => lang.code === router.locale) || languages[0];

  const handleLanguageChange = (locale) => {
    router.push(router.pathname, router.asPath, { locale });
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-sm font-light text-gray hover:text-white transition-colors"
      >
        {currentLang.name}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-32 bg-black border border-white/10 py-2 z-20">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full text-left px-4 py-2 text-sm font-light transition-colors ${
                  currentLang.code === lang.code ? 'text-accent' : 'text-gray hover:text-white'
                }`}
              >
                {lang.name}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
