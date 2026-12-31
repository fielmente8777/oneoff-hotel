import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponents";
import { SectionHeading } from "@/components/typography";
import React from "react";

interface AboutHomeProps {
  title: string;
  subTitle: string;
  description: string;
  link?: { label: string; href: string };
  wrapperClassName?: string;
  asH1?: boolean;
  theme?: "default" | "secondary";
  showLogo?: boolean;
  children?: React.ReactNode;
}
const HomeAbout: React.FC<AboutHomeProps> = ({
  title,
  subTitle,
  description,
  link,
  wrapperClassName,
  asH1 = false,
  theme = "default",
  showLogo = true,
  children,
}) => {
  const isSecondary = theme === "secondary";

  return (
    <SectionWithContainer
      sectionClassName={isSecondary ? "bg-secondary text-background" : ""}
    >
      <div className={`${wrapperClassName} mx-auto w-full space-y-6 md:space-y-8`}>
        <SectionHeading
          title={title}
          subTitle={subTitle}
          textCenter
          asH1={asH1}
          titleClassName={isSecondary ? "!text-background/90" : ""}
          subTitleClassName={isSecondary ? "!text-white" : ""}
          showLogo={showLogo}
        />
        <p className={`md:text-lg text-center ${isSecondary ? "text-background/95" : ""}`}>
          {description}
        </p>
        {link && (
          <LinkButton
            target="_blank"
            rel="noopener noreferrer"
            href={link?.href}
            label={link?.label}
            className="mx-auto max-lg:w-[90%]! max-lg:h-12!"
            variant={isSecondary ? "secondary" : "primary"}
          />
        )}
      </div>
      {children}
    </SectionWithContainer>
  );
};

export default HomeAbout;
