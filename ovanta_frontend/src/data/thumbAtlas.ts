import { useEffect, useState } from 'react';

export interface ThumbAtlas {
  catDigestion: string;
  catEyeOral: string;
  catHair: string;
  catHeart: string;
  catJoint: string;
  catKidney: string;
  catLiver: string;
  catMen: string;
  catRespiratory: string;
  catSkin: string;
  catWeight: string;
  catWomen: string;
  processBottling: string;
  processDelivery: string;
  processHerbsLeaf: string;
  processQcLab: string;
  rangeHomecare: string;
  rangePersonalcare: string;
  rangeSkincare: string;
}

const TRANSPARENT_PX =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export const EMPTY_THUMBS: ThumbAtlas = {
  catDigestion: TRANSPARENT_PX,
  catEyeOral: TRANSPARENT_PX,
  catHair: TRANSPARENT_PX,
  catHeart: TRANSPARENT_PX,
  catJoint: TRANSPARENT_PX,
  catKidney: TRANSPARENT_PX,
  catLiver: TRANSPARENT_PX,
  catMen: TRANSPARENT_PX,
  catRespiratory: TRANSPARENT_PX,
  catSkin: TRANSPARENT_PX,
  catWeight: TRANSPARENT_PX,
  catWomen: TRANSPARENT_PX,
  processBottling: TRANSPARENT_PX,
  processDelivery: TRANSPARENT_PX,
  processHerbsLeaf: TRANSPARENT_PX,
  processQcLab: TRANSPARENT_PX,
  rangeHomecare: TRANSPARENT_PX,
  rangePersonalcare: TRANSPARENT_PX,
  rangeSkincare: TRANSPARENT_PX,
};

let cachedAtlas: ThumbAtlas | null = null;
let inflightAtlas: Promise<ThumbAtlas> | null = null;

export function loadThumbAtlas(): Promise<ThumbAtlas> {
  if (cachedAtlas) return Promise.resolve(cachedAtlas);
  if (!inflightAtlas) {
    inflightAtlas = import('./thumbAtlasAssets').then((m) => {
      cachedAtlas = m.THUMB_ATLAS;
      return m.THUMB_ATLAS;
    });
  }
  return inflightAtlas;
}

export function useThumbAtlas(): ThumbAtlas {
  const [atlas, setAtlas] = useState<ThumbAtlas>(() => cachedAtlas ?? EMPTY_THUMBS);

  useEffect(() => {
    if (cachedAtlas) {
      setAtlas(cachedAtlas);
      return;
    }
    let active = true;
    loadThumbAtlas().then((loaded) => {
      if (active) setAtlas(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  return atlas;
}
