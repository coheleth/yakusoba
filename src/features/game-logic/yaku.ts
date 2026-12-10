import type { Fuda } from "@/features/types";
import { store } from "@/features/store";
import fudaData from "@/assets/fudaData.json";

const allFuda = fudaData.fuda as Fuda[];

const yaku = {
  brights: allFuda.filter((fuda) => fuda.type?.includes("bright")),
  rainMan: allFuda.filter((fuda) => fuda.type?.includes("rain_man"))[0],
  get rainyBrights() {
    return [...this.brights, this.rainMan];
  },
  ribbons: allFuda.filter((fuda) => fuda.type?.includes("ribbon")),
  redRibbons: allFuda.filter((fuda) => fuda.type?.includes("red_ribbon")),
  poetryRibbons: allFuda.filter((fuda) => fuda.type?.includes("poetry_ribbon")),
  blueRibbons: allFuda.filter((fuda) => fuda.type?.includes("blue_ribbon")),
  animals: allFuda.filter((fuda) => fuda.type?.includes("animal")),
  inuShikaChou: allFuda.filter((fuda) => fuda.type?.includes("inu_shika_chou")),
  sake: allFuda.filter((fuda) => fuda.type?.includes("sake"))[0],
  sakura: allFuda.filter((fuda) => fuda.type?.includes("sakura"))[0],
  moon: allFuda.filter((fuda) => fuda.type?.includes("moon"))[0],
  get sakeSakura() {
    return [this.sake, this.sakura];
  },
  get sakeMoon() {
    return [this.sake, this.moon];
  },
  get chaff() {
    const sakeChaff = store.getState().rules.sakeChaff;
    return [
      ...allFuda.filter((fuda) => fuda.type == undefined),
      ...(sakeChaff ? [this.sake] : []),
    ];
  },
};

export default yaku;
