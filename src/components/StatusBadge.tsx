import type { Project } from '../data/portfolio';

/**
 * Shared project status pill. Upcoming "COMING SOON" titles get a subtle pulse
 * (disabled under prefers-reduced-motion); other statuses stay static.
 */
export default function StatusBadge({ project, className = '' }: { project: Project; className?: string }) {
  if (!project.status) return null;
  const upcoming = project.status === 'COMING SOON';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border border-[#ffb547]/50 text-[10px] font-bold tracking-[0.14em] text-[#ffb547] ${
        upcoming ? 'status-badge-soon' : ''
      } ${className}`}
    >
      {upcoming && <span aria-hidden className="status-dot-soon h-1.5 w-1.5 shrink-0 rounded-full bg-[#ffb547]" />}
      {project.status}
    </span>
  );
}
