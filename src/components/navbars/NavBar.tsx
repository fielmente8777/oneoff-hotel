"use client";
import { useWebContext } from "@/contextApi/WebContext";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import BookingChooser from "../buttons/BookingChooser";
import MobileNav from "./MobileNav";
import { navBarData } from "./navBarData";

const NavBar = () => {
  const { setIsOpenMobileMenu, isOpenMobileMenu } = useWebContext();

  const pathName = usePathname();
  const paths = [
    "/",
    "/one-off-dashashwamedh/",
    "/one-off-x/",
    "/the-south-delhi-edition/",
    "/one-off-downtown/",
    "/gallery/",
  ];

  if (pathName ? paths.includes(pathName) || pathName.includes("blog") : false)
    return null;

  return (
    <>
    <div
      className="fixed flex inset-x-0 items-center justify-center top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-secondary/20"
    >
      <header className="w-full px-5 md:px-10 lg:px-12 min-[2000px]:px-16">
        <nav className="flex items-center justify-between py-3 min-[2000px]:py-4">
          <Link
            href={"/"}
            className="flex relative md:h-[3.5rem] min-[2000px]:h-[4.25rem] h-[2.5rem] md:aspect-[4/1.25] aspect-[3/1] shrink-0"
          >
            <Image
              src="/logo1.png"
              alt="ONEOFF Hotels logo"
              sizes="(max-width: 400px) 100vw, 400px"
              fill
              className="object-contain object-left"
            />
          </Link>

          <div className="flex items-center gap-4 xl:gap-5 min-[2000px]:gap-7">
            <ul className="xl:flex hidden items-center gap-3 xl:gap-4 min-[2000px]:gap-6">
              {navBarData.map((link, index) => {
                return (
                  <li key={index + "vn"} className="relative nav">
                    <Link
                      href={link.href ? link.href : "#"}
                      className="relative text-nowrap tracking-[0.12em] py-2 uppercase font-normal text-[13px] min-[2000px]:text-[16px] flex items-center gap-0 text-primary hover:text-secondary transition-colors"
                    >
                      {link.label}
                      <span className="span-border"></span>
                      {link.subLinks && (
                        <span className="icon duration-300 transition-all ease-in-out">
                          <FillDropDownIcon />
                        </span>
                      )}
                    </Link>
                    {link.subLinks && (
                      <span className="nav-1 backdrop-blur-md">
                        {link.subLinks.map((subLink, subIndex) => {
                          return (
                            <span
                              className="relative group nav-2 bg-background"
                              key={subIndex + "sub"}
                            >
                              {subLink.location && (
                                <span className="ps-4 pt-3 pb-1 text-xs text-secondary font-normal tracking-widest block uppercase">
                                  {subLink.location}
                                </span>
                              )}
                              <Link
                                href={subLink.href ? subLink.href : "#"}
                                className={`w-full tracking-wider py-2 px-4 flex flex-col gap-1 group font-normal text-sm text-primary hover:bg-secondary/10 transition-colors ${pathName === subLink.href ? "bg-secondary !text-white" : ""}`}
                              >
                                <span className="uppercase">
                                  {subLink.label}
                                </span>
                                {subLink.sub && (
                                  <span className="text-xs font-normal opacity-85">{subLink.sub}</span>
                                )}
                                {subLink.subLinks && (
                                  <span className="group-hover:rotate-90 -rotate-90 duration-300 transition-all ease-in-out">
                                    <FillDropDownIcon />
                                  </span>
                                )}
                              </Link>

                              {subLink.subLinks && (
                                <span className="nav-link">
                                  {subLink.subLinks?.map(
                                    (nestedSubLink, nestedIndex) => {
                                      return (
                                        <span key={nestedIndex + 2}>
                                          <Link
                                            href={
                                              nestedSubLink.href
                                                ? nestedSubLink.href
                                                : "#"
                                            }
                                            className={`w-full text-nowrap py-2 px-4 flex items-center text-light gap-1 group uppercase font-normal text-sm hover:bg-gray-200 ${pathName === nestedSubLink.href ? "bg-primary !text-white" : ""}`}
                                          >
                                            {nestedSubLink.label}
                                          </Link>
                                        </span>
                                      );
                                    }
                                  )}
                                </span>
                              )}
                            </span>
                          );
                        })}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>

            <BookingChooser
              hide
              label="Find a Room"
              variant="primary"
              className="!h-10 !w-[10.5rem] min-[2000px]:!h-12 min-[2000px]:!w-[12.5rem] min-[2000px]:!text-[15px]"
            />

            <div className="max-xl:block hidden">
              <button
                aria-label={isOpenMobileMenu ? "Close menu" : "Open menu"}
                className={`xl:hidden text-3xl transition-transform ease-in-out duration-300 ${isOpenMobileMenu ? "rotate-90" : ""}`}
                onClick={() => setIsOpenMobileMenu(!isOpenMobileMenu)}
              >
                {!isOpenMobileMenu ? <GiHamburgerMenu /> : <MdClose />}
              </button>

              <MobileNav />
            </div>
          </div>
        </nav>
      </header>
    </div>

    <div className="xl:h-20 min-[2000px]:h-24 lg:h-18 h-16 bg-background"></div>
    </>
  );
};

export default NavBar;

export const ArrowUpRight = () => (
  <svg
    width={16}
    height={16}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.5 4V10.5C12.5 10.6326 12.4473 10.7598 12.3535 10.8536C12.2598 10.9473 12.1326 11 12 11C11.8674 11 11.7402 10.9473 11.6464 10.8536C11.5527 10.7598 11.5 10.6326 11.5 10.5V5.20687L4.35372 12.3538C4.2599 12.4476 4.13265 12.5003 3.99997 12.5003C3.86729 12.5003 3.74004 12.4476 3.64622 12.3538C3.5524 12.2599 3.49969 12.1327 3.49969 12C3.49969 11.8673 3.5524 11.7401 3.64622 11.6462L10.7931 4.5H5.49997C5.36736 4.5 5.24019 4.44732 5.14642 4.35355C5.05265 4.25979 4.99997 4.13261 4.99997 4C4.99997 3.86739 5.05265 3.74021 5.14642 3.64645C5.24019 3.55268 5.36736 3.5 5.49997 3.5H12C12.1326 3.5 12.2598 3.55268 12.3535 3.64645C12.4473 3.74021 12.5 3.86739 12.5 4Z"
      fill="currentColor"
    />
  </svg>
);

export const FillDropDownIcon = () => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 25 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.5 15L7.5 10H17.5L12.5 15Z" fill="#184B56" />
  </svg>
);
