"use client";

import { ShieldAlert, Wind } from "lucide-react";
import { useRouter } from "next/navigation";
import { memo, useState } from "react";
import { useWindowSize } from "usehooks-ts";
import { CrisisModal } from "@/components/crisis-modal";
import { SidebarToggle } from "@/components/sidebar-toggle";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "./icons";
import { useSidebar } from "./ui/sidebar";
import { VisibilitySelector, type VisibilityType } from "./visibility-selector";

function PureChatHeader({
  chatId,
  selectedVisibilityType,
  isReadonly,
}: {
  chatId: string;
  selectedVisibilityType: VisibilityType;
  isReadonly: boolean;
}) {
  const router = useRouter();
  const { open } = useSidebar();
  const { width: windowWidth } = useWindowSize();
  const [isCrisisModalOpen, setIsCrisisModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-10 flex items-center gap-2 border-b border-border/40 bg-background/80 px-2 py-1.5 backdrop-blur-md md:px-3">
        <SidebarToggle />

        {(!open || windowWidth < 768) && (
          <Button
            className="order-2 ml-auto h-8 px-2 md:order-1 md:ml-0 md:h-fit md:px-2"
            onClick={() => {
              router.push("/");
              router.refresh();
            }}
            variant="outline"
          >
            <PlusIcon />
            <span className="md:sr-only">New Chat</span>
          </Button>
        )}

        {!isReadonly && (
          <VisibilitySelector
            chatId={chatId}
            className="order-1 md:order-2"
            selectedVisibilityType={selectedVisibilityType}
          />
        )}

        {/* Emergency Help Button */}
        <div className="order-3 ml-auto flex items-center gap-2">
          <Button
            className="h-8 gap-1.5 bg-rose-600 font-semibold text-white text-xs shadow-sm hover:bg-rose-700 dark:bg-rose-600 dark:hover:bg-rose-700"
            onClick={() => setIsCrisisModalOpen(true)}
            size="sm"
          >
            <ShieldAlert className="size-3.5 animate-pulse" />
            <span className="hidden sm:inline">Emergency</span> Help
          </Button>
        </div>
      </header>

      {/* Global Crisis Resources Modal */}
      <CrisisModal
        isOpen={isCrisisModalOpen}
        onOpenChange={setIsCrisisModalOpen}
      />
    </>
  );
}

export const ChatHeader = memo(PureChatHeader, (prevProps, nextProps) => {
  return (
    prevProps.chatId === nextProps.chatId &&
    prevProps.selectedVisibilityType === nextProps.selectedVisibilityType &&
    prevProps.isReadonly === nextProps.isReadonly
  );
});
