"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Search,
  Bell,
  User,
  type LucideIcon,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useNotificationStore } from "@/stores/notification-store";
import { useTranslation } from "@/i18n/use-translation";

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  href: string;
  /** Optical size override so compact glyphs match neighboring tab icons */
  iconSize?: number;
}

const LIQUID_SPRING = {
  type: "spring" as const,
  stiffness: 440,
  damping: 30,
  mass: 0.72,
};

const emptySubscribe = () => () => {};

/**
 * Floating Apple iPhone iOS 26 Liquid Glass bottom tab bar with a translucent
 * refracting capsule, fluid horizontal lens scrubbing, and unread alerts badge.
 */
export function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const rawNotificationCount = useNotificationStore((s) => s.getUnreadCount());
  const notificationCount = mounted ? rawNotificationCount : 0;
  const { t } = useTranslation();

  const navItems: NavItem[] = useMemo(
    () => [
      { id: "home", label: t("common.home"), icon: Home, href: "/" },
      {
        id: "search",
        label: t("common.search"),
        icon: Search,
        href: "/search",
        iconSize: 22,
      },
      { id: "notifications", label: "Alerts", icon: Bell, href: "/notifications" },
      { id: "profile", label: t("common.profile"), icon: User, href: "/profile" },
    ],
    [t]
  );

  const activeTab = useMemo(() => {
    if (pathname === "/") return "home";
    const match = navItems.find(
      (item) => item.href !== "/" && pathname.startsWith(item.href)
    );
    return match?.id ?? "home";
  }, [pathname, navItems]);

  const capsuleRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    dragging: boolean;
  }>({ pointerId: null, startX: 0, startY: 0, dragging: false });
  const suppressClickRef = useRef(false);

  const [scrubTabId, setScrubTabId] = useState<string | null>(null);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const displayedActiveTab = scrubTabId ?? activeTab;

  const getTabAtClientX = useCallback(
    (clientX: number): NavItem | null => {
      const el = capsuleRef.current;
      if (!el || navItems.length === 0) return null;
      const rect = el.getBoundingClientRect();
      const innerWidth = Math.max(rect.width - 10, 1);
      const relativeX = Math.min(Math.max(clientX - (rect.left + 5), 0), innerWidth - 1);
      const index = Math.min(
        navItems.length - 1,
        Math.max(0, Math.floor((relativeX / innerWidth) * navItems.length))
      );
      return navItems[index] ?? null;
    },
    [navItems]
  );

  const handleTabPress = useCallback(
    (id: string) => {
      if (suppressClickRef.current) return;
      const item = navItems.find((n) => n.id === id);
      if (item) router.push(item.href);
    },
    [router, navItems]
  );

  const handlePointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      dragging: false,
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const state = dragStateRef.current;
      if (state.pointerId !== e.pointerId) return;

      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;

      if (!state.dragging) {
        if (Math.hypot(dx, dy) < 9 || Math.abs(dy) > Math.abs(dx)) return;
        state.dragging = true;
        setIsScrubbing(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Pointer capture may fail if pointer already lifted
        }
      }

      const hovered = getTabAtClientX(e.clientX);
      if (hovered) setScrubTabId(hovered.id);
    },
    [getTabAtClientX]
  );

  const finishScrub = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>, shouldNavigate: boolean) => {
      const state = dragStateRef.current;
      if (state.pointerId !== e.pointerId) return;

      const wasDragging = state.dragging;
      dragStateRef.current = {
        pointerId: null,
        startX: 0,
        startY: 0,
        dragging: false,
      };
      setIsScrubbing(false);
      setScrubTabId(null);

      if (wasDragging) {
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Ignore release failures
        }
        suppressClickRef.current = true;
        requestAnimationFrame(() => {
          suppressClickRef.current = false;
        });

        if (shouldNavigate) {
          const target = getTabAtClientX(e.clientX);
          if (target) router.push(target.href);
        }
      }
    },
    [getTabAtClientX, router]
  );

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-50 md:hidden",
        "pb-[env(safe-area-inset-bottom,0px)]"
      )}
    >
      {/* Subtle bottom edge readability veil that keeps vibrant glass bleed-through */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--g1-bg)]/45 via-[var(--g1-bg)]/10 to-transparent"
      />

      <div className="pointer-events-auto relative mx-auto max-w-[388px] px-4 pb-2.5 pt-1">
        {/* Unified iOS 26 Liquid Glass Capsule */}
        <div
          ref={capsuleRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => finishScrub(e, true)}
          onPointerCancel={(e) => finishScrub(e, false)}
          className={cn(
            "ios-liquid-glass relative flex h-[62px] items-center",
            "rounded-full p-[5px] touch-pan-y select-none"
          )}
        >
          {navItems.map((item) => (
            <NavButton
              key={item.id}
              item={item}
              isActive={displayedActiveTab === item.id}
              isScrubbing={isScrubbing && displayedActiveTab === item.id}
              onPress={handleTabPress}
              badge={item.id === "notifications" ? notificationCount : undefined}
            />
          ))}
        </div>
      </div>
    </nav>
  );
}

