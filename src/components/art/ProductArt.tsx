import { BottleArt } from "./BottleArt";
import { PcArt } from "./PcArt";
import { ShoeArt } from "./ShoeArt";
import { TeleporterArt } from "./TeleporterArt";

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
    default:
      return null;
  }
}
