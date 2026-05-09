"use client";

import { useState } from "react";

import Typography from "@/src/shared/ui/typography";
import Button from "@/src/shared/ui/button";

import {
  HomeFilledIcon,
  HomeIcon,
  ShortsIcon,
  UserCircleIcon,
  SubscriptionsIcon,
  HistoryIcon,
} from "@/src/shared/icons/ui/sidebar-icons";

import { NavItem } from "./ui/nav-item";

const sectionClass =
  "p-3 border-b border-gray-300";

const mainNavigation = [
  {
    key: "home",
    label: "Home",
    icon: HomeIcon,
    filledIcon: HomeFilledIcon,
  },
  {
    key: "shorts",
    label: "Shorts",
    icon: ShortsIcon,
  },
  {
    key: "subscriptions",
    label: "Subscriptions",
    icon: SubscriptionsIcon,
  },
];

const libraryNavigation = [
  {
    key: "library",
    label: "Library",
    icon: SubscriptionsIcon,
  },
  {
    key: "history",
    label: "History",
    icon: HistoryIcon,
  },
];

const exploreNavigation = [
  {
    key: "trending",
    label: "Trending",
    icon: ShortsIcon,
  },
  {
    key: "music",
    label: "Music",
    icon: SubscriptionsIcon,
  },
  {
    key: "gaming",
    label: "Gaming",
    icon: HomeIcon,
  },
  {
    key: "news",
    label: "News",
    icon: HistoryIcon,
  },
  {
    key: "sports",
    label: "Sports",
    icon: HomeIcon,
  },
  {
    key: "learning",
    label: "Learning",
    icon: ShortsIcon,
  },
  {
    key: "fashion",
    label: "Fashion & Beauty",
    icon: SubscriptionsIcon,
  },
  {
    key: "podcasts",
    label: "Podcasts",
    icon: HistoryIcon,
  },
  {
    key: "live",
    label: "Live",
    icon: HomeFilledIcon,
  },
  {
    key: "movies",
    label: "Movies",
    icon: ShortsIcon,
  },
];

export const Sidebar = () => {
  const [activeItem, setActiveItem] = useState("home");

  return (
    <aside className="    
    fixed
    top-14
    left-0
    z-40
    w-64
    h-[calc(100vh-56px)]
    overflow-y-auto
    bg-surface-primary">
      <div className={sectionClass}>
        {mainNavigation.map((item) => {
          const Icon = item.icon;
          const FilledIcon = item.filledIcon ?? item.icon;

          return (
            <NavItem
              key={item.key}
              label={item.label}
              icon={<Icon className="w-6 h-6" />}
              iconFilled={<FilledIcon className="w-6 h-6" />}
              activeKey={item.key}
              currentActive={activeItem}
              onClick={setActiveItem}
            />
          );
        })}
      </div>

      <div className={sectionClass}>
        {libraryNavigation.map((item) => {
          const Icon = item.icon;
          const FilledIcon = item.filledIcon ?? item.icon;

          return (
            <NavItem
              key={item.key}
              label={item.label}
              icon={<Icon className="w-6 h-6" />}
              iconFilled={<FilledIcon className="w-6 h-6" />}
              activeKey={item.key}
              currentActive={activeItem}
              onClick={setActiveItem}
            />
          );
        })}
      </div>

      <div className={sectionClass}>
        <Typography
          variant="body"
          className="mb-4 text-text-secondary"
        >
          Sign in to like videos, comment, and subscribe.
        </Typography>

        <Button
          variant="signin"
          icon={<UserCircleIcon className="w-6 h-6" />}
        >
          <Typography variant="link">
            Sign in
          </Typography>
        </Button>
      </div>

      <div className={sectionClass}>
        <Typography
          variant="body"
          className="mb-4 text-text-secondary"
        >
          Explore
        </Typography>

        {exploreNavigation.map((item) => {
          const Icon = item.icon;
          const FilledIcon = item.filledIcon ?? item.icon;

          return (
            <NavItem
              key={item.key}
              label={item.label}
              icon={<Icon className="w-6 h-6" />}
              iconFilled={<FilledIcon className="w-6 h-6" />}
              activeKey={item.key}
              currentActive={activeItem}
              onClick={setActiveItem}
            />
          );
        })}
      </div>
    </aside>
  );
};