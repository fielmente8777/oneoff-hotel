"use client";
import { contacts } from "@/utils/constant";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, FillDropDownIcon } from "./NavBar";
import { navBarData } from "./navBarData";
import { useWebContext } from '../../contextApi/WebContext';
import { lockScroll, unlockScroll } from "@/utils/scrollLock";

const MobileNav: React.FC = () => {
  const [openDropDown, setOpenDropDown] = useState<number | null>(null);
  const [openSubDropDown, setOpenSubDropDown] = useState<number | null>(null);
  const [openBooking, setOpenBooking] = useState(false);
  const pathName = usePathname();
  const { setIsOpenMobileMenu, isOpenMobileMenu } = useWebContext();

  useEffect(() => {
    if (!isOpenMobileMenu) return;
    lockScroll();
    return unlockScroll;
  }, [isOpenMobileMenu]);

  return (
    <div
      className={`fixed top-0 left-0 w-full h-screen h-dvh pointer-events-none z-[9999] bg-black/60 transition-transform duration-300 ${isOpenMobileMenu ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="w-[80%] h-full relative pointer-events-auto">
        <div className="w-full h-full bg-background py-4 ps-4">
          <nav className="flex flex-col gap-2 h-full w-full font-normal text-primary">
            <div className="mb-4">
              <Link
                href={"/"}
                onClick={() => setIsOpenMobileMenu(false)}
                className="flex items-center relative md:h-[4rem] h-[2.5rem] md:aspect-[4/1] aspect-[3/1.5]"
              >
                <Image
                  src="/logo.png"
                  alt="ONEOFF Hotels logo"
                  priority={true}
                  quality={100}
                  fill
                />
              </Link>
            </div>
            <ul className="flex flex-col gap-4 h-[100vh] overflow-y-scroll pe-3">
              {navBarData.map((link, index) => {
                return (
                  <li key={index} className="flex flex-col ">
                    <span className="flex items-center justify-between">
                      {link.href ? (
                        <Link
                          href={link.href}
                          onClick={() => setIsOpenMobileMenu(false)}
                          className="w-4/5 uppercase"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <span
                          className="w-4/5 uppercase"
                          onClick={() =>
                            setOpenDropDown(
                              openDropDown === index ? null : index
                            )
                          }
                        >
                          {link.label}
                        </span>
                      )}

                      {link.subLinks && (
                        <button
                          type="button"
                          aria-label={`Toggle ${link.label} menu`}
                          aria-expanded={openDropDown === index}
                          onClick={() =>
                            setOpenDropDown(
                              openDropDown === index ? null : index
                            )
                          }
                          className="flex items-center gap-2 w-1/5 justify-center"
                        >
                          <span
                            className={
                              openDropDown === index ? "rotate-180" : ""
                            }
                          >
                            <FillDropDownIcon />
                          </span>
                        </button>
                      )}
                    </span>

                    {link.subLinks && openDropDown === index && (
                      <span className="flex flex-col gap-2 mt-4">
                        {link.subLinks.map((subLink, subIndex) => (
                          <span key={subIndex} className="flex flex-col gap-2">
                            <span className="flex items-center justify-between">
                              <Link
                                href={subLink.href ? subLink.href : "/"}
                                onClick={() => {
                                  setIsOpenMobileMenu(false);
                                  setOpenSubDropDown(null);
                                }}
                                className={`w-4/5 uppercase ${pathName === subLink.href ? "text-secondary" : ""} capitalize text-sm`}
                              >
                                {subLink.label}
                              </Link>
                              {subLink.subLinks && (
                                <button
                                  type="button"
                                  aria-label={`Toggle ${subLink.label} submenu`}
                                  aria-expanded={openSubDropDown === subIndex}
                                  onClick={() =>
                                    setOpenSubDropDown(
                                      openSubDropDown === subIndex
                                        ? null
                                        : subIndex
                                    )
                                  }
                                  className="flex items-center gap-2 w-1/5 justify-center"
                                >
                                  <FillDropDownIcon />
                                </button>
                              )}
                            </span>
                            {subLink.subLinks &&
                              openSubDropDown === subIndex && (
                                <span className="flex flex-col gap-3">
                                  {subLink.subLinks.map(
                                    (subSubLink, subSubIndex) => (
                                      <Link
                                        key={subSubIndex}
                                        href={
                                          subSubLink.href
                                            ? subSubLink.href
                                            : "/"
                                        }
                                        onClick={() => {
                                          setIsOpenMobileMenu(false);
                                          setOpenSubDropDown(null);
                                        }}
                                        className={`w-5/6 uppercase ${pathName === subSubLink.href ? "text-secondary" : ""} capitalize text-sm`}
                                      >
                                        {subSubLink.label}
                                      </Link>
                                    )
                                  )}
                                </span>
                              )}
                          </span>
                        ))}
                      </span>
                    )}
                  </li>
                );
              })}

              {/* Mobile Find a Room chooser */}
              <li className="pt-4 mt-2 border-t border-secondary/25 flex flex-col gap-3">
                <button
                  type="button"
                  aria-expanded={openBooking}
                  onClick={() => setOpenBooking((prev) => !prev)}
                  className="w-full py-3 px-4 bg-secondary text-white uppercase text-sm tracking-normal font-normal flex items-center justify-between"
                >
                  <span>Find a Room</span>
                  <svg
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill="none"
                    className={`transition-transform ${openBooking ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  >
                    <path d="M12 15L7 10H17L12 15Z" fill="currentColor" />
                  </svg>
                </button>
                {openBooking && (
                  <div className="flex flex-col divide-y divide-secondary/15 border border-secondary/20 bg-background">
                    {contacts.bookableProperties.map((property) => (
                      <Link
                        key={property.slug}
                        href={property.bookingHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setOpenBooking(false);
                          setIsOpenMobileMenu(false);
                        }}
                        className="flex items-center justify-between gap-2 px-3 py-2.5 text-sm hover:bg-secondary/10 transition-colors"
                      >
                        <span className="flex flex-col text-left">
                          <span className="font-normal text-primary text-xs tracking-normal">
                            {property.name}
                          </span>
                          <span className="text-xs text-foreground/80">
                            {property.city} · {property.ctaLabel}
                          </span>
                        </span>
                        <ArrowUpRight />
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default MobileNav;
