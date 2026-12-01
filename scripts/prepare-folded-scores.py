"""Convert verified Mutopia MIDI scores into compact, scene-specific browser cue modules.

Run from the repository root: python scripts/prepare-folded-scores.py <midi-dir>
Requires mido only for generation, not for game builds.
Input names are listed below; see docs/tide-worlds-music.md for sources.
"""
from collections import defaultdict, deque
import json
from pathlib import Path
import sys
import mido

# Start, end and playback time stretch, in source seconds.
CUES = {'tide':(0,36,1.03), 'garden':(0,32,0.91), 'clock':(0,32,0.90),
        'snow':(0,55.29,1.04), 'shadow':(2.25,36,1.12), 'desert':(0,37.5,1.03),
        'deep':(0,29.999,1.17)}

def render(mid, start, end, stretch):
    cursor=0
    pending=defaultdict(deque)
    notes=[]
    for event in mido.MidiFile(mid):
        cursor+=event.time
        if event.type not in ('note_on','note_off'):
            continue
        key=event.channel,event.note
        if event.type=='note_on' and event.velocity:
            pending[key].append((cursor,event.velocity))
        elif pending[key]:
            moment,velocity=pending[key].popleft()
            if start-0.0005<=moment<end-0.0005:
                at=max(0,round((moment-start)*stretch*100))
                dur=max(5,round((min(cursor,end)-moment)*stretch*100))
                notes.append((at,event.note,dur,velocity,event.channel))
    return sorted(set(notes))

def main():
    origin=Path(sys.argv[1])
    folder=Path('packages/games/src/tide-worlds/scores')
    folder.mkdir(parents=True,exist_ok=True)
    for scene,(start,end,stretch) in CUES.items():
        notes=render(origin/(scene+'.mid'),start,end,stretch)
        assert notes and max(n[0] for n in notes)<round((end-start)*stretch*100)
        info='// Adapted score cue, see docs/tide-worlds-music.md.'
        if scene=='garden':
            info+=' Philippe Hézaine / Mutopia, CC BY-SA 2.5.'
        parts=[','.join(json.dumps(n,separators=(',',':')) for n in notes[i:i+7]) for i in range(0,len(notes),7)]
        text=info+'\nexport default { length:'+str(round((end-start)*stretch,2))+', notes:[\n'+',\n'.join(parts)+'\n] };\n'
        (folder/(scene+'.js')).write_text(text)
if __name__=='__main__':
    main()
