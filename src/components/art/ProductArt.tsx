import { BottleArt } from "./BottleArt";
import { FoodArt } from "./FoodArt";
import { PcArt } from "./PcArt";
import { ShoeArt } from "./ShoeArt";
import { TeleporterArt } from "./TeleporterArt";
import { WashArt } from "./WashArt";

export function ProductArt({ productId }: { productId: string }) {
  switch (productId) {
    case "tanglune":
      return <ShoeArt />;
    case "power-ade":
      return <BottleArt />;
    case "custommade":
      return <PcArt />;
    case "teleflash":
      return <TeleporterArt />;
    case "wash-auto":
      return <WashArt />;
    case "ia-food":
      return <FoodArt />;
    default:
      return null;
  }
}
