import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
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
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const dragState = useRef<{
    pointerId: number | null;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({ pointerId: null, startX: 0, startScrollLeft: 0, moved: false });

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

  return (
    <div className={cn("relative w-full min-w-0", className)}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={ariaLabel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        className={cn(
          "flex w-full min-w-0 flex-nowrap snap-x items-center gap-1.5 overflow-x-auto rounded-full border border-border/80 bg-secondary/75 p-1 pr-6 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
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
                "min-h-8 shrink-0 snap-start rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 sm:min-h-9 sm:px-3.5",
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
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-1 right-1 w-8 rounded-r-full bg-linear-to-l from-secondary/95 to-transparent"
      />
    </div>
  );
}
