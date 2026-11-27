-- Add AI-generated thumbnail reference to saved library tracks.

ALTER TABLE library_tracks ADD COLUMN thumb_media_id TEXT;
