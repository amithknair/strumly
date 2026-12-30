import type { Level } from '../lib/types';

export const level3: Level = {
  id: 'l3',
  number: 3,
  title: 'Intermediate',
  subtitle: 'Barre chords, scales and lead techniques',
  color: '#7138C8',
  modules: [
    // ------------------------------------------------------------------
    {
      id: 'm11',
      title: 'Barre Chords',
      description: 'E-shape and A-shape barres, F and Bm, moving shapes up the neck and building endurance.',
      icon: '🤘',
      lessons: [
        {
          id: 'm11l1',
          title: 'The E-shape Barre: F major',
          summary: 'Lay your index finger across all six strings and play the chord every beginner fears.',
          minutes: 10, xp: 45,
          skill: 'Play a clean F major barre chord using the E shape.',
          blocks: [
            { type: 'text', title: 'What a barre is', text: 'A barre (from the French "barré") is one finger pressing several strings at once. It acts like a movable nut, so any open chord shape can be slid up the neck. F major is the E major shape moved up one fret with the index finger replacing the nut.' },
            { type: 'chord', chord: 'F', title: 'F major (E-shape barre at fret 1)' },
            { type: 'list', title: 'Build it in stages', items: ['Make an E major chord with fingers 2, 3 and 4 instead of 1, 2 and 3.', 'Slide the whole shape up one fret.', 'Lay your index finger flat across all six strings at fret 1, close to the fret wire.', 'Roll the index finger slightly onto its outer edge – the bony side is firmer than the fleshy pad.', 'Pull back gently with the arm rather than squeezing hard with the thumb.'] },
            { type: 'callout', title: 'Thumb placement', text: 'Keep the thumb low on the back of the neck, roughly behind the index finger. A thumb poking over the top makes a barre nearly impossible.' },
            { type: 'tip', text: 'Check each string one at a time. The B string is usually the one that buzzes – move the barre a little closer to the fret wire or adjust where the finger creases fall.' },
          ],
          exercises: [
            { id: 'm11l1e1', kind: 'chord-build', title: 'Build F major', instructions: 'Place every finger for the F barre chord, including the barre across fret 1.', xp: 20, chords: ['F'] },
            { id: 'm11l1e2', kind: 'chord-change', title: 'One-minute changes: E ↔ F', instructions: 'Shift between open E and barre F. The shape stays the same – only the position changes.', xp: 25, chords: ['E', 'F'], targetChanges: 12 },
          ],
        },
        {
          id: 'm11l2',
          title: 'The A-shape Barre: Bm and Bb',
          summary: 'The second barre family uses the A and Am shapes with the root on the A string.',
          minutes: 10, xp: 45,
          skill: 'Play Bm and Bb using A-shape barres.',
          blocks: [
            { type: 'text', title: 'Root on the fifth string', text: 'A-shape barres mute or avoid the low E string and take their name from the note under the index finger on the A string. Fret 2 on the A string is B, so an Am shape barred at fret 2 is B minor and an A shape barred at fret 1 is Bb major.' },
            { type: 'chords', chords: ['Bm', 'Bb'], title: 'Bm (fret 2) and Bb (fret 1)' },
            { type: 'text', title: 'The three-finger squeeze', text: 'For the major A-shape (Bb), three fingers sit in a row two frets above the barre. Many players barre those three strings with the ring finger instead, letting the high e go quiet. Both are correct – choose whichever is cleaner for you.' },
            { type: 'tip', text: 'Let the tip of your index finger lightly touch the low E string so it is muted. Then you can strum freely without the wrong bass note sneaking in.' },
          ],
          exercises: [
            { id: 'm11l2e1', kind: 'chord-build', title: 'Build Bm and Bb', instructions: 'Place the fingers for each A-shape barre chord.', xp: 20, chords: ['Bm', 'Bb'] },
            { id: 'm11l2e2', kind: 'chord-change', title: 'One-minute changes: G ↔ Bm', instructions: 'A very common change in the key of G. Keep your index finger moving directly to fret 2.', xp: 25, chords: ['G', 'Bm'], targetChanges: 12 },
          ],
        },
        {
          id: 'm11l3',
          title: 'Moving Shapes Up the Neck',
          summary: 'Two shapes, two strings of root notes – and suddenly you can play every major and minor chord.',
          minutes: 9, xp: 45,
          skill: 'Find any major or minor barre chord by locating its root on the E or A string.',
          blocks: [
            { type: 'text', title: 'Roots on the low E string', text: 'For E-shape barres, the note under your index finger on the low E string names the chord. Learn these roots and you can play twelve major and twelve minor chords with just two shapes.' },
            { type: 'fretboard', title: 'Root notes on the low E string', frets: [1, 12], highlight: [ { string: 6, fret: 1, label: 'F' }, { string: 6, fret: 3, label: 'G' }, { string: 6, fret: 5, label: 'A' }, { string: 6, fret: 7, label: 'B' }, { string: 6, fret: 8, label: 'C' }, { string: 6, fret: 10, label: 'D' }, { string: 6, fret: 12, label: 'E' } ] },
            { type: 'fretboard', title: 'Root notes on the A string', frets: [1, 12], highlight: [ { string: 5, fret: 1, label: 'Bb' }, { string: 5, fret: 2, label: 'B' }, { string: 5, fret: 3, label: 'C' }, { string: 5, fret: 5, label: 'D' }, { string: 5, fret: 7, label: 'E' }, { string: 5, fret: 8, label: 'F' }, { string: 5, fret: 10, label: 'G' }, { string: 5, fret: 12, label: 'A' } ] },
            { type: 'chords', chords: ['Gbarre', 'Gm', 'Cbarre', 'Cm'], title: 'The same chord names, two different shapes' },
            { type: 'callout', title: 'Why learn both shapes?', text: 'Having two places to play every chord lets you stay in one area of the neck instead of leaping about. G at fret 3 (E-shape) and C at fret 3 (A-shape) sit right next to each other.' },
          ],
          exercises: [
            { id: 'm11l3e1', kind: 'fret-find', title: 'Find the roots', instructions: 'Tap the named note on the low E or A string. These are your barre-chord roots.', xp: 20, notes: ['F', 'G', 'A', 'B', 'C', 'D'], strings: [6, 5], maxFret: 12 },
            { id: 'm11l3e2', kind: 'chord-quiz', title: 'Name the barre chord', instructions: 'Read the root under the index finger and the shape to name each chord.', xp: 20, chords: ['F', 'Fm', 'Gbarre', 'Gm', 'Bm', 'Bb', 'Cbarre', 'Cm'] },
          ],
        },
        {
          id: 'm11l4',
          title: 'Barre Endurance and Real Progressions',
          summary: 'Build the stamina to hold barres through a whole song without cramping.',
          minutes: 10, xp: 50,
          skill: 'Play a four-chord progression mixing open and barre chords for a full minute.',
          blocks: [
            { type: 'text', title: 'Strength is not the goal – efficiency is', text: 'Most barre fatigue comes from over-squeezing. Press just enough for the notes to ring, then try releasing pressure a little. You will be surprised how light the touch can be when the finger is placed well.' },
            { type: 'list', title: 'The endurance routine', items: ['Hold F for four slow bars, then shake out the hand for four bars. Repeat five times.', 'Play F → C → F → C with one strum each, relaxing the hand during the C.', 'Add a daily minute to the routine until you can play an entire song.', 'If pain is sharp (not just tiredness), stop and rest – that is tendon strain, not progress.'] },
            { type: 'chords', chords: ['C', 'G', 'Am', 'F'], title: '| C | G | Am | F | – the most common progression in pop' },
            { type: 'strum', title: 'Pattern', pattern: 'D - D U - U D U' },
            { type: 'tip', text: 'Release the barre slightly on the "and" before each change. The microsecond of rest adds up over a three-minute song.' },
          ],
          exercises: [
            { id: 'm11l4e1', kind: 'chord-change', title: 'C → G → Am → F loop', instructions: 'Loop the progression for 60 seconds. Count each clean arrival on a chord.', xp: 30, chords: ['C', 'G', 'Am', 'F'], targetChanges: 16 },
            { id: 'm11l4e2', kind: 'strum-tap', title: 'Strum through the changes', instructions: 'Tap the universal strum at 90 BPM, imagining a chord change on every bar.', xp: 20, pattern: 'D - D U - U D U', bpm: 90, bars: 4 },
          ],
        },
      ],
      assessment: {
        id: 'm11a', title: 'Barre Chords – Assessment', passMark: 0.8, xp: 100,
        questions: [
          { q: 'F major barre is which open shape moved up one fret?', options: ['A', 'C', 'E', 'D'], answer: 2 },
          { q: 'Which string names an A-shape barre chord?', options: ['Low E', 'A', 'D', 'High e'], answer: 1 },
          { q: 'Where should the thumb be for a barre chord?', options: ['Over the top of the neck', 'Low on the back of the neck', 'On the low E string', 'Off the neck'], answer: 1 },
          { q: 'An E-shape barre at fret 3 is…', options: ['F', 'G', 'A', 'C'], answer: 1, explain: 'Fret 3 on the low E string is G.' },
          { q: 'An Am shape barred at fret 2 is…', options: ['Bb', 'Bm', 'Cm', 'Am'], answer: 1 },
        ],
        practical: [
          { id: 'm11ap1', kind: 'chord-build', title: 'Build F and Bm', instructions: 'Place the fingers for each barre chord from memory.', xp: 0, chords: ['F', 'Bm'] },
          { id: 'm11ap2', kind: 'chord-change', title: 'Change test: F ↔ C', instructions: 'Reach 12 clean changes in 60 seconds.', xp: 0, chords: ['F', 'C'], targetChanges: 12 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm12',
      title: 'The Pentatonic Scale',
      description: 'The five-note scale behind almost every guitar solo: box 1, the five positions, the major pentatonic and connecting it all.',
      icon: '🎯',
      lessons: [
        {
          id: 'm12l1',
          title: 'Minor Pentatonic Box 1',
          summary: 'Five notes, one box shape, and you can already solo over a blues.',
          minutes: 9, xp: 40,
          skill: 'Play the A minor pentatonic scale in position 1 ascending and descending.',
          blocks: [
            { type: 'text', title: 'Why pentatonic?', text: '"Penta" means five. The minor pentatonic removes the two notes of the natural minor scale most likely to clash (the 2nd and 6th), leaving 1, b3, 4, 5 and b7. In A minor that is A, C, D, E and G. Because every note sounds good over a minor or blues progression, it is the ideal first scale for soloing.' },
            { type: 'fretboard', title: 'A minor pentatonic, box 1 (frets 5–8)', frets: [4, 9], highlight: [ { string: 6, fret: 5, label: 'A' }, { string: 6, fret: 8, label: 'C' }, { string: 5, fret: 5, label: 'D' }, { string: 5, fret: 7, label: 'E' }, { string: 4, fret: 5, label: 'G' }, { string: 4, fret: 7, label: 'A' }, { string: 3, fret: 5, label: 'C' }, { string: 3, fret: 7, label: 'D' }, { string: 2, fret: 5, label: 'E' }, { string: 2, fret: 8, label: 'G' }, { string: 1, fret: 5, label: 'A' }, { string: 1, fret: 8, label: 'C' } ] },
            { type: 'tab', tabLabel: 'Box 1 ascending – index finger covers fret 5, ring finger fret 7, pinky fret 8', tab: ['--------------------5-8-', '----------------5-8-----', '------------5-7---------', '--------5-7-------------', '----5-7-----------------', '5-8---------------------'] },
            { type: 'tip', text: 'Use one finger per fret: index on 5, ring on 7, pinky on 8. Alternate pick every note, even when crossing strings.' },
          ],
          exercises: [
            { id: 'm12l1e1', kind: 'tab-play', title: 'Box 1 up and down', instructions: 'Play the box ascending then descending at 70 BPM, one note per click. Keep every note the same volume.', xp: 25, bpm: 70, tab: ['--------------------5-8-', '----------------5-8-----', '------------5-7---------', '--------5-7-------------', '----5-7-----------------', '5-8---------------------'] },
            { id: 'm12l1e2', kind: 'fret-find', title: 'Pentatonic notes in the box', instructions: 'Tap the named note anywhere between frets 5 and 8.', xp: 20, notes: ['A', 'C', 'D', 'E', 'G'], maxFret: 8 },
          ],
        },
        {
          id: 'm12l2',
          title: 'The Five Positions',
          summary: 'Box 1 is one slice of a pattern that covers the entire neck.',
          minutes: 10, xp: 45,
          skill: 'Play positions 1 and 2 of the minor pentatonic and know where positions 3–5 begin.',
          blocks: [
            { type: 'text', title: 'Five overlapping boxes', text: 'The same five notes repeat across the whole fretboard. They fall into five box shapes that overlap at their edges – the top notes of one box are the bottom notes of the next. Learn them in order and you will never be stuck in one place again.' },
            { type: 'list', title: 'Where each A minor pentatonic box starts (low E string)', items: ['Box 1: frets 5–8 (root A under the index finger).', 'Box 2: frets 7–10.', 'Box 3: frets 9–12.', 'Box 4: frets 12–15 (root A on fret 12).', 'Box 5: frets 14–17, or an octave lower at frets 2–5.'] },
            { type: 'fretboard', title: 'Box 2 (frets 7–10)', frets: [6, 11], highlight: [ { string: 6, fret: 8, label: 'C' }, { string: 6, fret: 10, label: 'D' }, { string: 5, fret: 7, label: 'E' }, { string: 5, fret: 10, label: 'G' }, { string: 4, fret: 7, label: 'A' }, { string: 4, fret: 10, label: 'C' }, { string: 3, fret: 7, label: 'D' }, { string: 3, fret: 9, label: 'E' }, { string: 2, fret: 8, label: 'G' }, { string: 2, fret: 10, label: 'A' }, { string: 1, fret: 8, label: 'C' }, { string: 1, fret: 10, label: 'D' } ] },
            { type: 'tab', tabLabel: 'Box 2 ascending', tab: ['-------------------------8-10-', '--------------------8-10------', '---------------7-9------------', '----------7-10----------------', '-----7-10---------------------', '8-10--------------------------'] },
            { type: 'callout', title: 'Memory trick', text: 'Each box is named after the chord shape it wraps around: box 1 wraps an E-shape minor chord, box 2 a D-shape, box 3 a C-shape, box 4 an A-shape and box 5 a G-shape.' },
          ],
          exercises: [
            { id: 'm12l2e1', kind: 'tab-play', title: 'Box 2 up and down', instructions: 'Play box 2 ascending and descending at 70 BPM. Notice where it overlaps with box 1.', xp: 25, bpm: 70, tab: ['-------------------------8-10-', '--------------------8-10------', '---------------7-9------------', '----------7-10----------------', '-----7-10---------------------', '8-10--------------------------'] },
            { id: 'm12l2e2', kind: 'quiz', title: 'Position check', instructions: 'Answer from memory.', xp: 15, questions: [
              { q: 'How many pentatonic box positions cover the neck?', options: ['3', '4', '5', '7'], answer: 2 },
              { q: 'Where does box 4 of A minor pentatonic begin on the low E string?', options: ['Fret 7', 'Fret 9', 'Fret 12', 'Fret 15'], answer: 2, explain: 'Fret 12 is A, the root, an octave above box 1.' },
              { q: 'Adjacent boxes…', options: ['Share notes at their edges', 'Use different notes', 'Are a whole tone apart', 'Only exist on electric guitar'], answer: 0 },
            ] },
          ],
        },
        {
          id: 'm12l3',
          title: 'The Major Pentatonic',
          summary: 'Same shape, happier sound: shift the box three frets down to turn minor into major.',
          minutes: 9, xp: 45,
          skill: 'Play the A major pentatonic and hear how it differs from A minor pentatonic.',
          blocks: [
            { type: 'text', title: 'Relative major and minor', text: 'Every minor pentatonic shares its notes with a major pentatonic whose root is three frets higher. A minor pentatonic (A C D E G) and C major pentatonic (C D E G A) are the same five notes. So to play A MAJOR pentatonic, slide the box 1 shape down three frets to fret 2 – the shape you would call F# minor pentatonic.' },
            { type: 'fretboard', title: 'A major pentatonic (frets 2–5): A B C# E F#', frets: [1, 6], highlight: [ { string: 6, fret: 2, label: 'F#' }, { string: 6, fret: 5, label: 'A' }, { string: 5, fret: 2, label: 'B' }, { string: 5, fret: 4, label: 'C#' }, { string: 4, fret: 2, label: 'E' }, { string: 4, fret: 4, label: 'F#' }, { string: 3, fret: 2, label: 'A' }, { string: 3, fret: 4, label: 'B' }, { string: 2, fret: 2, label: 'C#' }, { string: 2, fret: 5, label: 'E' }, { string: 1, fret: 2, label: 'F#' }, { string: 1, fret: 5, label: 'A' } ] },
            { type: 'tab', tabLabel: 'A major pentatonic ascending – start and finish on the A notes', tab: ['--------------------2-5-', '----------------2-5-----', '------------2-4---------', '--------2-4-------------', '----2-4-----------------', '2-5---------------------'] },
            { type: 'callout', title: 'Major pentatonic formula', text: '1, 2, 3, 5, 6. It has no 4th or 7th, which is why it sounds so open and sweet – think country, Southern rock and happy pop melodies.' },
            { type: 'tip', text: 'The root changes when you shift the shape. In the fret-2 box, the A notes are now under your pinky on the low E and high e strings (fret 5), not your index finger. Aim for those when you want to sound resolved.' },
          ],
          exercises: [
            { id: 'm12l3e1', kind: 'tab-play', title: 'Major pentatonic up and down', instructions: 'Play the A major pentatonic box at 70 BPM, ending on the A at fret 5 of the high e.', xp: 25, bpm: 70, tab: ['--------------------2-5-', '----------------2-5-----', '------------2-4---------', '--------2-4-------------', '----2-4-----------------', '2-5---------------------'] },
            { id: 'm12l3e2', kind: 'ear-chord', title: 'Major or minor?', instructions: 'Listen to each chord and decide whether it is major (bright) or minor (dark). Soloists must hear this instantly to pick the right pentatonic.', xp: 20 },
          ],
        },
        {
          id: 'm12l4',
          title: 'Connecting the Boxes',
          summary: 'Slide between positions so your solos travel up and down the neck.',
          minutes: 10, xp: 50,
          skill: 'Move fluently from box 1 into box 2 using slides.',
          blocks: [
            { type: 'text', title: 'Shared notes are doorways', text: 'Because neighbouring boxes overlap, every note on the upper edge of box 1 is also on the lower edge of box 2. Any of those notes can be a doorway: play it in box 1, slide up to the next scale note on the same string and you are standing in box 2. The G string is the easiest doorway – fret 7 (D) slides to fret 9 (E), and from there the B and high e strings of box 2 are right under your fingers.' },
            { type: 'tab', tabLabel: 'Staircase: box 1 into box 2 via a slide on the G string', tab: ['----------------------8-10--', '-----------------8-10-------', '------------5-7/9-----------', '--------5-7-----------------', '----5-7---------------------', '5-8-------------------------'] },
            { type: 'list', title: 'Practice method', items: ['Play box 1 ascending from the low E string up to the G string.', 'On the G string, pick fret 5 then fret 7 and slide that finger up to fret 9 without picking again.', 'You are now in box 2: finish the ascent with frets 8 and 10 on the B and high e strings.', 'Reverse the journey coming down, sliding fret 9 back to fret 7 on the G string to re-enter box 1.'] },
            { type: 'tip', text: 'Keep your eyes on the destination fret, not your fingers. Slides land accurately when you look where you are going.' },
          ],
          exercises: [
            { id: 'm12l4e1', kind: 'tab-play', title: 'Play the staircase', instructions: 'Play the connecting line at 70 BPM. Make the slide smooth and keep the notes even.', xp: 30, bpm: 70, tab: ['----------------------8-10--', '-----------------8-10-------', '------------5-7/9-----------', '--------5-7-----------------', '----5-7---------------------', '5-8-------------------------'] },
            { id: 'm12l4e2', kind: 'fret-find', title: 'Pentatonic notes across the neck', instructions: 'Tap the named note anywhere up to fret 12.', xp: 20, notes: ['A', 'C', 'D', 'E', 'G'], maxFret: 12 },
          ],
        },
      ],
      assessment: {
        id: 'm12a', title: 'The Pentatonic Scale – Assessment', passMark: 0.8, xp: 110,
        questions: [
          { q: 'How many different notes are in a pentatonic scale?', options: ['4', '5', '6', '7'], answer: 1 },
          { q: 'The notes of A minor pentatonic are…', options: ['A B C D E', 'A C D E G', 'A C# E F# G', 'A B D E G'], answer: 1 },
          { q: 'A minor pentatonic shares its notes with which major pentatonic?', options: ['A major', 'C major', 'G major', 'E major'], answer: 1 },
          { q: 'To turn a minor pentatonic box into the major pentatonic with the same root, move it…', options: ['Up 3 frets', 'Down 3 frets', 'Up 5 frets', 'Down 2 frets'], answer: 1 },
          { q: 'The formula for the minor pentatonic is…', options: ['1 2 3 5 6', '1 b3 4 5 b7', '1 b3 b5 5 b7', '1 2 4 5 7'], answer: 1 },
        ],
        practical: [
          { id: 'm12ap1', kind: 'tab-play', title: 'Box 1 at tempo', instructions: 'Play A minor pentatonic box 1 up and down at 90 BPM.', xp: 0, bpm: 90, tab: ['--------------------5-8-', '----------------5-8-----', '------------5-7---------', '--------5-7-------------', '----5-7-----------------', '5-8---------------------'] },
          { id: 'm12ap2', kind: 'fret-find', title: 'Find the pentatonic notes', instructions: 'Tap each named note up to fret 12.', xp: 0, notes: ['A', 'C', 'D', 'E', 'G'], maxFret: 12 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm13',
      title: 'Lead Techniques',
      description: 'Hammer-ons, pull-offs, slides, bends and vibrato – the expressive tools that make a scale sing.',
      icon: '🎸',
      lessons: [
        {
          id: 'm13l1',
          title: 'Hammer-ons and Pull-offs',
          summary: 'Sound two notes with one pick stroke.',
          minutes: 9, xp: 40,
          skill: 'Play clean hammer-ons and pull-offs across all six strings.',
          blocks: [
            { type: 'text', title: 'Hammer-on (h)', text: 'Pick a note, then bring a second finger down firmly onto a higher fret of the same string without picking again. The hammering finger must land fast and close to the fret wire – think of a tiny hammer, not a slow press.' },
            { type: 'text', title: 'Pull-off (p)', text: 'The reverse: with two fingers already in place, pick the higher note then flick the upper finger slightly downward (towards the floor) as it leaves the string, plucking the lower note. A straight lift gives a weak sound; the flick is what makes it ring.' },
            { type: 'tab', tabLabel: 'Hammer-ons up box 1', tab: ['--------------------5h8-', '----------------5h8-----', '------------5h7---------', '--------5h7-------------', '----5h7-----------------', '5h8---------------------'] },
            { type: 'tab', tabLabel: 'Pull-offs down box 1', tab: ['8p5---------------------', '----8p5-----------------', '--------7p5-------------', '------------7p5---------', '----------------7p5-----', '--------------------8p5-'] },
            { type: 'tip', text: 'Aim for the hammered or pulled note to be as loud as the picked note. Record yourself – it is the quickest way to hear whether they match.' },
          ],
          exercises: [
            { id: 'm13l1e1', kind: 'tab-play', title: 'Hammer up, pull down', instructions: 'Play the hammer-on tab ascending then the pull-off tab descending at 60 BPM. Pick only the first note of each pair.', xp: 25, bpm: 60, tab: ['--------------------5h8-8p5-', '----------------5h8-----8p5-', '------------5h7-------------', '--------5h7-----------------', '----5h7---------------------', '5h8-------------------------'] },
          ],
        },
        {
          id: 'm13l2',
          title: 'Slides',
          summary: 'Glide between notes for a vocal, fluid sound.',
          minutes: 8, xp: 40,
          skill: 'Perform legato slides and shift slides accurately to the target fret.',
          blocks: [
            { type: 'text', title: 'Two kinds of slide', text: 'A legato slide (shown as / in tab) picks the first note and slides to the second without picking again, so you hear the pitch glide. A shift slide picks both notes and uses the slide simply to move position. Keep finger pressure constant during the slide – lift and the sound dies, press too hard and the finger sticks.' },
            { type: 'tab', tabLabel: 'Slides in A minor pentatonic', tab: ['------------------------', '------------------------', '5/7-7/9-----------------', '--------5/7-7/9---------', '----------------5/7-----', '--------------------3/5-'] },
            { type: 'list', title: 'Getting slides in tune', items: ['Look at the destination fret before you move.', 'Slide with the whole hand, not just the finger – the thumb travels too.', 'Decelerate as you arrive so you do not overshoot.', 'Start with two-fret slides before attempting longer ones.'] },
            { type: 'tip', text: 'A slide into a note from one fret below ("grace-note slide") is a classic blues move. Try 4/5 on the D string instead of hitting fret 5 directly.' },
          ],
          exercises: [
            { id: 'm13l2e1', kind: 'tab-play', title: 'Slide drill', instructions: 'Play the slide tab at 60 BPM. Pick only the first note of each slide pair.', xp: 25, bpm: 60, tab: ['------------------------', '------------------------', '5/7-7/9-----------------', '--------5/7-7/9---------', '----------------5/7-----', '--------------------3/5-'] },
            { id: 'm13l2e2', kind: 'quiz', title: 'Slide knowledge', instructions: 'Quick check.', xp: 15, questions: [
              { q: 'In a legato slide, how many times do you pick?', options: ['Once', 'Twice', 'Never', 'Every fret'], answer: 0 },
              { q: 'During a slide, finger pressure should…', options: ['Release completely', 'Stay constant', 'Increase sharply', 'Alternate'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm13l3',
          title: 'String Bending',
          summary: 'Push the string to raise its pitch – the most vocal sound on the guitar.',
          minutes: 10, xp: 50,
          skill: 'Bend a note a full tone in tune, with support fingers, and release it cleanly.',
          blocks: [
            { type: 'text', title: 'How a bend works', text: 'Pushing a string sideways stretches it and raises the pitch. A half-step bend (one fret) and a full bend (two frets, a whole tone) are the most common. On the G, B and high e strings push upwards towards the ceiling; on the low three strings pull downwards towards the floor.' },
            { type: 'list', title: 'Technique checklist', items: ['Bend with the ring finger, supported by the middle and index fingers behind it on the same string. Three fingers share the work.', 'Rotate the wrist and forearm like turning a door knob – do not push with the fingertip alone.', 'Hook the thumb over the top of the neck for leverage (one of the few times that is correct).', 'Mute the strings above the bend with the underside of your bending finger so they do not ring.'] },
            { type: 'tab', tabLabel: 'Full bends (b) and releases (r) in box 1', tab: ['--------------------------', '--------8b10------8b10r8--', '7b9---------7b9r7---------', '--------------------------', '--------------------------', '--------------------------'] },
            { type: 'callout', title: 'Pitch is everything', text: 'An out-of-tune bend is the most common intermediate mistake. Before bending fret 7 on the G string, play fret 9 first to hear the target. Then bend until the pitches match exactly.' },
            { type: 'tip', text: 'Light strings (9s or 10s on electric) make bending far easier. Acoustic players: half-step bends are plenty to start.' },
          ],
          exercises: [
            { id: 'm13l3e1', kind: 'tab-play', title: 'Bend and release', instructions: 'Play the bend tab slowly. Check each bend against the fretted target note before moving on.', xp: 30, bpm: 60, tab: ['--------------------------', '--------8b10------8b10r8--', '7b9---------7b9r7---------', '--------------------------', '--------------------------', '--------------------------'] },
            { id: 'm13l3e2', kind: 'ear-interval', title: 'Hear the bend size', instructions: 'A half-step bend sounds a minor 2nd, a full bend a major 2nd and a step-and-a-half bend a minor 3rd. Identify each interval.', xp: 20, intervals: ['m2', 'M2', 'm3'] },
          ],
        },
        {
          id: 'm13l4',
          title: 'Vibrato and Your First Licks',
          summary: 'Add life to held notes and combine every technique into real phrases.',
          minutes: 10, xp: 50,
          skill: 'Apply controlled vibrato and play a complete blues-rock lick.',
          blocks: [
            { type: 'text', title: 'Vibrato (~)', text: 'Vibrato is a rapid, small, repeated bend and release that makes a held note shimmer. Use the same wrist rotation as bending, but tiny and rhythmic. Wide and slow sounds bluesy; narrow and fast sounds classical. The key word is CONTROL – vibrato should be even, like a pulse, not a nervous wobble.' },
            { type: 'text', title: 'What makes a lick', text: 'A lick is a short musical phrase – a sentence in guitar language. Great licks combine a scale fragment with a technique (bend, slide, hammer) and end on a strong note with vibrato. Collect licks, then change their rhythm and ending to make them your own.' },
            { type: 'tab', tabLabel: 'Lick 1: the classic box-1 blues-rock lick', tab: ['5-8-5-------------------------', '------8-5---------------------', '----------7b9-7-5~------------', '-------------------7-5--------', '-----------------------7~-----', '------------------------------'] },
            { type: 'tip', text: 'Practise vibrato on one note for a full minute, matching the pulse to a slow metronome (two wobbles per click). Boring, but it is how every great player learned.' },
          ],
          exercises: [
            { id: 'm13l4e1', kind: 'tab-play', title: 'Play Lick 1', instructions: 'Play the lick at 70 BPM with the bend in tune and vibrato on the final note.', xp: 30, bpm: 70, tab: ['5-8-5-------------------------', '------8-5---------------------', '----------7b9-7-5~------------', '-------------------7-5--------', '-----------------------7~-----', '------------------------------'] },
            { id: 'm13l4e2', kind: 'quiz', title: 'Technique check', instructions: 'Match the technique to the description.', xp: 15, questions: [
              { q: 'Which technique is a rapid, small, repeated bend and release?', options: ['Slide', 'Hammer-on', 'Vibrato', 'Pull-off'], answer: 2 },
              { q: 'On the G string you should bend…', options: ['Towards the floor', 'Towards the ceiling', 'Along the string', 'Not at all'], answer: 1 },
              { q: 'A pull-off needs a slight…', options: ['Push into the fretboard', 'Downward flick as the finger leaves', 'Extra pick stroke', 'Change of string'], answer: 1 },
            ] },
          ],
        },
      ],
      assessment: {
        id: 'm13a', title: 'Lead Techniques – Assessment', passMark: 0.8, xp: 110,
        questions: [
          { q: 'In tab, "5h7" means…', options: ['Slide from 5 to 7', 'Hammer-on from 5 to 7', 'Bend 5 up to 7', 'Play 5 then 7 picked'], answer: 1 },
          { q: 'A full bend raises the pitch by…', options: ['One fret', 'Two frets', 'Three frets', 'An octave'], answer: 1 },
          { q: 'Support fingers behind the bending finger…', options: ['Are a bad habit', 'Share the work and improve control', 'Mute the string', 'Are only for acoustic'], answer: 1 },
          { q: 'The symbol / in tab shows a…', options: ['Pull-off', 'Slide up', 'Mute', 'Rest'], answer: 1 },
          { q: 'Good vibrato is…', options: ['As fast as possible', 'Even and controlled', 'Random', 'Only for the high e string'], answer: 1 },
        ],
        practical: [
          { id: 'm13ap1', kind: 'tab-play', title: 'Lick 1 at tempo', instructions: 'Play the box-1 blues-rock lick at 80 BPM.', xp: 0, bpm: 80, tab: ['5-8-5-------------------------', '------8-5---------------------', '----------7b9-7-5~------------', '-------------------7-5--------', '-----------------------7~-----', '------------------------------'] },
          { id: 'm13ap2', kind: 'ear-interval', title: 'Bend sizes by ear', instructions: 'Identify minor 2nd, major 2nd and minor 3rd.', xp: 0, intervals: ['m2', 'M2', 'm3'] },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm14',
      title: 'Music Theory Essentials',
      description: 'The major scale, keys, triads and the Nashville number system – the grammar behind every chord progression.',
      icon: '📐',
      lessons: [
        {
          id: 'm14l1',
          title: 'The Major Scale',
          summary: 'Seven notes and one pattern of steps that everything else is measured against.',
          minutes: 9, xp: 40,
          skill: 'Build a major scale from any root using the whole/half step formula.',
          blocks: [
            { type: 'text', title: 'Whole steps and half steps', text: 'A half step (semitone) is one fret. A whole step (tone) is two frets. The major scale is built from the formula W W H W W W H. Start on any note, apply the formula and you have that major scale. From C: C–D (W), D–E (W), E–F (H), F–G (W), G–A (W), A–B (W), B–C (H).' },
            { type: 'fretboard', title: 'C major on a single string (A string) – see the W W H W W W H gaps', frets: [3, 15], highlight: [ { string: 5, fret: 3, label: 'C' }, { string: 5, fret: 5, label: 'D' }, { string: 5, fret: 7, label: 'E' }, { string: 5, fret: 8, label: 'F' }, { string: 5, fret: 10, label: 'G' }, { string: 5, fret: 12, label: 'A' }, { string: 5, fret: 14, label: 'B' }, { string: 5, fret: 15, label: 'C' } ] },
            { type: 'tab', tabLabel: 'C major scale in open position', tab: ['----------------', '------------0-1-', '--------0-2-----', '--0-2-3---------', '3---------------', '----------------'] },
            { type: 'callout', title: 'Scale degrees', text: 'We number the notes 1 to 7. In C major: C=1, D=2, E=3, F=4, G=5, A=6, B=7. These numbers let us describe chords and melodies in any key.' },
          ],
          exercises: [
            { id: 'm14l1e1', kind: 'quiz', title: 'Build the scale', instructions: 'Apply W W H W W W H.', xp: 15, questions: [
              { q: 'The major scale formula is…', options: ['W H W W H W W', 'W W H W W W H', 'H W W H W W W', 'W W W H W W H'], answer: 1 },
              { q: 'The 3rd note of G major is…', options: ['A', 'B', 'C', 'D'], answer: 1, explain: 'G (1), A (2), B (3).' },
              { q: 'Which note in D major is sharp besides F#?', options: ['G#', 'C#', 'A#', 'D#'], answer: 1, explain: 'D major: D E F# G A B C#.' },
              { q: 'A whole step equals how many frets?', options: ['1', '2', '3', '4'], answer: 1 },
            ] },
            { id: 'm14l1e2', kind: 'ear-interval', title: 'Whole or half step?', instructions: 'Listen and identify the major 2nd (whole step), minor 2nd (half step) or octave.', xp: 20, intervals: ['M2', 'm2', 'P8'] },
          ],
        },
        {
          id: 'm14l2',
          title: 'Keys and Key Signatures',
          summary: 'A key is a home note and its major scale. The circle of fifths organises them all.',
          minutes: 9, xp: 40,
          skill: 'Name the sharps or flats in the common guitar keys and find the relative minor.',
          blocks: [
            { type: 'text', title: 'What a key is', text: 'When a song is "in G", G feels like home and the melody and chords come from the G major scale. The key signature lists which notes are sharpened or flattened to make that scale work: G major has one sharp (F#), D has two (F#, C#), A has three (F#, C#, G#) and E has four (F#, C#, G#, D#).' },
            { type: 'list', title: 'The circle of fifths', items: ['Move up a fifth (7 frets) from any key and you add one sharp: C → G → D → A → E → B.', 'Move up a fourth (5 frets) and you add one flat: C → F → Bb → Eb → Ab.', 'The order sharps appear is always F C G D A E B ("Father Charles Goes Down And Ends Battle").', 'Flats appear in reverse: B E A D G C F.'] },
            { type: 'text', title: 'Relative minor', text: 'Every major key has a relative minor that uses the same notes but treats the 6th degree as home. C major ↔ A minor, G major ↔ E minor, D major ↔ B minor. On the guitar the relative minor root is always three frets below the major root.' },
            { type: 'tip', text: 'Guitar-friendly keys are G, D, A, E and C because they use open chords. Singers often prefer other keys – that is what a capo is for.' },
          ],
          exercises: [
            { id: 'm14l2e1', kind: 'quiz', title: 'Key signatures', instructions: 'Use the circle of fifths.', xp: 15, questions: [
              { q: 'How many sharps does D major have?', options: ['1', '2', '3', '4'], answer: 1 },
              { q: 'The relative minor of G major is…', options: ['D minor', 'A minor', 'E minor', 'B minor'], answer: 2 },
              { q: 'Which key has one flat?', options: ['Bb major', 'F major', 'G major', 'Eb major'], answer: 1 },
              { q: 'The first sharp to appear in any key signature is…', options: ['C#', 'G#', 'F#', 'D#'], answer: 2 },
            ] },
            { id: 'm14l2e2', kind: 'ear-interval', title: 'Fifths and fourths', instructions: 'The circle of fifths is built from these two intervals. Identify the perfect 5th, perfect 4th and octave.', xp: 20, intervals: ['P5', 'P4', 'P8'] },
          ],
        },
        {
          id: 'm14l3',
          title: 'Building Triads',
          summary: 'Stack thirds to build major, minor, diminished and augmented chords.',
          minutes: 10, xp: 45,
          skill: 'Spell any major or minor triad and know the diatonic chords of a major key.',
          blocks: [
            { type: 'text', title: 'Thirds make chords', text: 'A triad is three notes built in thirds: root, 3rd, 5th. The quality depends on the size of the thirds. Major = major 3rd (4 frets) then minor 3rd (3 frets): C E G. Minor = minor 3rd then major 3rd: C Eb G. Diminished = two minor 3rds: C Eb Gb. Augmented = two major 3rds: C E G#.' },
            { type: 'text', title: 'Harmonising the scale', text: 'Build a triad on every note of the major scale using only scale notes and you get the diatonic chords. The pattern is identical in every key: I major, ii minor, iii minor, IV major, V major, vi minor, vii° diminished.' },
            { type: 'chords', chords: ['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim'], title: 'The seven chords of C major' },
            { type: 'callout', title: 'Why this matters', text: 'When you know a song is in C, you already know its most likely chords. That is how players follow songs they have never heard.' },
          ],
          exercises: [
            { id: 'm14l3e1', kind: 'ear-interval', title: 'Major 3rd or minor 3rd?', instructions: 'The 3rd defines a triad. Tell the major 3rd (4 semitones) from the minor 3rd (3 semitones).', xp: 20, intervals: ['M3', 'm3'] },
            { id: 'm14l3e2', kind: 'quiz', title: 'Spell the triads', instructions: 'Think in thirds.', xp: 15, questions: [
              { q: 'The notes of an E minor triad are…', options: ['E G# B', 'E G B', 'E G Bb', 'E F# B'], answer: 1 },
              { q: 'Which chord in a major key is diminished?', options: ['ii', 'iii', 'vi', 'vii'], answer: 3 },
              { q: 'In G major, the vi chord is…', options: ['Em', 'Am', 'Bm', 'D'], answer: 0 },
            ] },
          ],
        },
        {
          id: 'm14l4',
          title: 'Nashville Numbers and I–IV–V–vi',
          summary: 'Describe progressions with numbers so you can play them in any key instantly.',
          minutes: 9, xp: 45,
          skill: 'Translate a numbered progression into chords in G, C, D and A.',
          blocks: [
            { type: 'text', title: 'Numbers instead of names', text: 'Session musicians in Nashville write progressions as numbers: 1 4 5 6 (or Roman numerals I IV V vi). Because the pattern of major and minor chords is the same in every key, a numbered chart works in whatever key the singer needs. Change the key and only the chord names change – the numbers stay the same.' },
            { type: 'list', title: 'I–IV–V–vi in common guitar keys', items: ['Key of G: G – C – D – Em', 'Key of C: C – F – G – Am', 'Key of D: D – G – A – Bm', 'Key of A: A – D – E – F#m', 'Key of E: E – A – B – C#m'] },
            { type: 'chords', chords: ['G', 'C', 'D', 'Em'], title: 'I IV V vi in G' },
            { type: 'callout', title: 'The four-chord song', text: 'I–V–vi–IV (G D Em C) powers an astonishing number of hits. Once you hear the pattern, you will recognise it everywhere.' },
          ],
          exercises: [
            { id: 'm14l4e1', kind: 'quiz', title: 'Transpose by numbers', instructions: 'Work out the chords.', xp: 15, questions: [
              { q: 'In the key of D, the IV chord is…', options: ['A', 'G', 'Bm', 'Em'], answer: 1 },
              { q: 'In the key of C, vi is…', options: ['Dm', 'Em', 'Am', 'F'], answer: 2 },
              { q: 'A chart reads 1 5 6 4 in A. The chords are…', options: ['A E F#m D', 'A D E F#m', 'A E Bm D', 'A F#m D E'], answer: 0 },
              { q: 'Which numeral is normally minor?', options: ['I', 'IV', 'V', 'vi'], answer: 3 },
            ] },
            { id: 'm14l4e2', kind: 'chord-change', title: 'G → C → D → Em', instructions: 'Loop the I–IV–V–vi progression in G for 60 seconds.', xp: 25, chords: ['G', 'C', 'D', 'Em'], targetChanges: 16 },
          ],
        },
      ],
      assessment: {
        id: 'm14a', title: 'Music Theory Essentials – Assessment', passMark: 0.8, xp: 110,
        questions: [
          { q: 'The 5th note of the C major scale is…', options: ['E', 'F', 'G', 'A'], answer: 2 },
          { q: 'A major triad is built from…', options: ['Minor 3rd + major 3rd', 'Major 3rd + minor 3rd', 'Two major 3rds', 'Two minor 3rds'], answer: 1 },
          { q: 'How many sharps does A major have?', options: ['1', '2', '3', '4'], answer: 2 },
          { q: 'The relative minor of C major is…', options: ['E minor', 'A minor', 'D minor', 'G minor'], answer: 1 },
          { q: 'The V chord in the key of E is…', options: ['A', 'B', 'C#m', 'D'], answer: 1 },
        ],
        practical: [
          { id: 'm14ap1', kind: 'ear-interval', title: 'Interval recognition', instructions: 'Identify each interval by ear.', xp: 0, intervals: ['M2', 'm2', 'M3', 'm3', 'P5', 'P8'] },
          { id: 'm14ap2', kind: 'ear-chord', title: 'Chord quality by ear', instructions: 'Major or minor?', xp: 0 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm15',
      title: 'Seventh Chords & Blues',
      description: 'Dominant 7th chords, the 12-bar blues, the shuffle feel and turnarounds.',
      icon: '🎷',
      lessons: [
        {
          id: 'm15l1',
          title: 'Dominant 7th Chords',
          summary: 'Add a flattened 7th to a major chord and you get the sound of the blues.',
          minutes: 9, xp: 40,
          skill: 'Play E7, A7, B7, D7, G7 and C7 and explain what makes a chord dominant.',
          blocks: [
            { type: 'text', title: 'What "7" means', text: 'A dominant 7th chord is a major triad plus the flattened 7th of the scale: root, 3, 5, b7. E7 is E G# B D. The clash between the major 3rd and the b7 creates tension that wants to resolve, which is why the V chord of a key is so often played as a 7th. In the blues, every chord becomes a 7th and the tension never fully resolves – that is the blues sound.' },
            { type: 'chords', chords: ['E7', 'A7', 'B7'], title: 'The three chords of a blues in E' },
            { type: 'chords', chords: ['D7', 'G7', 'C7'], title: 'More open-position 7ths' },
            { type: 'tip', text: 'E7 and A7 each lift one finger from the major chord. B7 is new – the pinky on the high e string at fret 2 is essential and feels awkward for about a week.' },
          ],
          exercises: [
            { id: 'm15l1e1', kind: 'chord-build', title: 'Build the blues 7ths', instructions: 'Place the fingers for E7, A7 and B7.', xp: 20, chords: ['E7', 'A7', 'B7'] },
            { id: 'm15l1e2', kind: 'chord-quiz', title: 'Name the 7th chord', instructions: 'Identify each dominant 7th from its diagram.', xp: 20, chords: ['E7', 'A7', 'B7', 'D7', 'G7', 'C7'] },
          ],
        },
        {
          id: 'm15l2',
          title: 'The 12-Bar Blues',
          summary: 'The most important chord progression in popular music.',
          minutes: 10, xp: 50,
          skill: 'Play a 12-bar blues in E from memory, counting the bars.',
          blocks: [
            { type: 'text', title: 'The form', text: 'The 12-bar blues uses the I, IV and V chords in a fixed order over twelve bars. In E: I = E7, IV = A7, V = B7. Memorise the form by its three four-bar lines.' },
            { type: 'list', title: 'The standard 12 bars', items: ['Bars 1–4:  | I | I | I | I |   (E7 E7 E7 E7)', 'Bars 5–8:  | IV | IV | I | I |   (A7 A7 E7 E7)', 'Bars 9–12: | V | IV | I | V |   (B7 A7 E7 B7)'] },
            { type: 'chords', chords: ['E7', 'A7', 'B7'], title: 'I, IV and V in E' },
            { type: 'callout', title: 'The quick change', text: 'A common variation plays the IV chord in bar 2 (| I | IV | I | I |). Listen for it – when a band plays a "quick four" you need to be ready.' },
            { type: 'tip', text: 'Count out loud: "one-two-three-four, two-two-three-four, three-two-three-four…" naming the bar number on beat 1. Losing your place in the form is the number one blues jam mistake.' },
          ],
          exercises: [
            { id: 'm15l2e1', kind: 'chord-change', title: 'E7 → A7 → B7 loop', instructions: 'Cycle through the three blues chords for 60 seconds.', xp: 25, chords: ['E7', 'A7', 'B7'], targetChanges: 16 },
            { id: 'm15l2e2', kind: 'quiz', title: 'Know the form', instructions: 'Bar by bar.', xp: 15, questions: [
              { q: 'In a standard 12-bar blues, the V chord first appears in bar…', options: ['5', '7', '9', '12'], answer: 2 },
              { q: 'Bars 5 and 6 are the…', options: ['I chord', 'IV chord', 'V chord', 'vi chord'], answer: 1 },
              { q: 'In a blues in A, the IV and V chords are…', options: ['D7 and E7', 'E7 and B7', 'C7 and G7', 'D7 and G7'], answer: 0 },
              { q: 'The "quick change" puts which chord in bar 2?', options: ['I', 'IV', 'V', 'ii'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm15l3',
          title: 'The Shuffle Feel',
          summary: 'Swing the eighth notes and play the boogie riff that drives a thousand blues songs.',
          minutes: 10, xp: 50,
          skill: 'Play a shuffle boogie riff with a swung feel and palm muting.',
          blocks: [
            { type: 'text', title: 'Straight vs swung', text: 'Straight eighths divide each beat exactly in half: "1 and 2 and". A shuffle divides each beat into three (a triplet) and plays the first and third parts: "1 (trip) let, 2 (trip) let". The result is a long–short, galloping bounce. Count "1 and-a 2 and-a" and play on the number and the "a".' },
            { type: 'tab', tabLabel: 'The E boogie riff: alternate the 5th (fret 2) and 6th (fret 4) over the open E', tab: ['----------------', '----------------', '----------------', '----------------', '2-2-4-4-2-2-4-4-', '0-0-0-0-0-0-0-0-'] },
            { type: 'list', title: 'Playing it', items: ['Finger 1 holds fret 2 on the A string throughout. Finger 3 (or 4) reaches fret 4 on beats 2 and 4.', 'Rest the edge of your picking hand lightly on the strings at the bridge for a palm-muted chug.', 'Use all downstrokes at slow tempos; switch to down-up with a swung feel as it speeds up.', 'Move the same shape to the A string (open A with D string frets 2 and 4) for the IV chord and to B (A string fret 2 with D string frets 4 and 6) for the V.'] },
            { type: 'tip', text: 'Set the metronome to click only on beats 2 and 4 – the "backbeat". It is harder but locks you into a real blues groove.' },
          ],
          exercises: [
            { id: 'm15l3e1', kind: 'tab-play', title: 'E boogie riff', instructions: 'Play the riff with a swung, long-short feel at 80 BPM. Palm mute lightly.', xp: 30, bpm: 80, tab: ['----------------', '----------------', '----------------', '----------------', '2-2-4-4-2-2-4-4-', '0-0-0-0-0-0-0-0-'] },
            { id: 'm15l3e2', kind: 'rhythm-tap', title: 'Shuffle groove', instructions: 'Tap the beat with the metronome at 80 BPM, feeling each beat as a triplet: "1 and-a, 2 and-a".', xp: 15, bpm: 80, bars: 4 },
          ],
        },
        {
          id: 'm15l4',
          title: 'Turnarounds',
          summary: 'The two-bar phrase that sends the blues back to the top.',
          minutes: 10, xp: 50,
          skill: 'Play a classic chromatic turnaround in E and land on B7.',
          blocks: [
            { type: 'text', title: 'What a turnaround does', text: 'Bars 11 and 12 of the blues are the turnaround: a short, often chromatic phrase on the I chord that leads to the V chord and sets up the next chorus. It signals "we are going round again" to the band and the audience.' },
            { type: 'tab', tabLabel: 'Classic E turnaround: walk down the D string against the open high e, then hit B7', tab: ['0---0---0---0---2-------', '----------------0-------', '----------------2-------', '6---5---4---3---1-------', '----------------2-------', '0---0---0---0-----------'] },
            { type: 'text', title: 'What is happening', text: 'The D string descends chromatically G# → G → F# → F (the major 3rd, the blue b3, the 9th and the b9 of E) while the open E strings ring on either side. That falling line creates the tension released by the B7 chord in bar 12.' },
            { type: 'callout', title: 'Ending a blues', text: 'To finish instead of repeating, play the same walk-down but end on E7 rather than B7, often with a final chromatic approach from F7 (one fret above) sliding down.' },
          ],
          exercises: [
            { id: 'm15l4e1', kind: 'tab-play', title: 'Play the turnaround', instructions: 'Play the descending line evenly at 70 BPM and land the B7 chord cleanly on beat 1 of the final bar.', xp: 30, bpm: 70, tab: ['0---0---0---0---2-------', '----------------0-------', '----------------2-------', '6---5---4---3---1-------', '----------------2-------', '0---0---0---0-----------'] },
            { id: 'm15l4e2', kind: 'chord-change', title: 'E7 ↔ B7', instructions: 'The turnaround change. Aim for smooth, confident switches.', xp: 20, chords: ['E7', 'B7'], targetChanges: 16 },
          ],
        },
      ],
      assessment: {
        id: 'm15a', title: 'Level 3 Final – Seventh Chords & Blues', passMark: 0.8, xp: 150,
        questions: [
          { q: 'A dominant 7th chord contains…', options: ['Root, 3, 5, 7', 'Root, 3, 5, b7', 'Root, b3, 5, b7', 'Root, 4, 5, b7'], answer: 1 },
          { q: 'How many bars are in a standard blues chorus?', options: ['8', '12', '16', '32'], answer: 1 },
          { q: 'In a shuffle, each beat is felt as…', options: ['Two equal halves', 'A triplet with the middle note missing', 'Four sixteenths', 'One long note'], answer: 1 },
          { q: 'The turnaround happens in bars…', options: ['1–2', '5–6', '9–10', '11–12'], answer: 3 },
          { q: 'The V chord of a blues in E is…', options: ['A7', 'B7', 'D7', 'G7'], answer: 1 },
        ],
        practical: [
          { id: 'm15ap1', kind: 'chord-quiz', title: 'Identify the 7th chords', instructions: 'Name each chord from its diagram.', xp: 0, chords: ['E7', 'A7', 'B7', 'D7', 'G7'] },
          { id: 'm15ap2', kind: 'chord-change', title: 'Blues in A: A7 → D7 → E7', instructions: 'Reach 16 clean changes in 60 seconds.', xp: 0, chords: ['A7', 'D7', 'E7'], targetChanges: 16 },
          { id: 'm15ap3', kind: 'tab-play', title: 'Boogie riff at tempo', instructions: 'Play the E boogie riff with a shuffle feel at 95 BPM.', xp: 0, bpm: 95, tab: ['----------------', '----------------', '----------------', '----------------', '2-2-4-4-2-2-4-4-', '0-0-0-0-0-0-0-0-'] },
        ],
      },
    },
  ],
};