interface NavButtonProps {
  item: NavItem;
  isActive: boolean;
  isScrubbing: boolean;
  onPress: (id: string) => void;
  badge?: number;
}

function NavButton({
  item,
  isActive,
  isScrubbing,
  onPress,
  badge,
}: NavButtonProps) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={() => onPress(item.id)}
      aria-label={`${item.label}${badge && badge > 0 ? `, ${badge} items` : ""}`}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative flex h-full flex-1 min-w-0 flex-col items-center justify-center",
        "rounded-full px-1 transition-transform duration-150 active:scale-[0.94]",
        "focus-visible:outline-2 focus-visible:outline-[#c8a97e]"
      )}
    >
      {/* Active refracting liquid droplet lens */}
      <AnimatePresence initial={false}>
        {isActive && (
          <motion.div
            layoutId="ios-liquid-lens"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.84 }}
            animate={{
              opacity: 1,
              scale: isScrubbing ? 1.07 : 1,
            }}
            exit={{ opacity: 0, scale: 0.84 }}
            transition={LIQUID_SPRING}
            className="ios-liquid-lens pointer-events-none absolute inset-0 z-[2] rounded-full"
          />
        )}
      </AnimatePresence>

      {/* Icon + Badge */}
      <motion.div
        animate={{
          scale: isScrubbing ? 1.12 : isActive ? 1.04 : 1,
          y: isActive ? -0.5 : 0,
        }}
        transition={LIQUID_SPRING}
        className="relative z-10 flex h-[22px] items-center justify-center"
      >
        <Icon
          size={item.iconSize ?? 20}
          strokeWidth={isActive ? 2.25 : 1.8}
          className={cn(
            "transition-colors duration-200",
            isActive
              ? "text-[var(--g1-nav-ink-active)]"
              : "text-[var(--g1-nav-ink)]"
          )}
        />

        {badge !== undefined && badge > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={LIQUID_SPRING}
            className={cn(
              "absolute -right-2.5 -top-1 flex h-4 min-w-4 items-center justify-center",
              "rounded-full bg-[#c8a97e] px-1 text-[9px] font-bold tabular-nums text-[#09090b]",
              "shadow-[0_1px_4px_rgba(0,0,0,0.35),inset_0_1px_0.5px_rgba(255,255,255,0.45)]"
            )}
          >
            {badge > 99 ? "99+" : badge}
          </motion.span>
        )}
      </motion.div>

      {/* Label */}
      <span
        className={cn(
          "relative z-10 mt-0.5 max-w-full truncate px-1 text-[10px] leading-none tracking-[-0.01em] transition-colors duration-200",
          isActive
            ? "font-semibold text-[var(--g1-nav-ink-active)]"
            : "font-medium text-[var(--g1-nav-ink)]"
        )}
      >
        {item.label}
      </span>
    </button>
  );
}
