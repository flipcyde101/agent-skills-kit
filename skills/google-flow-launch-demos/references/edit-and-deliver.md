# Edit and deliver

## Four scenes

| Time | What the audience should see |
| --- | --- |
| 0 to 3.0 seconds | Product name and user payoff in readable type over the generated art |
| 3.0 to 6.7 seconds | The input and one actual command or action |
| 6.7 to 12.0 seconds | The real result, with just enough annotation to explain why it helps |
| 12.0 to 15.0 seconds | One clear destination and any runtime prerequisite that affects the quick-start |

Use the same accent and type system through the clip. Keep titles and results large enough to read at roughly 480 by 270. Use the opening as the poster when it makes the promise clear. If an art image resembles a product screen, make the real product output distinct and identify it in the result scene. Showing a test command does not establish that its tests passed.

## Assemble and check the starter cut

Make 1280 by 720 PNGs named `opening.png`, `command.png`, `result.png`, and `cta.png` in a scratch directory. The provided helper joins them as a silent H.264 MP4 with yuv420p and fast start, copies the opening as a PNG poster, then verifies the result. It uses an existing FFmpeg and FFprobe. Supply explicit trusted paths if they are not on PATH.

```sh
python scripts/assemble.py build ./scenes ./delivery my-tool
python scripts/assemble.py verify ./delivery/my-tool-demo.mp4 ./delivery/my-tool-poster.png
```

Optionally include up to 15 ordered PNGs in `scenes/command-reveal` for the first half-second of the command beat. Use the finished command screen for the rest. Use vhsbox from the personal development toolkit when its build or verification mode fits. Some bundled FFmpeg builds lack the `rawvideo` demuxer and the default null encoder. The helper uses PNG input and an explicit PNG encoder for decode verification.

Inspect decoded frames from every scene, including the settled command at about 4.5 seconds. Check the font size, cropping, contrast, actual values, and end link. The helper reports technical checks and hashes. Visual readability needs an actual review.

Deliver `<tool>-demo.mp4`, `<tool>-poster.png`, and a launch-kit note with a clickable poster, the demo outcome, validated public quick-start, alt text, and copy sized for each requested channel. Use the repository's quick-start until a package install command is publicly verified. Keep the source revision, sample used, and final verification in production notes.

The approved Handoffpack demo showed a Git checkout becoming a handoff with the branch, commit, changed file, and test command. The OGForge demo showed the actual preview card and its PNG and SVG outputs from a synthetic package.json.
