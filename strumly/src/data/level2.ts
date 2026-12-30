import type { Level } from '../lib/types';
import { notationModule } from './notation';

export const level2: Level = {
  id: 'l2',
  number: 2,
  title: 'Elementary',
  subtitle: 'Open chords, rhythm, fingerpicking, the fretboard and reading music',
  color: '#FFC857',
  modules: [
    {
      id: 'm6', title: 'Open Chord Mastery', description: 'C, G, Dm and the easy F – complete your open-chord toolkit.', icon: '🎶',
      lessons: [
        { id: 'm6l1', title: 'C major', summary: 'The staircase chord.', minutes: 8, xp: 35, skill: 'Play C major cleanly and switch from Am.',
          blocks: [
            { type: 'chord', chord: 'C', title: 'C major' },
            { type: 'list', title: 'Steps', items: ['Finger 1 on the B string, fret 1.', 'Finger 2 on the D string, fret 2.', 'Finger 3 on the A string, fret 3.', 'Skip the low E. Strum five strings.'] },
            { type: 'text', title: 'From Am to C', text: 'Fingers 1 and 2 stay exactly where they are. Only finger 3 jumps from the G string to the A string. This is one of the smoothest changes in guitar.' },
            { type: 'tip', text: 'Arch finger 3 enough that it does not touch the D string underneath it. That is the most common muted string in C.' },
          ],
          exercises: [
            { id: 'm6l1e1', kind: 'chord-build', title: 'Build C', instructions: 'Place the fingers for C major.', xp: 15, chords: ['C'] },
            { id: 'm6l1e2', kind: 'chord-change', title: 'Am ↔ C', instructions: 'Keep fingers 1 and 2 anchored. 60 seconds.', xp: 20, chords: ['Am', 'C'], targetChanges: 25 },
          ] },
        { id: 'm6l2', title: 'G major', summary: 'The big stretch – and a smart fingering.', minutes: 8, xp: 35, skill: 'Play G major and change between G and C.',
          blocks: [
            { type: 'chord', chord: 'G', title: 'G major' },
            { type: 'text', title: 'Two fingerings', text: 'The diagram shows fingers 2, 1 and 3. Many players prefer fingers 3, 2 and 4 (ring on low E, middle on A, pinky on high e). The second version makes G → C much easier because finger 2 and 3 move together as a unit.' },
            { type: 'callout', title: 'G and C: best friends', text: 'G → C → G → D is one of the most common progressions in folk, country and pop.' },
          ],
          exercises: [
            { id: 'm6l2e1', kind: 'chord-build', title: 'Build G', instructions: 'Place the fingers for G major.', xp: 15, chords: ['G'] },
            { id: 'm6l2e2', kind: 'chord-change', title: 'G ↔ C', instructions: 'The classic change. 60 seconds.', xp: 20, chords: ['G', 'C'], targetChanges: 15 },
          ] },
        { id: 'm6l3', title: 'D minor and the easy F', summary: 'Two sad-sounding chords that round out the key of C.', minutes: 8, xp: 35, skill: 'Play Dm and Fmaj7 and use them in progressions.',
          blocks: [
            { type: 'chords', chords: ['Dm', 'Fmaj7'], title: 'Dm and Fmaj7' },
            { type: 'text', title: 'Dm', text: 'Same triangle as D but finger 1 moves back one fret on the high e. Strum four strings.' },
            { type: 'text', title: 'Fmaj7 – the easy F', text: 'A full F barre chord is hard. Fmaj7 gives you the F sound with three fingers: 3 on the D string fret 3, 2 on the G string fret 2, 1 on the B string fret 1, high e open. Only strum the top four strings.' },
            { type: 'tip', text: 'C → Fmaj7 is simple: finger 1 stays, fingers 2 and 3 each drop down one string.' },
          ],
          exercises: [
            { id: 'm6l3e1', kind: 'chord-build', title: 'Build Dm and Fmaj7', instructions: 'Place the fingers for each chord.', xp: 15, chords: ['Dm', 'Fmaj7'] },
            { id: 'm6l3e2', kind: 'chord-change', title: 'C ↔ Fmaj7', instructions: 'Keep finger 1 anchored. 60 seconds.', xp: 20, chords: ['C', 'Fmaj7'], targetChanges: 20 },
          ] },
        { id: 'm6l4', title: 'The Four-Chord Song', summary: 'G – D – Em – C: the progression behind hundreds of hits.', minutes: 10, xp: 45, skill: 'Play the I–V–vi–IV progression at tempo.',
          blocks: [
            { type: 'chords', chords: ['G', 'D', 'Em', 'C'], title: '| G | D | Em | C |' },
            { type: 'strum', title: 'Strum', pattern: 'D - D U - U D U' },
            { type: 'callout', title: 'The famous four', text: 'Let It Be, No Woman No Cry, With or Without You, Someone Like You – all built on this progression (in various keys).' },
            { type: 'text', title: 'Tips for each change', text: 'G → D: aim finger 1 at the G string first. D → Em: lift everything and land fingers 2 and 3 together. Em → C: fingers 2 and 3 become C\'s fingers 2 and 3 on the next strings down.' },
          ],
          exercises: [
            { id: 'm6l4e1', kind: 'chord-change', title: 'G → D → Em → C loop', instructions: 'Loop the progression for 60 seconds.', xp: 30, chords: ['G', 'D', 'Em', 'C'], targetChanges: 20 },
            { id: 'm6l4e2', kind: 'chord-quiz', title: 'Chord recognition', instructions: 'Name the chords.', xp: 15, chords: ['C', 'G', 'Dm', 'Fmaj7', 'D', 'Em', 'Am'] },
          ] },
      ],
      assessment: { id: 'm6a', title: 'Open Chord Mastery – Assessment', passMark: 0.8, xp: 100,
        questions: [
          { q: 'Which fingers stay anchored when changing Am → C?', options: ['1 and 2', '2 and 3', '1 and 3', 'None'], answer: 0 },
          { q: 'Fmaj7 is useful because…', options: ['It is louder', 'It avoids the hard F barre', 'It uses six strings', 'It is a power chord'], answer: 1 },
          { q: 'G – D – Em – C in the key of G is…', options: ['I–IV–V–I', 'I–V–vi–IV', 'ii–V–I', 'I–vi–IV–V'], answer: 1 },
          { q: 'How many strings are strummed in C major?', options: ['6', '5', '4', '3'], answer: 1 },
        ],
        practical: [
          { id: 'm6ap1', kind: 'chord-build', title: 'Build from memory', instructions: 'Place the fingers.', xp: 0, chords: ['C', 'G', 'Dm'] },
          { id: 'm6ap2', kind: 'chord-change', title: 'G ↔ C test', instructions: 'Reach 15 changes.', xp: 0, chords: ['G', 'C'], targetChanges: 15 },
        ] },
    },
    {
      id: 'm7', title: 'Rhythm & Strumming Patterns', description: 'Syncopation, palm muting, accents and new patterns.', icon: '🥁',
      lessons: [
        { id: 'm7l1', title: 'Accents and Dynamics', summary: 'Not every strum is equal.', minutes: 6, xp: 30, skill: 'Play accented strums on beats 2 and 4.',
          blocks: [
            { type: 'text', title: 'The backbeat', text: 'In most popular music the drummer hits the snare on beats 2 and 4. Strumming slightly harder on those beats locks you in with the groove.' },
            { type: 'strum', title: 'Accent 2 and 4', pattern: 'D U D U D U D U' },
            { type: 'text', text: 'Play the pattern above but make the downstrokes on beats 2 and 4 louder. Loud comes from a faster wrist flick, not a stiffer arm.' },
          ],
          exercises: [
            { id: 'm7l1e1', kind: 'strum-tap', title: 'Backbeat strum', instructions: 'Tap all eight slots, imagining accents on 2 and 4.', xp: 20, pattern: 'D U D U D U D U', bpm: 80, bars: 4 },
          ] },
        { id: 'm7l2', title: 'Syncopated Patterns', summary: 'Strums that land between the beats.', minutes: 8, xp: 35, skill: 'Play two new syncopated strumming patterns.',
          blocks: [
            { type: 'strum', title: 'Pattern A: D - D U - U - U', pattern: 'D - D U - U - U' },
            { type: 'strum', title: 'Pattern B (reggae / ska): - U - U - U - U', pattern: '- U - U - U - U' },
            { type: 'text', title: 'Keep the engine running', text: 'As always, the hand moves down-up continuously. Syncopation is simply choosing which movements touch the strings.' },
            { type: 'tip', text: 'Say the pattern out loud: "Down, down-up, up, up". Vocalising rhythms is how drummers learn them.' },
          ],
          exercises: [
            { id: 'm7l2e1', kind: 'strum-tap', title: 'Pattern A', instructions: 'Tap D - D U - U - U.', xp: 20, pattern: 'D - D U - U - U', bpm: 75, bars: 4 },
            { id: 'm7l2e2', kind: 'strum-tap', title: 'Off-beat skank', instructions: 'Tap only the upstrokes.', xp: 20, pattern: '- U - U - U - U', bpm: 90, bars: 4 },
          ] },
        { id: 'm7l3', title: 'Palm Muting and Chucks', summary: 'Percussive sounds from the strumming hand.', minutes: 7, xp: 35, skill: 'Palm-mute chords and add a percussive "chuck" on beats 2 and 4.',
          blocks: [
            { type: 'text', title: 'Palm muting', text: 'Rest the side of your strumming palm lightly on the strings right at the bridge. Strum normally – the notes become short and chunky. Move the palm further from the bridge for more muting.' },
            { type: 'text', title: 'The chuck', text: 'On beats 2 and 4, slap the strings with the side of your hand as you strum down. The chord is replaced by a percussive click – an instant drum part.' },
            { type: 'strum', title: 'Chuck pattern (X = chuck)', pattern: 'D - X U - U X U' },
          ],
          exercises: [
            { id: 'm7l3e1', kind: 'strum-tap', title: 'Chuck strum', instructions: 'Tap all marked slots; the X slots are your chucks (tap them too).', xp: 25, pattern: 'D - D U - U D U', bpm: 80, bars: 4 },
          ] },
        { id: 'm7l4', title: 'Waltz Time: 3/4', summary: 'Not everything is in four.', minutes: 6, xp: 30, skill: 'Count and strum in 3/4 time.',
          blocks: [
            { type: 'text', title: 'Three beats to a bar', text: 'Waltzes, many folk songs and ballads count 1-2-3. The downbeat gets the emphasis: ONE two three, ONE two three.' },
            { type: 'strum', title: '3/4 pattern (6 slots)', pattern: 'D - D U D U' },
            { type: 'chords', chords: ['Am', 'G', 'C', 'E'], title: '| Am | G | C | E | in 3/4' },
          ],
          exercises: [
            { id: 'm7l4e1', kind: 'rhythm-tap', title: 'Count in three', instructions: 'Tap every beat; the metronome accents beat 1 of every 3.', xp: 20, bpm: 90, bars: 4 },
          ] },
      ],
      assessment: { id: 'm7a', title: 'Rhythm & Strumming – Assessment', passMark: 0.8, xp: 100,
        questions: [
          { q: 'The backbeat is on beats…', options: ['1 and 3', '2 and 4', '1 only', 'all four'], answer: 1 },
          { q: 'Palm muting is done with…', options: ['The fretting hand', 'The side of the strumming palm near the bridge', 'A capo', 'The thumb on the neck'], answer: 1 },
          { q: 'Syncopation means…', options: ['Playing loudly', 'Emphasising off-beats', 'Playing fast', 'Playing in 3/4'], answer: 1 },
          { q: 'A waltz is counted in…', options: ['2', '3', '4', '6'], answer: 1 },
        ],
        practical: [
          { id: 'm7ap1', kind: 'strum-tap', title: 'Pattern A at tempo', instructions: 'Tap D - D U - U - U at 85 BPM.', xp: 0, pattern: 'D - D U - U - U', bpm: 85, bars: 4 },
        ] },
    },
    {
      id: 'm8', title: 'Fingerpicking Basics', description: 'Use your fingers instead of a pick for a gentler, richer sound.', icon: '🤌',
      lessons: [
        { id: 'm8l1', title: 'P-I-M-A', summary: 'Assign each finger a string.', minutes: 6, xp: 30, skill: 'Pluck individual strings with thumb, index, middle and ring fingers.',
          blocks: [
            { type: 'text', title: 'Finger names', text: 'Classical guitar names the plucking fingers in Spanish: p (pulgar, thumb), i (índice, index), m (medio, middle), a (anular, ring). The thumb plays the bass strings (E, A, D). i, m and a play the G, B and high e.' },
            { type: 'text', title: 'Hand position', text: 'Keep the wrist slightly arched, fingers relaxed and curved. Pluck by moving the finger towards your palm; the thumb pushes down and away.' },
            { type: 'tab', tabLabel: 'Warm-up on Em: p i m a', tab: ['------0-------0-', '----0-------0---', '--0-------0-----', '0-------0-------', '----------------', '----------------'] },
          ],
          exercises: [
            { id: 'm8l1e1', kind: 'tab-play', title: 'p-i-m-a on Em', instructions: 'Thumb on D, index on G, middle on B, ring on high e. Loop at 60 BPM.', xp: 20, bpm: 60, tab: ['------0-------0-', '----0-------0---', '--0-------0-----', '0-------0-------', '----------------', '----------------'] },
          ] },
        { id: 'm8l2', title: 'Travis-Style Alternating Bass', summary: 'The thumb keeps a steady bass while fingers add melody.', minutes: 9, xp: 40, skill: 'Play an alternating-bass pattern on C and G.',
          blocks: [
            { type: 'text', title: 'Alternating bass', text: 'The thumb alternates between two bass strings on beats 1 and 3 (and 2 and 4 in faster patterns), while the fingers pluck on the off-beats. This is the backbone of folk and country fingerpicking.' },
            { type: 'tab', tabLabel: 'C chord: thumb A then D', tab: ['----0-------0---', '--1-------1-----', '------0-------0-', '------2---------', '3---------------', '----------------'] },
            { type: 'tip', text: 'Practise the thumb alone first until it is automatic. Then add one finger at a time.' },
          ],
          exercises: [
            { id: 'm8l2e1', kind: 'tab-play', title: 'Alternating bass on C', instructions: 'Keep the thumb rock steady. 65 BPM.', xp: 25, bpm: 65, tab: ['----0-------0---', '--1-------1-----', '------0-------0-', '------2---------', '3---------------', '----------------'] },
          ] },
        { id: 'm8l3', title: 'Arpeggio Patterns', summary: 'Spread the chord out one note at a time.', minutes: 8, xp: 35, skill: 'Play a 6/8 arpeggio pattern across a progression.',
          blocks: [
            { type: 'text', title: 'Arpeggio', text: 'An arpeggio is a chord played one note at a time. Fingerpicked arpeggios in 6/8 (count 1-2-3-4-5-6) create the flowing sound of countless ballads.' },
            { type: 'tab', tabLabel: 'Am arpeggio in 6/8: p i m a m i', tab: ['----0-------0-', '--1---1---1---', '2-------2-----', '--------------', '0-------------', '--------------'] },
            { type: 'chords', chords: ['Am', 'C', 'G', 'Em'], title: 'Apply the pattern to | Am | C | G | Em |' },
          ],
          exercises: [
            { id: 'm8l3e1', kind: 'tab-play', title: 'Arpeggio on Am', instructions: 'Loop the 6/8 pattern, then move it through C, G and Em.', xp: 25, bpm: 80, tab: ['----0-------0-', '--1---1---1---', '2-------2-----', '--------------', '0-------------', '--------------'] },
          ] },
        { id: 'm8l4', title: 'Your First Fingerstyle Piece', summary: 'A gentle study in C major.', minutes: 10, xp: 50, skill: 'Perform a short fingerstyle piece with bass and melody.',
          blocks: [
            { type: 'tab', tabLabel: 'Study in C – bars 1-2', tab: ['----0-------0---|----3-------3---', '--1---1---1---1-|--0---0---0---0-', '0-------0-------|0-------0-------', '----------------|----------------', '3-------3-------|----------------', '----------------|3-------3-------'] },
            { type: 'text', text: 'Bar 1 is a C chord, bar 2 is a G chord. Thumb plays the bass note on beats 1 and 3; fingers i, m, a play the upper notes.' },
            { type: 'tip', text: 'Let every note ring into the next. Fingerstyle lives on sustain.' },
          ],
          exercises: [
            { id: 'm8l4e1', kind: 'tab-play', title: 'Study in C', instructions: 'Play both bars as a loop at 70 BPM.', xp: 35, bpm: 70, tab: ['----0-------0---|----3-------3---', '--1---1---1---1-|--0---0---0---0-', '0-------0-------|0-------0-------', '----------------|----------------', '3-------3-------|----------------', '----------------|3-------3-------'] },
          ] },
      ],
      assessment: { id: 'm8a', title: 'Fingerpicking Basics – Assessment', passMark: 0.8, xp: 100,
        questions: [
          { q: 'Which finger is "p"?', options: ['Index', 'Thumb', 'Middle', 'Ring'], answer: 1 },
          { q: 'In alternating bass the thumb plays on…', options: ['Off-beats', 'Beats 1 and 3', 'Beat 4', 'Never'], answer: 1 },
          { q: 'An arpeggio is…', options: ['A fast strum', 'A chord played one note at a time', 'A scale', 'A muted chord'], answer: 1 },
          { q: 'Fingers i, m, a usually play…', options: ['E, A, D', 'G, B, e', 'Only the low E', 'All strings'], answer: 1 },
        ],
        practical: [
          { id: 'm8ap1', kind: 'tab-play', title: 'Arpeggio test', instructions: 'Play the Am 6/8 arpeggio cleanly at 80 BPM.', xp: 0, bpm: 80, tab: ['----0-------0-', '--1---1---1---', '2-------2-----', '--------------', '0-------------', '--------------'] },
        ] },
    },
    {
      id: 'm9', title: 'Notes on the Fretboard', description: 'Half steps, whole steps and the notes on the two bass strings.', icon: '🗺️',
      lessons: [
        { id: 'm9l1', title: 'The Musical Alphabet', summary: 'Twelve notes, then it repeats.', minutes: 6, xp: 30, skill: 'Recite the chromatic scale and understand sharps and flats.',
          blocks: [
            { type: 'text', title: 'Twelve notes', text: 'Western music uses 12 notes: A, A#, B, C, C#, D, D#, E, F, F#, G, G#, then back to A. Each step between them is one fret – a half step (semitone). Two frets is a whole step (tone).' },
            { type: 'callout', title: 'No sharp between B–C and E–F', text: 'Those pairs are only one fret apart. Everywhere else there is a sharp (or flat) between the letters.' },
            { type: 'text', title: 'Sharps and flats', text: 'A# and Bb are the same pitch with two names. Which name you use depends on the key.' },
          ],
          exercises: [
            { id: 'm9l1e1', kind: 'quiz', title: 'Alphabet check', instructions: 'Think in half steps.', xp: 15, questions: [
              { q: 'Which note is one half step above E?', options: ['E#', 'F', 'F#', 'D#'], answer: 1 },
              { q: 'How many frets is a whole step?', options: ['1', '2', '3', '12'], answer: 1 },
              { q: 'Bb is the same pitch as…', options: ['A#', 'B#', 'Cb', 'A'], answer: 0 },
              { q: 'Which pairs have no sharp between them?', options: ['A–B and D–E', 'B–C and E–F', 'C–D and F–G', 'G–A and A–B'], answer: 1 },
            ] },
          ] },
        { id: 'm9l2', title: 'Notes on the Low E String', summary: 'Learn the natural notes from the open string to fret 12.', minutes: 8, xp: 35, skill: 'Name every natural note on the low E string.',
          blocks: [
            { type: 'fretboard', title: 'Natural notes on string 6', frets: [0, 12], highlight: [ { string: 6, fret: 0, label: 'E' }, { string: 6, fret: 1, label: 'F' }, { string: 6, fret: 3, label: 'G' }, { string: 6, fret: 5, label: 'A' }, { string: 6, fret: 7, label: 'B' }, { string: 6, fret: 8, label: 'C' }, { string: 6, fret: 10, label: 'D' }, { string: 6, fret: 12, label: 'E' } ] },
            { type: 'text', title: 'Use the dots', text: 'Fret markers are your landmarks: fret 3 = G, fret 5 = A, fret 7 = B, fret 12 = E (octave). Everything else is one fret away from a landmark.' },
            { type: 'tip', text: 'Say each note name aloud as you play it. Naming out loud is the fastest way to memorise the fretboard.' },
          ],
          exercises: [
            { id: 'm9l2e1', kind: 'fret-find', title: 'Find it on the low E', instructions: 'Tap the correct fret on string 6.', xp: 25, notes: ['F', 'G', 'A', 'B', 'C', 'D', 'E'], strings: [6], maxFret: 12 },
          ] },
        { id: 'm9l3', title: 'Notes on the A String', summary: 'The second bass string – your power-chord roots.', minutes: 8, xp: 35, skill: 'Name every natural note on the A string.',
          blocks: [
            { type: 'fretboard', title: 'Natural notes on string 5', frets: [0, 12], highlight: [ { string: 5, fret: 0, label: 'A' }, { string: 5, fret: 2, label: 'B' }, { string: 5, fret: 3, label: 'C' }, { string: 5, fret: 5, label: 'D' }, { string: 5, fret: 7, label: 'E' }, { string: 5, fret: 8, label: 'F' }, { string: 5, fret: 10, label: 'G' }, { string: 5, fret: 12, label: 'A' } ] },
            { type: 'text', title: 'Why these two strings?', text: 'Barre chords and power chords take their names from the note under your index finger on the low E or A string. Know these strings and you can play any chord in any key.' },
          ],
          exercises: [
            { id: 'm9l3e1', kind: 'fret-find', title: 'Find it on the A string', instructions: 'Tap the correct fret on string 5.', xp: 25, notes: ['B', 'C', 'D', 'E', 'F', 'G', 'A'], strings: [5], maxFret: 12 },
            { id: 'm9l3e2', kind: 'fret-find', title: 'Both bass strings', instructions: 'The note could be on string 6 or 5.', xp: 25, notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'], strings: [5, 6], maxFret: 12 },
          ] },
        { id: 'm9l4', title: 'Octave Shapes', summary: 'Find the same note across the neck.', minutes: 7, xp: 35, skill: 'Use octave shapes to locate notes on the D and G strings.',
          blocks: [
            { type: 'text', title: 'The two-string octave', text: 'From any note on the low E string, go two strings up and two frets higher: same note, one octave up. The same rule takes you from the A string to the G string.' },
            { type: 'fretboard', title: 'G octaves', frets: [2, 6], highlight: [ { string: 6, fret: 3, label: 'G' }, { string: 4, fret: 5, label: 'G' }, { string: 5, fret: 5, label: 'D' }, { string: 3, fret: 7, label: 'D' } ] },
            { type: 'tip', text: 'Octave shapes let you work out any note on the D and G strings from the bass strings you already know.' },
          ],
          exercises: [
            { id: 'm9l4e1', kind: 'fret-find', title: 'Octaves on D and G', instructions: 'Use the octave rule to find the note on strings 4 and 3.', xp: 30, notes: ['E', 'G', 'A', 'C', 'D'], strings: [3, 4], maxFret: 12 },
          ] },
      ],
      assessment: { id: 'm9a', title: 'Notes on the Fretboard – Assessment', passMark: 0.8, xp: 110,
        questions: [
          { q: 'What note is at fret 5 on the low E string?', options: ['G', 'A', 'B', 'C'], answer: 1 },
          { q: 'What note is at fret 3 on the A string?', options: ['B', 'C', 'D', 'G'], answer: 1 },
          { q: 'One octave up from fret 3 on string 6 is…', options: ['Fret 3 on string 5', 'Fret 5 on string 4', 'Fret 5 on string 5', 'Fret 15 on string 6'], answer: 1 },
          { q: 'How many notes are in the chromatic scale?', options: ['7', '8', '12', '24'], answer: 2 },
        ],
        practical: [
          { id: 'm9ap1', kind: 'fret-find', title: 'Bass string notes', instructions: 'Find the notes on strings 6 and 5.', xp: 0, notes: ['F', 'G', 'A', 'B', 'C', 'D', 'E'], strings: [5, 6], maxFret: 12 },
        ] },
    },
    notationModule,
    {
      id: 'm10', title: 'Power Chords', description: 'Two-note chords that drive rock, punk and metal.', icon: '⚡',
      lessons: [
        { id: 'm10l1', title: 'The Power Chord Shape', summary: 'Root and fifth. That\'s it.', minutes: 7, xp: 35, skill: 'Play movable power chords from the low E string.',
          blocks: [
            { type: 'chords', chords: ['E5', 'G5', 'A5'], title: 'Open E5, movable G5 and A5' },
            { type: 'text', title: 'The shape', text: 'Index finger on the root (low E string). Ring finger two frets higher on the A string. Optionally add the pinky on the D string at the same fret as the ring finger for a fuller sound. Mute the remaining strings.' },
            { type: 'callout', title: 'Neither major nor minor', text: 'Power chords have no third, so they are neither happy nor sad. That is why they work over anything – and why they sound huge with distortion.' },
          ],
          exercises: [
            { id: 'm10l1e1', kind: 'chord-build', title: 'Build G5', instructions: 'Place the fingers for a G power chord.', xp: 15, chords: ['G5', 'A5'] },
            { id: 'm10l1e2', kind: 'tab-play', title: 'Slide it around', instructions: 'Play G5, A5, C5 on the low E root with palm muting, 8 downstrokes each.', xp: 20, bpm: 90, tab: ['----------------', '----------------', '----------------', '5-5-5-5-7-7-7-7-', '5-5-5-5-7-7-7-7-', '3-3-3-3-5-5-5-5-'] },
          ] },
        { id: 'm10l2', title: 'Power Chords on the A String', summary: 'Same shape, one string up.', minutes: 7, xp: 35, skill: 'Play power chords with roots on the A string and switch between strings.',
          blocks: [
            { type: 'chords', chords: ['C5', 'D5'], title: 'C5 and D5 (A-string roots)' },
            { type: 'text', text: 'Move the whole shape up one string. The root is now on the A string. Mute the low E with the tip of your index finger.' },
            { type: 'fretboard', title: 'Root notes you need', frets: [0, 8], highlight: [ { string: 6, fret: 3, label: 'G' }, { string: 6, fret: 5, label: 'A' }, { string: 5, fret: 3, label: 'C' }, { string: 5, fret: 5, label: 'D' } ] },
          ],
          exercises: [
            { id: 'm10l2e1', kind: 'tab-play', title: 'G5 – C5 – D5', instructions: 'A I–IV–V riff in G. 4 downstrokes per chord, palm muted.', xp: 25, bpm: 100, tab: ['----------------', '----------------', '--------5-5-7-7-', '5-5-5-5-5-5-7-7-', '5-5-5-5-3-3-5-5-', '3-3-3-3---------'] },
          ] },
        { id: 'm10l3', title: 'Palm-Muted Riffing', summary: 'Chug.', minutes: 8, xp: 40, skill: 'Play a tight, palm-muted eighth-note riff.',
          blocks: [
            { type: 'text', title: 'The chug', text: 'Rest your palm on the strings at the bridge and play steady eighth-note downstrokes. Lift the palm on the chord you want to ring out. This contrast is the heart of rock rhythm guitar.' },
            { type: 'tab', tabLabel: 'Chug riff (PM = palm mute)', tab: ['----------------', '----------------', '----------------', '2-2-2-2-2-2-2-2-', '2-2-2-2-2-2-2-2-', '0-0-0-0-0-0-0-0-'] },
            { type: 'tip', text: 'Downstrokes only for now – it is what gives punk and metal rhythm its drive.' },
          ],
          exercises: [
            { id: 'm10l3e1', kind: 'rhythm-tap', title: 'Eighth-note chug', instructions: 'Tap steady eighth notes with the metronome for 4 bars.', xp: 20, bpm: 110, bars: 4 },
            { id: 'm10l3e2', kind: 'tab-play', title: 'E5 chug riff', instructions: 'Play the riff with palm muting at 110 BPM.', xp: 25, bpm: 110, tab: ['----------------', '----------------', '----------------', '2-2-2-2-2-2-2-2-', '2-2-2-2-2-2-2-2-', '0-0-0-0-0-0-0-0-'] },
          ] },
        { id: 'm10l4', title: 'Your First Rock Riff', summary: 'Combine power chords, muting and movement.', minutes: 10, xp: 50, skill: 'Perform a complete rock riff using power chords.',
          blocks: [
            { type: 'tab', tabLabel: 'Riff: E5 – G5 – A5 – G5', tab: ['--------------------------------', '--------------------------------', '--------------------------------', '2-2-2-2-5-5-5-5-7-7-7-7-5-5-5-5-', '2-2-2-2-5-5-5-5-7-7-7-7-5-5-5-5-', '0-0-0-0-3-3-3-3-5-5-5-5-3-3-3-3-'] },
            { type: 'text', text: 'Four chugs per chord. Keep the palm on the strings for E5 and lift it for the G5 and A5 so they ring out. Slide the shape rather than lifting it off.' },
            { type: 'callout', title: 'Level 2 complete', text: 'You now know open chords, strumming, fingerpicking, the bass-string notes and power chords. Level 3 unlocks barre chords, scales and lead guitar.' },
          ],
          exercises: [
            { id: 'm10l4e1', kind: 'tab-play', title: 'Rock riff performance', instructions: 'Play the riff four times through at 110 BPM.', xp: 40, bpm: 110, tab: ['--------------------------------', '--------------------------------', '--------------------------------', '2-2-2-2-5-5-5-5-7-7-7-7-5-5-5-5-', '2-2-2-2-5-5-5-5-7-7-7-7-5-5-5-5-', '0-0-0-0-3-3-3-3-5-5-5-5-3-3-3-3-'] },
          ] },
      ],
      assessment: { id: 'm10a', title: 'Level 2 Final – Power Chords', passMark: 0.8, xp: 130,
        questions: [
          { q: 'A power chord contains which intervals?', options: ['Root and third', 'Root and fifth', 'Root, third and fifth', 'Root and seventh'], answer: 1 },
          { q: 'Why do power chords sound neither major nor minor?', options: ['They are too loud', 'They have no third', 'They use open strings', 'They are played on one string'], answer: 1 },
          { q: 'A power chord with the index finger at fret 5 on the A string is…', options: ['A5', 'D5', 'G5', 'C5'], answer: 1 },
          { q: 'Palm muting is done by…', options: ['Pressing the frets lightly', 'Resting the palm on the strings at the bridge', 'Using the thumb', 'Turning down the volume'], answer: 1 },
          { q: 'A whole step equals how many frets?', options: ['1', '2', '3', '4'], answer: 1 },
        ],
        practical: [
          { id: 'm10ap1', kind: 'fret-find', title: 'Power chord roots', instructions: 'Find the root notes on strings 6 and 5.', xp: 0, notes: ['G', 'A', 'C', 'D', 'E', 'F'], strings: [5, 6], maxFret: 12 },
          { id: 'm10ap2', kind: 'chord-quiz', title: 'Level 2 chord check', instructions: 'Identify the chords.', xp: 0, chords: ['C', 'G', 'Dm', 'Fmaj7', 'G5', 'A5'] },
        ] },
    },
  ],
};
