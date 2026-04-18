Drop the production master sequence into this directory as one continuous frame run.

Required naming convention:

- `frame_0001.webp`
- `frame_0002.webp`
- `frame_0003.webp`
- ...
- `frame_0960.webp`

Important rules:

- Keep all 960 frames in this single folder.
- Use one file extension for the whole set.
- Preferred format is `webp`.
- Supported formats are probed in this order: `webp`, `png`, `jpg`, `jpeg`.
- Use four-digit zero padding exactly as shown above.
- Do not split the animation into separate subfolders for rotation, explosion, and glove placement.

Sequence contract used by the current build:

- Frames `0001-0240`: horizontal to vertical orientation reveal.
- Frames `0241-0720`: exploded engineering reveal and reassembly.
- Frames `0721-0960`: glove sliding onto the device.

The page treats the entire set as one fluid animation mapped across scroll from start to finish. The storytelling copy is still segmented on top of that master sequence, but the image playback itself is continuous.

Once `frame_0001` exists in this folder, the canvas will automatically switch from the procedural fallback preview to the real rendered sequence.
