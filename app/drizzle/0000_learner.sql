CREATE TABLE learner (
  actor TEXT PRIMARY KEY NOT NULL,
  revision TEXT NOT NULL,
  progress TEXT NOT NULL CHECK (json_valid(progress) AND length(progress) <= 24576),
  updated_at INTEGER NOT NULL
) STRICT;
--> statement-breakpoint
CREATE INDEX learner_last_seen ON learner(updated_at);
--> statement-breakpoint
CREATE TABLE contact (
  id TEXT PRIMARY KEY NOT NULL,
  actor TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL CHECK (length(message) BETWEEN 1 AND 3000),
  created_at INTEGER NOT NULL
) STRICT;
--> statement-breakpoint
CREATE INDEX contact_actor_time ON contact(actor, created_at);
--> statement-breakpoint
CREATE INDEX contact_time ON contact(created_at);
--> statement-breakpoint
CREATE TABLE wachtlijst (
  actor TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL,
  consent TEXT NOT NULL,
  created_at INTEGER NOT NULL
) STRICT;
--> statement-breakpoint
CREATE INDEX wachtlijst_time ON wachtlijst(created_at);
