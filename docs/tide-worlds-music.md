# 折页之间：原声与来源

The game assembles new Web Audio performances of scores, not third-party recordings. Mutopia source links identify the typeset editions and their licenses. Scene cues use synthesized timbres, track-specific tempo changes, bounded excerpts, quiet ambience, and authored puzzle feedback. No sound starts before an explicit user gesture. Music is selected on entry to a world and continues across its pages; solving momentarily ducks the music for the scene cue. Leaving a world or muting cancels scheduling. Hidden tabs suspend sound.

| Scene | Work | Note source |
| --- | --- | --- |
| 潮汐邮局 | Erik Satie, Gymnopédie No. 1 | [Mutopia #37](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=37), Public Domain |
| 玻璃温室 | Robert Schumann, Melodie, Op. 68 No. 1 | [Mutopia #647](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=647), Philippe Hézaine, [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/) |
| 失时钟楼 | J. S. Bach, Prelude in C major, BWV 846 | [Mutopia #5](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=5), Public Domain |
| 雪山末班车 | P. I. Tchaikovsky, Old French Song | [Mutopia #2080](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2080), Public Domain |
| 影子剧场 | Edvard Grieg, Anitra's Dance, from Peer Gynt Suite I | [Mutopia #281](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=281), Public Domain (use anitrasdance.mid from the MIDI ZIP) |
| 沙海观星台 | W. A. Mozart, Fantasia in D minor, K. 397 | [Mutopia #2034](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2034), Public Domain |
| 深海回声站 | Claude Debussy, Première Arabesque | [Mutopia #1777](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1777), Public Domain |

To regenerate, download the listed MIDI scores as tide.mid, garden.mid, clock.mid, snow.mid, shadow.mid, desert.mid and deep.mid into a directory. With mido installed, run python scripts/prepare-folded-scores.py DIRECTORY. Modules contain rounded timing, note length, note, velocity and channel information; they are loaded only when sound is enabled and a scene is selected. A score excerpt may omit part of the composition.

The separate adapted garden cue (scores/garden.js) and the garden performance made from it are distributed under CC BY-SA 2.5, attributed to Philippe Hézaine / the Mutopia Project. Changes: excerpting, tempo, note formatting, and resynthesis with game-specific instrumentation. Other cues use public-domain Mutopia scores; scoring code and the rest of the game are separate.
