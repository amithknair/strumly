import type { Level } from '../lib/types';

export const level4: Level = {
  id: 'l4',
  number: 4,
  title: 'Advanced',
  subtitle: 'CAGED, modes, improvisation and rhythm mastery',
  color: '#35B779',
  modules: [
    // ------------------------------------------------------------------
    {
      id: 'm16',
      title: 'The CAGED System',
      description: 'Five open chord shapes that map the entire fretboard – chords, arpeggios and scales in every position.',
      icon: '🗺️',
      lessons: [
        {
          id: 'm16l1',
          title: 'Five Shapes, One Chord',
          summary: 'C, A, G, E and D are not just chords – they are movable templates.',
          minutes: 9, xp: 40,
          skill: 'Explain how the five open shapes become movable and identify the root in each.',
          blocks: [
            { type: 'text', title: 'The big idea', text: 'Every major chord can be played in five places on the neck, each using one of the open shapes C, A, G, E or D with a barre or partial barre replacing the nut. The shapes always appear in the same order up the neck – C, A, G, E, D, then C again an octave higher – which is where the name CAGED comes from.' },
            { type: 'chords', chords: ['C', 'A', 'G', 'E', 'D'], title: 'The five open templates' },
            { type: 'list', title: 'Where the root lives in each shape', items: ['C shape: roots on the A string (ring finger) and B string.', 'A shape: roots on the A string (barre) and G string.', 'G shape: roots on the low E, high e and D strings.', 'E shape: roots on the low E, high e and D strings (under the barre).', 'D shape: roots on the D string and B string.'] },
            { type: 'callout', title: 'You already know two of them', text: 'The E-shape and A-shape barre chords from Level 3 are two of the five CAGED shapes. The remaining three – C, G and D – are usually played as partial shapes on the top three or four strings.' },
          ],
          exercises: [
            { id: 'm16l1e1', kind: 'quiz', title: 'CAGED basics', instructions: 'Check your understanding of the system.', xp: 15, questions: [
              { q: 'The order of shapes going up the neck is…', options: ['C D E G A', 'C A G E D', 'E A D G C', 'A C D E G'], answer: 1 },
              { q: 'How many positions can a single major chord be played in using CAGED?', options: ['3', '4', '5', '7'], answer: 2 },
              { q: 'Which shape comes after D as you continue up the neck?', options: ['A', 'E', 'C', 'G'], answer: 2 },
              { q: 'In the E shape, the root notes sit on…', options: ['A and G strings', 'Low E, D and high e strings', 'D and B strings', 'Only the high e string'], answer: 1 },
            ] },
            { id: 'm16l1e2', kind: 'chord-quiz', title: 'Name the open shapes', instructions: 'Identify each of the five CAGED templates.', xp: 15, chords: ['C', 'A', 'G', 'E', 'D'] },
          ],
        },
        {
          id: 'm16l2',
          title: 'Connecting the Shapes: C major Everywhere',
          summary: 'Follow one chord up the neck through all five shapes.',
          minutes: 10, xp: 50,
          skill: 'Play C major in five positions and locate every C on the neck.',
          blocks: [
            { type: 'text', title: 'C major, five ways', text: 'Open C uses the C shape. Move up and the next available shape is A, barred at fret 3. Then the G shape around fret 5, the E shape barred at fret 8 and the D shape at fret 10. Each shape shares at least one note with the next – that overlap is the glue that connects them.' },
            { type: 'chords', chords: ['C', 'Cbarre'], title: 'C shape (open) and A shape (fret 3)' },
            { type: 'fretboard', title: 'Every C on the neck – each is the root of a CAGED shape', frets: [0, 12], highlight: [ { string: 5, fret: 3, label: 'C' }, { string: 2, fret: 1, label: 'C' }, { string: 3, fret: 5, label: 'C' }, { string: 6, fret: 8, label: 'C' }, { string: 1, fret: 8, label: 'C' }, { string: 4, fret: 10, label: 'C' } ] },
            { type: 'tab', tabLabel: 'C major, E shape at fret 8, played as an arpeggio', tab: ['-------------------------8----', '--------------------8---------', '---------------9--------------', '----------10------------------', '-----10-----------------------', '8-----------------------------'] },
            { type: 'tip', text: 'The G and D shapes are rarely played in full. Use the top four strings of the G shape (frets 5-5-5-8 on the D, G, B and e strings) and the top three strings of the D shape (frets 12-13-12 on the G, B and e strings). Both give a bright, high C triad.' },
          ],
          exercises: [
            { id: 'm16l2e1', kind: 'fret-find', title: 'Find every C', instructions: 'Tap each C on the neck up to fret 12. There are six.', xp: 20, notes: ['C'], maxFret: 12 },
            { id: 'm16l2e2', kind: 'tab-play', title: 'E-shape C arpeggio', instructions: 'Hold the barre at fret 8 and pick each string of the C chord in turn at 70 BPM.', xp: 25, bpm: 70, tab: ['-------------------------8----', '--------------------8---------', '---------------9--------------', '----------10------------------', '-----10-----------------------', '8-----------------------------'] },
          ],
        },
        {
          id: 'm16l3',
          title: 'Scales Inside the Shapes',
          summary: 'Each chord shape has a major scale pattern wrapped around it.',
          minutes: 10, xp: 50,
          skill: 'Play the C major scale in the E-shape position (frets 7–10) and see the chord tones inside it.',
          blocks: [
            { type: 'text', title: 'Chord tones are the skeleton', text: 'Take the E-shape C chord at fret 8. The C major scale notes within reach of that position surround the chord tones like flesh on bones. Learn the scale this way and you will always know where the strong notes are when soloing – they are the chord shape your hand already knows.' },
            { type: 'fretboard', title: 'C major scale around the E shape (frets 7–10)', frets: [6, 11], highlight: [ { string: 6, fret: 8, label: 'C' }, { string: 6, fret: 10, label: 'D' }, { string: 5, fret: 7, label: 'E' }, { string: 5, fret: 8, label: 'F' }, { string: 5, fret: 10, label: 'G' }, { string: 4, fret: 7, label: 'A' }, { string: 4, fret: 9, label: 'B' }, { string: 4, fret: 10, label: 'C' }, { string: 3, fret: 7, label: 'D' }, { string: 3, fret: 9, label: 'E' }, { string: 3, fret: 10, label: 'F' }, { string: 2, fret: 8, label: 'G' }, { string: 2, fret: 10, label: 'A' }, { string: 1, fret: 7, label: 'B' }, { string: 1, fret: 8, label: 'C' }, { string: 1, fret: 10, label: 'D' } ] },
            { type: 'tab', tabLabel: 'C major, one octave, from the root on the low E string', tab: ['------------------------', '------------------------', '------------------------', '--------------7--9--10--', '------7--8--10----------', '8--10-------------------'] },
            { type: 'callout', title: 'Five scale patterns, five chord shapes', text: 'Repeat this for the other four shapes and you have the major scale across the whole neck, each pattern anchored to a chord you can see. This is the heart of CAGED.' },
          ],
          exercises: [
            { id: 'm16l3e1', kind: 'tab-play', title: 'E-shape C major scale', instructions: 'Play the one-octave scale at 80 BPM, then try continuing up to the C on the high e string at fret 8.', xp: 25, bpm: 80, tab: ['------------------------', '------------------------', '------------------------', '--------------7--9--10--', '------7--8--10----------', '8--10-------------------'] },
            { id: 'm16l3e2', kind: 'fret-find', title: 'Chord tones of C', instructions: 'Tap the notes C, E and G anywhere up to fret 12 – the skeleton of every C shape.', xp: 20, notes: ['C', 'E', 'G'], maxFret: 12 },
          ],
        },
        {
          id: 'm16l4',
          title: 'Using CAGED in Songs',
          summary: 'Play a whole progression in one area of the neck.',
          minutes: 10, xp: 50,
          skill: 'Voice a G–C–D progression at frets 3–5 using neighbouring CAGED shapes.',
          blocks: [
            { type: 'text', title: 'Stay in the neighbourhood', text: 'Instead of jumping between open chords, choose shapes that sit close together. In the key of G around fret 3: G is an E shape (barre at 3), C is an A shape (barre at 3) and D is an A shape barred at fret 5 (x-5-7-7-7-5). Your hand barely moves and the chords flow into each other with a smoother, more professional sound.' },
            { type: 'chords', chords: ['Gbarre', 'Cbarre'], title: 'G (E shape, fret 3) and C (A shape, fret 3)' },
            { type: 'list', title: 'Why pros voice chords this way', items: ['Smaller movements mean faster, cleaner changes.', 'Higher voicings cut through a band mix better than open chords.', 'Two guitarists can play the same chords in different positions without clashing.', 'Partial shapes (top three or four strings) leave room for the bass and keys.'] },
            { type: 'tip', text: 'Try the same G–C–D progression higher up: G as an A shape at fret 10 (x-10-12-12-12-10), C as an E shape at fret 8 and D as an E shape at fret 10. Same chords, a completely different colour.' },
          ],
          exercises: [
            { id: 'm16l4e1', kind: 'chord-change', title: 'Gbarre ↔ Cbarre', instructions: 'Switch between the E-shape G and the A-shape C at fret 3 for 60 seconds. Keep the index finger at fret 3 throughout.', xp: 25, chords: ['Gbarre', 'Cbarre'], targetChanges: 12 },
            { id: 'm16l4e2', kind: 'quiz', title: 'Voicing choices', instructions: 'Apply the system.', xp: 15, questions: [
              { q: 'An A shape barred at fret 5 is…', options: ['C', 'D', 'E', 'G'], answer: 1 },
              { q: 'An E shape barred at fret 10 is…', options: ['C', 'D', 'F', 'A'], answer: 1 },
              { q: 'Why might you choose higher CAGED voicings in a band?', options: ['They are louder', 'They cut through the mix and avoid clashing with another guitarist', 'They need no barre', 'They are always easier'], answer: 1 },
            ] },
          ],
        },
      ],
      assessment: {
        id: 'm16a', title: 'The CAGED System – Assessment', passMark: 0.8, xp: 110,
        questions: [
          { q: 'CAGED stands for the five…', options: ['Scale modes', 'Open chord shapes', 'Strumming patterns', 'String names'], answer: 1 },
          { q: 'Moving up the neck, which shape follows the A shape?', options: ['C', 'G', 'E', 'D'], answer: 1 },
          { q: 'An E shape barred at fret 8 is which chord?', options: ['A', 'B', 'C', 'D'], answer: 2 },
          { q: 'Inside a CAGED scale pattern, the chord tones are…', options: ['Notes to avoid', 'The strong notes to target', 'Only the roots', 'Not included'], answer: 1 },
          { q: 'The C shape has roots on which strings?', options: ['Low E and high e', 'A and B', 'D and G', 'G and high e'], answer: 1 },
        ],
        practical: [
          { id: 'm16ap1', kind: 'chord-quiz', title: 'Identify shapes and barres', instructions: 'Name each chord.', xp: 0, chords: ['C', 'A', 'G', 'E', 'D', 'Cbarre', 'Gbarre', 'F'] },
          { id: 'm16ap2', kind: 'fret-find', title: 'Roots on the neck', instructions: 'Find every C and G up to fret 12.', xp: 0, notes: ['C', 'G'], maxFret: 12 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm17',
      title: 'Modes',
      description: 'The seven modes of the major scale, parent-scale thinking and how to hear and use each modal colour.',
      icon: '🌈',
      lessons: [
        {
          id: 'm17l1',
          title: 'What a Mode Is',
          summary: 'Seven scales hiding inside one.',
          minutes: 8, xp: 40,
          skill: 'Name the seven modes in order and say which scale degree each starts on.',
          blocks: [
            { type: 'text', title: 'Same notes, different home', text: 'Play the C major scale but start and finish on D, treating D as home, and it no longer sounds like C major – it sounds like D Dorian. Do the same from each of the seven notes and you get the seven modes. The notes never change; what changes is which note the ear hears as the centre of gravity.' },
            { type: 'list', title: 'The seven modes of C major', items: ['1. Ionian (C to C) – the major scale itself.', '2. Dorian (D to D) – minor with a bright 6th.', '3. Phrygian (E to E) – minor with a dark, Spanish b2.', '4. Lydian (F to F) – major with a floating #4.', '5. Mixolydian (G to G) – major with a bluesy b7.', '6. Aeolian (A to A) – the natural minor scale.', '7. Locrian (B to B) – diminished, unstable, rarely used as a home.'] },
            { type: 'callout', title: 'Memory hook', text: '"I Don\'t Particularly Like Modes A Lot" – Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian.' },
          ],
          exercises: [
            { id: 'm17l1e1', kind: 'quiz', title: 'Mode names and degrees', instructions: 'From memory.', xp: 15, questions: [
              { q: 'Which mode starts on the 5th degree of the major scale?', options: ['Dorian', 'Lydian', 'Mixolydian', 'Aeolian'], answer: 2 },
              { q: 'The natural minor scale is also called…', options: ['Dorian', 'Phrygian', 'Aeolian', 'Locrian'], answer: 2 },
              { q: 'E Phrygian uses the notes of which major scale?', options: ['E major', 'C major', 'G major', 'A major'], answer: 1 },
              { q: 'Which mode is built on the 4th degree?', options: ['Lydian', 'Mixolydian', 'Ionian', 'Dorian'], answer: 0 },
            ] },
          ],
        },
        {
          id: 'm17l2',
          title: 'Parent-Scale Thinking',
          summary: 'Find any mode by asking "which major scale does this belong to?"',
          minutes: 9, xp: 45,
          skill: 'Work out the parent major scale of any mode and play D Dorian.',
          blocks: [
            { type: 'text', title: 'The method', text: 'To play X mode on root R, find the major scale (the parent) that contains R as the right degree. A Dorian: Dorian is degree 2, so the parent is the major scale whose 2nd note is A – that is G major. A Dorian = the notes of G major played from A to A. G Mixolydian: degree 5, parent is C major. E Phrygian: degree 3, parent is C major.' },
            { type: 'list', title: 'Quick parent finder (count down from the root)', items: ['Dorian: parent is a whole step below the root (A Dorian → G major).', 'Phrygian: parent is a major 3rd below (E Phrygian → C major).', 'Lydian: parent is a perfect 4th below (F Lydian → C major).', 'Mixolydian: parent is a perfect 5th below – or a 4th above (G Mixolydian → C major).', 'Aeolian: parent is a minor 3rd above (A Aeolian → C major).'] },
            { type: 'tab', tabLabel: 'D Dorian in open position (the notes of C major from D to D)', tab: ['----------------', '----------0-1-3-', '------0-2-------', '0-2-3-----------', '----------------', '----------------'] },
            { type: 'tip', text: 'Parent-scale thinking is a shortcut, not the destination. Eventually you want to hear each mode as its own colour, with its own root – the next lesson is about that.' },
          ],
          exercises: [
            { id: 'm17l2e1', kind: 'tab-play', title: 'Play D Dorian', instructions: 'Play the scale ascending and descending at 80 BPM. Let the D ring at the end so your ear accepts it as home.', xp: 25, bpm: 80, tab: ['----------------', '----------0-1-3-', '------0-2-------', '0-2-3-----------', '----------------', '----------------'] },
            { id: 'm17l2e2', kind: 'quiz', title: 'Find the parent', instructions: 'Work it out.', xp: 15, questions: [
              { q: 'The parent major scale of A Dorian is…', options: ['A major', 'G major', 'C major', 'D major'], answer: 1 },
              { q: 'The parent major scale of D Mixolydian is…', options: ['D major', 'A major', 'G major', 'C major'], answer: 2, explain: 'D is the 5th note of G major.' },
              { q: 'F# Phrygian belongs to…', options: ['D major', 'E major', 'A major', 'F# major'], answer: 0, explain: 'F# is the 3rd of D major.' },
            ] },
          ],
        },
        {
          id: 'm17l3',
          title: 'Modal Colours',
          summary: 'Each mode has one note that gives it its flavour. Learn to hear it.',
          minutes: 10, xp: 45,
          skill: 'Identify the characteristic note of Dorian, Phrygian, Lydian and Mixolydian by ear and by formula.',
          blocks: [
            { type: 'text', title: 'Compare to major or minor', text: 'The quickest way to understand a mode is to compare it with the plain major or minor scale on the same root. Dorian = natural minor with a raised 6th. Phrygian = natural minor with a lowered 2nd. Lydian = major with a raised 4th. Mixolydian = major with a lowered 7th. That one altered note is the "characteristic note" – lean on it and the modal colour comes through.' },
            { type: 'list', title: 'Formulas and famous sounds', items: ['Dorian: 1 2 b3 4 5 6 b7 – smooth, funky minor (Santana, jazz-funk).', 'Phrygian: 1 b2 b3 4 5 b6 b7 – Spanish flamenco, metal.', 'Lydian: 1 2 3 #4 5 6 7 – dreamy, film-score major.', 'Mixolydian: 1 2 3 4 5 6 b7 – rock and blues major (AC/DC riffs, Celtic tunes).'] },
            { type: 'callout', title: 'Major-family vs minor-family', text: 'Ionian, Lydian and Mixolydian have a major 3rd and are major-family modes. Dorian, Phrygian and Aeolian have a minor 3rd and are minor-family. Locrian has a b5 and sits on its own.' },
          ],
          exercises: [
            { id: 'm17l3e1', kind: 'ear-interval', title: 'Hear the characteristic notes', instructions: 'The Dorian 6th, Phrygian b2, Lydian #4 and Mixolydian b7 are all intervals from the root. Identify the major 6th, minor 2nd, tritone and minor 7th.', xp: 25, intervals: ['M6', 'm2', 'TT', 'm7', 'M7', 'm6'] },
            { id: 'm17l3e2', kind: 'quiz', title: 'Which note makes the mode?', instructions: 'Pick the characteristic note.', xp: 15, questions: [
              { q: 'Dorian differs from natural minor by its…', options: ['b2', 'Raised 6th', '#4', 'b7'], answer: 1 },
              { q: 'Lydian differs from major by its…', options: ['b7', 'b3', '#4', 'b6'], answer: 2 },
              { q: 'Which mode is major with a b7?', options: ['Lydian', 'Dorian', 'Mixolydian', 'Phrygian'], answer: 2 },
              { q: 'The b2 is the signature of…', options: ['Phrygian', 'Aeolian', 'Dorian', 'Ionian'], answer: 0 },
            ] },
          ],
        },
        {
          id: 'm17l4',
          title: 'Modal Vamps',
          summary: 'Two-chord grooves that make each mode sound like home.',
          minutes: 10, xp: 50,
          skill: 'Play an A Dorian vamp and improvise with the characteristic 6th.',
          blocks: [
            { type: 'text', title: 'Why vamps?', text: 'A mode needs a harmonic backdrop that keeps its root as the centre. Vamps – short repeating chord loops – do exactly that. Am to D is the classic Dorian vamp: D major contains F#, the raised 6th of A, so every time you hear it the Dorian colour is confirmed.' },
            { type: 'list', title: 'Vamps for each mode', items: ['A Dorian: | Am | D |', 'E Phrygian: | Em | F |', 'F Lydian: | F | G |  (or C Lydian: | C | D |)', 'E Mixolydian: | E | D |  (or A Mixolydian: | A | G |)', 'A Aeolian: | Am | F | or | Am | G |'] },
            { type: 'chords', chords: ['Am', 'D'], title: 'The A Dorian vamp' },
            { type: 'tab', tabLabel: 'A Dorian lick at fret 5 – the F# on the B string (fret 7) is the colour note', tab: ['----------------5-7-8-5-----', '------------5-7---------8-5-', '--------5-7-----------------', '----5-7---------------------', '5-7-------------------------', '----------------------------'] },
            { type: 'tip', text: 'Record the vamp into a looper (or use Strumly\'s Practice backing loops) and improvise over it for five minutes. Always end phrases on A so the ear stays anchored.' },
          ],
          exercises: [
            { id: 'm17l4e1', kind: 'tab-play', title: 'A Dorian lick', instructions: 'Play the lick at 80 BPM. Hold the final A and hear how the F# before it coloured the phrase.', xp: 25, bpm: 80, tab: ['----------------5-7-8-5-----', '------------5-7---------8-5-', '--------5-7-----------------', '----5-7---------------------', '5-7-------------------------', '----------------------------'] },
            { id: 'm17l4e2', kind: 'chord-change', title: 'Am ↔ D vamp', instructions: 'Switch between Am and D for 60 seconds, two beats each, to build the Dorian backing.', xp: 20, chords: ['Am', 'D'], targetChanges: 20 },
          ],
        },
      ],
      assessment: {
        id: 'm17a', title: 'Modes – Assessment', passMark: 0.8, xp: 110,
        questions: [
          { q: 'How many modes does the major scale have?', options: ['5', '6', '7', '12'], answer: 2 },
          { q: 'G Mixolydian contains the notes of…', options: ['G major', 'C major', 'D major', 'F major'], answer: 1 },
          { q: 'Which mode is "minor with a raised 6th"?', options: ['Phrygian', 'Dorian', 'Aeolian', 'Locrian'], answer: 1 },
          { q: 'Which two-chord vamp suits A Dorian?', options: ['Am – F', 'Am – D', 'Am – E7', 'Am – Bb'], answer: 1 },
          { q: 'The #4 is the characteristic note of…', options: ['Lydian', 'Mixolydian', 'Dorian', 'Phrygian'], answer: 0 },
        ],
        practical: [
          { id: 'm17ap1', kind: 'ear-interval', title: 'Modal intervals by ear', instructions: 'Identify the interval from the root.', xp: 0, intervals: ['m2', 'M3', 'm3', 'TT', 'M6', 'm7'] },
          { id: 'm17ap2', kind: 'tab-play', title: 'D Dorian at tempo', instructions: 'Play D Dorian up and down at 100 BPM.', xp: 0, bpm: 100, tab: ['----------------', '----------0-1-3-', '------0-2-------', '0-2-3-----------', '----------------', '----------------'] },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm18',
      title: 'Advanced Rhythm',
      description: 'Sixteenth-note strumming, syncopation, percussive mutes and odd time signatures.',
      icon: '🥁',
      lessons: [
        {
          id: 'm18l1',
          title: 'Sixteenth-Note Strumming',
          summary: 'Double the hand speed, halve the effort: 1 e & a.',
          minutes: 10, xp: 45,
          skill: 'Strum a constant sixteenth-note motion and pick out patterns from it.',
          blocks: [
            { type: 'text', title: 'Counting sixteenths', text: 'Each beat divides into four: "1 e and a, 2 e and a". Your strumming hand moves down on the number and the "and", and up on the "e" and the "a" – down-up-down-up for every beat. Funk, pop and R&B rhythm guitar lives here.' },
            { type: 'text', title: 'Practising with Strumly', text: 'The strum pad shows eight slots per bar. To practise sixteenths, set the tempo to half speed and treat each slot as a sixteenth note: eight slots = two beats of sixteenths. A pattern at 50 BPM in the pad equals 100 BPM in sixteenths.' },
            { type: 'strum', title: 'Constant sixteenths (two beats shown)', pattern: 'D U D U D U D U' },
            { type: 'strum', title: 'Classic funk skeleton (two beats shown): 1 . & a 2 e . a', pattern: 'D - D U - U - U' },
            { type: 'tip', text: 'Keep the wrist loose and the motion small – sixteenths come from the wrist, not the elbow. If your forearm burns after a minute you are strumming too big.' },
          ],
          exercises: [
            { id: 'm18l1e1', kind: 'strum-tap', title: 'Constant sixteenths', instructions: 'Tap every slot. At 55 BPM each slot is a sixteenth note at 110 BPM.', xp: 20, pattern: 'D U D U D U D U', bpm: 55, bars: 4 },
            { id: 'm18l1e2', kind: 'strum-tap', title: 'Funk skeleton', instructions: 'Tap only the D and U slots while your hand keeps the full sixteenth motion going through the "-" slots.', xp: 25, pattern: 'D - D U - U - U', bpm: 55, bars: 4 },
          ],
        },
        {
          id: 'm18l2',
          title: 'Syncopation',
          summary: 'Accent the off-beats and the groove comes alive.',
          minutes: 9, xp: 45,
          skill: 'Play syncopated patterns that accent the "and" and tie across beat 3.',
          blocks: [
            { type: 'text', title: 'What syncopation is', text: 'Syncopation is emphasis where the ear does not expect it – on the off-beats between the main counts, or by leaving out a strong beat entirely. The universal strum already does this by skipping the downstroke on beat 3. Push it further and you get reggae, ska, funk and Latin feels.' },
            { type: 'strum', title: 'Push pattern: the chord lands on the "and" of 2 and stays', pattern: 'D - - U - U D U' },
            { type: 'strum', title: 'Off-beat skank (reggae/ska): upstrokes only', pattern: '- U - U - U - U' },
            { type: 'list', title: 'Making it groove', items: ['Keep the hand moving in constant eighths even when you miss the strings.', 'Accent the syncopated hits slightly louder than the rest.', 'Tap your foot on the main beats – it is your anchor when the strums move away from them.', 'For the reggae skank, mute the strings immediately after each upstroke for a short, choppy sound.'] },
          ],
          exercises: [
            { id: 'm18l2e1', kind: 'strum-tap', title: 'Push pattern', instructions: 'Tap the pattern at 80 BPM. The missing downstroke on beat 2 is the point – feel the pull of the "and".', xp: 25, pattern: 'D - - U - U D U', bpm: 80, bars: 4 },
            { id: 'm18l2e2', kind: 'strum-tap', title: 'Off-beat skank', instructions: 'Tap only on the upstrokes at 90 BPM while your foot keeps the downbeat.', xp: 25, pattern: '- U - U - U - U', bpm: 90, bars: 4 },
          ],
        },
        {
          id: 'm18l3',
          title: 'Percussive Mutes',
          summary: 'Turn your guitar into a drum kit with palm mutes and chucks.',
          minutes: 10, xp: 50,
          skill: 'Add a percussive "chuck" on beats 2 and 4 and control palm muting.',
          blocks: [
            { type: 'text', title: 'The chuck (fret-hand mute)', text: 'Relax your fretting fingers so they touch the strings without pressing, then strum. You get a dry "chk" with no pitch – a snare drum built into your rhythm playing. Most acoustic pop puts a chuck on beats 2 and 4, exactly where a drummer hits the snare.' },
            { type: 'text', title: 'Palm muting', text: 'Rest the fleshy edge of your picking hand on the strings right where they meet the bridge. Closer to the bridge gives a tight thump with some pitch; further forward kills the note entirely. Rock riffs use palm muting on the low strings to create a chugging dynamic contrast with open, ringing chords.' },
            { type: 'strum', title: 'Pop acoustic groove – play the downstrokes on 2 and 4 as chucks', pattern: 'D U D U D U D U' },
            { type: 'list', title: 'Combining them', items: ['Bar 1: palm-muted downstrokes on a power chord (chug).', 'Bar 2: release the palm and let the chord ring.', 'Add a chuck on beats 2 and 4 of the ringing bar.', 'Loop it – the contrast between muted and open is what makes riffs exciting.'] },
          ],
          exercises: [
            { id: 'm18l3e1', kind: 'strum-tap', title: 'Chucks on 2 and 4', instructions: 'Tap constant eighths at 90 BPM, hitting beats 2 and 4 (slots 3 and 7) harder – those are your chucks.', xp: 25, pattern: 'D U D U D U D U', bpm: 90, bars: 4 },
            { id: 'm18l3e2', kind: 'rhythm-tap', title: 'Backbeat lock', instructions: 'Tap only on beats 2 and 4 while the metronome clicks all four. This is the snare feel your chucks must match.', xp: 20, bpm: 90, bars: 4 },
          ],
        },
        {
          id: 'm18l4',
          title: 'Odd Meters: 3/4, 6/8 and 7/8',
          summary: 'Not everything is in four. Count in threes, sixes and sevens.',
          minutes: 10, xp: 50,
          skill: 'Count and strum in 3/4, 6/8 and 7/8.',
          blocks: [
            { type: 'text', title: '3/4 – the waltz', text: 'Three beats per bar, with the accent on 1: ONE two three, ONE two three. Strum "D - D U D U" (down on 1, down-up on 2 and 3). Many folk songs and ballads are in three.' },
            { type: 'text', title: '6/8 – the lilt', text: 'Six eighth notes per bar felt as two big beats of three: ONE two three FOUR five six. It swings like a slow shuffle. Strum all six as "D D D D D D" with accents on 1 and 4, or "D - D U D U" with the accent shifted to feel two pulses.' },
            { type: 'text', title: '7/8 – the limp', text: 'Seven eighth notes, usually grouped 2+2+3 or 3+2+2: "ONE two, ONE two, ONE two three". It feels like 4/4 with a beat cut short. Progressive rock and Balkan folk music love it. Count the groups out loud before you strum.' },
            { type: 'strum', title: '3/4 waltz strum (one bar)', pattern: 'D - D U D U' },
            { type: 'tip', text: 'Strumly\'s rhythm pad counts in 4/4. For odd meters, set the metronome to the eighth-note pulse and count the groupings yourself – that is how drummers learn them too.' },
          ],
          exercises: [
            { id: 'm18l4e1', kind: 'rhythm-tap', title: 'Subdivision control', instructions: 'Tap steady eighth notes at 100 BPM. Count aloud in groups of 3, then 6, then 2+2+3, accenting the first tap of each group.', xp: 20, bpm: 100, bars: 4 },
            { id: 'm18l4e2', kind: 'quiz', title: 'Time signatures', instructions: 'Count it out.', xp: 15, questions: [
              { q: 'In 3/4 time there are…', options: ['3 eighth notes per bar', '3 quarter-note beats per bar', '4 beats grouped in threes', '3 bars per phrase'], answer: 1 },
              { q: '6/8 is usually felt as…', options: ['Six equal beats', 'Two beats of three', 'Three beats of two', 'One long beat'], answer: 1 },
              { q: 'A common grouping for 7/8 is…', options: ['4+3', '2+2+3', '3+3+1', '7 equal accents'], answer: 1 },
              { q: 'In a waltz the strongest accent is on…', options: ['Beat 1', 'Beat 2', 'Beat 3', 'Every beat'], answer: 0 },
            ] },
          ],
        },
      ],
      assessment: {
        id: 'm18a', title: 'Advanced Rhythm – Assessment', passMark: 0.8, xp: 110,
        questions: [
          { q: 'Sixteenth notes are counted…', options: ['1 and 2 and', '1 e and a', '1 trip-let', '1 2 3 4'], answer: 1 },
          { q: 'Syncopation means…', options: ['Playing faster', 'Accenting unexpected off-beats', 'Only downstrokes', 'Playing in 3/4'], answer: 1 },
          { q: 'A "chuck" is produced by…', options: ['Hitting the body', 'Strumming with the fret hand relaxed on the strings', 'A heavy downstroke', 'Palm muting at the nut'], answer: 1 },
          { q: 'Where does the picking hand rest for palm muting?', options: ['Over the sound hole', 'On the strings at the bridge', 'On the neck', 'On the headstock'], answer: 1 },
          { q: 'Which meter is usually grouped 2+2+3?', options: ['3/4', '4/4', '6/8', '7/8'], answer: 3 },
        ],
        practical: [
          { id: 'm18ap1', kind: 'strum-tap', title: 'Funk skeleton at tempo', instructions: 'Tap the pattern accurately for 4 bars.', xp: 0, pattern: 'D - D U - U - U', bpm: 65, bars: 4 },
          { id: 'm18ap2', kind: 'strum-tap', title: 'Off-beat skank', instructions: 'Upstrokes only, 4 bars.', xp: 0, pattern: '- U - U - U - U', bpm: 100, bars: 4 },
          { id: 'm18ap3', kind: 'rhythm-tap', title: 'Steady eighths', instructions: 'Tap even eighth notes for 4 bars at 110 BPM.', xp: 0, bpm: 110, bars: 4 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm19',
      title: 'Improvisation',
      description: 'Target chord tones, shape phrases, trade call and response and play over changing chords.',
      icon: '✨',
      lessons: [
        {
          id: 'm19l1',
          title: 'Targeting Chord Tones',
          summary: 'Land on the notes of the chord and your solo will always sound "right".',
          minutes: 10, xp: 50,
          skill: 'Resolve phrases onto chord tones of Am on strong beats.',
          blocks: [
            { type: 'text', title: 'Strong notes, weak notes', text: 'A scale gives you the available notes; the chord tells you which of them are strong. Over Am the chord tones are A, C and E. Land on one of those on beat 1 and your phrase sounds resolved. The other scale notes (B, D, F, G) are passing tones – great for movement, weak for landing.' },
            { type: 'fretboard', title: 'Am chord tones inside pentatonic box 1', frets: [4, 9], highlight: [ { string: 6, fret: 5, label: 'A' }, { string: 6, fret: 8, label: 'C' }, { string: 5, fret: 7, label: 'E' }, { string: 4, fret: 7, label: 'A' }, { string: 3, fret: 5, label: 'C' }, { string: 2, fret: 5, label: 'E' }, { string: 1, fret: 5, label: 'A' }, { string: 1, fret: 8, label: 'C' } ] },
            { type: 'tab', tabLabel: 'A phrase that lands on A (D string fret 7) with vibrato', tab: ['------------------------', '5-8-5-------------------', '------7-5---------------', '----------7~------------', '------------------------', '------------------------'] },
            { type: 'callout', title: 'The one-note solo', text: 'Try improvising using ONLY A, C and E for two minutes. It sounds surprisingly musical and trains your ear to find the chord tones instantly.' },
          ],
          exercises: [
            { id: 'm19l1e1', kind: 'tab-play', title: 'Land on the root', instructions: 'Play the phrase at 80 BPM, arriving on the A exactly on beat 1 of bar 2.', xp: 25, bpm: 80, tab: ['------------------------', '5-8-5-------------------', '------7-5---------------', '----------7~------------', '------------------------', '------------------------'] },
            { id: 'm19l1e2', kind: 'fret-find', title: 'Chord tones of Am', instructions: 'Tap A, C and E anywhere up to fret 8 – your landing spots.', xp: 20, notes: ['A', 'C', 'E'], maxFret: 8 },
          ],
        },
        {
          id: 'm19l2',
          title: 'Phrasing and Space',
          summary: 'A solo is a conversation, not a scale exercise. Breathe.',
          minutes: 9, xp: 45,
          skill: 'Build phrases with a motif, repetition, variation and deliberate rests.',
          blocks: [
            { type: 'text', title: 'Think like a singer', text: 'Singers have to breathe, so their melodies come in phrases with gaps. Guitarists do not have to breathe and it shows. Force yourself to play a two-bar phrase, then rest for two bars. The silence makes the notes matter.' },
            { type: 'list', title: 'The motif method', items: ['Play a short idea of 3–5 notes – your motif.', 'Repeat it exactly. Repetition tells the listener it was deliberate.', 'Repeat it again with one change: a different last note, a different rhythm or a bend added.', 'Answer it with something new, then return to the motif.'] },
            { type: 'text', title: 'Dynamics and rhythm', text: 'Vary how hard you pick and where in the beat you start. Starting a phrase on the "and" of 4 (pushing into the bar) or leaving beat 1 empty are two easy ways to sound less mechanical.' },
            { type: 'tip', text: 'Sing a phrase before you play it. If you can sing it, it is a real melody. If you cannot, it is finger exercise.' },
          ],
          exercises: [
            { id: 'm19l2e1', kind: 'rhythm-tap', title: 'Phrase and rest', instructions: 'At 80 BPM, tap a rhythm you invent for two bars, then stay silent for two bars. Repeat. The exercise measures your steadiness through the silence.', xp: 20, bpm: 80, bars: 8 },
            { id: 'm19l2e2', kind: 'quiz', title: 'Phrasing principles', instructions: 'Pick the musical answer.', xp: 15, questions: [
              { q: 'Repeating a motif tells the listener…', options: ['You ran out of ideas', 'The idea was deliberate', 'The song is ending', 'To clap'], answer: 1 },
              { q: 'The quickest way to make a solo less mechanical is to…', options: ['Play faster', 'Add rests and vary where phrases start', 'Use more distortion', 'Only play roots'], answer: 1 },
              { q: 'A good test of a phrase is whether you can…', options: ['Play it at 200 BPM', 'Sing it', 'Tab it out', 'Play it with your eyes closed'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm19l3',
          title: 'Call and Response',
          summary: 'Ask a question with one phrase and answer it with the next.',
          minutes: 10, xp: 50,
          skill: 'Play two-bar call and response phrases where the response resolves to the root.',
          blocks: [
            { type: 'text', title: 'Question and answer', text: 'The blues is built on call and response: a line is sung, the guitar replies. A "call" phrase ends on a non-root note and feels unfinished (like a question rising at the end). The "response" uses similar material but ends on the root and feels complete.' },
            { type: 'tab', tabLabel: 'Call (ends on D, unresolved) → Response (same idea, ends on A)', tab: ['5-8-5-----------5-8-5-----------', '------8-5-------------8-5-------', '----------7~--------------7-5---', '------------------------------7~', '--------------------------------', '--------------------------------'] },
            { type: 'list', title: 'Build your own', items: ['Play a call ending on D or G (frets 7 or 5 on the D and G strings).', 'Leave a beat of silence.', 'Play a response that reuses the first three notes, then walks down to A.', 'Swap roles: let a backing track or a friend play the call and you answer.'] },
            { type: 'callout', title: 'Listen for it', text: 'Next time you hear a blues or soul record, notice how the guitar fills answer the vocal lines. That is the oldest conversation in popular music.' },
          ],
          exercises: [
            { id: 'm19l3e1', kind: 'tab-play', title: 'Call and response', instructions: 'Play both phrases at 80 BPM with a slight pause between them. Make the response feel like an answer.', xp: 30, bpm: 80, tab: ['5-8-5-----------5-8-5-----------', '------8-5-------------8-5-------', '----------7~--------------7-5---', '------------------------------7~', '--------------------------------', '--------------------------------'] },
          ],
        },
        {
          id: 'm19l4',
          title: 'Playing Over Changes',
          summary: 'Follow the chords, not just the key – the step from pentatonic noodling to real soloing.',
          minutes: 11, xp: 55,
          skill: 'Shift target notes as the chord changes in a blues in A.',
          blocks: [
            { type: 'text', title: 'One scale is not enough', text: 'Over a blues in A, A minor pentatonic works everywhere, but it treats every chord the same. Great players hear each chord. Over A7 the sweet notes are A, C#, E and G; over D7 they are D, F#, A and C; over E7 they are E, G#, B and D. Aim for the note that changed – the C# on A7, the F# on D7, the G# on E7 – and the solo outlines the harmony by itself.' },
            { type: 'list', title: 'A practical approach', items: ['Over the I chord (A7): mix A minor and A major pentatonic. The C# (A string, fret 4) is the "happy" note.', 'Over the IV chord (D7): keep A minor pentatonic but land on D or F# (D string fret 4).', 'Over the V chord (E7): target the G# (low E string fret 4, or D string fret 6).', 'Use the b3 (C) sliding into the major 3rd (C#) over A7 – the most classic blues move of all.'] },
            { type: 'tab', tabLabel: 'Outlining A7 then D7 with arpeggio tones (one bar each)', tab: ['--------------------------------', '--------------------------------', '----------------7-----------5---', '------------5-------4---7-------', '----4---7-----------------------', '5-------------------------------'] },
            { type: 'tip', text: 'Practise with a chord change every bar at first, saying the chord name out loud as it arrives. Then every two beats. If you can hear the change before it happens, you are ready to solo in a band.' },
          ],
          exercises: [
            { id: 'm19l4e1', kind: 'tab-play', title: 'Outline A7 → D7', instructions: 'Play the arpeggio line at 80 BPM. Hear the C# and G outline A7, then the F# and C outline D7.', xp: 30, bpm: 80, tab: ['--------------------------------', '--------------------------------', '----------------7-----------5---', '------------5-------4---7-------', '----4---7-----------------------', '5-------------------------------'] },
            { id: 'm19l4e2', kind: 'ear-interval', title: 'Hear the 3rds and 7ths', instructions: 'Chord tones are built from these. Identify the major 3rd, minor 3rd, perfect 5th and minor 7th.', xp: 20, intervals: ['M3', 'm3', 'P5', 'm7'] },
          ],
        },
      ],
      assessment: {
        id: 'm19a', title: 'Improvisation – Assessment', passMark: 0.8, xp: 120,
        questions: [
          { q: 'The chord tones of Am are…', options: ['A B C', 'A C E', 'A D E', 'A C# E'], answer: 1 },
          { q: 'A "call" phrase typically ends…', options: ['On the root', 'On a non-root note, sounding unfinished', 'With vibrato', 'Loudly'], answer: 1 },
          { q: 'The most useful note to target over A7 to make it sound major is…', options: ['C', 'C#', 'D', 'F'], answer: 1 },
          { q: 'Why add rests to a solo?', options: ['To rest your hand', 'Silence makes the phrases meaningful', 'To tune up', 'The audience needs a break'], answer: 1 },
          { q: 'Over the V chord in a blues in A (E7), a strong target note is…', options: ['G#', 'C', 'F', 'Bb'], answer: 0 },
        ],
        practical: [
          { id: 'm19ap1', kind: 'tab-play', title: 'Call and response at tempo', instructions: 'Play the call and response phrases at 90 BPM.', xp: 0, bpm: 90, tab: ['5-8-5-----------5-8-5-----------', '------8-5-------------8-5-------', '----------7~--------------7-5---', '------------------------------7~', '--------------------------------', '--------------------------------'] },
          { id: 'm19ap2', kind: 'fret-find', title: 'Chord tones on demand', instructions: 'Find A, C#, E, G and F# up to fret 12.', xp: 0, notes: ['A', 'C#', 'E', 'G', 'F#'], maxFret: 12 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm20',
      title: 'Arpeggios & Sweep Picking',
      description: 'Triad arpeggios, economy picking and your first three-string sweeps.',
      icon: '🌊',
      lessons: [
        {
          id: 'm20l1',
          title: 'Triad Arpeggios',
          summary: 'Play the chord one note at a time and outline harmony with single notes.',
          minutes: 10, xp: 45,
          skill: 'Play an A minor triad arpeggio across all six strings in position 1.',
          blocks: [
            { type: 'text', title: 'Arpeggio = broken chord', text: 'An arpeggio is the notes of a chord played one after another instead of together. For soloing, arpeggios are the purest way to outline a chord: every note is a chord tone. The A minor arpeggio uses only A, C and E – spread across the neck in exactly the pattern of the Am chord shapes.' },
            { type: 'fretboard', title: 'A minor arpeggio in position 1', frets: [4, 9], highlight: [ { string: 6, fret: 5, label: 'A' }, { string: 6, fret: 8, label: 'C' }, { string: 5, fret: 7, label: 'E' }, { string: 4, fret: 7, label: 'A' }, { string: 3, fret: 5, label: 'C' }, { string: 2, fret: 5, label: 'E' }, { string: 1, fret: 5, label: 'A' }, { string: 1, fret: 8, label: 'C' } ] },
            { type: 'tab', tabLabel: 'A minor arpeggio ascending', tab: ['------------5-8-------------', '----------5-----------------', '--------5-------------------', '------7---------------------', '----7-----------------------', '5-8-------------------------'] },
            { type: 'tip', text: 'Let each note stop before the next one starts – unlike a strummed chord, arpeggio notes should not ring together when played as a lead line. Lift or mute as you go.' },
          ],
          exercises: [
            { id: 'm20l1e1', kind: 'tab-play', title: 'Am arpeggio up and down', instructions: 'Play the arpeggio ascending then descending at 70 BPM with strict alternate picking.', xp: 25, bpm: 70, tab: ['------------5-8-------------', '----------5-----------------', '--------5-------------------', '------7---------------------', '----7-----------------------', '5-8-------------------------'] },
            { id: 'm20l1e2', kind: 'fret-find', title: 'Arpeggio notes', instructions: 'Tap A, C and E up to fret 8.', xp: 15, notes: ['A', 'C', 'E'], maxFret: 8 },
          ],
        },
        {
          id: 'm20l2',
          title: 'Economy Picking',
          summary: 'Let the pick continue in the same direction when crossing strings.',
          minutes: 10, xp: 50,
          skill: 'Use economy picking on a three-notes-per-string scale run.',
          blocks: [
            { type: 'text', title: 'Alternate vs economy', text: 'Strict alternate picking goes down-up-down-up regardless of string changes. Economy picking breaks that rule: when you move to a higher string after a downstroke, you play another downstroke, letting the pick fall through to the next string in one motion. It is the small-scale version of sweeping and is the engine behind fast, fluid runs.' },
            { type: 'tab', tabLabel: 'A minor, three notes per string – pick D U D | D U D | D U D | D U D', tab: ['------------------------', '------------------------', '------------------5-7-9-', '------------5-7-9-------', '------5-7-8-------------', '5-7-8-------------------'] },
            { type: 'list', title: 'Technique points', items: ['Keep the pick angled slightly so it glides rather than catches on the next string.', 'The "extra" downstroke is a continuation of the previous one, not a new attack – think of falling through the strings.', 'Descending, the pattern mirrors: U D U | U D U.', 'Start at 60 BPM. Economy picking is about smoothness, not speed – speed is a side effect.'] },
            { type: 'callout', title: 'Why three notes per string?', text: 'With an odd number of notes on each string, the picking direction naturally lines up for economy picking on every string change. That is why shredders love these shapes.' },
          ],
          exercises: [
            { id: 'm20l2e1', kind: 'tab-play', title: 'Economy run', instructions: 'Play the three-notes-per-string run at 70 BPM, using a downstroke to cross to each new string.', xp: 30, bpm: 70, tab: ['------------------------', '------------------------', '------------------5-7-9-', '------------5-7-9-------', '------5-7-8-------------', '5-7-8-------------------'] },
            { id: 'm20l2e2', kind: 'rhythm-tap', title: 'Triplet pulse', instructions: 'Three notes per string means triplets. Tap three even taps per click at 60 BPM.', xp: 15, bpm: 60, bars: 4 },
          ],
        },
        {
          id: 'm20l3',
          title: 'Three-String Sweeps',
          summary: 'One continuous pick motion across three strings – the gateway to sweep picking.',
          minutes: 11, xp: 55,
          skill: 'Play a clean three-string A minor sweep with a pull-off at the top.',
          blocks: [
            { type: 'text', title: 'The sweep motion', text: 'A sweep is a slow, controlled strum where only one note sounds at a time. The pick drags down through the strings in a single motion while the fretting hand places and releases each note in turn. The secret is in the fretting hand: each finger must lift the instant the next note is picked, or the notes bleed into a chord.' },
            { type: 'tab', tabLabel: 'Am three-string sweep: down G5, B5, e8, pull-off to e5, up B5, G5', tab: ['----8p5---------8p5-----', '--5-----5-----5-----5---', '5---------5-5---------5-', '------------------------', '------------------------', '------------------------'] },
            { type: 'list', title: 'Step by step', items: ['Fret G string 5 with finger 1, pick down.', 'Roll finger 1 onto B string 5 (lifting it off the G string) as the pick falls to the B string.', 'Pinky to high e fret 8, pick down, then pull off to finger 1 on fret 5.', 'Pick up on B 5, then up on G 5 – the pick is now travelling upward.', 'Repeat without stopping. Count it as a sextuplet (six notes per beat) at a slow tempo.'] },
            { type: 'tip', text: 'Practise with the fretting hand only, no pick, making sure no two notes ring together. Then add the pick. Clean first – always.' },
          ],
          exercises: [
            { id: 'm20l3e1', kind: 'tab-play', title: 'Am sweep', instructions: 'Play the sweep at 50 BPM, six notes per click. Every note must be separate.', xp: 35, bpm: 50, tab: ['----8p5---------8p5-----', '--5-----5-----5-----5---', '5---------5-5---------5-', '------------------------', '------------------------', '------------------------'] },
          ],
        },
        {
          id: 'm20l4',
          title: 'Arpeggios in Progressions',
          summary: 'Arpeggiate a famous four-chord cadence to hear harmony move note by note.',
          minutes: 10, xp: 50,
          skill: 'Play a picked arpeggio pattern through Am – G – F – E.',
          blocks: [
            { type: 'text', title: 'The Andalusian cadence', text: 'Am – G – F – E is one of the oldest progressions in Western music, heard in flamenco, surf rock and countless film scores. Playing it as arpeggios – bass note then the three treble strings – reveals how each voice moves down a step at a time.' },
            { type: 'chords', chords: ['Am', 'G', 'F', 'E'], title: '| Am | G | F | E |' },
            { type: 'tab', tabLabel: 'Arpeggio pattern: bass, D, G, B strings for each chord', tab: ['--------------------------------', '------1-------0-------1-------0-', '----2-------0-------2-------1---', '--2-------0-------3-------2-----', '0-------------------------------', '--------3-------1-------0-------'] },
            { type: 'callout', title: 'Fingerstyle or pick?', text: 'With a pick, use economy picking: down through the ascending strings. With fingers, thumb takes the bass and index, middle and ring take the D, G and B strings. Both are worth learning.' },
          ],
          exercises: [
            { id: 'm20l4e1', kind: 'tab-play', title: 'Andalusian arpeggios', instructions: 'Play the pattern at 80 BPM. Let the notes of each chord ring together here – this is an accompaniment, not a lead line.', xp: 30, bpm: 80, tab: ['--------------------------------', '------1-------0-------1-------0-', '----2-------0-------2-------1---', '--2-------0-------3-------2-----', '0-------------------------------', '--------3-------1-------0-------'] },
            { id: 'm20l4e2', kind: 'chord-change', title: 'Am → G → F → E', instructions: 'Loop the cadence for 60 seconds, placing the full chord shape even though you will arpeggiate it.', xp: 25, chords: ['Am', 'G', 'F', 'E'], targetChanges: 16 },
          ],
        },
      ],
      assessment: {
        id: 'm20a', title: 'Level 4 Final – Arpeggios & Sweep Picking', passMark: 0.8, xp: 150,
        questions: [
          { q: 'An arpeggio is…', options: ['A scale', 'The notes of a chord played one at a time', 'A strumming pattern', 'A type of bend'], answer: 1 },
          { q: 'In economy picking, crossing to a higher string after a downstroke uses…', options: ['An upstroke', 'Another downstroke', 'A hammer-on', 'A rest'], answer: 1 },
          { q: 'The key to a clean sweep is…', options: ['Picking hard', 'Lifting each fretting finger as the next note sounds', 'Letting all notes ring', 'Using a thin pick'], answer: 1 },
          { q: 'Am – G – F – E is known as the…', options: ['12-bar blues', 'Andalusian cadence', 'Circle of fifths', 'Turnaround'], answer: 1 },
          { q: 'Three-notes-per-string shapes suit economy picking because…', options: ['They are easier to remember', 'The odd count lines up the picking direction at each string change', 'They use fewer frets', 'They avoid the high e string'], answer: 1 },
        ],
        practical: [
          { id: 'm20ap1', kind: 'tab-play', title: 'Am sweep at tempo', instructions: 'Play the three-string sweep cleanly at 60 BPM, six notes per click.', xp: 0, bpm: 60, tab: ['----8p5---------8p5-----', '--5-----5-----5-----5---', '5---------5-5---------5-', '------------------------', '------------------------', '------------------------'] },
          { id: 'm20ap2', kind: 'tab-play', title: 'Economy run at tempo', instructions: 'Play the three-notes-per-string run at 90 BPM.', xp: 0, bpm: 90, tab: ['------------------------', '------------------------', '------------------5-7-9-', '------------5-7-9-------', '------5-7-8-------------', '5-7-8-------------------'] },
          { id: 'm20ap3', kind: 'chord-change', title: 'Change test: Am → G → F → E', instructions: 'Reach 16 clean changes in 60 seconds.', xp: 0, chords: ['Am', 'G', 'F', 'E'], targetChanges: 16 },
        ],
      },
    },
  ],
};
