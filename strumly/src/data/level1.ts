import type { Level } from '../lib/types';

export const level1: Level = {
  id: 'l1',
  number: 1,
  title: 'Foundations',
  subtitle: 'From zero to your first chords and strums',
  color: '#FF783F',
  modules: [
    // ------------------------------------------------------------------
    {
      id: 'm1',
      title: 'Know Your Guitar',
      description: 'Parts of the guitar, how to hold it, string names and tuning.',
      icon: '🎸',
      lessons: [
        {
          id: 'm1l1',
          title: 'Meet Your Guitar',
          summary: 'Learn the parts of the guitar and what each one does.',
          minutes: 5, xp: 20,
          skill: 'Name every part of the guitar and know what it does.',
          blocks: [
            { type: 'art', art: 'anatomy', title: 'Parts of the guitar', text: 'Headstock and tuning pegs on the left, the neck with its frets in the middle, the body with the sound hole and bridge on the right.' },
            { type: 'text', title: 'The three big sections', text: 'Every guitar has a headstock (where the tuning pegs live), a neck (with the fretboard and frets) and a body (which makes the sound louder on an acoustic, or holds the pickups on an electric).' },
            { type: 'list', title: 'Parts to know', items: ['Tuning pegs (machine heads) – turn these to change the pitch of each string.', 'Nut – the small bar at the top of the neck that the strings rest on.', 'Frets – the metal strips across the neck. Pressing a string behind a fret changes its note.', 'Fret markers – dots at frets 3, 5, 7, 9, 12 to help you find your place.', 'Sound hole / pickups – where the sound comes from.', 'Bridge – anchors the strings to the body.'] },
            { type: 'tip', text: 'Fret 12 usually has two dots. The note at fret 12 is the same as the open string, one octave higher.' },
          ],
          exercises: [
            { id: 'm1l1e1', kind: 'quiz', title: 'Parts check', instructions: 'Answer these quick questions.', xp: 10, questions: [
              { q: 'Which part do you turn to tune a string?', options: ['Bridge', 'Tuning peg', 'Nut', 'Fret marker'], answer: 1 },
              { q: 'What are frets?', options: ['The strings', 'Metal strips across the neck', 'Dots on the neck', 'The guitar body'], answer: 1, explain: 'Frets divide the neck into semitones (half steps).' },
              { q: 'Which fret usually has two dots?', options: ['3', '7', '12', '5'], answer: 2 },
            ] },
          ],
        },
        {
          id: 'm1l2',
          title: 'Holding the Guitar',
          summary: 'Posture, hand position and how to avoid aches.',
          minutes: 5, xp: 20,
          skill: 'Sit with the guitar in a relaxed, playable position.',
          blocks: [
            { type: 'text', title: 'Sitting position', text: 'Sit on the front edge of a chair without armrests. Rest the waist of the guitar on your right thigh (if you are right-handed). The neck should tilt slightly upwards. Keep your back straight and your shoulders relaxed.' },
            { type: 'text', title: 'Fretting hand', text: 'Place your thumb on the back of the neck, roughly behind your middle finger. Curl your fingers so you press the strings with the very tips. Imagine holding a tennis ball.' },
            { type: 'text', title: 'Strumming hand', text: 'Let your forearm rest lightly on the top edge of the body. Your wrist should be loose; the movement comes from the wrist and forearm, not the shoulder.' },
            { type: 'callout', title: 'Left-handed?', text: 'Simply mirror every instruction. Strumly diagrams can be flipped in Profile → Preferences.' },
            { type: 'tip', text: 'If your fingertips hurt in the first weeks, that is normal. Short daily sessions build calluses faster than one long session.' },
          ],
          exercises: [
            { id: 'm1l2e1', kind: 'quiz', title: 'Posture check', instructions: 'Pick the best answer.', xp: 10, questions: [
              { q: 'Where should your fretting-hand thumb sit?', options: ['Over the top of the neck', 'On the back of the neck', 'On the fretboard', 'Under the body'], answer: 1 },
              { q: 'Which part of the finger presses the string?', options: ['The pad', 'The fingertip', 'The knuckle', 'The nail'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm1l3',
          title: 'String Names',
          summary: 'Learn the six open strings: E A D G B e.',
          minutes: 6, xp: 25,
          skill: 'Name all six strings from memory.',
          blocks: [
            { type: 'text', title: 'From thick to thin', text: 'The thickest string (closest to the ceiling) is the 6th string, low E. Then A (5th), D (4th), G (3rd), B (2nd) and the thin high e (1st).' },
            { type: 'fretboard', title: 'The open strings', frets: [0, 3], highlight: [ { string: 6, fret: 0, label: 'E' }, { string: 5, fret: 0, label: 'A' }, { string: 4, fret: 0, label: 'D' }, { string: 3, fret: 0, label: 'G' }, { string: 2, fret: 0, label: 'B' }, { string: 1, fret: 0, label: 'e' } ] },
            { type: 'art', art: 'strings', title: 'Thick to thin', text: 'Strings are numbered from the thinnest: the high e is string 1 and the low E is string 6.' },
            { type: 'callout', title: 'Memory hook', text: '"Eddie Ate Dynamite, Good Bye Eddie" – E A D G B E from thick to thin.' },
            { type: 'tip', text: 'Strings are numbered 1 to 6 from the thinnest. The thinnest string is string 1 even though it is closest to the floor.' },
          ],
          exercises: [
            { id: 'm1l3e1', kind: 'fret-find', title: 'Find the open strings', instructions: 'Tap the open string that matches the note name.', xp: 15, notes: ['E', 'A', 'D', 'G', 'B'], maxFret: 0 },
            { id: 'm1l3e2', kind: 'quiz', title: 'String numbers', instructions: 'Which string is which?', xp: 10, questions: [
              { q: 'Which string is the thickest?', options: ['String 1', 'String 6', 'String 3', 'String 4'], answer: 1 },
              { q: 'What is the name of string 2?', options: ['G', 'B', 'D', 'A'], answer: 1 },
              { q: 'Which two strings share a name?', options: ['A and D', 'G and B', 'Strings 1 and 6', 'Strings 2 and 5'], answer: 2 },
            ] },
          ],
        },
        {
          id: 'm1l4',
          title: 'Tuning Your Guitar',
          summary: 'Use the Strumly tuner and understand sharp vs flat.',
          minutes: 6, xp: 25,
          skill: 'Tune all six strings with a tuner.',
          blocks: [
            { type: 'text', title: 'Why tune?', text: 'Even a perfect chord shape sounds wrong on an out-of-tune guitar. Tune every time you pick it up – it takes one minute.' },
            { type: 'list', title: 'How to use a tuner', items: ['Open Guitar Tools → Tuner and allow microphone access.', 'Pluck one string clearly and let it ring.', 'If the needle is left of centre the string is flat – tighten the peg to raise the pitch.', 'If it is right of centre the string is sharp – loosen the peg a little.', 'Always finish by tuning UP to the note, which keeps the string stable.'] },
            { type: 'tip', text: 'Turn pegs in small movements. New strings stretch and go flat quickly – that is normal.' },
          ],
          exercises: [
            { id: 'm1l4e1', kind: 'quiz', title: 'Tuning check', instructions: 'Think it through.', xp: 10, questions: [
              { q: 'Your string is flat. What do you do?', options: ['Loosen the peg', 'Tighten the peg', 'Change the string', 'Press harder'], answer: 1 },
              { q: 'Why tune up to the note rather than down?', options: ['It sounds louder', 'It keeps the string from slipping flat', 'It is faster', 'No reason'], answer: 1 },
            ] },
          ],
        },
      ],
      assessment: {
        id: 'm1a', title: 'Know Your Guitar – Assessment', passMark: 0.8, xp: 50,
        questions: [
          { q: 'Which string is string 1?', options: ['Low E (thickest)', 'High e (thinnest)', 'G', 'A'], answer: 1 },
          { q: 'What do frets divide the neck into?', options: ['Octaves', 'Half steps (semitones)', 'Whole steps', 'Chords'], answer: 1 },
          { q: 'Order the strings from thick to thin:', options: ['E B G D A E', 'E A D G B E', 'A D G B E E', 'E G A D B E'], answer: 1 },
          { q: 'A string sounds sharp. You should:', options: ['Tighten it', 'Loosen it', 'Replace it', 'Ignore it'], answer: 1 },
          { q: 'The fretting-hand thumb belongs:', options: ['On the back of the neck', 'Wrapped over the top', 'On the strings', 'On the body'], answer: 0 },
        ],
        practical: [
          { id: 'm1ap1', kind: 'fret-find', title: 'Name that string', instructions: 'Tap the correct open string.', xp: 0, notes: ['E', 'A', 'D', 'G', 'B'], maxFret: 0 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm2',
      title: 'First Sounds',
      description: 'Fretting notes cleanly, picking, finger numbers and reading tab.',
      icon: '👆',
      lessons: [
        {
          id: 'm2l1',
          title: 'Fretting a Clean Note',
          summary: 'Press just behind the fret with your fingertip.',
          minutes: 6, xp: 25,
          skill: 'Play single notes that ring clearly without buzzing.',
          blocks: [
            { type: 'text', title: 'Where to press', text: 'Press the string just behind the fret wire (towards the headstock side), not on top of it and not in the middle of the fret space. Use the fingertip and press only as hard as needed for a clean sound.' },
            { type: 'art', art: 'fretting', title: 'Where the fingertip goes', text: 'Right behind the fret wire the string needs the least pressure and rings cleanly. In the middle of the space it buzzes.' },
            { type: 'text', title: 'Finger numbers', text: 'Guitar uses numbers for the fretting hand: 1 = index, 2 = middle, 3 = ring, 4 = pinky. Chord diagrams use these numbers.' },
            { type: 'fretboard', title: 'Try this: fret 1, 2, 3 on the high e string', frets: [0, 4], highlight: [ { string: 1, fret: 1, label: '1' }, { string: 1, fret: 2, label: '2' }, { string: 1, fret: 3, label: '3' } ] },
            { type: 'tip', text: 'Buzzing? Move closer to the fret wire. Muted? Arch your finger more so it does not touch the neighbouring string.' },
          ],
          exercises: [
            { id: 'm2l1e1', kind: 'tab-play', title: 'The finger walk', instructions: 'Play frets 1, 2, 3, 4 on the high e string with fingers 1, 2, 3, 4. Then do the same on the B string. Use the metronome at 60 BPM, one note per click.', xp: 15, bpm: 60, tab: ['1-2-3-4-------', '--------1-2-3-4', '---------------', '---------------', '---------------', '---------------'] },
          ],
        },
        {
          id: 'm2l2',
          title: 'Picking and Plucking',
          summary: 'Holding a pick and alternate picking basics.',
          minutes: 6, xp: 25,
          skill: 'Hold a pick correctly and pick single strings with down and up strokes.',
          blocks: [
            { type: 'text', title: 'Holding the pick', text: 'Curl your index finger and place the pick on its side, pointing outward. Rest your thumb on top so only a few millimetres of pick show. Hold it firmly but not tensely.' },
            { type: 'text', title: 'Down and up', text: 'A downstroke (⬇) moves towards the floor; an upstroke (⬆) moves towards the ceiling. Alternating down-up-down-up is called alternate picking and is the engine of fast playing.' },
            { type: 'callout', title: 'No pick? No problem', text: 'Classical and fingerstyle players use the thumb (p), index (i), middle (m) and ring (a) fingers instead.' },
          ],
          exercises: [
            { id: 'm2l2e1', kind: 'rhythm-tap', title: 'Alternate picking tap', instructions: 'Tap in time with the metronome, alternating left and right of the pad as if picking down and up.', xp: 15, bpm: 70, bars: 4 },
          ],
        },
        {
          id: 'm2l3',
          title: 'Reading Guitar Tab',
          summary: 'Tablature tells you which string and fret to play.',
          minutes: 7, xp: 30,
          skill: 'Read simple tablature and play it.',
          blocks: [
            { type: 'text', title: 'Six lines, six strings', text: 'Tab has six horizontal lines. The TOP line is the thin high e string and the BOTTOM line is the thick low E. Numbers tell you which fret to press (0 = open string). Read left to right.' },
            { type: 'tab', tabLabel: 'Your first riff: notes on the low E and A strings', tab: ['---------------', '---------------', '---------------', '---------------', '--------0-2-3--', '0-2-3----------'] },
            { type: 'text', text: 'Numbers stacked vertically are played together (that is a chord). Numbers one after another are played one at a time.' },
            { type: 'tip', text: 'Tab does not usually show rhythm, so listen to the song or use Strumly\'s metronome count to keep it even.' },
          ],
          exercises: [
            { id: 'm2l3e1', kind: 'tab-play', title: 'Play the riff', instructions: 'Play this tab slowly and evenly at 60 BPM. Each number is one beat.', xp: 20, bpm: 60, tab: ['---------------', '---------------', '---------------', '---------------', '--------0-2-3--', '0-2-3----------'] },
            { id: 'm2l3e2', kind: 'quiz', title: 'Tab reading', instructions: 'Decode the tab.', xp: 10, questions: [
              { q: 'In tab, the top line represents which string?', options: ['Low E (thick)', 'High e (thin)', 'A', 'D'], answer: 1 },
              { q: 'What does "0" mean?', options: ['Do not play', 'Open string', 'Fret 10', 'Mute'], answer: 1 },
              { q: 'Numbers stacked vertically mean…', options: ['Play fast', 'Play together', 'Play one after another', 'Skip them'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm2l4',
          title: 'Your First Melody',
          summary: 'Play a recognisable tune using single notes.',
          minutes: 8, xp: 35,
          skill: 'Play a simple melody across two strings in time.',
          blocks: [
            { type: 'text', title: 'Ode to Joy', text: 'This melody uses only the B and high e strings. Fingers: use finger 1 for fret 1, finger 3 for fret 3.' },
            { type: 'tab', tabLabel: 'Ode to Joy (first phrase)', tab: ['0-0-1-3-3-1-0---', '--------------3-', '----------------', '----------------', '----------------', '----------------'] },
            { type: 'tab', tabLabel: 'Second phrase', tab: ['----0-0-1-3-3-1-0-', '3-3---------------', '------------------', '------------------', '------------------', '------------------'] },
            { type: 'tip', text: 'Say the fret numbers out loud as you play. Speed comes later; evenness comes first.' },
          ],
          exercises: [
            { id: 'm2l4e1', kind: 'tab-play', title: 'Play Ode to Joy', instructions: 'Play both phrases with the metronome at 70 BPM. Aim for every note to ring cleanly.', xp: 25, bpm: 70, tab: ['0-0-1-3-3-1-0-----0-0-1-3-3-1-0-', '--------------3-3-3-------------', '--------------------------------', '--------------------------------', '--------------------------------', '--------------------------------'] },
          ],
        },
      ],
      assessment: {
        id: 'm2a', title: 'First Sounds – Assessment', passMark: 0.8, xp: 60,
        questions: [
          { q: 'Where should you press a string for a clean note?', options: ['On top of the fret wire', 'Just behind the fret wire', 'In the middle of the fret', 'Anywhere'], answer: 1 },
          { q: 'Finger 3 is the…', options: ['Index', 'Middle', 'Ring', 'Pinky'], answer: 2 },
          { q: 'In tab, a "3" on the bottom line means:', options: ['Fret 3 on the high e string', 'Fret 3 on the low E string', 'Play 3 times', 'String 3'], answer: 1 },
          { q: 'An upstroke moves the pick…', options: ['Towards the floor', 'Towards the ceiling', 'Sideways', 'Into the sound hole'], answer: 1 },
          { q: 'Alternate picking means:', options: ['Only downstrokes', 'Down-up-down-up', 'Picking every other string', 'Using two picks'], answer: 1 },
        ],
        practical: [
          { id: 'm2ap1', kind: 'rhythm-tap', title: 'Steady tapping', instructions: 'Tap on each click for 4 bars.', xp: 0, bpm: 70, bars: 4 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm3',
      title: 'First Chords',
      description: 'Em, E, Am, A and D – the five chords that unlock hundreds of songs.',
      icon: '🖐️',
      lessons: [
        {
          id: 'm3l1',
          title: 'Reading Chord Diagrams',
          summary: 'A chord diagram is a picture of the fretboard.',
          minutes: 5, xp: 25,
          skill: 'Read any chord diagram.',
          blocks: [
            { type: 'text', title: 'How to read it', text: 'The vertical lines are the strings (low E on the left, high e on the right). Horizontal lines are frets. Dots show where fingers go, with the finger number inside. An "O" above a string means play it open, an "X" means do not play it.' },
            { type: 'chord', chord: 'Em', title: 'Example: E minor' },
            { type: 'tip', text: 'Tap any chord diagram in Strumly to hear how it should sound.' },
          ],
          exercises: [
            { id: 'm3l1e1', kind: 'quiz', title: 'Diagram decoding', instructions: 'Decode the diagram symbols.', xp: 10, questions: [
              { q: 'An "X" above a string means…', options: ['Play it open', 'Do not play it', 'Play it twice', 'Use the pinky'], answer: 1 },
              { q: 'The leftmost vertical line is…', options: ['High e', 'Low E', 'The nut', 'Fret 1'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm3l2',
          title: 'E minor and E major',
          summary: 'Your first two chords share two fingers.',
          minutes: 8, xp: 35,
          skill: 'Play Em and E cleanly and switch between them.',
          blocks: [
            { type: 'chords', chords: ['Em', 'E'], title: 'Em → E' },
            { type: 'list', title: 'Steps', items: ['Place finger 2 on the A string, fret 2.', 'Place finger 3 on the D string, fret 2. Strum all six strings – that is E minor.', 'Keep both fingers down and add finger 1 on the G string, fret 1. Strum again – E major.', 'Hear how E sounds brighter (happy) and Em sounds darker (sad).'] },
            { type: 'tip', text: 'Strum slowly, one string at a time, and listen for any muted or buzzing strings. Fix one string at a time.' },
          ],
          exercises: [
            { id: 'm3l2e1', kind: 'chord-build', title: 'Build the chords', instructions: 'Place the fingers for each chord on the diagram.', xp: 15, chords: ['Em', 'E'] },
            { id: 'm3l2e2', kind: 'chord-change', title: 'One-minute changes: Em ↔ E', instructions: 'Switch between Em and E as many times as you can in 60 seconds. Count each clean change.', xp: 20, chords: ['Em', 'E'], targetChanges: 20 },
          ],
        },
        {
          id: 'm3l3',
          title: 'A minor and A major',
          summary: 'Am is the E shape moved one string down.',
          minutes: 8, xp: 35,
          skill: 'Play Am and A and switch from Em.',
          blocks: [
            { type: 'chords', chords: ['Am', 'A'], title: 'Am and A' },
            { type: 'text', title: 'The secret', text: 'Am uses exactly the same finger shape as E major, moved one string towards the floor. Do not strum the low E string.' },
            { type: 'text', title: 'A major', text: 'Three fingers in a row on fret 2 (D, G and B strings). It is a squeeze – try angling your hand so the fingertips line up.' },
            { type: 'tip', text: 'For A major some players use just one finger laid flat across the three strings (a mini barre). Try both.' },
          ],
          exercises: [
            { id: 'm3l3e1', kind: 'chord-build', title: 'Build Am and A', instructions: 'Place the fingers for each chord.', xp: 15, chords: ['Am', 'A'] },
            { id: 'm3l3e2', kind: 'chord-change', title: 'One-minute changes: Em ↔ Am', instructions: 'Switch between Em and Am for 60 seconds.', xp: 20, chords: ['Em', 'Am'], targetChanges: 20 },
          ],
        },
        {
          id: 'm3l4',
          title: 'D major',
          summary: 'The triangle chord.',
          minutes: 8, xp: 35,
          skill: 'Play D and switch between A, D and E.',
          blocks: [
            { type: 'chord', chord: 'D', title: 'D major' },
            { type: 'list', title: 'Steps', items: ['Finger 1 on the G string, fret 2.', 'Finger 2 on the high e string, fret 2.', 'Finger 3 on the B string, fret 3.', 'Strum only the top four strings (D, G, B, e).'] },
            { type: 'callout', title: 'Three-chord magic', text: 'A, D and E together form the "I–IV–V" in the key of A. Thousands of songs use only these three chords.' },
          ],
          exercises: [
            { id: 'm3l4e1', kind: 'chord-build', title: 'Build D', instructions: 'Place the fingers for D major.', xp: 15, chords: ['D'] },
            { id: 'm3l4e2', kind: 'chord-change', title: 'One-minute changes: A ↔ D', instructions: 'Switch between A and D for 60 seconds.', xp: 20, chords: ['A', 'D'], targetChanges: 15 },
            { id: 'm3l4e3', kind: 'chord-quiz', title: 'Name that chord', instructions: 'Look at the diagram and pick the chord name.', xp: 15, chords: ['Em', 'E', 'Am', 'A', 'D'] },
          ],
        },
      ],
      assessment: {
        id: 'm3a', title: 'First Chords – Assessment', passMark: 0.8, xp: 80,
        questions: [
          { q: 'Which chord uses only two fingers?', options: ['A', 'D', 'Em', 'E'], answer: 2 },
          { q: 'Am has the same shape as which chord?', options: ['D', 'E', 'A', 'Em'], answer: 1 },
          { q: 'How many strings do you strum for D major?', options: ['6', '5', '4', '3'], answer: 2 },
          { q: 'Which string is NOT played in Am?', options: ['Low E', 'A', 'D', 'High e'], answer: 0 },
        ],
        practical: [
          { id: 'm3ap1', kind: 'chord-quiz', title: 'Identify the chords', instructions: 'Name each chord from its diagram.', xp: 0, chords: ['Em', 'E', 'Am', 'A', 'D'] },
          { id: 'm3ap2', kind: 'chord-build', title: 'Build from memory', instructions: 'Place the fingers for each chord.', xp: 0, chords: ['E', 'Am', 'D'] },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm4',
      title: 'Strumming Basics',
      description: 'Down strums, up strums, counting and your first patterns.',
      icon: '🎵',
      lessons: [
        {
          id: 'm4l1',
          title: 'Counting to Four',
          summary: 'Most songs count 1-2-3-4. Feel the beat before you strum.',
          minutes: 5, xp: 25,
          skill: 'Count a steady 4/4 beat and strum on each count.',
          blocks: [
            { type: 'text', title: 'The pulse', text: 'Music has a steady pulse called the beat. Most pop and rock songs group beats into fours: 1, 2, 3, 4, 1, 2, 3, 4. Each group of four is a bar.' },
            { type: 'strum', title: 'Pattern 1: all downstrokes', pattern: 'D - D - D - D -' },
            { type: 'text', text: 'Hold an Em chord and strum down on every count. Keep your wrist loose and keep moving even between strums – the hand never stops.' },
            { type: 'tip', text: 'Tap your foot on every beat. Your foot is your built-in metronome.' },
          ],
          exercises: [
            { id: 'm4l1e1', kind: 'strum-tap', title: 'Four downstrums', instructions: 'Tap the pad on every D in time with the metronome.', xp: 15, pattern: 'D - D - D - D -', bpm: 70, bars: 4 },
          ],
        },
        {
          id: 'm4l2',
          title: 'Adding Upstrokes',
          summary: 'Fill the "and" between the beats.',
          minutes: 7, xp: 30,
          skill: 'Strum eighth notes: down on the beat, up on the "and".',
          blocks: [
            { type: 'text', title: 'Counting the "and"', text: 'Between each beat there is an off-beat we call "and". Count "1 and 2 and 3 and 4 and". Downstrokes fall on the numbers, upstrokes on the "ands".' },
            { type: 'strum', title: 'Pattern 2: down-up on every beat', pattern: 'D U D U D U D U' },
            { type: 'tip', text: 'On upstrokes you only need to catch the top three or four strings. That is normal and sounds great.' },
          ],
          exercises: [
            { id: 'm4l2e1', kind: 'strum-tap', title: 'Down-up strumming', instructions: 'Tap on every D and U with the metronome on eighth notes.', xp: 20, pattern: 'D U D U D U D U', bpm: 70, bars: 4 },
          ],
        },
        {
          id: 'm4l3',
          title: 'The Universal Strum',
          summary: 'D D U U D U – the pattern that fits almost any song.',
          minutes: 8, xp: 35,
          skill: 'Play the most common strumming pattern in popular music.',
          blocks: [
            { type: 'strum', title: 'Pattern 3: D - D U - U D U', pattern: 'D - D U - U D U' },
            { type: 'text', title: 'The trick', text: 'Your hand keeps moving down-up the whole time. On beat "1 and" and on "3" you simply miss the strings on the way back. Never stop the hand.' },
            { type: 'callout', title: 'Why it works', text: 'The missed strum on beat 3 creates a syncopated feel that gives songs their bounce.' },
          ],
          exercises: [
            { id: 'm4l3e1', kind: 'strum-tap', title: 'Universal strum', instructions: 'Tap only on the D and U slots. Leave the "-" slots silent while your hand keeps moving.', xp: 25, pattern: 'D - D U - U D U', bpm: 70, bars: 4 },
            { id: 'm4l3e2', kind: 'quiz', title: 'Rhythm check', instructions: 'Quick theory.', xp: 10, questions: [
              { q: 'How many beats in a bar of 4/4?', options: ['2', '3', '4', '8'], answer: 2 },
              { q: 'Upstrokes usually fall on…', options: ['The numbers', 'The "ands"', 'Beat 1 only', 'Beat 4 only'], answer: 1 },
              { q: 'During a "miss" in a strumming pattern, your hand should…', options: ['Stop', 'Keep moving', 'Mute the strings', 'Switch chords'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm4l4',
          title: 'Playing with a Metronome',
          summary: 'Practise at a slow tempo and speed up gradually.',
          minutes: 6, xp: 30,
          skill: 'Use the metronome to build steady timing.',
          blocks: [
            { type: 'text', title: 'Slow is smooth, smooth is fast', text: 'Start every new pattern at 60 BPM. When you can play it perfectly 4 times in a row, add 5 BPM. This is how professionals practise.' },
            { type: 'list', title: 'Metronome routine', items: ['Pick a chord you know (Em is perfect).', 'Set Guitar Tools → Metronome to 60 BPM.', 'Play the universal strum for 8 bars.', 'If it was clean, bump to 65. If not, stay or go slower.'] },
          ],
          exercises: [
            { id: 'm4l4e1', kind: 'strum-tap', title: 'Tempo climb', instructions: 'Play the universal strum at 85 BPM.', xp: 25, pattern: 'D - D U - U D U', bpm: 85, bars: 4 },
          ],
        },
      ],
      assessment: {
        id: 'm4a', title: 'Strumming Basics – Assessment', passMark: 0.8, xp: 80,
        questions: [
          { q: 'In 4/4 time, how do you count eighth notes?', options: ['1 2 3 4', '1 and 2 and 3 and 4 and', '1 e and a', 'Down up'], answer: 1 },
          { q: 'The universal strum is…', options: ['D D D D', 'D U D U D U D U', 'D - D U - U D U', 'U U D D'], answer: 2 },
          { q: 'When should you increase the metronome tempo?', options: ['After one try', 'When it is clean several times in a row', 'Never', 'Immediately'], answer: 1 },
        ],
        practical: [
          { id: 'm4ap1', kind: 'strum-tap', title: 'Universal strum at 80', instructions: 'Tap the pattern accurately for 4 bars.', xp: 0, pattern: 'D - D U - U D U', bpm: 80, bars: 4 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm5',
      title: 'Your First Songs',
      description: 'Combine chords and strums into real progressions.',
      icon: '🎤',
      lessons: [
        {
          id: 'm5l1',
          title: 'Chord Progressions',
          summary: 'Songs are built from repeating chord sequences.',
          minutes: 7, xp: 30,
          skill: 'Play a two-chord progression in time.',
          blocks: [
            { type: 'text', title: 'What is a progression?', text: 'A chord progression is a sequence of chords that repeats. Each chord usually lasts one bar (four beats). Em → Am is the simplest progression and appears in countless songs.' },
            { type: 'chords', chords: ['Em', 'Am'], title: '| Em | Am | Em | Am |' },
            { type: 'strum', title: 'Use all downstrokes first', pattern: 'D - D - D - D -' },
            { type: 'tip', text: 'Start moving your fingers to the next chord on beat 4 – even if you lift them early. Changing late sounds worse than cutting a strum short.' },
          ],
          exercises: [
            { id: 'm5l1e1', kind: 'chord-change', title: 'Em ↔ Am in rhythm', instructions: 'Switch chords every bar for 60 seconds at 60 BPM. Count your clean changes.', xp: 20, chords: ['Em', 'Am'], targetChanges: 15, bpm: 60 },
          ],
        },
        {
          id: 'm5l2',
          title: 'The Three-Chord Song',
          summary: 'A, D and E: the engine of rock and roll.',
          minutes: 9, xp: 40,
          skill: 'Play a I–IV–V progression with the universal strum.',
          blocks: [
            { type: 'chords', chords: ['A', 'D', 'E'], title: '| A | D | E | A |' },
            { type: 'text', title: 'Song form', text: 'Play A for one bar, D for one bar, E for one bar, then back to A. Repeat. Use the universal strum once the changes feel comfortable.' },
            { type: 'callout', title: 'Songs that use this', text: 'Twist and Shout, La Bamba, Wild Thing and thousands more use just these three chords.' },
          ],
          exercises: [
            { id: 'm5l2e1', kind: 'chord-change', title: 'A → D → E loop', instructions: 'Loop the progression for 60 seconds, counting clean changes.', xp: 25, chords: ['A', 'D', 'E'], targetChanges: 18 },
            { id: 'm5l2e2', kind: 'strum-tap', title: 'Strum the progression', instructions: 'Tap the universal strum while imagining the chord changes on each bar.', xp: 20, pattern: 'D - D U - U D U', bpm: 75, bars: 4 },
          ],
        },
        {
          id: 'm5l3',
          title: 'Smooth Chord Changes',
          summary: 'Anchor fingers and economy of motion.',
          minutes: 7, xp: 35,
          skill: 'Use anchor fingers to change chords faster.',
          blocks: [
            { type: 'text', title: 'Anchor fingers', text: 'When two chords share a finger position, keep that finger down while the others move. Em → E keeps fingers 2 and 3. Am → E keeps the exact shape – it just slides across.' },
            { type: 'text', title: 'Pivot and minimal movement', text: 'Look at where your fingers are going before you move. Lift only as high as needed – a few millimetres above the strings.' },
            { type: 'list', title: 'Practice method', items: ['Form chord 1. Freeze.', 'Form chord 2 slowly, watching each finger.', 'Repeat 10 times without strumming.', 'Now add a single strum per chord.'] },
          ],
          exercises: [
            { id: 'm5l3e1', kind: 'chord-change', title: 'Speed round: Am ↔ E', instructions: 'Use the shared shape to switch quickly. 60 seconds.', xp: 25, chords: ['Am', 'E'], targetChanges: 25 },
          ],
        },
        {
          id: 'm5l4',
          title: 'Play Your First Song',
          summary: 'Put it all together: four chords, one strum, one song.',
          minutes: 10, xp: 50,
          skill: 'Perform a complete four-chord song from start to finish.',
          blocks: [
            { type: 'chords', chords: ['Em', 'D', 'A', 'Em'], title: '| Em | D | A | Em |' },
            { type: 'strum', title: 'Pattern', pattern: 'D - D U - U D U' },
            { type: 'text', title: 'Structure', text: 'Verse: play the progression 4 times. Chorus: play | D | A | Em | Em | 2 times. Then back to the verse. Finish on a single strum of Em and let it ring.' },
            { type: 'callout', title: 'You did it', text: 'If you can play this with the metronome at 70 BPM, you are officially a guitar player. Everything from here builds on what you already know.' },
          ],
          exercises: [
            { id: 'm5l4e1', kind: 'tab-play', title: 'Full performance', instructions: 'Play the full song (verse ×4, chorus ×2, verse ×4) at 70 BPM with the universal strum.', xp: 40, bpm: 70, tab: ['0---2---0---0---', '0---3---2---0---', '0---2---2---0---', '2---0---2---2---', '2-------0---2---', '0-----------0---'] },
          ],
        },
      ],
      assessment: {
        id: 'm5a', title: 'Level 1 Final – Your First Songs', passMark: 0.8, xp: 120,
        questions: [
          { q: 'A chord progression is…', options: ['A single chord', 'A repeating sequence of chords', 'A scale', 'A strumming pattern'], answer: 1 },
          { q: 'An anchor finger is…', options: ['A finger that stays in place between chords', 'Your thumb', 'The pinky', 'A finger that mutes strings'], answer: 0 },
          { q: 'When should you start moving to the next chord?', options: ['Beat 1 of the new bar', 'Slightly before the new bar', 'After the first strum', 'Whenever'], answer: 1 },
          { q: 'The chords A, D and E are the I, IV and V of which key?', options: ['E', 'D', 'A', 'G'], answer: 2 },
          { q: 'Which pattern is D - D U - U D U?', options: ['The universal strum', 'All downstrokes', 'Eighth-note strum', 'A fingerpicking pattern'], answer: 0 },
        ],
        practical: [
          { id: 'm5ap1', kind: 'chord-quiz', title: 'Chord recognition', instructions: 'Name each chord.', xp: 0, chords: ['Em', 'E', 'Am', 'A', 'D'] },
          { id: 'm5ap2', kind: 'strum-tap', title: 'Strum test', instructions: 'Tap the universal strum at 80 BPM.', xp: 0, pattern: 'D - D U - U D U', bpm: 80, bars: 4 },
          { id: 'm5ap3', kind: 'chord-change', title: 'Change test: D ↔ A', instructions: 'Reach 15 clean changes in 60 seconds.', xp: 0, chords: ['D', 'A'], targetChanges: 15 },
        ],
      },
    },
  ],
};
