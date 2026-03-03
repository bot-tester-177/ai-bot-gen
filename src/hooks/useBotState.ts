"use client";

import { useCallback, useMemo, useState } from "react";
import type { BotStatus } from "@/types/bot";

export function useBotState(initialStatus: BotStatus = "draft") {
  const [status, setStatus] = useState<BotStatus>(initialStatus);

  const activate = useCallback(() => setStatus("active"), []);
  const archive = useCallback(() => setStatus("archived"), []);
  const reset = useCallback(() => setStatus("draft"), []);

  return useMemo(
    () => ({ status, activate, archive, reset }),
    [status, activate, archive, reset],
  );
}
