ALTER TABLE `reccurentTasks` RENAME COLUMN `reccurrence` TO `recurrence`;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_reccurentTasks` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`desc` text NOT NULL,
	`recurrence` text NOT NULL,
	`last_rang` integer DEFAULT 1796824890 NOT NULL,
	`next_ring` integer DEFAULT 1796824890 NOT NULL,
	`done` integer DEFAULT false NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_reccurentTasks`(`id`, `name`, `desc`, `recurrence`, `last_rang`, `next_ring`, `done`) SELECT `id`, `name`, `desc`, `recurrence`, `last_rang`, `next_ring`, `done` FROM `reccurentTasks`;--> statement-breakpoint
DROP TABLE `reccurentTasks`;--> statement-breakpoint
ALTER TABLE `__new_reccurentTasks` RENAME TO `reccurentTasks`;--> statement-breakpoint
PRAGMA foreign_keys=ON;