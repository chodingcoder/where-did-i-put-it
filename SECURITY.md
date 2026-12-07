# Security and privacy

This app is a static page. It has no server, no accounts and no network code: everything a person types stays in their own browser's `localStorage`. `test/privacy.test.js` enforces that on every change.

If you find a way for the page to leak what someone typed, or to run code from text typed into it, please report it privately through **Security → Report a vulnerability** on the GitHub repository rather than in a public issue. You will get a reply within a few days.
