/* eslint-disable */
import React from "react";
import { Link, useLocation } from "react-router-dom";
import DashIcon from "components/icons/DashIcon";
import { useTranslation } from "i18n/translations";
// chakra imports

export function SidebarLinks(props) {
  // Chakra color mode
  let location = useLocation();
  const { t } = useTranslation();

  const { routes } = props;

  // verifies if routeName is the one active (in browser input)
  const activeRoute = (routeName) => {
    return location.pathname.includes(routeName);
  };

  const createLinks = (routes) => {
    return routes.map((route, index) => {
      if (
        route.layout === "/admin" ||
        route.layout === "/auth" ||
        route.layout === "/rtl"
      ) {
        const isActive = activeRoute(route.path) === true;
        const displayName = t.routes?.[route.path] || route.name;
        return (
          <Link key={index} to={route.layout + "/" + route.path}>
            <div className="relative mx-4 mb-1.5 flex hover:cursor-pointer">
              <li
                className={`flex w-full cursor-pointer items-center rounded-2xl px-4 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-brand-50/90 shadow-sm ring-1 ring-brand-200/70 dark:bg-brand-900/40 dark:ring-brand-700/50"
                    : "hover:bg-gray-100/80 dark:hover:bg-navy-700/60"
                }`}
                key={index}
              >
                <span
                  className={`${
                    isActive
                      ? "font-bold text-brand-500 dark:text-brand-300"
                      : "font-medium text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {route.icon ? route.icon : <DashIcon />}{" "}
                </span>
                <p
                  className={`leading-1 ml-3.5 flex text-sm ${
                    isActive
                      ? "font-bold text-navy-700 dark:text-white"
                      : "font-medium text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {displayName}
                </p>
              </li>
              {isActive ? (
                <div className="absolute right-1.5 top-2.5 h-6 w-1 rounded-full bg-brand-500 dark:bg-brand-400" />
              ) : null}
            </div>
          </Link>
        );
      }
    });
  };
  // BRAND
  return createLinks(routes);
}

export default SidebarLinks;
