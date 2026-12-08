export type AssetStatus = "ready" | "pending_extraction";

export interface AssetEntry {
  id: string;
  src: string | null;
  plannedPath: string;
  alt: string;
  sourcePage: number | null;
  aspectRatio?: string;
  status: AssetStatus;
  note?: string;
}

export interface AssetsManifest {
  brand: Record<string, AssetEntry>;
  editorial: Record<string, AssetEntry>;
  awards: Record<string, AssetEntry>;
  episodes: Record<string, AssetEntry>;
  partners: Record<string, AssetEntry>;
}
