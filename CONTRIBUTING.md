# Contributing

Friday is under the [MIT licence](LICENSE), and what you add will be too. Please open an issue before you write a lot of code. Reports of things that went wrong are welcome now: see [When it doesn't work](docs/help.md#telling-us).

## Set up

You need a Mac with Apple silicon, macOS 15 or later, and Apple's Command Line Tools (`xcode-select --install`). Xcode isn't needed.

```bash
./test                       # everything
./test --filter "Permit"     # some of it
./bench                      # ten big tasks for your own AI, on a pretend Mac; uses up some of your plan
./friday                     # build and open the app; needs an "Apple Development" certificate
```

The tests use no network and no key, and press nothing.

## What a change needs

1. **One step per change,** with a message that says what it does.
2. **A test** that fails without it.
3. **`./test` passes.**
4. **No claim without a number.** If the README or the docs say that something works, [Tested](docs/tested.md) says how often it was tried.

## Rules that don't bend

- The AI suggests. The permit, the checker and the question before sending are plain code, and stay in the way of every step.
- Any doubt is a no: two matches, an unreadable box, an unclear send.
- Nothing new leaves the Mac without a line about it in the app and in [What leaves your Mac](docs/privacy.md).
- `FridayCore` stays free of anything only a Mac can do.
- Plain words, in the app and in the docs.

## Making a release

1. Change `VERSION`, and write `docs/releases/v<version>.md`.
2. Run `./llms`, so that `docs/llms.txt` matches the docs.
3. Commit, then `git tag v<version>` and push the tag.

GitHub then runs the tests, builds the disk image and puts it in a **draft**. A person looks at it and publishes it. `./release` makes the same disk image on your Mac.
