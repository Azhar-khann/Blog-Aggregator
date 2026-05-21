# Gator

A terminal RSS feed aggregator. Follow feeds, fetch posts in the background, and browse the latest articles — all from the CLI.

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [PostgreSQL](https://www.postgresql.org/) running locally

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create the config file

Create `~/.gatorconfig.json` with your PostgreSQL connection string:

```json
{
  "db_url": "postgres://<user>:<password>@localhost:5432/<dbname>?sslmode=disable",
  "current_user_name": ""
}
```

### 3. Run migrations

```bash
npm run migrate
```

## Usage

All commands are run via:

```bash
npm run start <command> [args]
```

### User management

| Command | Description |
|---|---|
| `register <name>` | Create a new user and log in as them |
| `login <name>` | Switch to an existing user |
| `users` | List all registered users |
| `reset` | Delete all users (and their data) |

### Feed management

| Command | Description |
|---|---|
| `addfeed <name> <url>` | Add a new RSS feed and follow it |
| `feeds` | List all feeds in the database |
| `follow <url>` | Follow an existing feed |
| `following` | List feeds you are currently following |
| `unfollow <url>` | Unfollow a feed |

### Aggregation

```bash
npm run start agg <interval>
```

Runs a continuous loop that fetches posts from your followed feeds. `interval` is a duration string like `10s`, `1m`, or `1h`. Leave this running in one terminal while using other commands in another.

```bash
npm run start agg 30s
```

### Browsing posts

```bash
npm run start browse [limit]
```

Displays the latest posts from feeds you follow. `limit` defaults to 2.

```bash
npm run start browse 10
```
