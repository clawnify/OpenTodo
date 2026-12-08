import { AppNav, reportLocation } from "@clawnify/app/client";
import { useApp } from "../context";
import type { View } from "../types";

const NAV_ITEMS: { view: View; label: string; icon: string }[] = [
  { view: "issues", label: "My Issues", icon: "list-checks" },
  { view: "projects", label: "Projects", icon: "folder" },
];

export function Sidebar() {
  const { view, setView, stats, selectedIssue, selectIssue } = useApp();

  const counts: Record<View, number> = {
    issues: stats.issues,
    projects: stats.projects,
  };

  const handleNav = (v: View) => {
    if (selectedIssue) selectIssue(null);
    setView(v);
    const url = new URL(window.location.href);
    url.searchParams.set("view", v);
    window.history.pushState(null, "", url.pathname + url.search);
    reportLocation(url.pathname + url.search);
  };

  // One <AppNav>: inside Clawnify the dashboard draws this navigation, and
  // anywhere else the SDK draws it as the app's own sidebar (styles.css brings
  // that rail to the shell spec). The issue list is the home screen, opened by
  // the app's name.
  return <AppNav title="Todo" icon="list-checks" active={view}
    groups={[{ items: NAV_ITEMS.map(item => ({ id: item.view, label: item.label,
      href: `/?view=${item.view}`, icon: item.icon,
      count: counts[item.view], home: item.view === "issues" })) }]}
    onNavigate={item => handleNav(item.id as View)} />;
}
