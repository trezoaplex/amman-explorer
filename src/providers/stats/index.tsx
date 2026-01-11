import React from "react";
import { TrezoaClusterStatsProvider } from "./trezoaClusterStats";

type Props = { children: React.ReactNode };
export function StatsProvider({ children }: Props) {
  return <TrezoaClusterStatsProvider>{children}</TrezoaClusterStatsProvider>;
}
