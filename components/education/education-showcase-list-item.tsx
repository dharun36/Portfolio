import { RefObject, useRef } from "react";
import Link from "next/link";

import { motion, useScroll } from "framer-motion";

export interface EducationListIconProps {
  // use a generic Element type because useScroll accepts RefObject<Element | null>
  iconRef: RefObject<Element | null>;
}

function ShowCaseLiIcon(props: EducationListIconProps) {
  // cast to any to satisfy useScroll typing differences between Element and HTMLElement
  const { scrollYProgress } = useScroll({
    target: props.iconRef as any,
    offset: ["end end", "center center"],
  });
  return (
    <figure className="absolute left-0 stroke-zinc-900 dark:stroke-zinc-100">
      <svg width="75" height="75" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="27"
          r="20"
          className="fill-none stroke-accent stroke-1"
        />
        <motion.circle
          style={{
            pathLength: scrollYProgress,
          }}
          cx="50"
          cy="27"
          r="20"
          className="fill-zinc-100 stroke-[5px] dark:fill-zinc-900 dark:stroke-zinc-100"
        />
        <circle cx="50" cy="27" r="10" className="fill-accent stroke-1" />
      </svg>
    </figure>
  );
}

export interface EducationShowcaseListItemProps {
  degree: string;
  institution: {
    name: string;
    href: string;
  };
  date: string;
  location: string;
  description: string;
}

export default function EducationShowcaseListItem(
  props: EducationShowcaseListItemProps,
) {
  const ref = useRef<HTMLLIElement | null>(null);
  return (
    <li ref={ref} className="mx-auto mb-14 flex w-[60%] flex-col gap-1">
      <ShowCaseLiIcon iconRef={ref} />
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          type: "spring",
          duration: 0.4,
          stiffness: 100,
        }}
      >

        <h3 className="text-base font-bold text-foreground sm:text-xl md:text-2xl">
          {props.degree}<br />
          <Link
            href={props.institution.href}
            className="cursor-pointer text-accent"
            target="_blank"
            rel="nofollow"
          >
            {props.institution.name}
          </Link>
        </h3>
        <span className="text-sm font-medium text-foreground xs:text-base">
          {props.date} | {props.location}
        </span>
        <p className="text-sm font-medium text-muted-foreground xs:text-base">
          {props.description}
        </p>
      </motion.div>
    </li>
  );
}
