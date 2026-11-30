/* eslint-disable */

import { HiX } from "react-icons/hi";
import Links from "./components/Links";
import routes from "routes.js";
import { useTranslation } from "i18n/translations";

const Sidebar = ({ open, onClose }) => {
  const { t } = useTranslation();

  return (
    <div
      className={`sm:none duration-200 linear fixed !z-50 flex min-h-full w-[290px] flex-col border-r border-gray-200/80 bg-[#FAF8F5] pb-8 shadow-xl shadow-shadow-500 transition-all dark:border-white/10 dark:!bg-navy-800 dark:text-white md:!z-50 lg:!z-50 xl:!z-0 ${
        open ? "translate-x-0" : "-translate-x-96"
      }`}
    >
      <span
        className="absolute top-4 right-4 block cursor-pointer text-gray-600 hover:text-navy-700 xl:hidden"
        onClick={onClose}
      >
        <HiX className="h-5 w-5" />
      </span>

      <div className="mx-7 mt-9 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-xl shadow-md shadow-brand-500/20">
          🌿
        </div>
        <div className="flex flex-col">
          <div className="font-poppins text-[24px] font-bold tracking-tight text-navy-700 dark:text-white">
            Chef<span className="font-medium text-brand-500 dark:text-brand-300">One</span>
          </div>
          <span className="text-[11px] font-medium tracking-wide text-gray-500 dark:text-gray-400">
            {t.sidebar.subtitle}
          </span>
        </div>
      </div>

      <div className="mx-6 mt-7 mb-5 h-px bg-gradient-to-r from-transparent via-gray-300/80 to-transparent dark:via-white/20" />

      {/* Nav item */}
      <ul className="mb-auto pt-1 space-y-1">
        <Links routes={routes} />
      </ul>

      {/* Healing Kitchen Note Card */}
      <div className="mx-5 mt-6 rounded-2xl border border-brand-200/70 bg-gradient-to-br from-brand-50 via-[#F5F7F2] to-amber-50/70 p-4 dark:border-brand-700/40 dark:from-navy-700 dark:to-navy-700">
        <div className="flex items-center gap-2">
          <span className="text-lg">🍵</span>
          <p className="text-xs font-bold text-brand-700 dark:text-brand-200">
            {t.sidebar.noteTitle}
          </p>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-gray-300">
          {t.sidebar.noteQuote}
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
