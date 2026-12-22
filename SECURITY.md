# Security notes — Portfolio

- No secrets are committed here; `.gitignore` blocks `.env*`, key files
  and credential JSON.
- The phone number is not shown as plain text on the site. WhatsApp
  (wa.me) links necessarily contain the number at runtime — anyone who
  taps a Hire Me button will see it in WhatsApp. That is intentional so
  clients can message; remove the WhatsApp buttons if that ever changes.
- Enable GitHub two-factor authentication and Dependabot alerts in
  repository/account settings (cannot be set from code).
