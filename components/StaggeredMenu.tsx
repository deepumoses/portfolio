/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export interface StaggeredMenuItem {
  label: string;
  ariaLabel?: string;
  link: string;
  onClick?: () => void;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  position?: 'left' | 'right';
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logoText?: string;
  onLogoClick?: () => void;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  accentColor?: string;
  changeMenuColorOnOpen?: boolean;
  isFixed?: boolean;
  closeOnClickAway?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  position = 'right',
  colors = ['#EFEFEF', '#000000'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className = '',
  logoText = 'Deepak Moses',
  onLogoClick,
  menuButtonColor = '#000000',
  openMenuButtonColor = '#000000',
  accentColor = '#5E5E5E',
  changeMenuColorOnOpen = true,
  isFixed = true,
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose,
}) => {
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);

  const panelRef = useRef<HTMLElement | null>(null);
  const preLayersRef = useRef<HTMLDivElement | null>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);
  const scrimRef = useRef<HTMLDivElement | null>(null);

  const plusHRef = useRef<HTMLSpanElement | null>(null);
  const plusVRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);

  const textInnerRef = useRef<HTMLSpanElement | null>(null);
  const [textLines, setTextLines] = useState<string[]>(['Menu', 'Close']);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Timeline | null>(null);
  const textCycleAnimRef = useRef<gsap.core.Tween | null>(null);
  const colorTweenRef = useRef<gsap.core.Tween | null>(null);
  const scrimTweenRef = useRef<gsap.core.Tween | null>(null);

  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const busyRef = useRef(false);
  const itemEntranceTweenRef = useRef<gsap.core.Tween | null>(null);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      const plusH = plusHRef.current;
      const plusV = plusVRef.current;
      const icon = iconRef.current;
      const textInner = textInnerRef.current;
      const scrim = scrimRef.current;

      if (!panel || !plusH || !plusV || !icon || !textInner) return;

      let preLayers: HTMLElement[] = [];
      if (preContainer) {
        preLayers = Array.from(preContainer.querySelectorAll('.sm-prelayer')) as HTMLElement[];
      }
      preLayerElsRef.current = preLayers;

      const offscreen = position === 'left' ? -100 : 100;
      gsap.set([panel, ...preLayers], { xPercent: offscreen });
      if (scrim) gsap.set(scrim, { opacity: 0, pointerEvents: 'none' });

      gsap.set(plusH, { transformOrigin: '50% 50%', rotate: 0 });
      gsap.set(plusV, { transformOrigin: '50% 50%', rotate: 90 });
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
      gsap.set(textInner, { yPercent: 0 });

      if (toggleBtnRef.current) {
        gsap.set(toggleBtnRef.current, { color: menuButtonColor });
      }
    });
    return () => ctx.revert();
  }, [menuButtonColor, position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }
    itemEntranceTweenRef.current?.kill();

    const reduced = prefersReducedMotion();
    const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel')) as HTMLElement[];
    const numberEls = Array.from(panel.querySelectorAll('.sm-panel-itemNum')) as HTMLElement[];
    const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];

    const layerStates = layers.map((el) => ({
      el,
      start: Number(gsap.getProperty(el, 'xPercent')),
    }));
    const panelStart = Number(gsap.getProperty(panel, 'xPercent'));

    if (itemEls.length) {
      gsap.set(itemEls, { yPercent: reduced ? 0 : 140, rotate: reduced ? 0 : 10 });
    }
    if (numberEls.length) {
      gsap.set(numberEls, { opacity: reduced ? 1 : 0 });
    }
    if (socialTitle) {
      gsap.set(socialTitle, { opacity: reduced ? 1 : 0 });
    }
    if (socialLinks.length) {
      gsap.set(socialLinks, { y: reduced ? 0 : 25, opacity: reduced ? 1 : 0 });
    }

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(
        ls.el,
        { xPercent: ls.start },
        {
          xPercent: 0,
          duration: reduced ? 0.01 : 0.5,
          ease: 'power4.out',
        },
        reduced ? 0 : i * 0.07
      );
    });

    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
    const panelInsertTime = reduced ? 0 : lastTime + (layerStates.length ? 0.08 : 0);
    const panelDuration = reduced ? 0.01 : 0.65;

    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: 'power4.out' },
      panelInsertTime
    );

    if (itemEls.length) {
      const itemsStart = reduced ? 0 : panelInsertTime + panelDuration * 0.15;
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: reduced ? 0.01 : 0.95,
          ease: 'power4.out',
          stagger: { each: reduced ? 0 : 0.09, from: 'start' },
        },
        itemsStart
      );

      if (numberEls.length) {
        tl.to(
          numberEls,
          {
            duration: reduced ? 0.01 : 0.55,
            ease: 'power2.out',
            opacity: 1,
            stagger: { each: reduced ? 0 : 0.08, from: 'start' },
          },
          reduced ? 0 : itemsStart + 0.12
        );
      }
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = reduced ? 0 : panelInsertTime + panelDuration * 0.4;
      if (socialTitle) {
        tl.to(
          socialTitle,
          { opacity: 1, duration: reduced ? 0.01 : 0.5, ease: 'power2.out' },
          socialsStart
        );
      }
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: reduced ? 0.01 : 0.55,
            ease: 'power3.out',
            stagger: { each: reduced ? 0 : 0.08, from: 'start' },
            onComplete: () => {
              gsap.set(socialLinks, { clearProps: 'opacity,transform' });
            },
          },
          reduced ? 0 : socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, []);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const reduced = prefersReducedMotion();

    if (scrimRef.current) {
      scrimTweenRef.current?.kill();
      gsap.set(scrimRef.current, { pointerEvents: 'auto' });
      scrimTweenRef.current = gsap.to(scrimRef.current, {
        opacity: 1,
        duration: reduced ? 0.01 : 0.35,
        ease: 'power2.out',
      });
    }

    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback('onComplete', () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    itemEntranceTweenRef.current?.kill();

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const reduced = prefersReducedMotion();

    if (scrimRef.current) {
      scrimTweenRef.current?.kill();
      scrimTweenRef.current = gsap.to(scrimRef.current, {
        opacity: 0,
        duration: reduced ? 0.01 : 0.25,
        ease: 'power2.in',
        onComplete: () => {
          if (scrimRef.current) {
            gsap.set(scrimRef.current, { pointerEvents: 'none' });
          }
        },
      });
    }

    const all: HTMLElement[] = [...layers, panel];
    closeTweenRef.current?.kill();
    const offscreen = position === 'left' ? -100 : 100;

    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: reduced ? 0.01 : 0.32,
      ease: 'power3.in',
      overwrite: 'auto',
      onComplete: () => {
        const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel')) as HTMLElement[];
        if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
        const numberEls = Array.from(panel.querySelectorAll('.sm-panel-itemNum')) as HTMLElement[];
        if (numberEls.length) gsap.set(numberEls, { opacity: 0 });
        const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
        const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];
        if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });
        busyRef.current = false;
      },
    });
  }, [position]);

  const animateIcon = useCallback((opening: boolean) => {
    const icon = iconRef.current;
    const h = plusHRef.current;
    const v = plusVRef.current;
    if (!icon || !h || !v) return;

    const reduced = prefersReducedMotion();
    spinTweenRef.current?.kill();

    if (opening) {
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .to(h, { rotate: 45, duration: reduced ? 0.01 : 0.5 }, 0)
        .to(v, { rotate: -45, duration: reduced ? 0.01 : 0.5 }, 0);
    } else {
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power3.inOut' } })
        .to(h, { rotate: 0, duration: reduced ? 0.01 : 0.35 }, 0)
        .to(v, { rotate: 90, duration: reduced ? 0.01 : 0.35 }, 0)
        .to(icon, { rotate: 0, duration: 0.001 }, 0);
    }
  }, []);

  const animateColor = useCallback(
    (opening: boolean) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen) {
        const targetColor = opening ? openMenuButtonColor : menuButtonColor;
        colorTweenRef.current = gsap.to(btn, {
          color: targetColor,
          delay: 0.18,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        gsap.set(btn, { color: menuButtonColor });
      }
    },
    [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]
  );

  const animateText = useCallback((opening: boolean) => {
    const inner = textInnerRef.current;
    if (!inner) return;

    const reduced = prefersReducedMotion();
    textCycleAnimRef.current?.kill();

    const currentLabel = opening ? 'Menu' : 'Close';
    const targetLabel = opening ? 'Close' : 'Menu';
    const cycles = reduced ? 1 : 3;

    const seq: string[] = [currentLabel];
    let last = currentLabel;
    for (let i = 0; i < cycles; i++) {
      last = last === 'Menu' ? 'Close' : 'Menu';
      seq.push(last);
    }
    if (last !== targetLabel) seq.push(targetLabel);
    seq.push(targetLabel);

    setTextLines(seq);
    gsap.set(inner, { yPercent: 0 });

    const lineCount = seq.length;
    const finalShift = ((lineCount - 1) / lineCount) * 100;

    textCycleAnimRef.current = gsap.to(inner, {
      yPercent: -finalShift,
      duration: reduced ? 0.01 : 0.5 + lineCount * 0.07,
      ease: 'power4.out',
    });
  }, []);

  const closeMenu = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    onMenuClose?.();
    playClose();
    animateIcon(false);
    animateColor(false);
    animateText(false);
  }, [playClose, animateIcon, animateColor, animateText, onMenuClose]);

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);

    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }

    animateIcon(target);
    animateColor(target);
    animateText(target);
  }, [playOpen, playClose, animateIcon, animateColor, animateText, onMenuOpen, onMenuClose]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (!closeOnClickAway) return;
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open, closeOnClickAway, closeMenu]);

  // Keep up to 2 distinct prelayers matching React Bits behavior
  const prelayerColors = (() => {
    const raw = colors && colors.length ? colors.slice(0, 4) : ['#EFEFEF', '#000000'];
    const arr = [...raw];
    if (arr.length >= 3) {
      const mid = Math.floor(arr.length / 2);
      arr.splice(mid, 1);
    }
    return arr;
  })();

  const sideClass = position === 'left' ? 'left-0' : 'right-0';

  return (
    <div
      className={`sm-scope ${isFixed ? 'fixed inset-0 z-40 pointer-events-none' : 'relative w-full h-full'} ${className}`}
      style={{ ['--sm-accent' as string]: accentColor }}
      data-position={position}
      data-open={open || undefined}
    >
      {/* Dimmed Backdrop Scrim for Click-Away & Visual Focus */}
      <div
        ref={scrimRef}
        aria-hidden="true"
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] opacity-0 pointer-events-none"
      />

      {/* Top Navigation Header Bar */}
      <header
        className={`${
          isFixed ? 'fixed top-0 left-0 right-0' : 'absolute top-0 left-0 right-0'
        } z-50 h-16 transition-colors duration-200 ${
          open
            ? 'bg-transparent border-b border-transparent pointer-events-none'
            : 'bg-white/95 backdrop-blur-sm border-b border-[#EFEFEF] pointer-events-auto'
        }`}
      >
        <div className="w-full h-full px-4 md:px-8 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              if (open) closeMenu();
              if (onLogoClick) {
                onLogoClick();
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className={`font-display text-[20px] leading-[28px] text-black whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-[4px] transition-opacity duration-200 ${
              open ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
            }`}
          >
            {logoText}
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={toggleMenu}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="staggered-menu-panel"
            className="pointer-events-auto inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2 rounded-full bg-[#EFEFEF] hover:bg-[#E2E2E2] active:bg-[#E2E2E2] text-[16px] font-medium text-black leading-[20px] select-none cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <span
              className="relative inline-block h-[1.15em] overflow-hidden whitespace-nowrap"
              aria-hidden="true"
            >
              <span ref={textInnerRef} className="flex flex-col leading-[1.15em]">
                {textLines.map((line, idx) => (
                  <span key={`${line}-${idx}`} className="block h-[1.15em] leading-[1.15em]">
                    {line}
                  </span>
                ))}
              </span>
            </span>

            <span
              ref={iconRef}
              className="relative w-[14px] h-[14px] shrink-0 inline-flex items-center justify-center will-change-transform"
              aria-hidden="true"
            >
              <span
                ref={plusHRef}
                className="absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] -translate-x-1/2 -translate-y-1/2 will-change-transform"
              />
              <span
                ref={plusVRef}
                className="absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] -translate-x-1/2 -translate-y-1/2 will-change-transform"
              />
            </span>
          </button>
        </div>
      </header>

      {/* Staggered Color Prelayers */}
      <div
        ref={preLayersRef}
        aria-hidden="true"
        className={`fixed top-0 bottom-0 ${sideClass} z-[44] w-full sm:w-[clamp(320px,38vw,460px)] pointer-events-none overflow-hidden`}
      >
        {prelayerColors.map((color, idx) => (
          <div
            key={`${color}-${idx}`}
            className="sm-prelayer absolute inset-0 w-full h-full will-change-transform"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      {/* Main Editorial Menu Drawer */}
      <aside
        id="staggered-menu-panel"
        ref={panelRef}
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`fixed top-0 bottom-0 ${sideClass} z-[45] w-full sm:w-[clamp(320px,38vw,460px)] bg-white border-l border-[#EFEFEF] flex flex-col overflow-y-auto pt-24 pb-10 px-6 md:px-8 will-change-transform ${
          open ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="flex-1 flex flex-col justify-between gap-10">
          <nav aria-label="Primary sections">
            <ul className="list-none m-0 p-0 flex flex-col gap-3">
              {items.map((item, idx) => {
                const indexLabel = String(idx + 1).padStart(2, '0');
                return (
                  <li
                    key={`${item.label}-${idx}`}
                    className="relative overflow-hidden leading-none py-1"
                  >
                    <a
                      href={item.link}
                      aria-label={item.ariaLabel || item.label}
                      tabIndex={open ? 0 : -1}
                      onClick={(e) => {
                        if (item.onClick) {
                          e.preventDefault();
                          closeMenu();
                          item.onClick();
                        } else {
                          closeMenu();
                        }
                      }}
                      className="sm-panel-item group relative inline-flex items-start gap-2.5 text-black hover:text-[var(--sm-accent)] transition-colors duration-150 focus:outline-none focus-visible:text-[var(--sm-accent)]"
                    >
                      <span className="sm-panel-itemLabel font-display inline-block text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.15] will-change-transform origin-bottom-left">
                        {item.label}
                      </span>
                      {displayItemNumbering && (
                        <span
                          aria-hidden="true"
                          className="sm-panel-itemNum text-[13px] font-medium leading-none tabular-nums text-[var(--sm-accent)] mt-1.5 opacity-0 select-none"
                        >
                          {indexLabel}
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {displaySocials && socialItems.length > 0 && (
            <div className="pt-8 border-t border-[#EFEFEF] flex flex-col gap-3">
              <h3 className="sm-socials-title text-[12px] font-medium uppercase tracking-[0.08em] text-[#5E5E5E] m-0">
                Socials
              </h3>
              <ul className="group/socials list-none m-0 p-0 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {socialItems.map((social, idx) => {
                  const isExternal = social.link.startsWith('http');
                  return (
                    <li key={`${social.label}-${idx}`}>
                      <a
                        href={social.link}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        tabIndex={open ? 0 : -1}
                        className="sm-socials-link inline-block text-[16px] font-medium text-black transition-all duration-200 group-hover/socials:opacity-35 hover:!opacity-100 hover:text-black focus-visible:!opacity-100 focus:outline-none"
                      >
                        {social.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default StaggeredMenu;
