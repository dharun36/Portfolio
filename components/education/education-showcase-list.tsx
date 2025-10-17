import { useRef } from "react";

import { motion, useScroll } from "framer-motion";

import EducationShowcaseListItem, {
  type EducationShowcaseListItemProps,
} from "./education-showcase-list-item";

export interface EducationShowcaseListProps {
  title: string;
  details: EducationShowcaseListItemProps[];
}

export default function EducationShowcaseList(
  props: EducationShowcaseListProps,
) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  return (
    <div className="relative z-20 w-full py-20 flex flex-col items-center justify-center">
      <div className="mx-auto w-full">
        <div className="mx-auto mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {props.title}
          </h2>
        </div>
        <div ref={ref} className="relative flex justify-center">
          <div className="absolute left-9 top-0 h-full w-1 origin-top bg-zinc-300 dark:bg-zinc-700"></div>
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-9 top-5 h-full w-1 origin-top bg-gray-700 dark:bg-gray-300"
          ></motion.div>
          <ul className="w-full flex flex-col items-center justify-center">
            {props.details.map((item, index) => (
              <EducationShowcaseListItem key={index} {...item} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
