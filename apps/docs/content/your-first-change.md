---
title: Your first change
description: One change, from request to production.
---

## The request

Your app is live and you want a contact form.

<div class="transcript">
<p><b>You</b>I want people to be able to message me from the site.</p>
<p><b>Agent</b>I will check that:<br>1. There is a Contact page in the menu.<br>2. The form asks for name, email and message.<br>3. A missing email is flagged before sending.<br>4. After sending, the page shows "Thanks, we'll get back to you."<br>5. Messages are saved so you can read them.<br>Does that cover it?</p>
<p><b>You</b>Yes, and send me an email too.</p>
<p><b>Agent</b>Adding a sixth criterion: you get an email for each message. Starting now.</p>
</div>

## Verification

While it works, the agent uses Omega to test the change. When it is done, it reports back:

```text
Verification passed (7 of 7)
  Existing criteria still pass
  Contact page in the menu
  Form asks for name, email and message
  Missing email is flagged
  Thank-you message after sending
  Messages are saved
  Email notification is sent
```

## The preview

With the report you get a preview URL and screenshots on desktop and mobile. The preview is a full copy of your app with the change and its own test database. You can send messages without touching real data.

## Publishing

If you like it, say "publish it". Omega ships the change, tests the live URL again, and confirms. If that last test fails, the agent tells you what happened and proposes a fix or undoing the change.

## What was recorded

Without you doing anything, the project now has:

- The six criteria as automated tests, rerun on every future change.
- A decision log entry: "Contact messages are stored and also sent by email."
- The full history of the change.
