import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { cn } from "@/lib/utils";

export type PillItem = {
  id: string;
  label: string;
};

/**
 * Single-line horizontally draggable (mouse) and swipeable (touch) pill tablist
 * that stays strictly within narrow mobile, tablet, and desktop containers.
 */
export function ServicePillBar({
  items,
  activeId,
  onSelect,
  ariaLabel,
  className,
}: {
  items: PillItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel: string;
  className?: string;
}) {
  const [dragging, setDragging] = useState(false);
  const [overflowEdges, setOverflowEdges] = useState({ left: false, right: false });
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const dragState = useRef<{
    pointerId: number | null;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({ pointerId: null, startX: 0, startScrollLeft: 0, moved: false });

  const updateEdges = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const left = el.scrollLeft > 2;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
    setOverflowEdges((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right },
    );
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && listRef.current) {
      observer = new ResizeObserver(updateEdges);
      observer.observe(listRef.current);
    }
    return () => {
      window.removeEventListener("resize", updateEdges);
      observer?.disconnect();
    };
  }, [updateEdges, items.length]);

  function selectTab(id: string, focusTab = false) {
    onSelect(id);
    const el = tabRefs.current[id];
    if (focusTab) el?.focus();
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }

  function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIdx =
      e.key === "ArrowRight" ? (idx + 1) % items.length : (idx - 1 + items.length) % items.length;
    const nextItem = items[nextIdx];
    if (nextItem) selectTab(nextItem.id, true);
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || e.button !== 0 || !listRef.current) return;
    dragState.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startScrollLeft: listRef.current.scrollLeft,
      moved: false,
    };
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const state = dragState.current;
    if (state.pointerId !== e.pointerId || !listRef.current) return;
    const dx = e.clientX - state.startX;
    if (!state.moved && Math.abs(dx) > 6) {
      state.moved = true;
      setDragging(true);
    }
    if (state.moved) {
      listRef.current.scrollLeft = state.startScrollLeft - dx;
    }
  }

  function endDrag() {
    dragState.current.pointerId = null;
    if (dragState.current.moved) {
      window.setTimeout(() => {
        dragState.current.moved = false;
        setDragging(false);
      }, 0);
    } else {
      setDragging(false);
    }
  }

  const maskImage =
    overflowEdges.left && overflowEdges.right
      ? "linear-gradient(to right, transparent 0%, black 1.5rem, black calc(100% - 1.5rem), transparent 100%)"
      : overflowEdges.right
        ? "linear-gradient(to right, black 0%, black calc(100% - 1.75rem), transparent 100%)"
        : overflowEdges.left
          ? "linear-gradient(to right, transparent 0%, black 1.75rem, black 100%)"
          : undefined;

  return (
    <div
      className={cn(
        "relative w-full min-w-0 overflow-hidden rounded-full border border-border/80 bg-secondary/75 p-1",
        className,
      )}
    >
      <div
        ref={listRef}
        role="tablist"
        aria-label={ariaLabel}
        onScroll={updateEdges}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        style={maskImage ? { maskImage, WebkitMaskImage: maskImage } : undefined}
        className={cn(
          "flex w-full min-w-0 flex-nowrap snap-x items-center gap-1.5 overflow-x-auto rounded-full select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
      >
        {items.map((item, idx) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => {
                if (dragState.current.moved) return;
                selectTab(item.id);
              }}
              onKeyDown={(e) => onTabKeyDown(e, idx)}
              className={cn(
                "min-h-8 shrink-0 snap-start rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-offset-[-2px] sm:min-h-9 sm:px-3.5",
                isSelected
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-ink/85 hover:bg-background/70 hover:text-primary",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
