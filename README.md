# Clinic Appointment Dashboard

A SriVoraTech prototype that lets clinic staff see today’s appointment queue at a glance. This is a demo, not a clinical monitoring or triage system.

## First milestone

- One dashboard showing scheduled, checked-in, waiting, and completed appointments.
- Synthetic appointment IDs and sample times only. No real patient information.
- A local demo where a staff member can update an appointment and see the updated status after refresh.

## Build order

1. Build the starter app and automated tests.
2. Run tests and build on pushes and pull requests in GitHub Actions.
3. Add staging deployment after a destination is selected.
4. Consider appointment reminders later, starting with test recipients and no health information.

## Public repository rules

Never commit real appointment or patient data, production exports, environment files, or credentials. Keep this prototype separate from any real clinic system.
