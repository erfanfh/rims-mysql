ALTER TABLE invites DROP INDEX code_hash;

ALTER TABLE invites DROP COLUMN code_hash;

ALTER TABLE invites
  ADD COLUMN code VARCHAR(5) AFTER id,
  ADD UNIQUE KEY uk_invites_code (code);