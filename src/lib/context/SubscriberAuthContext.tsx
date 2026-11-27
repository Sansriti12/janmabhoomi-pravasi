"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface SubscriberProfile {
  id: string;
  email: string;
  fullName: string;
  mobileNumber?: string | null;
  status: "ACTIVE" | "BLOCKED" | "UNVERIFIED";
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  createdAt: string;
}

export interface ActiveSubscription {
  id: string;
  planId: string;
  planNameEn: string;
  planNameGu: string;
  publicationNameEn: string;
  publicationNameGu: string;
  publicationCode: string;
  startsAt: string;
  expiresAt: string;
  daysRemaining: number;
  autoRenew: boolean;
}

export interface SubscriberAuthContextType {
  subscriber: SubscriberProfile | null;
  activeSubscriptions: ActiveSubscription[];
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  authModalTab: "login" | "register";
  openAuthModal: (tab?: "login" | "register") => void;
  closeAuthModal: () => void;
  login: (token: string, subscriber: SubscriberProfile, subscriptions?: ActiveSubscription[]) => void;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  hasSubscriptionFor: (publicationCodeOrId?: string) => boolean;
}

const SubscriberAuthContext = createContext<SubscriberAuthContextType | undefined>(undefined);

const TOKEN_KEY = "janmabhoomi_subscriber_token";

export function SubscriberAuthProvider({ children }: { children: ReactNode }) {
  const [subscriber, setSubscriber] = useState<SubscriberProfile | null>(null);
  const [activeSubscriptions, setActiveSubscriptions] = useState<ActiveSubscription[]>([]);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<"login" | "register">("login");

  useEffect(() => {
    try {
      const savedToken = localStorage.getItem(TOKEN_KEY);
      if (savedToken) {
        setToken(savedToken);
        const savedSub = localStorage.getItem("janmabhoomi_guest_sub");
        if (savedSub) {
          try {
            setSubscriber(JSON.parse(savedSub));
            setActiveSubscriptions([
              {
                id: "sub-guest-all-access",
                planId: "plan-pravasi-access",
                planNameEn: "Pravasi Broadsheet Reader Pass",
                planNameGu: "પ્રવાસી બ્રોડશીટ વાચક પાસ",
                publicationNameEn: "Janmabhoomi Pravasi",
                publicationNameGu: "જન્મભૂમિ પ્રવાસી",
                publicationCode: "JBP",
                startsAt: new Date().toISOString(),
                expiresAt: new Date(Date.now() + 30 * 86400000).toISOString(),
                daysRemaining: 30,
                autoRenew: false,
              },
            ]);
          } catch {}
        }
      }
    } catch {
      // Ignored
    } finally {
      setIsLoading(false);
    }
  }, []);

  function login(newToken: string, newSubscriber: SubscriberProfile, subscriptions?: ActiveSubscription[]) {
    try {
      localStorage.setItem(TOKEN_KEY, newToken);
      if (newSubscriber) {
        localStorage.setItem("janmabhoomi_guest_sub", JSON.stringify(newSubscriber));
      }
    } catch {}
    setToken(newToken);
    setSubscriber(newSubscriber);
    if (subscriptions) {
      setActiveSubscriptions(subscriptions);
    }
    setIsAuthModalOpen(false);
  }

  async function logout() {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem("janmabhoomi_guest_sub");
    } catch {}
    setToken(null);
    setSubscriber(null);
    setActiveSubscriptions([]);
  }

  async function refreshProfile() {
    // No-op or fetch from local
  }

  function openAuthModal(tab: "login" | "register" = "login") {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  }

  function closeAuthModal() {
    setIsAuthModalOpen(false);
  }

  function hasSubscriptionFor(_publicationCodeOrId?: string): boolean {
    return activeSubscriptions.length > 0;
  }

  return (
    <SubscriberAuthContext.Provider
      value={{
        subscriber,
        activeSubscriptions,
        token,
        isLoading,
        isAuthenticated: !!subscriber,
        isAuthModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        login,
        logout,
        refreshProfile,
        hasSubscriptionFor,
      }}
    >
      {children}
    </SubscriberAuthContext.Provider>
  );
}

export function useSubscriberAuth() {
  const context = useContext(SubscriberAuthContext);
  if (!context) {
    // Return a safe fallback rather than crashing if rendered without Provider
    return {
      subscriber: null,
      activeSubscriptions: [],
      token: null,
      isLoading: false,
      isAuthenticated: false,
      isAuthModalOpen: false,
      authModalTab: "login" as const,
      openAuthModal: () => {},
      closeAuthModal: () => {},
      login: () => {},
      logout: async () => {},
      refreshProfile: async () => {},
      hasSubscriptionFor: () => false,
    };
  }
  return context;
}
