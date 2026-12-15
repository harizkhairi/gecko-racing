-- Only time and public market readings. A null series selects the bundled race.
CREATE TABLE IF NOT EXISTS race_hours (
 slot INTEGER PRIMARY KEY,
 series TEXT
);
