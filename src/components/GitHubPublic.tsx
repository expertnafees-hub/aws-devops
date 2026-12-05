import React from 'react';
import { GitCommit, ExternalLink, FolderGit2 } from 'lucide-react';
import { githubRepositories } from '../data/githubData';

export const GitHubPublic: React.FC = () => {
  return (
    <section
      id="public-work"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      aria-label="Engineering in Public and Open Source"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <div className="font-mono text-xs text-tertiary uppercase tracking-widest mb-1 flex items-center gap-2">
            <GitCommit className="w-4 h-4 text-tertiary" />
            <span>Open Source &amp; Public Commits</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-on-surface font-sans">
            Engineering in Public
          </h2>
        </div>
        <a
          href="https://github.com/expertnafees-hub"
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs text-secondary hover:text-white flex items-center gap-1.5 transition-colors px-3 py-1.5 rounded bg-surface-container-low border border-cardBorder hover:border-secondary"
        >
          <span>github.com/expertnafees-hub</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* 4 Structured Repository Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {githubRepositories.map(repo => (
          <a
            key={repo.name}
            href={repo.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="p-5 rounded-lg bg-surface-container-low border border-cardBorder hover:bg-surface-container hover:border-primary/40 transition-all flex flex-col justify-between group shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-sm font-semibold text-primary flex items-center gap-2 group-hover:text-white transition-colors">
                  <FolderGit2 className="w-4 h-4 text-primary" />
                  <span>{repo.name}</span>
                </span>
              </div>
              <p className="text-xs text-on-surface-variant mb-4 leading-relaxed font-sans">
                {repo.description}
              </p>
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px] text-outline pt-2 border-t border-cardBorder/60">
              <span className="flex items-center gap-1.5 text-on-surface-variant">
                <span
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ backgroundColor: repo.languageColor }}
                ></span>
                <span>{repo.language}</span>
              </span>
              <span>•</span>
              <span>{repo.branch}</span>
              <span>•</span>
              <span>{repo.updatedAt}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
