# Task Manager

Application that helps users set todos and reminders.

## Configuration

Secrets and connection settings are read from the environment. Create a local env file from the example and fill in your own values:

```bash
cp .env.example .env
```

Do not commit `.env`. It is listed in `.gitignore`.

| Variable | Purpose |
| --- | --- |
| `PORT` | Port the HTTP server listens on |
| `JWT_SECRET` | Secret used to sign and verify authentication tokens |
| `MONGODB_CONNECT_STRING` | MongoDB connection URI |
| `EMAIL` | Mailbox used to send reminder email |
| `EMAIL_PASSWORD` | Password for that mailbox |
| `BASE_URL` | Public base URL included in reminder links |

The process exits on startup if any of these variables is missing or blank. `JWT_SECRET` has no default.

Values that were committed in earlier history are still in the git object store. Rotate those credentials. This change does not rewrite history.
