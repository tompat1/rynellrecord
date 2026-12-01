-- Light CMS (Admin-only editable page copy) + User Profiles (Avatar, Artist Name, Bio, Default Theme) + Library Track Ownership

CREATE TABLE IF NOT EXISTS site_content (
  content_key TEXT PRIMARY KEY,
  text_value TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  updated_by TEXT NOT NULL DEFAULT ''
);

ALTER TABLE users ADD COLUMN artist_name TEXT NOT NULL DEFAULT '';
ALTER TABLE users ADD COLUMN bio TEXT NOT NULL DEFAULT '';
ALTER TABLE users ADD COLUMN avatar_media_id TEXT;
ALTER TABLE users ADD COLUMN theme_preference TEXT NOT NULL DEFAULT 'auto';

ALTER TABLE library_tracks ADD COLUMN user_id TEXT;
CREATE INDEX IF NOT EXISTS idx_library_tracks_user_id ON library_tracks(user_id);
