export type CreativeFormat = 'post' | 'story';

export interface PhotoSlot {
  id: string;
  label: string;
}

export interface CreativeTemplate {
  id: string;
  name: string;
  description: string;
  format: CreativeFormat;
  badges: string[];
  embedUrl: string;
  photoSlots: PhotoSlot[];
}

/**
 * Representa um Creative persistido no backend (`/api/v1/criativos/creatives/`).
 * Campos em snake_case espelham o serializer DRF.
 */
export interface Creative {
  id: string;
  template_id: string;
  name: string;
  thumbnail: string;
  photos: Record<string, string>;
  created_at: string;
  updated_at: string;
}

export interface CreateCreativePayload {
  template_id: string;
  name: string;
  thumbnail: string;
  photos?: Record<string, string>;
}
