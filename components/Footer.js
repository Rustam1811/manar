import { useTranslation } from 'next-i18next';

export default function Footer() {
  const { t } = useTranslation('common');

  return (
    <footer className="bg-black text-white py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center">
          <div className="text-sm font-light text-gray">
            © 2025
          </div>
          <div className="text-sm font-light text-gray">
            MR
          </div>
        </div>
      </div>
    </footer>
  );
}
