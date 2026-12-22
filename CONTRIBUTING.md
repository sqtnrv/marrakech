# Reviewing a booking demo change

From `marrakech-website`, run the following after installing dependencies.

```sh
npm run build:demo
node --test tests/demo.test.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory ../docs
```

Open http://127.0.0.1:8080/ and check the following before publishing.

- Navigate by Tab. Confirm that the floating control has a visible focus outline and that Enter takes you back to the hero.
- Switch booking modes with the keyboard. In the accessibility tree, check that only the active toggle is pressed and that the form name changes with it.
- Check the Arabic text in the hero, experience section and footer with an Arabic screen reader voice. English content should retain its original language.
- In the network panel, filter for Fetch/XHR. Submit both forms using fictional details. Expect a demo message and no booking requests.
- Repeat at a narrow viewport. Check that the bottom notice leaves the floating button reachable.

The automated bundle test checks asset paths and endpoint strings. It cannot verify keyboard focus or actual network traffic.
