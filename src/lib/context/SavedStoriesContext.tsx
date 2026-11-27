"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export interface SavedStoryItem {
  slug: string;
  title: string;
  category: string;
  publishedAt?: string;
  readTime?: number;
  locale?: string;
  savedAt: string;
}

interface SavedStoriesContextType {
  savedStories: SavedStoryItem[];
  isSaved: (slug: string) => boolean;
  toggleSave: (story: Omit<SavedStoryItem, "savedAt">) => boolean; // returns true if now saved, false if removed
  removeStory: (slug: string) => void;
  clearAll: () => void;
  count: number;
}

const STORAGE_KEY = "pravasi_saved_stories_v1";
const SYNC_EVENT = "pravasi_saved_stories_updated";

const SavedStoriesContext = createContext<SavedStoriesContextType | undefined>(undefined);

export function SavedStoriesProvider({ children }: { children: React.ReactNode }) {
  const [savedStories, setSavedStories] = useState<SavedStoryItem[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    setMounted(true);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedStories(parsed);
        }
      }
    } catch (e) {
      console.warn("Failed to load saved stories from localStorage", e);
    }

    const handleSync = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          setSavedStories(JSON.parse(raw));
        } else {
          setSavedStories([]);
        }
      } catch (e) {
        // ignore
      }
    };

    window.addEventListener(SYNC_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const persist = useCallback((stories: SavedStoryItem[]) => {
    setSavedStories(stories);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stories));
      window.dispatchEvent(new Event(SYNC_EVENT));
    } catch (e) {
      console.warn("Failed to persist saved stories", e);
    }
  }, []);

  const isSaved = useCallback(
    (slug: string) => {
      return savedStories.some((s) => s.slug === slug);
    },
    [savedStories]
  );

  const toggleSave = useCallback(
    (story: Omit<SavedStoryItem, "savedAt">): boolean => {
      const exists = savedStories.some((s) => s.slug === story.slug);
      if (exists) {
        const next = savedStories.filter((s) => s.slug !== story.slug);
        persist(next);
        return false;
      } else {
        const newItem: SavedStoryItem = {
          ...story,
          savedAt: new Date().toISOString(),
        };
        const next = [newItem, ...savedStories];
        persist(next);
        return true;
      }
    },
    [savedStories, persist]
  );

  const removeStory = useCallback(
    (slug: string) => {
      const next = savedStories.filter((s) => s.slug !== slug);
      persist(next);
    },
    [savedStories, persist]
  );

  const clearAll = useCallback(() => {
    persist([]);
  }, [persist]);

  return (
    <SavedStoriesContext.Provider
      value={{
        savedStories,
        isSaved,
        toggleSave,
        removeStory,
        clearAll,
        count: mounted ? savedStories.length : 0,
      }}
    >
      {children}
    </SavedStoriesContext.Provider>
  );
}

export function useSavedStories() {
  const ctx = useContext(SavedStoriesContext);
  if (!ctx) {
    throw new Error("useSavedStories must be used within a SavedStoriesProvider");
  }
  return ctx;
}
