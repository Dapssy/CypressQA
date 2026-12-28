# Cypress Automation

## GitHub Actions secrets

Add these repository secrets under **Settings > Secrets and variables > Actions**:

- `CYPRESS_EMAIL`: the account email used by the Cypress tests.
- `CYPRESS_PASSWORD`: the account password used by the Cypress tests.
- `MAIL_USERNAME`: SMTP username used by the workflow email notification.
- `MAIL_PASSWORD`: SMTP password used by the workflow email notification.
- `MAIL_TO`: recipient address for the workflow email notification.

The test credentials are read from `CYPRESS_EMAIL` and `CYPRESS_PASSWORD`. They are not stored in the test source.

## Run tests locally

In PowerShell, set temporary environment variables before running Cypress:

```powershell
$env:CYPRESS_EMAIL = "your-test-email@example.com"
$env:CYPRESS_PASSWORD = "your-test-password"
npm run cypress:run
Remove-Item Env:CYPRESS_EMAIL
Remove-Item Env:CYPRESS_PASSWORD
```

## Schedule

The GitHub Actions workflow runs on pushes to `main` and at **07:00 UTC every Monday and Friday**. GitHub Actions schedules use UTC.
