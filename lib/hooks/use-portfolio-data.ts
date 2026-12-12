"use client";

import { ConvexHttpClient } from "convex/browser";
import { useQuery } from "convex/react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { getConvexUrl } from "@/components/providers/convex-client-provider";
import { api } from "@/convex/_generated/api";
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_CAPABILITIES,
  INITIAL_PROJECTS,
  normalizePortfolioProject,
  type CapabilityGroup,
  type PortfolioProject,
  type PortfolioSiteSettings,
} from "@/lib/portfolio-data";

export type ConvexConnectionState =
  | "connecting"
  | "live"
  | "awaiting-initial-deploy";

const CANONICAL_ORDER = [
  "kollatunez",
  "followpoint",
  "techfasta",
  "nogadata",
  "bridge",
  "workason",
  "bloomie",
] as const;

function getCanonicalRank(project: PortfolioProject): number {
  const key = `${project.slug} ${project.title}`.toLowerCase();
  const idx = CANONICAL_ORDER.findIndex((token) => key.includes(token));
  return idx === -1 ? 50 + (project.order ?? 99) : idx;
}

/**
 * Always merges remote Convex projects with built-in portfolio projects (so newly added
 * projects like The Bridge & Workason always appear immediately, even before seeding Convex)
 * and sorts them cleanly: KollaTunez -> Followpoint -> TechFasta -> NogaData -> The Bridge -> Workason.
 */
function mergeWithBuiltInProjects(
  remoteProjects: PortfolioProject[]
): PortfolioProject[] {
  const normalizedRemote = remoteProjects.map(normalizePortfolioProject);
  const existingKeys = new Set(
    normalizedRemote.map((p) => `${p.slug} ${p.title}`.toLowerCase())
  );

  const missingBuiltIns = INITIAL_PROJECTS.filter((builtIn) => {
    const slugLower = builtIn.slug.toLowerCase();
    const titleLower = builtIn.title.toLowerCase();
    for (const k of existingKeys) {
      if (k.includes(slugLower) || k.includes(titleLower)) return false;
    }
    return true;
  }).map(normalizePortfolioProject);

  return [...normalizedRemote, ...missingBuiltIns].sort(
    (a, b) => getCanonicalRank(a) - getCanonicalRank(b)
  );
}

export function usePortfolioData() {
  const liveData = useQuery(api.portfolio.getPortfolioData, {});

  const [httpProjects, setHttpProjects] = useState<PortfolioProject[]>([]);
  const [capabilities, setCapabilities] = useState<CapabilityGroup[]>(
    INITIAL_CAPABILITIES
  );
  const [siteSettings, setSiteSettings] = useState<PortfolioSiteSettings>(
    DEFAULT_SITE_SETTINGS
  );
  const [connectionState, setConnectionState] =
    useState<ConvexConnectionState>("connecting");

  // Always derive the active project list via useMemo so new built-in projects & ordering apply instantly
  const projects = useMemo(() => {
    const source =
      liveData?.projects && liveData.projects.length > 0
        ? liveData.projects
        : httpProjects;
    return mergeWithBuiltInProjects(source);
  }, [liveData, httpProjects]);

  useEffect(() => {
    if (!liveData) return;

    if (liveData.capabilities && liveData.capabilities.length > 0) {
      setCapabilities(liveData.capabilities);
    }
    if (liveData.siteSettings) {
      setSiteSettings(liveData.siteSettings);
    }
    setConnectionState("live");
  }, [liveData]);

  const loadFromConvex = useCallback(async () => {
    const client = new ConvexHttpClient(getConvexUrl());
    try {
      const result = await client.query(api.portfolio.getPortfolioData, {});

      if (result.projects && result.projects.length > 0) {
        setHttpProjects(result.projects);
      }
      if (result.capabilities && result.capabilities.length > 0) {
        setCapabilities(result.capabilities);
      }
      if (result.siteSettings) {
        setSiteSettings(result.siteSettings);
      }
      setConnectionState("live");
    } catch {
      setConnectionState("awaiting-initial-deploy");
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const client = new ConvexHttpClient(getConvexUrl());

    async function run() {
      try {
        let result = await client.query(api.portfolio.getPortfolioData, {});
        if (cancelled) return;

        if (!result.projects || result.projects.length === 0) {
          try {
            await client.mutation(api.portfolio.seedIfEmpty, {});
            result = await client.query(api.portfolio.getPortfolioData, {});
          } catch {
            // Ignore seed errors if offline
          }
        }
        if (cancelled) return;

        if (result.projects && result.projects.length > 0) {
          setHttpProjects(result.projects);
        }
        if (result.capabilities && result.capabilities.length > 0) {
          setCapabilities(result.capabilities);
        }
        if (result.siteSettings) {
          setSiteSettings(result.siteSettings);
        }
        setConnectionState("live");
      } catch {
        if (!cancelled) {
          setConnectionState("awaiting-initial-deploy");
        }
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return {
    projects,
    capabilities,
    siteSettings,
    connectionState: liveData ? ("live" as const) : connectionState,
    refresh: loadFromConvex,
  };
}
