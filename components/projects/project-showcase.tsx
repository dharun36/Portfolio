import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { AnimatePresence, motion } from "framer-motion";

import { ArrowTopRight } from "@/components/icons";
import ProjectShowcaseList, {
  type ProjectShowcaseListItem,
} from "@/components/projects/project-showcase-list";

const generateImageData = (proj: ProjectShowcaseListItem[]) => {
  return proj.map((p) => p.image);
};

interface ProjectShowcaseProps {
  projects: ProjectShowcaseListItem[];
}

export default function ProjectShowcase(props: ProjectShowcaseProps) {
  const [currentImage, setCurrentImage] = useState<number>(0);

  const images = useMemo(() => {
    return generateImageData(props.projects);
  }, [props.projects]);

  const handleAnimate = (index: number) => {
    if (index === currentImage) return;
    setCurrentImage(index);
  };

  return (
    <section className="overflow-hidden py-20">
      <div className="relative mx-auto">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center justify-center">
          {/* Left: content panel */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-center h-full relative z-20">
            <div className="bg-white/10 dark:bg-black/60 ring-1 ring-inset ring-zinc-200/5 dark:ring-zinc-800/40 backdrop-blur-md rounded-2xl p-6 sm:p-8 lg:p-12 h-full flex flex-col justify-center">
              {/* Removed duplicate heading */}
              <div className="hidden lg:block">
                <div className="flex flex-col gap-6 py-4">
                  {props.projects.map((proj, index) => (
                    <ProjectShowcaseList
                      activeProject={currentImage}
                      toggleList={handleAnimate}
                      data={proj}
                      key={index}
                    />
                  ))}
                </div>
              </div>

              {/* Mobile list */}
              <div className="lg:hidden">
                <div className="flex flex-col gap-6 py-4">
                  {props.projects.map((proj) => (
                    <Link key={proj.title} href={proj.href} className="block">
                      <div className="flex items-baseline gap-4">
                        <span className="text-2xl font-semibold text-foreground">{proj.index + 1}.</span>
                        <span className="text-xl font-semibold text-foreground">{proj.title}</span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{proj.tags.map((t) => `#${t} `)}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-3 rounded-lg px-6 py-3 bg-transparent border border-muted-foreground text-sm font-semibold text-foreground hover:bg-muted-foreground/5 transition"
                >
                  <span>View More Projects</span>
                  <ArrowTopRight className="h-4 w-4 text-foreground/80" />
                </Link>
              </div>
            </div>
          </div>
          {/* Right: preview image (large screens) */}
          <div className="hidden lg:flex col-span-5 items-center justify-center relative z-10 pointer-events-none select-none h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={props.projects[currentImage].title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.3, ease: 'easeOut' } }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2, ease: 'easeIn' } }}
                className="w-[480px] max-w-full flex items-center justify-center"
              >
                <Image
                  src={images[currentImage].LIGHT}
                  unoptimized
                  width={600}
                  height={360}
                  className="h-auto w-full rounded-lg border border-zinc-300 shadow-2xl dark:border-zinc-700"
                  alt={`project ${currentImage}`}
                />
                {images[currentImage].DARK !== undefined && (
                  <Image
                    src={images[currentImage].DARK!}
                    unoptimized
                    width={600}
                    height={360}
                    className="hidden h-auto w-full rounded-lg border border-zinc-300 dark:inline-block"
                    alt={`project-dark ${currentImage}`}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
