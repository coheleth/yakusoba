import type { Fuda } from "@/features/types";
import fudaData from "@/assets/fudaData.json";

const allFuda = fudaData.fuda as Fuda[];

export const brights = allFuda.filter((fuda) => fuda.type?.includes("bright"));
export const rainMan = allFuda.filter((fuda) =>
  fuda.type?.includes("rain_man"),
)[0];
export const rainyBrights = [...brights, rainMan];

export const ribbons = allFuda.filter((fuda) => fuda.type?.includes("ribbon"));
export const poetryRibbons = allFuda.filter((fuda) =>
  fuda.type?.includes("poetry_ribbon"),
);
export const blueRibbons = allFuda.filter((fuda) =>
  fuda.type?.includes("blue_ribbon"),
);
export const redRibbons = allFuda.filter((fuda) =>
  fuda.type?.includes("red_ribbon"),
);
