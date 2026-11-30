/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { Project } from '../types';
import TechStackIcon from './TechStackIcon';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-[#EFEFEF] rounded-[16px] p-6 flex flex-col transition-shadow duration-200 hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)]">
      <button
        type="button"
        onClick={onClick}
        className="text-left flex flex-col flex-1 w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 focus-visible:ring-offset-[#EFEFEF] rounded-[12px] cursor-pointer"
      >
        {/* 4:3 Editorial Frame */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-white">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="h-full w-full flex flex-col items-center justify-center p-8 bg-[#F3F3F3] text-black">
              <Layers className="w-8 h-8 mb-3" />
              <span className="font-display text-[20px] text-center">{project.title}</span>
            </div>
          )}
        </div>

        {/* Editorial Body */}
        <div className="pt-5 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center gap-2 text-[14px] font-normal text-[#5E5E5E] mb-2 tabular-nums">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>

            <h3 className="font-display text-[24px] leading-[32px] text-black mb-2 text-balance">
              {project.title}
            </h3>

            <p className="text-[16px] font-normal leading-[24px] text-[#5E5E5E] mb-6">
              {project.summary}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2E2E2] flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 min-w-0">
              {project.stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4B4B4B] whitespace-nowrap"
                >
                  <TechStackIcon label={tech} variant="grayscale" className="w-3.5 h-3.5 shrink-0" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
            <span className="w-10 h-10 rounded-full bg-white text-black group-hover:bg-black group-hover:text-white inline-flex items-center justify-center shrink-0 transition-colors duration-150">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
};

export default ProjectCard;
