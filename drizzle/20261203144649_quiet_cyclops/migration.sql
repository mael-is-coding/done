CREATE TABLE `adhocTasks` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`desc` text NOT NULL,
	`deadline` integer NOT NULL,
	`next_ring` integer NOT NULL,
	`done` integer DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE `reccurentTasks` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`desc` text NOT NULL,
	`reccurrence` text,
	`last_rang` integer DEFAULT 1796309210 NOT NULL,
	`next_ring` integer DEFAULT 1796309210 NOT NULL,
	`done` integer DEFAULT false NOT NULL
);
