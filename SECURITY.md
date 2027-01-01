# Security

Friday can read the windows of your apps and press their buttons. Treat it like any program with that power.

## Telling us about a hole

Please don't open a public issue. Use **Security > Report a vulnerability** on this repository, or write to its owner on GitHub. Say what you did, what happened, and which version. Leave out private names and never send a key.

Most interesting are ways to:

1. send, delete or pay without a yes,
2. make text on the screen change what Friday may do,
3. get a hidden name, a password or a key out of the Mac,
4. keep Friday going after Esc twice.

## What we promise

- The question before sending, deleting, paying and signing in can't be turned off. Only for a message to Claude Code you can, in **Safety**, and a message with a word such as delete, password or pay still asks.
- The permit is made from your words, before the AI is asked.
- Keys are kept in the Mac's Keychain, sent only to their own company, and never written to a file or a log.
- Nothing is reported to us.
- Live talk and the live line can't press anything themselves.

The limits of this are in [Safety](docs/safety.md#what-this-doesnt-cover) and [What leaves your Mac](docs/privacy.md#what-hiding-names-cant-do).

## Downloads

The only real ones are on this repository's [releases page](https://github.com/sidgaikwad/friday/releases), each with a `SHA256SUMS`. They aren't signed by an Apple developer account yet, so the Mac warns about them.

Only the newest version gets fixes.
