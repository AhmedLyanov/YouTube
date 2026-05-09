"use client";

import { useState } from "react";

import {
  HomeFilledIcon,
  HomeIcon,
  ShortsIcon,
  SubscriptionsIcon,
  HistoryIcon
} from "@/src/shared/icons/ui/sidebar-icons";

import { NavItem } from "./ui/nav-item";

export const Sidebar = () => {
  const [activeItem, setActiveItem] = useState("home");

  return (
    <aside className="w-64 h-screen bg-white">
      <div className="p-3 border-b border-gray-300">
        <NavItem
          label="Home"
          icon={<HomeIcon className="w-6 h-6" />}
          iconFilled={<HomeFilledIcon className="w-6 h-6" />}
          activeKey="home"
          currentActive={activeItem}
          onClick={setActiveItem}
        />

        <NavItem
          label="Shorts"
          icon={<ShortsIcon className="w-6 h-6" />}
          iconFilled={<ShortsIcon className="w-6 h-6" />}
          activeKey="shorts"
          currentActive={activeItem}
          onClick={setActiveItem}
        />

        <NavItem
          label="Subscriptions"
          icon={<SubscriptionsIcon className="w-6 h-6" />}
          iconFilled={<SubscriptionsIcon className="w-6 h-6" />}
          activeKey="subscriptions"
          currentActive={activeItem}
          onClick={setActiveItem}
        />
      </div>

      <div className="p-3 border-b border-gray-300">
        <NavItem
          label="Library"
          icon={<SubscriptionsIcon className="w-6 h-6" />}
          iconFilled={<SubscriptionsIcon className="w-6 h-6" />}
          activeKey="library"
          currentActive={activeItem}
          onClick={setActiveItem}
        />

        <NavItem
          label="History"
          icon={<HistoryIcon className="w-6 h-6" />}
          iconFilled={<HistoryIcon className="w-6 h-6" />}
          activeKey="history"
          currentActive={activeItem}
          onClick={setActiveItem}
        />
      
      </div>
    </aside>
  );
};