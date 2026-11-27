-- Persistent storage for Rynell Recorder projects, library tracks, and audio media.

CREATE TABLE IF NOT EXISTS media_files (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  chunk_count INTEGER NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS media_chunks (
  media_id TEXT NOT NULL,
  chunk_index INTEGER NOT NULL,
  data BLOB NOT NULL,
  PRIMARY KEY (media_id, chunk_index),
  FOREIGN KEY (media_id) REFERENCES media_files(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  source_name TEXT DEFAULT '',
  source_media_id TEXT,
  selection_start REAL DEFAULT 0,
  selection_end REAL DEFAULT 0,
  preserve_mode TEXT DEFAULT '',
  theme TEXT DEFAULT '',
  vocal_mode TEXT DEFAULT 'instrumental',
  vocalist_gender TEXT DEFAULT 'any',
  lyric_language TEXT DEFAULT 'English',
  lyrics TEXT DEFAULT '',
  duration_sec INTEGER DEFAULT 60,
  instruments_json TEXT DEFAULT '[]',
  sections_json TEXT DEFAULT '[]',
  local_analysis_json TEXT,
  composition_plan_json TEXT,
  latest_media_id TEXT,
  latest_provider TEXT,
  latest_summary TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS library_tracks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  duration_sec REAL,
  source_kind TEXT NOT NULL DEFAULT 'uploaded',
  media_id TEXT NOT NULL,
  project_id TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (media_id) REFERENCES media_files(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_projects_updated_at ON projects(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_library_tracks_created_at ON library_tracks(created_at DESC);
