import { useEffect, useState } from "react";
import { allow3D } from "../lib/capability";

/**
 * Returns whether the heavy WebGL hero may mount. Starts `false` so the
 * lightweight fallback renders first, then upgrades on capable desktops only.
 */
export function useAllow3D(): boolean {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(allow3D()), []);
  return ok;
}
