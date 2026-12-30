import type { Module } from '../lib/types';

/**
 * Reading Music Notation – staff, rhythm, converting staff ↔ fretboard/tab, keys and accidentals.
 * Guitar is written in treble clef an octave above sounding pitch, so every written pitch here is
 * one octave above the string it is played on (open high e = written E5).
 */
export const notationModule: Module = {
  id: 'm25', title: 'Reading Music Notation', description: 'The staff, note values, converting notes to the fretboard, and how to read a sheet of music.', icon: '🎼',
  lessons: [
    { id: 'm25l1', title: 'The Staff and the Treble Clef', summary: 'Five lines, four spaces, and where every note lives.', minutes: 8, xp: 35, skill: 'Name any note on the lines, spaces and first ledger lines of the treble staff.',
      blocks: [
        { type: 'text', title: 'Five lines, four spaces', text: 'Written music sits on a staff of five horizontal lines. A note is drawn either on a line or in the space between two lines. The higher a note sits, the higher it sounds. Each line or space is one letter of the musical alphabet: A B C D E F G, then A again.' },
        { type: 'text', title: 'The treble clef', text: 'The curly symbol at the left is the treble clef, also called the G clef: its inner curl wraps around the second line from the bottom and names it G. Guitar music is always written in treble clef. It sounds one octave lower than written, which is why some scores print a small 8 under the clef.' },
        { type: 'staff', title: 'The lines: Every Good Boy Does Fine', staff: ['E4:q', 'G4:q', 'B4:q', 'D5:q', 'F5:q'], showNames: true, text: 'Bottom line to top line: E G B D F.' },
        { type: 'staff', title: 'The spaces spell FACE', staff: ['F4:q', 'A4:q', 'C5:q', 'E5:q'], showNames: true, text: 'Bottom space to top space: F A C E.' },
        { type: 'text', title: 'Ledger lines', text: 'When a note is too high or low for the staff, short extra lines are drawn just for that note. The first ledger line below the staff is C, called middle C. The space just under the staff is D; the first ledger line above the staff is A.' },
        { type: 'staff', title: 'Ledger lines extend the staff', staff: ['C4:q', 'D4:q', '|', 'G5:q', 'A5:q', 'B5:q'], showNames: true },
        { type: 'tip', text: 'Do not count from the bottom every time. Memorise a few anchors (bottom line E, middle line B, top line F, middle C below) and step up or down from the nearest one.' },
      ],
      exercises: [
        { id: 'm25l1e1', kind: 'staff-note', title: 'Name the note', instructions: 'Lines and spaces only. Tap the note to hear it.', xp: 20, notes: ['E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5'] },
        { id: 'm25l1e2', kind: 'staff-note', title: 'Ledger lines', instructions: 'Now including the notes just above and below the staff.', xp: 15, notes: ['C4', 'D4', 'E4', 'F5', 'G5', 'A5', 'B4', 'C5'] },
        { id: 'm25l1e3', kind: 'quiz', title: 'Staff basics', instructions: 'Pick the best answer.', xp: 10, questions: [
          { q: 'Which line does the treble clef\'s curl wrap around?', options: ['Bottom line (E)', 'Second line (G)', 'Middle line (B)', 'Top line (F)'], answer: 1 },
          { q: 'The four spaces of the treble staff spell…', options: ['EGBD', 'ACEG', 'FACE', 'BEAD'], answer: 2 },
          { q: 'Guitar music sounds…', options: ['Exactly as written', 'An octave higher than written', 'An octave lower than written', 'A fifth lower than written'], answer: 2, explain: 'That is why the open high e string (E4) is written on the top space as E5.' },
        ] },
      ] },

    { id: 'm25l2', title: 'Note Values and Rests', summary: 'How long each note lasts, and how to count it.', minutes: 9, xp: 40, skill: 'Identify whole, half, quarter, eighth and sixteenth notes and rests, and count them in 4/4 and 3/4.',
      blocks: [
        { type: 'text', title: 'Pitch is where, rhythm is how long', text: 'The shape of a note tells you its length. In 4/4 time a whole note lasts four beats, a half note two, a quarter note one, an eighth note half a beat and a sixteenth a quarter of a beat. Each value is exactly half the one before.' },
        { type: 'staff', title: 'One bar each: whole, halves, quarters, eighths', timeSig: '4/4', bpm: 100, staff: ['B4:w', '|', 'B4:h', 'B4:h', '|', 'B4:q', 'B4:q', 'B4:q', 'B4:q', '|', 'B4:e', 'B4:e', 'B4:e', 'B4:e', 'B4:e', 'B4:e', 'B4:e', 'B4:e'], text: 'Press Play and count 1 2 3 4 in every bar. The notes get faster, the pulse does not.' },
        { type: 'list', title: 'How to recognise each value', items: ['Hollow head, no stem: whole note (4 beats).', 'Hollow head with a stem: half note (2 beats).', 'Filled head with a stem: quarter note (1 beat).', 'Filled head with one flag or beam: eighth note (½ beat).', 'Two flags or beams: sixteenth note (¼ beat).'] },
        { type: 'text', title: 'Dots and ties', text: 'A dot after a note adds half its value again: a dotted half lasts three beats, a dotted quarter one and a half. A tie is a curved line joining two notes of the same pitch; play the first and hold it for the combined length.' },
        { type: 'staff', title: 'Rests: silence has a length too', timeSig: '4/4', staff: ['r:w', '|', 'r:h', 'r:q', 'r:q', '|', 'r:e', 'r:e', 'r:q', 'r:h'], text: 'Whole rest hangs under the fourth line; half rest sits on the middle line; the quarter rest is the zigzag; the eighth rest has one hook.' },
        { type: 'text', title: 'Time signatures', text: 'The two stacked numbers after the clef are the time signature. The top number says how many beats are in each bar; the bottom says which note value counts as one beat (4 = quarter note, 8 = eighth). 4/4 is four quarter-note beats per bar. 3/4 is three, the waltz feel from the Rhythm module. 6/8 is six eighths, felt as two groups of three.' },
        { type: 'staff', title: 'Counting eighths: 1 & 2 & 3 & 4 &', timeSig: '4/4', bpm: 90, staff: ['G4:q', 'G4:e', 'G4:e', 'G4:q', 'G4:e', 'G4:e', '|', 'G4:e', 'G4:e', 'G4:q', 'G4:h'], text: 'Say the numbers on the beats and "and" between them. Every eighth note lands on either a number or an "and".' },
        { type: 'callout', title: 'Rhythm first, then pitch', text: 'Before playing a new line, clap or tap its rhythm while counting out loud. Once the rhythm is in your hands, adding the pitches is far easier.' },
      ],
      exercises: [
        { id: 'm25l2e1', kind: 'quiz', title: 'Note values', instructions: 'All questions assume 4/4 time.', xp: 15, questions: [
          { q: 'How many beats does a half note last?', options: ['1', '2', '3', '4'], answer: 1 },
          { q: 'A filled note head with one flag is a…', options: ['Quarter note', 'Half note', 'Eighth note', 'Sixteenth note'], answer: 2 },
          { q: 'How long is a dotted quarter note?', options: ['1 beat', '1½ beats', '2 beats', '3 beats'], answer: 1 },
          { q: 'How many eighth notes fill one bar of 4/4?', options: ['4', '6', '8', '16'], answer: 2 },
          { q: 'In 3/4 time, the top number means…', options: ['Three bars', 'Three beats per bar', 'Play three times', 'A triplet'], answer: 1 },
        ] },
        { id: 'm25l2e2', kind: 'rhythm-tap', title: 'Tap the quarter notes', instructions: 'Tap once on every click: four quarter notes per bar.', xp: 15, bpm: 70, bars: 4 },
        { id: 'm25l2e3', kind: 'strum-tap', title: 'Quarter and eighth mix', instructions: 'This is the rhythm ♩ ♪♪ ♩ ♪♪ written as strums. Tap it.', xp: 15, pattern: 'D - D U D - D U', bpm: 80, bars: 4 },
      ] },

    { id: 'm25l3', title: 'From Staff to Fretboard', summary: 'Turn a written note into a string and a fret.', minutes: 10, xp: 45, skill: 'Convert any first-position note between staff notation, note name and tab.',
      blocks: [
        { type: 'list', title: 'Three steps for every note', items: ['Name it: which line or space is it on?', 'Place it: how high or low is it? That decides the octave, and so the string.', 'Find it: locate the note in first position (frets 0 to 4), where every note has one obvious home.'] },
        { type: 'callout', title: 'Remember the octave', text: 'Because guitar is written an octave high, the open high e string (sounding E4) appears on the top space as E5, and the open low E string appears three ledger lines below the staff as E3. Every staff in this course follows that convention, so what you read is what you play.' },
        { type: 'staff', title: 'String 1 (high e): E F G', staff: ['E5:q@1-0', 'F5:q@1-1', 'G5:q@1-3'], showNames: true, text: 'Top space, top line, first ledger space. Open, fret 1, fret 3.' },
        { type: 'staff', title: 'String 2 (B): B C D', staff: ['B4:q@2-0', 'C5:q@2-1', 'D5:q@2-3'], showNames: true, text: 'Middle line, third space, fourth line. Open, fret 1, fret 3.' },
        { type: 'staff', title: 'String 3 (G): G A', staff: ['G4:q@3-0', 'A4:q@3-2'], showNames: true, text: 'Second line and second space. Open and fret 2.' },
        { type: 'staff', title: 'Strings 4, 5 and 6 drop below the staff', staff: ['D4:q@4-0', 'E4:q@4-2', 'F4:q@4-3', '|', 'A3:q@5-0', 'B3:q@5-2', 'C4:q@5-3', '|', 'E3:q@6-0', 'F3:q@6-1', 'G3:q@6-3'], showNames: true, text: 'The D string starts in the space under the staff. The A and low E strings need two and three ledger lines.' },
        { type: 'text', title: 'Reading tab against the staff', text: 'Tab shows the same notes as six lines, one per string with the high e on top, and the number is the fret. Tab tells you where; the staff tells you what the note is and how long it lasts. Reading both together is how most guitarists learn new pieces.' },
        { type: 'staff', title: 'Ode to Joy, first phrase', timeSig: '4/4', bpm: 100, staff: ['E5:q@1-0', 'E5:q@1-0', 'F5:q@1-1', 'G5:q@1-3', '|', 'G5:q@1-3', 'F5:q@1-1', 'E5:q@1-0', 'D5:q@2-3', '|', 'C5:q@2-1', 'C5:q@2-1', 'D5:q@2-3', 'E5:q@1-0', '|', 'E5:q.@1-0', 'D5:e@2-3', 'D5:h@2-3'], text: 'Read the staff, check yourself against the tab underneath, then press Play. Notice the dotted quarter and eighth in the last bar.' },
        { type: 'tip', text: 'Say the letter name out loud as you play each note. In a week the name, the dot on the staff and the fret will feel like one thing.' },
      ],
      exercises: [
        { id: 'm25l3e1', kind: 'staff-note', staffMode: 'fret', title: 'Find it on the neck', instructions: 'Read the note, then tap where you would play it. Any string that gives the right pitch counts.', xp: 25, maxFret: 4, notes: ['E5', 'F5', 'G5', 'B4', 'C5', 'D5', 'G4', 'A4'] },
        { id: 'm25l3e2', kind: 'staff-note', staffMode: 'fret', title: 'The bass strings', instructions: 'Ledger-line notes on strings 4, 5 and 6.', xp: 20, maxFret: 4, notes: ['D4', 'E4', 'F4', 'A3', 'B3', 'C4', 'E3', 'G3'] },
        { id: 'm25l3e3', kind: 'tab-play', title: 'Play Ode to Joy', instructions: 'Read it from the staff above if you can, and use the tab as a safety net. 90 BPM.', xp: 20, bpm: 90, tab: ['0---0---1---3---|3---1---0-------|------------0---|0-----3-3-------', '----------------|------------3---|1---1---3-------|----------------', '----------------|----------------|----------------|----------------', '----------------|----------------|----------------|----------------', '----------------|----------------|----------------|----------------', '----------------|----------------|----------------|----------------'] },
      ] },

    { id: 'm25l4', title: 'Keys, Accidentals and Reading a Score', summary: 'Sharps, flats, key signatures and everything else on the page.', minutes: 9, xp: 40, skill: 'Apply accidentals and key signatures, and read the markings on a real score.',
      blocks: [
        { type: 'text', title: 'Sharps, flats and naturals', text: 'A sharp (♯) in front of a note raises it one fret. A flat (♭) lowers it one fret. A natural (♮) cancels either. An accidental lasts until the end of the bar, so a second F in the same bar is also F♯ unless a natural says otherwise.' },
        { type: 'staff', title: 'Accidentals in action', timeSig: '4/4', staff: ['F4:q', 'F#4:q', 'G4:q', 'F4:q', '|', 'Bb4:q', 'Bn4:q', 'C#5:q', 'Cn5:q'], showNames: true, text: 'In bar one the last F is still sharp because the accidental carries through the bar. In bar two the naturals cancel the flat and the sharp.' },
        { type: 'text', title: 'Key signatures', text: 'Instead of writing an accidental every time, a key signature at the start of the staff applies it to every bar. One sharp means every F is F♯: the key of G major (or E minor). Two sharps add C♯: D major. One flat makes every B a B♭: F major. Sharps always appear in the order F C G D A E B; flats in the reverse order B E A D G C F.' },
        { type: 'staff', title: 'G major: every F is F♯', keySig: 1, bpm: 110, staff: ['G4:q@3-0', 'A4:q@3-2', 'B4:q@2-0', 'C5:q@2-1', '|', 'D5:q@2-3', 'E5:q@1-0', 'F5:q@1-2', 'G5:q@1-3'], showNames: true, text: 'No sharp is printed before the F, yet it is played at fret 2, not fret 1. The key signature did that.' },
        { type: 'staff', title: 'F major: every B is B♭', keySig: -1, bpm: 110, staff: ['F4:q@4-3', 'G4:q@3-0', 'A4:q@3-2', 'B4:q@3-3', '|', 'C5:q@2-1', 'D5:q@2-3', 'E5:q@1-0', 'F5:q@1-1'], showNames: true, text: 'The B is played at fret 3 of the G string, one fret below the open B.' },
        { type: 'list', title: 'Everything else on the page', items: ['Chord symbols (G, Am7) above the staff: strum these while the melody is written below.', 'Repeat signs: thick double bars with two dots. Play the section between them twice.', 'Dynamics: p (soft), mf (medium), f (loud). Hairpins < > mean get louder or softer.', 'Tempo: a marking like ♩ = 120 means 120 quarter-note beats per minute. Set your metronome to it.', 'A fermata (an arc with a dot) over a note: hold it longer than written.'] },
        { type: 'list', title: 'Reading a new piece, step by step', items: ['Check the clef and key signature. Which notes are sharp or flat throughout?', 'Check the time signature and tempo marking.', 'Scan for the highest and lowest notes to choose a fretboard position.', 'Clap the rhythm while counting out loud.', 'Play slowly, one bar at a time, then join the bars.'] },
      ],
      exercises: [
        { id: 'm25l4e1', kind: 'staff-note', title: 'Name the note with accidentals', instructions: 'Watch for the symbol in front of the note.', xp: 20, notes: ['F#4', 'Bb4', 'C#5', 'G#4', 'Eb5', 'F#5', 'Ab4', 'D#5'] },
        { id: 'm25l4e2', kind: 'staff-note', staffMode: 'fret', title: 'Play in G major', instructions: 'The key has one sharp. Tap where each note is played.', xp: 20, maxFret: 4, keySig: 1, notes: ['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5'] },
        { id: 'm25l4e3', kind: 'quiz', title: 'Keys and symbols', instructions: 'Pick the best answer.', xp: 10, questions: [
          { q: 'A key signature with one sharp is…', options: ['C major', 'G major', 'D major', 'F major'], answer: 1 },
          { q: 'An accidental applies…', options: ['Only to that one note', 'Until the end of the bar', 'Until the end of the piece', 'Until the next rest'], answer: 1 },
          { q: '♩ = 120 means…', options: ['120 bars', '120 notes in the piece', '120 quarter-note beats per minute', 'Play at fret 12'], answer: 2 },
          { q: 'What does a flat do to a note?', options: ['Raises it one fret', 'Lowers it one fret', 'Doubles its length', 'Mutes it'], answer: 1 },
        ] },
      ] },
  ],
  assessment: { id: 'm25a', title: 'Reading Music Notation – Assessment', passMark: 0.8, xp: 110,
    questions: [
      { q: 'The lines of the treble staff, bottom to top, are…', options: ['F A C E', 'E G B D F', 'A C E G', 'G B D F A'], answer: 1 },
      { q: 'A hollow note head with a stem lasts…', options: ['4 beats', '2 beats', '1 beat', '½ beat'], answer: 1 },
      { q: 'Middle C is written…', options: ['On the bottom line', 'In the first space', 'On the first ledger line below the staff', 'On the first ledger line above the staff'], answer: 2 },
      { q: 'In guitar notation the open high e string is written as…', options: ['E4, bottom line', 'E5, top space', 'E3, below the staff', 'G5, above the staff'], answer: 1 },
      { q: 'Two sharps in the key signature means the key of…', options: ['G major', 'D major', 'A major', 'F major'], answer: 1 },
      { q: 'The bottom number of a time signature tells you…', options: ['How many bars to play', 'The tempo', 'Which note value gets one beat', 'How many sharps there are'], answer: 2 },
    ],
    practical: [
      { id: 'm25ap1', kind: 'staff-note', title: 'Sight-read the names', instructions: 'Name each note, including accidentals.', xp: 0, notes: ['E4', 'G4', 'C5', 'F5', 'D4', 'A5', 'F#4', 'Bb4'] },
      { id: 'm25ap2', kind: 'staff-note', staffMode: 'fret', title: 'Staff to fretboard', instructions: 'Tap where each written note is played in first position.', xp: 0, maxFret: 4, notes: ['E5', 'G5', 'C5', 'D5', 'A4', 'E4', 'C4', 'G3'] },
    ] },
};
