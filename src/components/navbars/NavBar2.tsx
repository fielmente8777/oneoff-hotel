"use client";
import { useWebContext } from "@/contextApi/WebContext";
import { contacts } from "@/utils/constant";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import LinkButton from "../buttons/LinkButton";
import { Container } from "../sectionComponents";
import MobileNav from "./MobileNav";
import { navBarData } from "./navBarData";
import { useScrolled } from "@/hooks/useScrolled";

const NavBar2 = () => {
  const { setIsOpenMobileMenu, isOpenMobileMenu } = useWebContext();

  const pathName = usePathname();

  const isScrolled = useScrolled(50);
  // White over the banner; brand colour once the cream bar is behind it
  // (white-on-cream made the menu icon invisible after scrolling).
  const iconColor = isScrolled && !isOpenMobileMenu ? "var(--primary)" : "#fff";

  return (
    <div
      className={`fixed flex inset-x-0 items-center justify-center top-0 z-50 transition-[background-color] ease-in-out duration-300 ${isScrolled ? "bg-background" : "bg-transparent"}`}
    >
      <header className="max_screen mx-auto w-full">
        <Container>
          <nav className="flex items-center justify-between py-3">
            <div className="">
              <Link
                href={"/"}
                className="block relative md:h-[4rem] h-[2.5rem] md:aspect-[4/1.25] aspect-[3/1]"
              >
                <Image
                  src="/logo1.png"
                  alt="one off hotel"
                  sizes="(max-width: 400px) 100vw, 400px"
                  fill
                />
              </Link>
            </div>
            <ul className="xl:flex hidden item-center gap-10">
              {navBarData.map((link, index) => {
                // const id = index + 1;
                return (
                  <li key={index + "vn"} className="relative nav">
                    <Link
                      href={link.href ? link.href : "#"}
                      className={`relative text-nowrap  tracking-widest py-2 uppercase font-bold text-sm flex items-center gap-1 ${isScrolled ? "" : "text-white"}`}
                    >
                      {link.label}
                      <span className="span-border bg-white!"></span>
                      {link.subLinks && (
                        <span className="icon duration-300 transition-all ease-in-out">
                          <FillDropDownIcon />
                        </span>
                      )}
                    </Link>
                    {link.subLinks && (
                      <span className="nav-1">
                        {link.subLinks.map((subLink, subIndex) => {
                          return (
                            <span
                              className={`relative group nav-2 ${!isScrolled ? "" : "bg-background!"}`}
                              key={subIndex + "sub"}
                            >
                              {subLink.location && (
                                <span className="p-4 uppercase block">
                                  {subLink.location}
                                </span>
                              )}
                              <Link
                                href={subLink.href ? subLink.href : "#"}
                                className={`w-full py-2 px-4 tracking-wider flex flex-col gap-1 group  font-bold  text-dark ${pathName === subLink.href ? "bg-secondary !text-white" : ""}`}
                              >
                                <span className="uppercase">
                                  {" "}
                                  {subLink.label}
                                </span>
                                {subLink.sub && (
                                  <span className="text-sm">{subLink.sub}</span>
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
                                        <span
                                          className=""
                                          key={nestedIndex + 2}
                                        >
                                          <Link
                                            href={
                                              nestedSubLink.href
                                                ? nestedSubLink.href
                                                : "#"
                                            }
                                            className={`w-full text-nowrap py-2 px-4 flex items-center text-light gap-1 group uppercase font-bold text-sm hover:bg-gray-200 ${pathName === nestedSubLink.href ? "bg-primary !text-white" : ""}`}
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
            <LinkButton
              hide
              target="_blank"
              rel="noopener noreferrer"
              href={contacts.bookingCta.oneOffDelhi}
              label="Find a Room"
              variant={!isScrolled ? "secondary" : "primary"}
              className="duration-700 ease-in-out"
            />
            <div className="max-xl:block hidden">
              <button
                aria-label={isOpenMobileMenu ? "Close menu" : "Open menu"}
                className={`xl:hidden transition-transform ease-in-out duration-300 ${isOpenMobileMenu ? "rotate-90" : ""}`}
                onClick={() => setIsOpenMobileMenu(!isOpenMobileMenu)}
              >
                {!isOpenMobileMenu ? (
                  <GiHamburgerMenu
                    color={iconColor}
                    size={30}
                    className="transition-colors duration-300"
                  />
                ) : (
                  <MdClose color={iconColor} size={30} />
                )}
              </button>

              <MobileNav />
            </div>
          </nav>
        </Container>
      </header>
    </div>
  );
};

export default NavBar2;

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
    width={25}
    height={24}
    viewBox="0 0 25 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.5 15L7.5 10H17.5L12.5 15Z" fill="currentColor" />
  </svg>
);
