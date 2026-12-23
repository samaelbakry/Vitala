import { useAppDispatch } from "@/app/store";
import { Button } from "@/components/ui/button";
import { toggleSidebar } from "@/components/ui/uiSlice";
import { AnimatePresence, m } from "framer-motion";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

export default function SibebarButton({
  sidebarOpen,
}: {
  sidebarOpen: boolean;
}) {
  const dispatch = useAppDispatch();
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => dispatch(toggleSidebar())}
        aria-label="Toggle sidebar"
        className="hidden h-9 w-9 rounded-full border border-black/5 bg-white/60 text-muted-foreground shadow-2xs backdrop-blur-md transition-colors hover:bg-white/90 hover:text-foreground dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:hover:text-white md:inline-flex"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={sidebarOpen ? "close" : "open"}
            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
            transition={{ duration: 0.18 }}
            className="flex"
          >
            {sidebarOpen ? (
              <PanelLeftClose size={18} strokeWidth={1.7} />
            ) : (
              <PanelLeftOpen size={18} strokeWidth={1.7} />
            )}
          </m.span>
        </AnimatePresence>
      </Button>
      <div className="hidden h-4 w-px bg-black/10 dark:bg-white/15 sm:block" />

      <span className="hidden text-[12px] font-medium tracking-[-0.01em] text-muted-foreground sm:inline-block">
        Healthcare Management
      </span>
    </>
  );
}
