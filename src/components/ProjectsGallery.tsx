import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Project,
  PROJECT_CATEGORY_GROUPS,
  CATEGORIZED_ARTWORKS,
  CategorizedArtwork,
  ProjectCategoryId,
} from '../data/portfolioData';
import { ArrowUpRight, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectsGalleryProps {
  projects: Project[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  activeSoftwareFilter: string | null;
  onClearSoftwareFilter: () => void;
  onOpenProjectModal: (project: Project) => void;
}

const CATEGORY_COVER_IMAGES: Record<ProjectCategoryId, { image: string; alt: string }> = {
  'youtube-thumbnails': {
    image: '/assets/aistudio/IMG-20261105-WA0008_afe73175.jpg',
    alt: 'YouTube Thumbnails cover artwork',
  },
  'cafe-food-branding': {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_3.29.05_AM_8e6fd28b.jpeg',
    alt: 'Cafe & Food Branding cover artwork',
  },
  'commercial-creative': {
    image: '/assets/aistudio/Picsart_26-12-15_03-33-45-003.jpg_b7e154de.jpeg',
    alt: 'Commercial & Creative Designs cover artwork',
  },
};

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({
  activeSoftwareFilter,
  onClearSoftwareFilter,
}) => {
  const [openCategoryId, setOpenCategoryId] = useState<ProjectCategoryId | null>(null);
  const [lightboxArtworkId, setLightboxArtworkId] = useState<string | null>(null);

  // Open the relevant category gallery when a visitor selects a tool in Software Skills
  useEffect(() => {
    if (!activeSoftwareFilter || activeSoftwareFilter === 'ALL') return;
    const query = activeSoftwareFilter.toLowerCase();
    const matchedArtwork = CATEGORIZED_ARTWORKS.find((item) =>
      item.software.some((sw) => sw.toLowerCase().includes(query))
    );
    if (matchedArtwork) {
      setOpenCategoryId(matchedArtwork.categoryId);
    }
  }, [activeSoftwareFilter]);

  const activeCategoryGroup = useMemo(
    () => PROJECT_CATEGORY_GROUPS.find((g) => g.id === openCategoryId) || null,
    [openCategoryId]
  );

  const activeCategoryArtworks: CategorizedArtwork[] = useMemo(() => {
    if (!openCategoryId) return [];
    return CATEGORIZED_ARTWORKS.filter((item) => item.categoryId === openCategoryId);
  }, [openCategoryId]);

  const activeLightboxIndex = useMemo(() => {
    if (!lightboxArtworkId) return -1;
    return activeCategoryArtworks.findIndex((item) => item.id === lightboxArtworkId);
  }, [lightboxArtworkId, activeCategoryArtworks]);

  const activeLightboxItem: CategorizedArtwork | null =
    activeLightboxIndex >= 0 ? activeCategoryArtworks[activeLightboxIndex] : null;

  const handleCloseGallery = useCallback(() => {
    setLightboxArtworkId(null);
    setOpenCategoryId(null);
    if (activeSoftwareFilter) {
      onClearSoftwareFilter();
    }
  }, [activeSoftwareFilter, onClearSoftwareFilter]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxArtworkId(null);
  }, []);

  const handleNavigateLightbox = useCallback(
    (direction: 'prev' | 'next') => {
      if (activeCategoryArtworks.length <= 1 || activeLightboxIndex === -1) return;
      const nextIndex =
        direction === 'next'
          ? (activeLightboxIndex + 1) % activeCategoryArtworks.length
          : (activeLightboxIndex - 1 + activeCategoryArtworks.length) %
            activeCategoryArtworks.length;
      setLightboxArtworkId(activeCategoryArtworks[nextIndex].id);
    },
    [activeLightboxIndex, activeCategoryArtworks]
  );

  // Lock body scroll and handle Escape / Arrow keys across gallery overlay and lightbox
  useEffect(() => {
    if (!openCategoryId) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxArtworkId) {
          handleCloseLightbox();
        } else {
          handleCloseGallery();
        }
      } else if (lightboxArtworkId && e.key === 'ArrowLeft') {
        handleNavigateLightbox('prev');
      } else if (lightboxArtworkId && e.key === 'ArrowRight') {
        handleNavigateLightbox('next');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [
    openCategoryId,
    lightboxArtworkId,
    handleCloseGallery,
    handleCloseLightbox,
    handleNavigateLightbox,
  ]);

  return (
    <section id="projects" className="py-10 sm:py-12 lg:py-14 bg-projects-green-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Section Heading */}
        <div className="pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#2B7336] uppercase">
            <span className="w-6 h-[2px] bg-[#2B7336]" />
            <span>Selected Works</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0E3B20] uppercase mt-1">
            MY PROJECTS
          </h2>
        </div>

        {/* Exactly 3 Equal Image-Based Category Cover Cards in One Horizontal Row on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {PROJECT_CATEGORY_GROUPS.map((group) => {
            const cover = CATEGORY_COVER_IMAGES[group.id];

            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setOpenCategoryId(group.id)}
                aria-label={`Open ${group.title} gallery`}
                className="group flex flex-col w-full text-left rounded-2xl overflow-hidden bg-white border border-[#2B7336]/18 shadow-sm hover:shadow-xl hover:border-[#2B7336]/45 transition-all duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B7336]"
              >
                {/* Dominant Cover Artwork */}
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#0E3B20]/5">
                  <img
                    src={cover.image}
                    alt={cover.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle bottom scrim for depth */}
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/20 to-transparent pointer-events-none" />
                  {/* High-contrast OPEN FOR MORE ↗ cue near bottom of cover image */}
                  <div className="absolute inset-x-0 bottom-3.5 px-4 flex items-center justify-start pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0E3B20]/90 group-hover:bg-[#2B7336] border border-white/25 text-white text-xs font-bold tracking-[0.14em] uppercase shadow-md backdrop-blur-xs transition-colors duration-200">
                      <span>OPEN FOR MORE</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </span>
                  </div>
                </div>

                {/* Clean Category Title Strip */}
                <div className="px-5 py-4 bg-white border-t border-[#2B7336]/12 flex items-center justify-between gap-3">
                  <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-[#0E3B20] group-hover:text-[#2B7336] transition-colors uppercase truncate">
                    {group.title}
                  </h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-5 h-5 text-[#2B7336] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dedicated Full-Screen Category Gallery Overlay */}
      {activeCategoryGroup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCategoryGroup.title} gallery`}
          className="fixed inset-0 z-50 bg-[#F6FBF2] flex flex-col"
        >
          {/* Sticky Gallery Header */}
          <div className="shrink-0 bg-white/95 backdrop-blur-md border-b border-[#2B7336]/15">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
              <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#0E3B20] uppercase truncate">
                {activeCategoryGroup.title}
              </h3>

              <button
                type="button"
                onClick={handleCloseGallery}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0E3B20] hover:bg-[#2B7336] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
                aria-label="Close gallery and return to categories"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Scrollable Responsive Artwork Grid */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <div
                className={
                  activeCategoryGroup.aspect === '16:9'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5'
                    : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5'
                }
              >
                {activeCategoryArtworks.map((item) => {
                  const isLandscape = activeCategoryGroup.aspect === '16:9';

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLightboxArtworkId(item.id)}
                      aria-label={`Preview ${item.alt}`}
                      className="group relative w-full text-left rounded-xl overflow-hidden bg-white border border-[#2B7336]/18 shadow-xs hover:shadow-lg hover:border-[#2B7336]/45 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B7336]"
                    >
                      <div
                        className={
                          isLandscape
                            ? 'relative aspect-video w-full overflow-hidden bg-[#0E3B20]/5'
                            : 'relative aspect-[4/5] w-full overflow-hidden bg-[#F3F8EE]'
                        }
                      >
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          className={
                            isLandscape
                              ? 'w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
                              : 'w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.015]'
                          }
                          referrerPolicy="no-referrer"
                        />

                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 pointer-events-none" />
                        <span className="absolute bottom-2.5 right-2.5 p-2 rounded-lg bg-[#0E3B20]/85 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm pointer-events-none">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-Size Artwork Lightbox */}
      {activeLightboxItem && activeCategoryGroup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-size artwork preview"
          className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6"
          onClick={handleCloseLightbox}
        >
          <div
            className="w-full max-w-5xl flex items-center justify-between text-white mb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide">
              <span className="uppercase font-heading tracking-wider">
                {activeCategoryGroup.title}
              </span>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="text-white/75 tabular-nums text-xs">
                {activeLightboxIndex + 1} / {activeCategoryArtworks.length}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCloseLightbox}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close image preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative w-full max-w-5xl flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {activeCategoryArtworks.length > 1 && (
              <button
                type="button"
                onClick={() => handleNavigateLightbox('prev')}
                className="absolute left-1 sm:-left-3 z-10 p-2.5 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/15 transition-colors cursor-pointer"
                aria-label="Previous artwork"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.alt}
              className="max-h-[82vh] max-w-full w-auto h-auto object-contain rounded-lg shadow-2xl select-none"
              referrerPolicy="no-referrer"
            />

            {activeCategoryArtworks.length > 1 && (
              <button
                type="button"
                onClick={() => handleNavigateLightbox('next')}
                className="absolute right-1 sm:-right-3 z-10 p-2.5 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/15 transition-colors cursor-pointer"
                aria-label="Next artwork"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
