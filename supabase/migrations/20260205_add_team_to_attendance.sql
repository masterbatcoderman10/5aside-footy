-- Migration: Add team column to match_attendance table
-- Date: 2026-02-05
-- Purpose: Support home/away team assignments for match attendance

ALTER TABLE match_attendance
ADD COLUMN team TEXT CHECK (team IN ('home', 'away'));

CREATE INDEX idx_match_attendance_team ON match_attendance(match_id, team);

COMMENT ON COLUMN match_attendance.team IS
  'Team assignment: home or away. NULL for legacy records.';
