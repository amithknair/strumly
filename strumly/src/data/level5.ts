import type { Level } from '../lib/types';

export const level5: Level = {
  id: 'l5',
  number: 5,
  title: 'Expert',
  subtitle: 'Voicings, virtuoso technique and musicianship',
  color: '#17233B',
  modules: [
    // ------------------------------------------------------------------
    {
      id: 'm21',
      title: 'Advanced Chord Voicings',
      description: 'Shell voicings, drop-2 inversions, extended 9th, 11th and 13th chords and the art of chord melody.',
      icon: '🎹',
      lessons: [
        {
          id: 'm21l1',
          title: 'Shell Voicings',
          summary: 'Three notes – root, 3rd and 7th – say everything a chord needs to say.',
          minutes: 10, xp: 50,
          skill: 'Play a ii–V–I in C using three-note shell voicings.',
          blocks: [
            { type: 'text', title: 'Less is more', text: 'The 5th of a chord adds weight but no character. Drop it and keep root, 3rd and 7th – the "shell" – and you still hear exactly what the chord is: the 3rd says major or minor, the 7th says dominant or major 7. Jazz guitarists built a whole language on these three-note voicings because they are light, movable and leave space for a bass player and soloist.' },
            { type: 'tab', tabLabel: 'ii–V–I in C with shells: Dm7 (x-5-3-5) → G7 (3-x-3-4) → Cmaj7 (x-3-2-4)', tab: ['------------------------', '------------------------', '5-------4-------4-------', '3-------3-------2-------', '5---------------3-------', '--------3---------------'] },
            { type: 'list', title: 'Two root positions', items: ['Root on the A string: root, then 3rd on the D string, 7th on the G string (Dm7 and Cmaj7 above).', 'Root on the low E string: root, skip the A string, 7th on the D string, 3rd on the G string (G7 above).', 'Mute the unused strings with the underside of the fretting fingers.', 'Move either shape anywhere – the root under your finger names the chord.'] },
            { type: 'callout', title: 'Voice leading', text: 'Notice how little the fingers move from Dm7 to G7 to Cmaj7: the 7th of one chord falls by a half step to become the 3rd of the next. Smooth voice leading like this is the mark of a mature rhythm player.' },
          ],
          exercises: [
            { id: 'm21l1e1', kind: 'tab-play', title: 'Shell ii–V–I', instructions: 'Play each shell voicing for one bar at 70 BPM. Pluck the three strings together, muting the others.', xp: 30, bpm: 70, tab: ['------------------------', '------------------------', '5-------4-------4-------', '3-------3-------2-------', '5---------------3-------', '--------3---------------'] },
            { id: 'm21l1e2', kind: 'quiz', title: 'Shell theory', instructions: 'Which notes matter?', xp: 15, questions: [
              { q: 'A shell voicing contains…', options: ['Root, 3rd, 5th', 'Root, 3rd, 7th', 'Root, 5th, octave', '3rd, 5th, 7th'], answer: 1 },
              { q: 'Which note is usually dropped because it adds no character?', options: ['Root', '3rd', '5th', '7th'], answer: 2 },
              { q: 'In Dm7 → G7, the C (7th of Dm7) moves to…', options: ['B, the 3rd of G7', 'D, the 5th of G7', 'G, the root', 'It stays on C'], answer: 0 },
            ] },
          ],
        },
        {
          id: 'm21l2',
          title: 'Drop-2 Voicings',
          summary: 'Four-note chords spread across four strings, in every inversion.',
          minutes: 11, xp: 55,
          skill: 'Play Cmaj7 drop-2 voicings on the top four strings in all four inversions.',
          blocks: [
            { type: 'text', title: 'What "drop 2" means', text: 'Stack Cmaj7 in close position: C E G B. Take the second note from the top (G) and drop it an octave: G C E B. That spread is a drop-2 voicing. It fits the guitar perfectly – four adjacent strings, no impossible stretches – which is why it is the standard jazz and neo-soul chord voicing.' },
            { type: 'tab', tabLabel: 'Cmaj7 drop-2 on strings D–G–B–e, climbing through the inversions', tab: ['3-------7-------8-------12------', '1-------5-------8-------12------', '4-------5-------9-------12------', '2-------5-------9-------10------', '--------------------------------', '--------------------------------'] },
            { type: 'list', title: 'What each voicing is', items: ['Frets 2-4-1-3 (E B C G): 3rd inversion, B in the bass.', 'Frets 5-5-5-7 (G C E B): root position, drop-2 proper.', 'Frets 9-9-8-8 (B E G C): 1st inversion, E in the bass.', 'Frets 10-12-12-12 (C G B E): 2nd inversion, G in the bass.', 'The same four shapes, moved, give every major 7 chord. Lower the 3rd for minor 7, lower the 7th for dominant 7.'] },
            { type: 'tip', text: 'Learn the shapes by what moves: between adjacent inversions each note steps up to the next chord tone on the same string. Hear the chord stay the same while the colour brightens.' },
          ],
          exercises: [
            { id: 'm21l2e1', kind: 'tab-play', title: 'Drop-2 inversions', instructions: 'Play the four Cmaj7 voicings in order at 60 BPM, one per bar. Strum only the top four strings.', xp: 35, bpm: 60, tab: ['3-------7-------8-------12------', '1-------5-------8-------12------', '4-------5-------9-------12------', '2-------5-------9-------10------', '--------------------------------', '--------------------------------'] },
            { id: 'm21l2e2', kind: 'quiz', title: 'Drop-2 check', instructions: 'Think about the stacking.', xp: 15, questions: [
              { q: 'A drop-2 voicing is made by…', options: ['Dropping the top note an octave', 'Dropping the second note from the top an octave', 'Removing the 2nd degree', 'Playing two strings lower'], answer: 1 },
              { q: 'How many inversions does a four-note chord have (including root position)?', options: ['2', '3', '4', '6'], answer: 2 },
              { q: 'To turn a Cmaj7 drop-2 into C7…', options: ['Raise the root', 'Lower the 7th a half step', 'Lower the 3rd', 'Add a 5th'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm21l3',
          title: 'Extended Chords: 9ths, 11ths and 13ths',
          summary: 'Keep stacking thirds past the 7th for rich, colourful harmony.',
          minutes: 10, xp: 50,
          skill: 'Spell and play 9th and 13th chords and know which notes to leave out.',
          blocks: [
            { type: 'text', title: 'Beyond the 7th', text: 'Continue stacking thirds above the 7th and you reach the 9th (same note as the 2nd, an octave up), the 11th (the 4th) and the 13th (the 6th). These extensions add colour without changing the chord\'s basic function: C9 still works wherever C7 works, just with more sophistication. Six-note chords are impossible on guitar, so we leave out the 5th and often the root, keeping the 3rd, 7th and the extension.' },
            { type: 'tab', tabLabel: 'C9 (x-3-2-3-3-3) → Cmaj9 (x-3-2-4-3-x) → G13 (3-x-3-4-5-x) → Am9 (x-0-5-5-0-0)', tab: ['3-----------------------0-------', '3-------3-------5-------0-------', '3-------4-------4-------5-------', '2-------2-------3-------5-------', '3-------3---------------0-------', '----------------3---------------'] },
            { type: 'list', title: 'Spelling guide', items: ['C9 = C E G Bb D (dominant 7 + 9). Funk and blues staple – think James Brown.', 'Cmaj9 = C E G B D. Lush and dreamy.', 'Cm9 = C Eb G Bb D. The neo-soul chord.', 'C11 is usually played as C7sus4 or as Bb/C – the major 3rd clashes with the 11th, so one of them goes.', 'G13 = G B D F E. In practice: root, 7th, 3rd, 13th.'] },
            { type: 'callout', title: 'Alterations', text: 'Dominant chords can also take altered extensions: b9, #9, #11, b13. The "Hendrix chord" E7#9 is the famous example – a dominant 7th with a raised 9th that is simultaneously major and minor.' },
          ],
          exercises: [
            { id: 'm21l3e1', kind: 'tab-play', title: 'Extended chord tour', instructions: 'Play C9, Cmaj9, G13 and Am9 for one bar each at 60 BPM. Listen to how each extension colours the chord.', xp: 30, bpm: 60, tab: ['3-----------------------0-------', '3-------3-------5-------0-------', '3-------4-------4-------5-------', '2-------2-------3-------5-------', '3-------3---------------0-------', '----------------3---------------'] },
            { id: 'm21l3e2', kind: 'ear-interval', title: 'Hear the extensions', instructions: 'A 9th is a major 2nd above the octave, an 11th a perfect 4th, a 13th a major 6th. Identify the major 2nd, perfect 4th, major 6th, minor 7th and major 7th.', xp: 25, intervals: ['M2', 'P4', 'M6', 'm7', 'M7'] },
          ],
        },
        {
          id: 'm21l4',
          title: 'Chord Melody',
          summary: 'Play the tune and the chords at the same time – a complete arrangement on one guitar.',
          minutes: 12, xp: 60,
          skill: 'Harmonise a simple melody by placing it on top of chord voicings.',
          blocks: [
            { type: 'text', title: 'Melody on top', text: 'In a chord melody the tune lives on the highest string you play, with the chord stacked beneath it. The rule is simple: find a voicing of the current chord whose top note is the melody note. If the melody note is not in the chord, either add it as an extension (a 9th or 13th) or play the melody note alone and let the chord return on the next beat.' },
            { type: 'tab', tabLabel: 'Four-chord phrase in C with the melody on top: C (melody G) → Am7 (E) → Dm7 (F) → G7 (F)', tab: ['3-------0-------1-------1-------', '1-------1-------1-------0-------', '0-------0-------2-------0-------', '2-------2-------0-------0-------', '3-------0---------------2-------', '------------------------3-------'] },
            { type: 'list', title: 'Arranging method', items: ['Write out the melody and the chord changes.', 'For each melody note on a strong beat, choose a voicing of the chord with that note on top – drop-2 and shell shapes give you options everywhere on the neck.', 'Play only the melody for quick passing notes; harmonise the notes that land on beats 1 and 3.', 'Add a bass note on beat 1 where you can – the thumb or a low string gives the arrangement weight.', 'Keep the melody louder than the harmony: pluck the top string with the ring finger or angle the pick to accent it.'] },
            { type: 'callout', title: 'Why this is the summit of rhythm guitar', text: 'Chord melody draws on everything in this module: shells for light harmony, drop-2 inversions to put the right note on top, extensions to harmonise non-chord tones. One guitar, whole song.' },
          ],
          exercises: [
            { id: 'm21l4e1', kind: 'tab-play', title: 'Chord melody phrase', instructions: 'Play the phrase at 60 BPM, bringing out the top note of each chord so the melody G–E–F–F sings over the harmony.', xp: 35, bpm: 60, tab: ['3-------0-------1-------1-------', '1-------1-------1-------0-------', '0-------0-------2-------0-------', '2-------2-------0-------0-------', '3-------0---------------2-------', '------------------------3-------'] },
            { id: 'm21l4e2', kind: 'quiz', title: 'Arranging decisions', instructions: 'Choose the musical option.', xp: 15, questions: [
              { q: 'In a chord melody, the melody is placed…', options: ['In the bass', 'On the highest sounding string', 'In the middle voice', 'On a separate track'], answer: 1 },
              { q: 'If a melody note is not in the chord, you can…', options: ['Skip it', 'Add it as an extension such as a 9th', 'Change key', 'Play it an octave lower'], answer: 1 },
              { q: 'Which notes should usually be harmonised?', options: ['Every note', 'Only the first note', 'Notes on strong beats', 'Only rests'], answer: 2 },
            ] },
          ],
        },
      ],
      assessment: {
        id: 'm21a', title: 'Advanced Chord Voicings – Assessment', passMark: 0.8, xp: 130,
        questions: [
          { q: 'The notes that define a chord\'s quality in a shell voicing are…', options: ['Root and 5th', '3rd and 7th', 'Root and octave', '5th and 9th'], answer: 1 },
          { q: 'Drop-2 means dropping which note of a close voicing by an octave?', options: ['The top note', 'The second from the top', 'The bottom note', 'The 2nd degree'], answer: 1 },
          { q: 'The 9th of a C chord is…', options: ['B', 'D', 'E', 'F'], answer: 1 },
          { q: 'A 13th chord typically omits…', options: ['The 3rd and 7th', 'The 5th and 11th', 'The root and 13th', 'Nothing'], answer: 1 },
          { q: 'In chord melody, the melody note is placed…', options: ['In the bass', 'On top of the voicing', 'In the middle', 'An octave below the chord'], answer: 1 },
        ],
        practical: [
          { id: 'm21ap1', kind: 'tab-play', title: 'Shell ii–V–I at tempo', instructions: 'Play the Dm7 – G7 – Cmaj7 shells at 90 BPM.', xp: 0, bpm: 90, tab: ['------------------------', '------------------------', '5-------4-------4-------', '3-------3-------2-------', '5---------------3-------', '--------3---------------'] },
          { id: 'm21ap2', kind: 'ear-interval', title: 'Extensions by ear', instructions: 'Identify the intervals that build 9ths, 11ths and 13ths.', xp: 0, intervals: ['M2', 'P4', 'M6', 'm7', 'M7'] },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm22',
      title: 'Virtuoso Technique',
      description: 'Two-hand tapping, hybrid picking, legato runs and a scientific approach to building speed.',
      icon: '⚡',
      lessons: [
        {
          id: 'm22l1',
          title: 'Two-Hand Tapping',
          summary: 'Use a picking-hand finger as a fifth fretting finger.',
          minutes: 10, xp: 50,
          skill: 'Play a tapped triplet arpeggio cleanly with muting.',
          blocks: [
            { type: 'text', title: 'How tapping works', text: 'Tapping is a hammer-on performed by the picking hand. Hold a note with the fretting hand, tap a higher fret on the same string sharply with the middle (or index) finger of the picking hand, then pull off to the fretted note – flicking slightly as you leave, exactly like a normal pull-off. Combined with a fret-hand hammer-on you get three notes per cycle, the classic tapped triplet.' },
            { type: 'tab', tabLabel: 'Tapped A minor triplets on the high e: tap 12 (E), pull off to 5 (A), hammer 8 (C). First number of each group is the tapped note.', tab: ['12p5h8-12p5h8-12p5h8----', '------------------------', '------------------------', '------------------------', '------------------------', '------------------------'] },
            { type: 'list', title: 'Clean tapping checklist', items: ['Rest the pick-hand palm or thumb across the lower strings to mute them – unmuted strings ring sympathetically and sound like a mess.', 'Tap close to the fret wire with the fingertip, not the pad.', 'Keep the pull-off flick small and consistent so the volume matches the tapped note.', 'Hold the pick between thumb and index and tap with the middle finger, or tuck the pick away and tap with the index.'] },
            { type: 'callout', title: 'Change the chord by moving one finger', text: 'Keep tapping fret 12 and move the fret hand: 5 and 8 gives Am, 5 and 9 gives A major, 7 and 10 gives Bm, 8 and 12 gives C. One pattern, endless arpeggios.' },
          ],
          exercises: [
            { id: 'm22l1e1', kind: 'tab-play', title: 'Tapped triplets', instructions: 'Play the tapped figure at 60 BPM, three notes per click. Every note should be equal in volume.', xp: 30, bpm: 60, tab: ['12p5h8-12p5h8-12p5h8----', '------------------------', '------------------------', '------------------------', '------------------------', '------------------------'] },
            { id: 'm22l1e2', kind: 'rhythm-tap', title: 'Triplet feel', instructions: 'Tap three even taps per click at 60 BPM – the rhythm your tapping hand must keep.', xp: 15, bpm: 60, bars: 4 },
          ],
        },
        {
          id: 'm22l2',
          title: 'Hybrid Picking',
          summary: 'Pick and fingers together: the country, blues and fusion secret weapon.',
          minutes: 10, xp: 50,
          skill: 'Play a bass-and-pluck pattern using the pick and middle/ring fingers.',
          blocks: [
            { type: 'text', title: 'The best of both', text: 'Hybrid picking uses the pick for bass notes and lower strings while the middle and ring fingers pluck the higher strings. You get the attack and speed of a pick with the independence and wide string skips of fingerstyle. It is how country players get that snappy "chicken pickin" sound and how fusion players leap across strings effortlessly.' },
            { type: 'tab', tabLabel: 'A chord, alternating bass with the pick (A and D strings), pluck G and B together with fingers m and a', tab: ['------------------------', '--2---2---2---2---2---2-', '--2---2---2---2---2---2-', '----2-------2-------2---', '0-------0-------0-------', '------------------------'] },
            { type: 'list', title: 'Hand position', items: ['Hold the pick normally between thumb and index.', 'Let the middle and ring fingers hover over the G, B and e strings, slightly curled.', 'Pluck by pulling the fingertips towards your palm – for a snappier sound, dig under the string and let it snap back against the frets.', 'Keep the wrist still; the fingers move, the hand does not.'] },
            { type: 'tip', text: 'Try a double stop: pick a bass note and immediately pluck two strings together with m and a. That bass-then-chord bounce is the heart of Travis picking and country rhythm.' },
          ],
          exercises: [
            { id: 'm22l2e1', kind: 'tab-play', title: 'Hybrid bass-and-pluck', instructions: 'Play the pattern at 80 BPM: pick on the beat, pluck with fingers on the "and".', xp: 30, bpm: 80, tab: ['------------------------', '--2---2---2---2---2---2-', '--2---2---2---2---2---2-', '----2-------2-------2---', '0-------0-------0-------', '------------------------'] },
            { id: 'm22l2e2', kind: 'rhythm-tap', title: 'Pick–pluck alternation', instructions: 'Tap left of the pad on the beat (pick) and right of the pad on the "and" (fingers) at 80 BPM.', xp: 15, bpm: 80, bars: 4 },
          ],
        },
        {
          id: 'm22l3',
          title: 'Legato Runs',
          summary: 'Hammer-ons and pull-offs only – smooth, fast and effortless.',
          minutes: 11, xp: 55,
          skill: 'Play a three-notes-per-string legato run picking only the first note of each string.',
          blocks: [
            { type: 'text', title: 'The legato approach', text: 'Legato means "tied together". Instead of picking every note, you pick once per string and hammer or pull the rest. The sound is fluid and horn-like, and because the picking hand does almost nothing, very fast runs become possible with surprisingly little effort. Fret-hand strength and finger independence are the price of admission.' },
            { type: 'tab', tabLabel: 'A minor legato run, three notes per string, pick only the first note of each string', tab: ['------------------------', '------------------------', '------------------5h7h9-', '------------5h7h9-------', '------5h7h8-------------', '5h7h8-------------------'] },
            { type: 'list', title: 'Building legato strength', items: ['Hammer from a height: lift the finger a centimetre and strike. Accuracy first, then speed.', 'Keep the fingers you are not using close to the strings, not splayed.', 'Practise each string in isolation 20 times, then join two strings, then three.', 'Descending, use pull-offs: pick the top note and pull off twice per string.', 'Aim for an even volume – listen for weak hammered notes and strengthen them specifically.'] },
            { type: 'tip', text: 'A slightly higher gain setting on an electric helps legato notes sustain. On acoustic, legato is harder – keep the hammer-ons very firm.' },
          ],
          exercises: [
            { id: 'm22l3e1', kind: 'tab-play', title: 'Legato run', instructions: 'Play the run ascending at 70 BPM, three notes per click, picking only the first note on each string.', xp: 35, bpm: 70, tab: ['------------------------', '------------------------', '------------------5h7h9-', '------------5h7h9-------', '------5h7h8-------------', '5h7h8-------------------'] },
            { id: 'm22l3e2', kind: 'quiz', title: 'Legato knowledge', instructions: 'Quick check.', xp: 15, questions: [
              { q: 'In a legato run, how often do you pick?', options: ['Every note', 'Once per string', 'Never', 'Only on downbeats'], answer: 1 },
              { q: 'The main source of legato volume is…', options: ['Pick attack', 'Firm, fast hammer-ons from a height', 'Amp volume', 'Heavier strings'], answer: 1 },
              { q: 'Descending legato uses…', options: ['Hammer-ons', 'Pull-offs', 'Slides only', 'Bends'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm22l4',
          title: 'Speed Building',
          summary: 'Speed is a by-product of accuracy, relaxation and smart practice.',
          minutes: 10, xp: 50,
          skill: 'Apply the burst and incremental metronome methods to a chromatic exercise.',
          blocks: [
            { type: 'text', title: 'Tension is the enemy', text: 'Almost every speed plateau is caused by tension – in the shoulder, forearm, thumb or jaw. When you tense up, muscles fight each other. Check in constantly: can you breathe normally? Are your shoulders down? Is your fretting thumb relaxed? If not, slow down until you can play relaxed, then creep up.' },
            { type: 'list', title: 'Two proven methods', items: ['Incremental: set the metronome where you can play perfectly five times in a row. Add 4 BPM. Repeat. Drop back 10 BPM when you stumble twice. Track the number daily.', 'Bursts: play the passage once at a tempo far faster than you can sustain, then stop. Rest. Repeat. Bursts teach the motion at speed without building fatigue, and after a week the sustainable tempo rises to meet them.', 'Chunking: isolate the hardest two or three notes and loop them. Speed problems are nearly always local.', 'Rhythmic variation: play the passage with a long-short rhythm, then short-long. It exposes which transitions are slow.'] },
            { type: 'tab', tabLabel: 'The 1-2-3-4 chromatic exercise, frets 5–8 on the low E then A string', tab: ['----------------', '----------------', '----------------', '----------------', '--------5-6-7-8-', '5-6-7-8---------'] },
            { type: 'callout', title: 'Measure, do not guess', text: 'Keep a practice log with your clean tempo for each exercise. Progress that is measured accelerates; progress that is guessed at stalls.' },
          ],
          exercises: [
            { id: 'm22l4e1', kind: 'tab-play', title: 'Chromatic sprint', instructions: 'Play the 1-2-3-4 exercise at 120 BPM, one note per click, with alternate picking and zero tension. Then move it across all six strings.', xp: 25, bpm: 120, tab: ['----------------', '----------------', '----------------', '----------------', '--------5-6-7-8-', '5-6-7-8---------'] },
            { id: 'm22l4e2', kind: 'rhythm-tap', title: 'Fast and relaxed', instructions: 'Tap steady eighth notes at 120 BPM for 4 bars while keeping your shoulders and jaw loose.', xp: 20, bpm: 120, bars: 4 },
          ],
        },
      ],
      assessment: {
        id: 'm22a', title: 'Virtuoso Technique – Assessment', passMark: 0.8, xp: 130,
        questions: [
          { q: 'Tapping is essentially…', options: ['A slide performed with the pick', 'A hammer-on performed by the picking hand', 'A harmonic', 'A palm mute'], answer: 1 },
          { q: 'Hybrid picking combines…', options: ['Two picks', 'Pick and fingers', 'Thumb and index only', 'Pick and slide'], answer: 1 },
          { q: 'In legato playing you pick…', options: ['Every note', 'Once per string', 'Only upstrokes', 'Not at all'], answer: 1 },
          { q: 'The biggest obstacle to speed is usually…', options: ['String gauge', 'Tension', 'Pick thickness', 'Guitar brand'], answer: 1 },
          { q: 'In the burst method you…', options: ['Play slowly for an hour', 'Play a short passage briefly at a tempo faster than you can sustain', 'Only practise scales', 'Never use a metronome'], answer: 1 },
        ],
        practical: [
          { id: 'm22ap1', kind: 'tab-play', title: 'Legato run at tempo', instructions: 'Play the A minor legato run at 90 BPM, three notes per click.', xp: 0, bpm: 90, tab: ['------------------------', '------------------------', '------------------5h7h9-', '------------5h7h9-------', '------5h7h8-------------', '5h7h8-------------------'] },
          { id: 'm22ap2', kind: 'tab-play', title: 'Tapped triplets at tempo', instructions: 'Play the tapped figure at 80 BPM, three notes per click.', xp: 0, bpm: 80, tab: ['12p5h8-12p5h8-12p5h8----', '------------------------', '------------------------', '------------------------', '------------------------', '------------------------'] },
          { id: 'm22ap3', kind: 'rhythm-tap', title: 'Relaxed tempo test', instructions: 'Tap even eighth notes at 130 BPM for 4 bars.', xp: 0, bpm: 130, bars: 4 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm23',
      title: 'Composition & Songwriting',
      description: 'Song structure, writing chord progressions, crafting melodies and arranging for guitar.',
      icon: '✍️',
      lessons: [
        {
          id: 'm23l1',
          title: 'Song Structure',
          summary: 'The building blocks every listener already understands.',
          minutes: 8, xp: 40,
          skill: 'Map a song into sections and know what each section is for.',
          blocks: [
            { type: 'text', title: 'Sections and their jobs', text: 'Songs are built from repeating sections, each with a role. The verse tells the story and changes lyrics each time. The chorus is the emotional and melodic peak and repeats the same words – it is what people sing along to. The pre-chorus builds tension into the chorus. The bridge offers contrast, usually once, often in a different key area or with new chords. Intros and outros frame the whole thing.' },
            { type: 'list', title: 'Common forms', items: ['Verse – Chorus – Verse – Chorus – Bridge – Chorus (the pop standard).', 'Intro – Verse – Pre – Chorus – Verse – Pre – Chorus – Bridge – Chorus – Chorus (modern pop).', 'AABA: two verses, a contrasting bridge, a final verse (jazz standards, early Beatles).', '12-bar blues repeated with new lyrics each chorus.', 'Strophic: the same verse music repeated throughout (folk ballads).'] },
            { type: 'callout', title: 'Contrast and return', text: 'Every great structure balances two forces: familiarity (repetition) and surprise (contrast). Too much repetition bores, too much contrast confuses. The chorus returning after the bridge is satisfying precisely because the bridge took us away.' },
            { type: 'tip', text: 'Analyse three songs you love. Write out their sections with a stopwatch – where does the first chorus arrive? Most hits reach it within 45 seconds.' },
          ],
          exercises: [
            { id: 'm23l1e1', kind: 'quiz', title: 'Section roles', instructions: 'Match the part to its purpose.', xp: 15, questions: [
              { q: 'Which section usually keeps the same lyrics every time?', options: ['Verse', 'Chorus', 'Bridge', 'Intro'], answer: 1 },
              { q: 'The pre-chorus exists to…', options: ['End the song', 'Build tension into the chorus', 'Introduce the band', 'Change key permanently'], answer: 1 },
              { q: 'The bridge typically provides…', options: ['Repetition', 'Contrast', 'The title', 'A drum solo'], answer: 1 },
              { q: 'AABA form has how many contrasting sections?', options: ['0', '1', '2', '3'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm23l2',
          title: 'Writing Chord Progressions',
          summary: 'Start diatonic, then borrow, substitute and surprise.',
          minutes: 10, xp: 50,
          skill: 'Write a verse and chorus progression using diatonic chords plus one borrowed chord.',
          blocks: [
            { type: 'text', title: 'Function first', text: 'Chords have jobs. Tonic chords (I, vi, iii) feel like home. Subdominant chords (IV, ii) move away. Dominant chords (V, vii°) create tension that pulls back to the tonic. A progression is a journey: home → away → tension → home. I–vi–IV–V, I–V–vi–IV and vi–IV–I–V are all this journey in different orders.' },
            { type: 'chords', chords: ['C', 'G', 'Am', 'F'], title: 'I – V – vi – IV in C: the four-chord engine' },
            { type: 'list', title: 'Ways to make it yours', items: ['Change the rhythm: two chords per bar, or hold one chord for two bars.', 'Borrow from the parallel minor: in C, try Fm (iv), Bb (bVII) or Ab (bVI). Bb is the easiest – C – Bb – F – C sounds instantly like classic rock.', 'Use a secondary dominant: put E7 before Am (V of vi) or D7 before G (V of V).', 'Suspend: swap a chord for its sus2 or sus4 for a bar – Dsus4 → D, Asus2 → A.', 'Start the chorus on a different chord from the verse. Verse on vi, chorus on I is a classic lift.'] },
            { type: 'tip', text: 'Record every progression you try, even the bad ones. The verse you need in a month might be hiding in today\'s rejects.' },
          ],
          exercises: [
            { id: 'm23l2e1', kind: 'chord-change', title: 'Four-chord engine', instructions: 'Loop C – G – Am – F for 60 seconds. Then try starting on Am to hear how the same chords feel different.', xp: 25, chords: ['C', 'G', 'Am', 'F'], targetChanges: 16 },
            { id: 'm23l2e2', kind: 'quiz', title: 'Harmonic function', instructions: 'Think about where each chord wants to go.', xp: 15, questions: [
              { q: 'Which chord creates the strongest pull back to I?', options: ['IV', 'vi', 'V', 'ii'], answer: 2 },
              { q: 'In the key of C, Bb is…', options: ['Diatonic', 'Borrowed from C minor (bVII)', 'The dominant', 'The relative minor'], answer: 1 },
              { q: 'E7 before Am in the key of C is a…', options: ['Suspended chord', 'Secondary dominant', 'Diminished chord', 'Modal interchange from Lydian'], answer: 1 },
              { q: 'Which chords are tonic-function in a major key?', options: ['I, vi, iii', 'IV, ii', 'V, vii°', 'bVII, bVI'], answer: 0 },
            ] },
          ],
        },
        {
          id: 'm23l3',
          title: 'Melody Writing',
          summary: 'Shape, rhythm and the tension between chord tones and passing notes.',
          minutes: 10, xp: 50,
          skill: 'Write an eight-note melody over two chords using contour and chord-tone targets.',
          blocks: [
            { type: 'text', title: 'Contour and range', text: 'A melody is a shape in time. Good melodies have a clear contour – rising to a peak and falling away – and a manageable range (an octave or so for a singable tune). Place the highest note at the emotional high point, usually in the chorus, and only once or twice. Too many peaks and none of them count.' },
            { type: 'text', title: 'Chord tones and passing tones', text: 'Notes that belong to the current chord sound stable; notes between them sound like motion. A classic melodic recipe: land on chord tones on the strong beats (1 and 3), move through passing tones on the weak beats. Over C, the E on beat 1 feels settled; the D on the "and" after it wants to move.' },
            { type: 'tab', tabLabel: 'Melody over | C | G |: C E G E | D B G –  (chord tones on the beats)', tab: ['----0---3---0-------------------', '1---------------3---0-----------', '------------------------0-------', '--------------------------------', '--------------------------------', '--------------------------------'] },
            { type: 'list', title: 'Melody toolkit', items: ['Rhythm first: clap a rhythm you like, then put notes to it. Rhythm is half of what makes a melody memorable.', 'Step mostly, leap occasionally. After a leap, step back in the opposite direction.', 'Repeat a rhythmic cell with different notes – listeners latch onto rhythm.', 'Leave space. The gaps let lyrics breathe and give the next phrase impact.', 'Sing it. If you cannot sing it, simplify it.'] },
          ],
          exercises: [
            { id: 'm23l3e1', kind: 'tab-play', title: 'Play the melody', instructions: 'Play the eight-note melody at 80 BPM, then write your own eight notes over the same two chords using the toolkit.', xp: 25, bpm: 80, tab: ['----0---3---0-------------------', '1---------------3---0-----------', '------------------------0-------', '--------------------------------', '--------------------------------', '--------------------------------'] },
            { id: 'm23l3e2', kind: 'ear-interval', title: 'Melodic intervals', instructions: 'Steps and small leaps are the building blocks of singable melody. Identify the major 2nd, major 3rd, perfect 4th and perfect 5th.', xp: 20, intervals: ['M2', 'M3', 'P4', 'P5'] },
          ],
        },
        {
          id: 'm23l4',
          title: 'Arranging for Guitar',
          summary: 'Texture, dynamics, register and the choices that turn chords into a record.',
          minutes: 10, xp: 50,
          skill: 'Arrange a song section with contrasting textures, voicings and dynamics.',
          blocks: [
            { type: 'text', title: 'Arrangement is contrast over time', text: 'The same four chords can be a whisper or a wall of sound. Arrangement decides which, and when. Plan the dynamics of a song like a graph: quiet verse, building pre-chorus, big chorus, stripped-back bridge, biggest final chorus. Each section should be audibly different from the one before.' },
            { type: 'list', title: 'Tools for texture', items: ['Register: open chords sound full; the same chords voiced high on the neck (CAGED) sound bright and leave space.', 'Technique: fingerpicked verse, strummed chorus, palm-muted pre-chorus.', 'Voicings: add9 and sus chords (Cadd9, Dsus4, Em7) give open chords sparkle without changing the harmony.', 'Density: not every strum needs six strings. Hit the bass note on beat 1 and the top strings on the off-beats.', 'Capo: move the open shapes up to brighten the whole song or to sit in the singer\'s key.'] },
            { type: 'chords', chords: ['Cadd9', 'G', 'Em7', 'Dsus4'], title: 'A sparkling open-chord set that shares the ringing G and D on top' },
            { type: 'callout', title: 'Two guitars', text: 'When arranging for two players, give them different registers and rhythms: one strums open chords, the other plays high CAGED triads or an arpeggiated line. Never both strumming the same shapes.' },
          ],
          exercises: [
            { id: 'm23l4e1', kind: 'chord-change', title: 'Sparkle set', instructions: 'Loop Cadd9 – G – Em7 – Dsus4 for 60 seconds, keeping fingers 3 and 4 anchored on the B and e strings throughout.', xp: 25, chords: ['Cadd9', 'G', 'Em7', 'Dsus4'], targetChanges: 16 },
            { id: 'm23l4e2', kind: 'quiz', title: 'Arrangement choices', instructions: 'Pick the strongest option.', xp: 15, questions: [
              { q: 'A verse is usually arranged…', options: ['Louder than the chorus', 'Quieter and sparser than the chorus', 'Identically to the chorus', 'Without chords'], answer: 1 },
              { q: 'High CAGED voicings are useful because they…', options: ['Are easier', 'Add brightness and leave space in the mix', 'Need no barre', 'Are louder'], answer: 1 },
              { q: 'When two guitarists play together they should…', options: ['Play identical parts', 'Use different registers and rhythms', 'Both play lead', 'Both palm mute'], answer: 1 },
            ] },
          ],
        },
      ],
      assessment: {
        id: 'm23a', title: 'Composition & Songwriting – Assessment', passMark: 0.8, xp: 130,
        questions: [
          { q: 'Which section is the melodic and emotional peak of most songs?', options: ['Verse', 'Chorus', 'Intro', 'Outro'], answer: 1 },
          { q: 'Chords with dominant function…', options: ['Feel like home', 'Create tension that resolves to the tonic', 'Are always minor', 'Avoid the 5th'], answer: 1 },
          { q: 'A borrowed chord comes from…', options: ['Another song', 'The parallel key', 'The relative minor only', 'The next bar'], answer: 1 },
          { q: 'Melody notes on strong beats are usually…', options: ['Passing tones', 'Chord tones', 'Chromatic', 'Rests'], answer: 1 },
          { q: 'Arrangement is best described as…', options: ['Choosing the key', 'Contrast of texture and dynamics over time', 'The lyrics', 'The tempo'], answer: 1 },
        ],
        practical: [
          { id: 'm23ap1', kind: 'ear-chord', title: 'Major or minor?', instructions: 'A songwriter must hear chord quality instantly. Identify each chord.', xp: 0 },
          { id: 'm23ap2', kind: 'chord-change', title: 'Change test: Cadd9 → G → Em7 → Dsus4', instructions: 'Reach 16 clean changes in 60 seconds.', xp: 0, chords: ['Cadd9', 'G', 'Em7', 'Dsus4'], targetChanges: 16 },
        ],
      },
    },
    // ------------------------------------------------------------------
    {
      id: 'm24',
      title: 'Performance & Mastery',
      description: 'Memorisation, handling nerves, tone and dynamics, building a setlist and a practice plan for life.',
      icon: '🏆',
      lessons: [
        {
          id: 'm24l1',
          title: 'Memorisation',
          summary: 'Know a piece so well that your hands play it while your mind listens.',
          minutes: 9, xp: 45,
          skill: 'Memorise a song using chunking, mapping and multiple entry points.',
          blocks: [
            { type: 'text', title: 'Four kinds of memory', text: 'Muscle memory (the hands know the moves), aural memory (you can hear the next phrase), visual memory (you see the shapes on the neck) and analytical memory (you know it is a I–V–vi–IV with a bridge on the IV). Muscle memory alone fails under pressure. Build all four and the piece becomes unshakeable.' },
            { type: 'list', title: 'The method', items: ['Chunk it: divide the song into sections and learn each as a unit – never "from the top" every time.', 'Map it: write the form on one line (Intro V1 C V2 C Br C C) and memorise the map.', 'Entry points: practise starting from the beginning of any section cold. If you can only start from the top, you do not know it.', 'Mental practice: away from the guitar, visualise the shapes and hear the song. Research shows this strengthens recall almost as much as physical practice.', 'Test, do not review: close the tab and try. Struggling to recall is what builds memory.'] },
            { type: 'callout', title: 'The eyes-closed test', text: 'Play the song with your eyes closed. Where you hesitate is exactly where your memory is relying on sight alone – go and reinforce those bars.' },
          ],
          exercises: [
            { id: 'm24l1e1', kind: 'quiz', title: 'Memory principles', instructions: 'Apply the method.', xp: 15, questions: [
              { q: 'Which type of memory fails most under stage pressure if used alone?', options: ['Analytical', 'Muscle', 'Aural', 'Visual'], answer: 1 },
              { q: 'Practising "entry points" means…', options: ['Learning the intro well', 'Being able to start cold from any section', 'Walking on stage confidently', 'Memorising the lyrics'], answer: 1 },
              { q: 'The most effective way to strengthen recall is to…', options: ['Re-read the tab', 'Test yourself by playing without it', 'Play faster', 'Listen to the recording once'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm24l2',
          title: 'Stage Nerves and Recovery',
          summary: 'Nerves never fully disappear. Learn to play well with them.',
          minutes: 9, xp: 45,
          skill: 'Use preparation, breathing and recovery strategies to perform under pressure.',
          blocks: [
            { type: 'text', title: 'Adrenaline is not the enemy', text: 'Racing heart, cold hands, shaky legs – these are the body preparing to perform, and every professional feels them. The difference is interpretation: experienced players read the symptoms as excitement, not fear. Your playing is also faster and tenser under adrenaline, so plan to start every song a touch slower than feels natural.' },
            { type: 'list', title: 'Before, during, after', items: ['Before: over-prepare. Play the set at 110% tempo in practice so performance tempo feels easy. Rehearse in front of friends, a phone camera or a mirror – any audience helps.', 'Before: slow breathing – in for four, out for eight – for two minutes lowers the heart rate measurably.', 'During: keep going. Audiences hear stops, not wrong notes. A fluffed chord that stays in time is invisible.', 'During: if you lose your place, go to the next section boundary – your song map from the last lesson is your lifeline.', 'After: write down one thing that went well and one to fix. Then let it go.'] },
            { type: 'tip', text: 'Warm your hands under a tap or in your pockets before going on. Cold fingers cause more mistakes than nerves do.' },
          ],
          exercises: [
            { id: 'm24l2e1', kind: 'rhythm-tap', title: 'Steady under pressure', instructions: 'Tap steady quarter notes at 100 BPM for 8 bars. Imagine an audience watching – and keep the tempo from creeping up.', xp: 20, bpm: 100, bars: 8 },
            { id: 'm24l2e2', kind: 'quiz', title: 'Performance mindset', instructions: 'Pick the professional response.', xp: 15, questions: [
              { q: 'You play a wrong chord in a verse. You should…', options: ['Stop and restart', 'Apologise to the audience', 'Keep going in time', 'Play it again correctly'], answer: 2 },
              { q: 'Under adrenaline most players tend to…', options: ['Play slower', 'Speed up and tense', 'Play quieter', 'Forget the lyrics only'], answer: 1 },
              { q: 'A useful pre-show breathing pattern is…', options: ['Fast and shallow', 'Hold your breath', 'In for four, out for eight', 'Breathe only through the mouth'], answer: 2 },
            ] },
          ],
        },
        {
          id: 'm24l3',
          title: 'Tone and Dynamics',
          summary: 'The same notes, a hundred different sounds. Control them.',
          minutes: 10, xp: 50,
          skill: 'Shape tone with pick position, attack and dynamics from pianissimo to fortissimo.',
          blocks: [
            { type: 'text', title: 'Tone is in the hands', text: 'Before amps and pedals, tone comes from where and how you strike the string. Pick near the bridge for a bright, tight sound; over the sound hole or neck pickup for warm and round. Angle the pick for a smoother attack or hit flat for snap. Dig in and the note blooms; brush lightly and it whispers. Great players change these constantly, often within a single phrase.' },
            { type: 'list', title: 'Dynamic markings every guitarist should feel', items: ['pp (pianissimo) – barely touching the strings, almost a hum.', 'p (piano) – soft, intimate; verse-level.', 'mf (mezzo-forte) – your natural, default strum.', 'f (forte) – chorus-level, full and confident.', 'ff (fortissimo) – everything you have, used sparingly for the final chorus.', 'Crescendo – growing gradually from one level to the next over several bars.'] },
            { type: 'strum', title: 'Play this pattern four times: pp, then p, then mf, then f', pattern: 'D - D U - U D U' },
            { type: 'callout', title: 'On the electric', text: 'Roll the guitar volume knob to 7 for a cleaner, softer tone and up to 10 to push the amp – that single knob gives you more dynamic range than any pedal. The tone knob rolled back slightly on the neck pickup is the classic warm jazz sound.' },
          ],
          exercises: [
            { id: 'm24l3e1', kind: 'strum-tap', title: 'Dynamic staircase', instructions: 'Tap the universal strum for 4 bars, each bar louder than the last: pp, p, mf, f. The timing must not change as the volume grows.', xp: 25, pattern: 'D - D U - U D U', bpm: 90, bars: 4 },
            { id: 'm24l3e2', kind: 'quiz', title: 'Tone and dynamics', instructions: 'Hear it in your head.', xp: 15, questions: [
              { q: 'Picking close to the bridge gives a…', options: ['Warm, round tone', 'Bright, tight tone', 'Muted tone', 'Louder tone'], answer: 1 },
              { q: '"mf" means…', options: ['Very soft', 'Moderately loud', 'Very loud', 'Gradually louder'], answer: 1 },
              { q: 'A crescendo is…', options: ['A sudden stop', 'A gradual increase in volume', 'A fast strum', 'A type of chord'], answer: 1 },
            ] },
          ],
        },
        {
          id: 'm24l4',
          title: 'Your Setlist and the Lifelong Practice Plan',
          summary: 'Where you go from here – and how to keep getting better for the rest of your life.',
          minutes: 10, xp: 60,
          skill: 'Build a performance setlist and a balanced weekly practice plan.',
          blocks: [
            { type: 'text', title: 'Building a setlist', text: 'A set is an arrangement of songs the way a song is an arrangement of sections. Open with something confident that you could play in your sleep. Put the hardest song third or fourth, once your hands are warm and nerves have settled. Vary tempo and key from song to song. Finish with your strongest, most energetic piece – audiences remember the ending.' },
            { type: 'list', title: 'The balanced practice session', items: ['Warm-up (10%): chromatic exercises, slow scales, gentle stretches.', 'Technique (25%): one focused skill – sweeps, barres, legato – with the metronome and a log.', 'Repertoire (30%): songs and pieces, worked in chunks, finished with one full run-through.', 'Creativity (20%): improvising over a loop, writing, arranging, transcribing by ear.', 'Ear and theory (15%): interval and chord recognition, learning a melody by ear, analysing a progression.'] },
            { type: 'text', title: 'Weekly rhythm', text: 'Five focused 30-minute sessions beat one three-hour marathon. Every week, review your practice log: what tempo rose, what stayed stuck. Once a month, record yourself playing a full song and compare it with last month\'s recording. Once a year, choose a new style to study – jazz, flamenco, country, metal – because every style teaches technique the others cannot.' },
            { type: 'callout', title: 'You have the tools', text: 'From here, Strumly becomes a practice companion: daily challenges, the chord library, the tuner and the metronome. The curriculum ends, but guitar does not. Learn. Practise. Play – for life.' },
          ],
          exercises: [
            { id: 'm24l4e1', kind: 'quiz', title: 'Set and plan', instructions: 'Final knowledge check.', xp: 15, questions: [
              { q: 'Where in a set should the hardest song go?', options: ['First', 'Third or fourth, once warmed up', 'Last', 'It does not matter'], answer: 1 },
              { q: 'Which is more effective?', options: ['One three-hour session a week', 'Five focused 30-minute sessions', 'Practising only before gigs', 'Only playing songs you know'], answer: 1 },
              { q: 'What should a weekly review look at?', options: ['New gear', 'Your practice log – tempos and sticking points', 'Other players\' videos', 'Nothing; just play'], answer: 1 },
              { q: 'Why study a new style each year?', options: ['To buy new guitars', 'Each style teaches techniques the others do not', 'To forget the old styles', 'For social media'], answer: 1 },
            ] },
            { id: 'm24l4e2', kind: 'chord-change', title: 'The all-round change test', instructions: 'G – D – Em – C: the progression that opened a thousand sets. 60 seconds, clean changes only.', xp: 25, chords: ['G', 'D', 'Em', 'C'], targetChanges: 24 },
          ],
        },
      ],
      assessment: {
        id: 'm24a', title: 'Level 5 Final – Mastery', passMark: 0.8, xp: 150,
        questions: [
          { q: 'Relying on muscle memory alone is risky because…', options: ['It is slow to build', 'It fails under pressure without other kinds of memory to back it up', 'It only works on electric', 'It cannot store chords'], answer: 1 },
          { q: 'If you make a mistake on stage you should…', options: ['Stop and restart', 'Keep going in time', 'Apologise', 'Play louder'], answer: 1 },
          { q: 'Picking near the neck produces a…', options: ['Brighter tone', 'Warmer, rounder tone', 'Louder tone', 'Percussive tone'], answer: 1 },
          { q: 'A balanced practice session includes…', options: ['Only songs', 'Only technique', 'Warm-up, technique, repertoire, creativity and ear training', 'Only scales'], answer: 2 },
          { q: 'The last song of a set should be…', options: ['Your quietest', 'Your newest', 'Your strongest and most energetic', 'An instrumental'], answer: 2 },
        ],
        practical: [
          { id: 'm24ap1', kind: 'chord-quiz', title: 'Chord recognition – the full vocabulary', instructions: 'Name each chord from its diagram.', xp: 0, chords: ['F', 'Bm', 'Cmaj7', 'E7', 'Cadd9', 'Dsus4', 'Gbarre', 'Fsharpm', 'Bdim', 'Am7'] },
          { id: 'm24ap2', kind: 'tab-play', title: 'Chord melody at tempo', instructions: 'Play the chord melody phrase at 80 BPM with the melody clearly on top.', xp: 0, bpm: 80, tab: ['3-------0-------1-------1-------', '1-------1-------1-------0-------', '0-------0-------2-------0-------', '2-------2-------0-------0-------', '3-------0---------------2-------', '------------------------3-------'] },
          { id: 'm24ap3', kind: 'strum-tap', title: 'Dynamics and timing', instructions: 'Tap the universal strum at 110 BPM for 4 bars with a crescendo across the four bars.', xp: 0, pattern: 'D - D U - U D U', bpm: 110, bars: 4 },
        ],
      },
    },
  ],
};
