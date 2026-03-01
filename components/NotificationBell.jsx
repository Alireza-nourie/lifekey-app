
        import React from "react";
import { Button, Badge, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { BellIcon } from "@heroicons/react/24/outline";
        export default function NotificationBell({ n }) {
  const notifications = [
  { title: "New login from Chrome", time: "2m ago" },
  { title: "Key rotated successfully", time: "1h ago" },
  ];
  const unreadCount = notifications.length;
        return (
            <Dropdown>
    <DropdownTrigger>
    <Badge content={unreadCount} color="danger" isInvisible={unreadCount === 0} placement="top-right">
    <Button isIconOnly variant="light" className="rounded-xl text-[var(--color-text)] hover:bg-[var(--color-primary)]/10">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </Badge>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{
    base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[260px]",
    item: "text-[var(--color-text)] text-sm data-[hover=true]:bg-[var(--color-primary)]/10"
    }}>
    {notifications.length === 0 ? (
    <DropdownItem key="empty" className="text-[var(--color-text)]/70">You're all caught up</DropdownItem>
    ) : (
    notifications.map((n, idx) => (
    <DropdownItem key={`n-${idx}`}>
    <div className="flex flex-col">
    <span className="text-[var(--color-text)] text-sm font-medium">{n.title}</span>
    <span className="text-[var(--color-text)]/70 text-xs">{n.time}</span>
    </div>
    </DropdownItem>
    ))
    )}
    <DropdownItem key="view-all" className="text-[var(--color-primary)]">View all</DropdownItem>
    </DropdownMenu>
    </Dropdown>
        );
        }
