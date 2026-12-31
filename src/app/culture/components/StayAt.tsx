"use client";
import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponents";
import { SectionHeading } from "@/components/typography";
import { useInView } from "@/hooks/useInView";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

type SocialPlatform =
  | "instagram"
  | "linkedin"
  | "facebook"
  | "twitter"
  | "whatsapp";

interface StayAtProps {
  title: string;
  subTitle: string;
  description: string[];
  src: string;
  socialLinks?: {
    label: string;
    href: string;
    platform: SocialPlatform;
  }[];
  link: {
    label: string;
    href: string;
  };
}

const socialIconMap: Record<SocialPlatform, React.ReactNode> = {
  instagram: <FaInstagram size={18} />,
  linkedin: <FaLinkedinIn size={18} />,
  facebook: <FaFacebookF size={16} />,
  twitter: <FaXTwitter size={16} />,
  whatsapp: <FaWhatsapp size={18} />,
};

const StayAt: React.FC<StayAtProps> = ({
  title,
  subTitle,
  description,
  src,
  socialLinks,
  link,
}) => {
  const { ref,isInView } = useInView<HTMLDivElement>();
  return (
    <SectionWithContainer sectionClassName="relative border-t border-secondary">
      <div className="grid max-w-6xl mx-auto lg:grid-cols-2 grid-cols-1 md:gap-20 items-center">
        <div className="flex flex-col xl:gap-10 gap-6">
          <SectionHeading title={title} subTitle={subTitle} />
          <div className="relative w-full aspect-[3/4] md:aspect-[4/5] lg:hidden block">
            <Image src={src} alt={`${subTitle}, ONEOFF Hotels founder`} className="object-cover object-bottom" fill />
          </div>
          <div className="space-y-4">
            {description.map((item, index) => (
              <p key={index} className="md:text-lg">
                {item}
              </p>
            ))}
          </div>

          {socialLinks && socialLinks.length > 0 && (
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${subTitle} on ${social.label}`}
                  title={social.label}
                  className="w-10 h-10 rounded-full border border-primary/40 text-primary flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary active:bg-primary active:text-white active:border-primary transition-colors duration-300"
                >
                  {socialIconMap[social.platform]}
                </Link>
              ))}
            </div>
          )}

          <LinkButton
            href={link.href}
            label={link.label}
            className="!w-[12rem]"
            variant="primary"
          />
        </div>
        <div className="relative w-full aspect-[3/4] md:aspect-[4/5] lg:block hidden">
          <Image src={src} alt={`${subTitle}, ONEOFF Hotels founder`} className="object-cover object-bottom" fill />
        </div>
      </div>
      <div ref={ref} className="absolute bottom-2 md:left-2 right-4">
        <div
          className={`relative xl:w-35 w-15 aspect-[4/2.7] ${
            isInView ? "ball-drop" : ""
          }`}
        >
          <Image src="/Ten.png" alt="ONEOFF Hotels emblem" className="object-cover" fill />
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default StayAt;
