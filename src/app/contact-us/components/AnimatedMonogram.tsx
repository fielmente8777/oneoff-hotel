"use client";

import { useInView } from "@/hooks/useInView";
import Image from "next/image";

const AnimatedMonogram: React.FC = () => {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="shrink-0 -mt-[10px] sm:-mt-[18px] -mr-[8px] sm:-mr-[27px] lg:-mr-[34px]"
    >
      <div className={isInView ? "ball-drop" : ""}>
        <Image
          src="/contact-us/icons/monogram-rust.png"
          alt=""
          width={121}
          height={83}
          unoptimized
          aria-hidden="true"
          className="w-[84px] h-[58px] sm:w-[121px] sm:h-[83px] object-contain"
        />
      </div>
    </div>
  );
};

export default AnimatedMonogram;
