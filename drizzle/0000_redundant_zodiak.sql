CREATE TABLE "info" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"total_spent" numeric NOT NULL,
	"size" integer NOT NULL,
	"price" real NOT NULL,
	"outcome" text NOT NULL,
	"side" text NOT NULL,
	"pseudonym" text NOT NULL,
	"event_slug" text NOT NULL,
	"proxy_wallet" text NOT NULL,
	"transaction_hash" text NOT NULL,
	"name" text NOT NULL
);
