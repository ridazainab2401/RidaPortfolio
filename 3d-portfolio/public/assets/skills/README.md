# Connected skill logos

All seven supplied SVGs are connected in `src/data/constants.ts`:
Flutter, Flask, Kubernetes, n8n, Jenkins, LangChain, and Terraform.

The skill grid uses these SVG files. The 3D keyboard uses 256px transparent PNG copies in `keyboard/`, referenced by `keyboardIcon` in `src/data/constants.ts`. When replacing a logo, update both versions. Transparent artwork works best.

The other featured skills reuse the existing logo assets. No additional logos are required.
