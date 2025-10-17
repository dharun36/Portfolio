import { FiGithub, FiArrowUpRight } from 'react-icons/fi';

export function GithubIcon(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
  return <FiGithub className={props.className} />;
}

export function ArrowTopRight(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
  return <FiArrowUpRight className={props.className} />;
}
