import Link from "next/link";

import { motion } from "framer-motion";

import { classNames } from "@/utility/classNames";

export type ProjectShowcaseListItem = {
  index: number;
  title: string;
  href: string;
  tags: string[];
  image: {
    LIGHT: string;
    DARK?: string;
  };
};

export interface ProjectShowcaseListProps {
  data: ProjectShowcaseListItem;
  activeProject: number;
  toggleList: (index: number) => void; //eslint-disable-line no-unused-vars
}

export default function ProjectShowcaseList(props: ProjectShowcaseListProps) {
  return (
    <motion.div
      className={classNames("group flex gap-4 ")}
      onHoverStart={() => props.toggleList(props.data.index)}
      onFocus={() => props.toggleList(props.data.index)}
    >
      <span
        className={classNames(
          "hidden lg:block text-3xl xl:text-4xl font-semibold transition-colors duration-300",
          props.activeProject === props.data.index ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {props.data.index + 1}.
      </span>
      <span className="lg:hidden text-2xl sm:text-3xl md:text-3xl font-semibold text-foreground transition-colors duration-300">
        {props.data.index + 1}.
      </span>
      <div className="flex flex-col gap-2">
        <Link href={props.data.href} className="relative max-w-max">
          <span
            className={classNames(
              "hidden lg:block text-2xl xl:text-3xl font-semibold tracking-tight transition-colors duration-300",
              props.activeProject === props.data.index ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {props.data.title}
          </span>
          <span className="lg:hidden hover:-underline-offset-1 text-xl sm:text-2xl md:text-2xl font-semibold text-foreground transition-colors duration-300 hover:underline">
            {props.data.title}
          </span>
          <span
            className={classNames(
              "absolute -bottom-1 left-0 hidden h-1 origin-left rounded-lg bg-accent transition-[width] duration-300 group-hover:w-full lg:block",
              props.activeProject === props.data.index ? "w-full" : "w-0",
            )}
          ></span>
        </Link>
        <p className="max-w-2xl text-sm sm:text-base font-medium text-muted-foreground">
          {props.data.tags.map((tag) => `#${tag} `)}
        </p>
      </div>
    </motion.div>
  );
}
