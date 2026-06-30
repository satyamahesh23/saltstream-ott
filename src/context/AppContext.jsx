import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "saltstream.ott.v1";

const DEMO_CREATORS = [
  { id: "creator-1", name: "Ava Lens", handle: "@avalens", bio: "Photography & cinematic shorts." },
  { id: "creator-2", name: "Nova Edit", handle: "@novaedit", bio: "Behind-the-scenes edits & tutorials." },
];

const DEMO_CONTENT = [
  {
    id: "demo-1",
    creatorId: "creator-1",
    creatorName: "Ava Lens",
    title: "Golden hour portrait set",
    description: "Exclusive photo collection from a private shoot.",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=60",
    createdAt: Date.now() - 86400000 * 3,
    subscribersOnly: true,
  },
  {
    id: "demo-2",
    creatorId: "creator-2",
    creatorName: "Nova Edit",
    title: "Color grading masterclass clip",
    description: "A 30-second teaser from the full subscriber video.",
    type: "video",
    mediaUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1611162617474-5b21e939e113?w=400&q=60",
    createdAt: Date.now() - 86400000,
    subscribersOnly: true,
  },
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        user: { id: "viewer-1", name: "Guest Viewer", role: "viewer" },
        subscriptions: [],
        content: DEMO_CONTENT,
        creators: DEMO_CREATORS,
      };
    }
    const parsed = JSON.parse(raw);
    return {
      user: parsed.user ?? { id: "viewer-1", name: "Guest Viewer", role: "viewer" },
      subscriptions: Array.isArray(parsed.subscriptions) ? parsed.subscriptions : [],
      content: Array.isArray(parsed.content) && parsed.content.length ? parsed.content : DEMO_CONTENT,
      creators: Array.isArray(parsed.creators) ? parsed.creators : DEMO_CREATORS,
    };
  } catch {
    return {
      user: { id: "viewer-1", name: "Guest Viewer", role: "viewer" },
      subscriptions: [],
      content: DEMO_CONTENT,
      creators: DEMO_CREATORS,
    };
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => {
    const isSubscribed = (creatorId) => state.subscriptions.includes(creatorId);
    const canView = (item) => !item.subscribersOnly || isSubscribed(item.creatorId);

    const subscribe = (creatorId) => {
      setState((prev) => ({
        ...prev,
        subscriptions: prev.subscriptions.includes(creatorId)
          ? prev.subscriptions
          : [...prev.subscriptions, creatorId],
      }));
    };

    const unsubscribe = (creatorId) => {
      setState((prev) => ({
        ...prev,
        subscriptions: prev.subscriptions.filter((id) => id !== creatorId),
      }));
    };

    const switchRole = (role) => {
      setState((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          role,
          name: role === "creator" ? "Demo Creator" : "Guest Viewer",
          id: role === "creator" ? "creator-demo" : "viewer-1",
        },
      }));
    };

    const addContent = (payload) => {
      const item = {
        id: `content-${Date.now()}`,
        creatorId: state.user.id,
        creatorName: state.user.name,
        createdAt: Date.now(),
        subscribersOnly: true,
        ...payload,
      };
      setState((prev) => ({ ...prev, content: [item, ...prev.content] }));
      return item;
    };

    const removeContent = (contentId) => {
      setState((prev) => ({
        ...prev,
        content: prev.content.filter((c) => c.id !== contentId),
      }));
    };

    const getCreator = (creatorId) =>
      state.creators.find((c) => c.id === creatorId) ?? {
        id: creatorId,
        name: "Unknown Creator",
        handle: "@unknown",
        bio: "",
      };

    const myContent = state.content.filter((c) => c.creatorId === state.user.id);

    return {
      ...state,
      isSubscribed,
      canView,
      subscribe,
      unsubscribe,
      switchRole,
      addContent,
      removeContent,
      getCreator,
      myContent,
    };
  }, [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
