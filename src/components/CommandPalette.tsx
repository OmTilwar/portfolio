import { useEffect } from 'react';
import { Command } from 'cmdk';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Copy,
  FileCode2,
  Github,
  Linkedin,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import {
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  PROFILE,
  type Project,
} from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onSelectProject: (project: Project) => void;
  onCopy: (text: string, label: string) => void;
}

const SECTIONS = [
  { id: '#experience', label: 'Experience — Design Stencil & IIIT Nagpur' },
  { id: '#pipeline', label: 'Interactive Pipeline — Amazon ER (10M scale)' },
  { id: '#work', label: 'Selected Work — Projects with receipts' },
  { id: '#benchmarks', label: 'Benchmark Lab — ClinVar & Amazon ER charts' },
  { id: '#recognition', label: 'Recognition — IEEE, Hackathons & GroundingDINO PR' },
  { id: '#skills', label: 'Skills & Exposure-only stack' },
  { id: '#contact', label: 'Contact & Social Links' },
];

export function CommandPalette({
  open,
  onOpenChange,
  theme,
  onToggleTheme,
  onSelectProject,
  onCopy,
}: CommandPaletteProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const jumpTo = (href: string) => {
    onOpenChange(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const openProj = (proj: Project) => {
    onOpenChange(false);
    onSelectProject(proj);
  };

  const allProjects = [...FEATURED_PROJECTS, ...ARCHIVE_PROJECTS];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmdk-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            className="cmdk-shell"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Command label="Command Menu">
              <div className="cmdk-input-wrap">
                <Search size={15} className="cmdk-search-icon" />
                <Command.Input
                  placeholder="Jump to a project, benchmark, section, or action…"
                  autoFocus
                />
                <kbd className="cmdk-esc">ESC</kbd>
              </div>

              <Command.List className="cmdk-list">
                <Command.Empty className="cmdk-empty">No matching items found.</Command.Empty>

                <Command.Group heading="Quick actions">
                  <Command.Item
                    onSelect={() => {
                      onToggleTheme();
                      onOpenChange(false);
                    }}
                  >
                    {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                    <span>Switch to {theme === 'dark' ? 'light' : 'dark'} theme</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      onCopy(PROFILE.email, 'Email copied');
                      onOpenChange(false);
                    }}
                  >
                    <Copy size={14} />
                    <span>Copy email ({PROFILE.email})</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      window.open(PROFILE.github, '_blank', 'noreferrer');
                      onOpenChange(false);
                    }}
                  >
                    <Github size={14} />
                    <span>Open GitHub (@OmTilwar)</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      window.open(PROFILE.linkedin, '_blank', 'noreferrer');
                      onOpenChange(false);
                    }}
                  >
                    <Linkedin size={14} />
                    <span>Open LinkedIn (/in/omtilwar)</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      window.open(PROFILE.ieee, '_blank', 'noreferrer');
                      onOpenChange(false);
                    }}
                  >
                    <BookOpen size={14} />
                    <span>Read IEEE Xplore Publication</span>
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Sections">
                  {SECTIONS.map((sec) => (
                    <Command.Item key={sec.id} onSelect={() => jumpTo(sec.id)}>
                      <ArrowRight size={14} />
                      <span>{sec.label}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Projects (open receipts drawer)">
                  {allProjects.map((proj) => (
                    <Command.Item
                      key={proj.id}
                      value={`${proj.name} ${proj.shortTitle} ${proj.stack.join(' ')}`}
                      onSelect={() => openProj(proj)}
                    >
                      <FileCode2 size={14} />
                      <span className="cmdk-proj-name">{proj.name}</span>
                      <span className="cmdk-proj-metric">
                        {proj.headlineMetric} {proj.headlineUnit}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
