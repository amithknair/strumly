/**
 * Song library. Every song here is traditional or public domain, so the full lyrics can ship with the app.
 * Sheets use ChordPro: a chord in [brackets] sits over the syllable that follows it.
 */
export interface Song {
  id: string;
  title: string;
  artist: string;          // writer, or "Traditional"
  origin?: string;         // one line of background
  year?: string;
  key: string;             // e.g. 'G', 'Am'
  bpm: number;
  timeSig: '4/4' | '3/4' | '6/8';
  strum: string;           // Strumly strum pattern, 8 slots for 4/4, 6 for 3/4 and 6/8
  capo?: number;
  difficulty: 1 | 2 | 3;
  tags: string[];
  tips: string[];
  sheet: string;
  custom?: boolean;
  addedAt?: string;
  source?: 'library' | 'internet' | 'manual'; // where the metadata came from
}

export const SONGS: Song[] = [
  {
    id: 'amazing-grace', title: 'Amazing Grace', artist: 'John Newton', year: '1779', origin: 'The best-known hymn in the English language, usually sung to the tune New Britain.',
    key: 'G', bpm: 72, timeSig: '3/4', strum: 'D - D U D U', difficulty: 1, tags: ['hymn', 'folk', 'waltz', 'beginner'],
    tips: ['Three beats to the bar: count one, two, three with a firm first strum.', 'The whole song is G, C, D and Em. Change on the first beat of the bar.', 'Let the open strings ring: this song wants space, not speed.'],
    sheet: `[Verse 1]
A[G]mazing grace, how [G7]sweet the [C]sound, that [G]saved a wretch like [D]me.
I [G]once was lost, but [G7]now am [C]found, was [G]blind, but [D]now I [G]see.

[Verse 2]
'Twas [G]grace that taught my [G7]heart to [C]fear, and [G]grace my fears re[D]lieved.
How [G]precious did that [G7]grace ap[C]pear, the [G]hour I [D]first be[G]lieved.

[Verse 3]
Through [G]many dangers, [G7]toils and [C]snares, I [G]have already [D]come.
'Tis [G]grace hath brought me [G7]safe thus [C]far, and [G]grace will [D]lead me [G]home.

[Verse 4]
When [G]we've been there ten [G7]thousand [C]years, bright [G]shining as the [D]sun,
we've [G]no less days to [G7]sing God's [C]praise than [G]when we'd [D]first be[G]gun.`,
  },
  {
    id: 'house-of-the-rising-sun', title: 'House of the Rising Sun', artist: 'Traditional', origin: 'An American folk ballad first collected in the 1930s. The famous 1960s arrangement is in 6/8.',
    key: 'Am', bpm: 160, timeSig: '6/8', strum: 'D - D D - D', difficulty: 2, tags: ['folk', 'blues', 'minor', 'arpeggio'],
    tips: ['Six quick beats to the bar, felt as two big pulses.', 'One chord per bar makes this a perfect first song for pick-the-strings arpeggios.', 'The F chord can be played as the easy Fmaj7 shape while you build the barre.'],
    sheet: `[Verse 1]
There [Am]is a [C]house in [D]New Or[F]leans
they [Am]call the [C]Rising [E]Sun.
It's [Am]been the [C]ruin of [D]many a poor [F]boy,
and [Am]God, I [E]know I'm [Am]one.

[Verse 2]
My [Am]mother [C]was a [D]tailor,
she [Am]sewed my [C]new blue [E]jeans.
My [Am]father [C]was a [D]gamblin' [F]man
[Am]down in [E]New Or[Am]leans.

[Verse 3]
Now the [Am]only [C]thing a [D]gambler [F]needs
is a [Am]suitcase [C]and a [E]trunk,
and the [Am]only [C]time he's [D]satis[F]fied
is [Am]when he's [E]on a [Am]drunk.

[Verse 4]
Oh [Am]mother, [C]tell your [D]children
[Am]not to do [C]what I have [E]done:
spend your [Am]lives in [C]sin and [D]mise[F]ry
in the [Am]House of the [E]Rising [Am]Sun.`,
  },
  {
    id: 'scarborough-fair', title: 'Scarborough Fair', artist: 'Traditional', origin: 'An English ballad with roots in the Middle Ages. The melody is in the Dorian mode, which is why it sounds so old.',
    key: 'Am', bpm: 100, timeSig: '3/4', strum: 'D - D U D -', difficulty: 2, tags: ['folk', 'ballad', 'minor', 'fingerpicking'],
    tips: ['A gentle waltz. Keep the strumming hand loose and quiet.', 'Am to G to Am is the heart of it. Practise that change until it is automatic.', 'Try fingerpicking bass, then treble strings, once the chord changes are clean.'],
    sheet: `[Verse 1]
[Am]Are you going to [G]Scarborough [Am]Fair?
[C]Parsley, [Am]sage, rose[C]mary and [D]thyme.
Re[Am]member [C]me to one who [G]lives there,
[Am]she once [G]was a true love of [Am]mine.

[Verse 2]
[Am]Tell her to make me a [G]cambric [Am]shirt,
[C]parsley, [Am]sage, rose[C]mary and [D]thyme,
with[Am]out any [C]seam nor [G]needlework,
[Am]then she'll [G]be a true love of [Am]mine.

[Verse 3]
[Am]Tell her to find me an [G]acre of [Am]land,
[C]parsley, [Am]sage, rose[C]mary and [D]thyme,
be[Am]tween the salt [C]water and the [G]sea strand,
[Am]then she'll [G]be a true love of [Am]mine.`,
  },
  {
    id: 'auld-lang-syne', title: 'Auld Lang Syne', artist: 'Robert Burns', year: '1788', origin: 'The Scottish song of parting sung at midnight on New Year\'s Eve around the world.',
    key: 'G', bpm: 84, timeSig: '4/4', strum: 'D - D U - U D U', difficulty: 1, tags: ['folk', 'celebration', 'beginner'],
    tips: ['Only four chords, and the chorus uses the same changes as the verse.', 'Slow it down and sing. The strum is a support, not the star.'],
    sheet: `[Verse 1]
Should [G]auld acquaintance [D]be forgot, and [G]never brought to [C]mind?
Should [G]auld acquaintance [D]be forgot, and [C]days of [D]auld lang [G]syne?

[Chorus]
For [G]auld lang [D]syne, my dear, for [G]auld lang [C]syne,
we'll [G]take a cup of [D]kindness yet, for [C]auld [D]lang [G]syne.

[Verse 2]
And [G]surely you'll buy [D]your pint cup, and [G]surely I'll buy [C]mine,
and we'll [G]take a cup of [D]kindness yet, for [C]auld [D]lang [G]syne.

[Verse 3]
We [G]two have run a[D]bout the braes, and [G]picked the daisies [C]fine,
but we've [G]wandered many a [D]weary foot since [C]auld [D]lang [G]syne.`,
  },
  {
    id: 'when-the-saints', title: 'When the Saints Go Marching In', artist: 'Traditional', origin: 'An American gospel hymn that became a New Orleans jazz standard.',
    key: 'G', bpm: 120, timeSig: '4/4', strum: 'D - D U - U D U', difficulty: 1, tags: ['gospel', 'jazz', 'upbeat', 'beginner'],
    tips: ['Upbeat and bouncy: accent beats two and four.', 'Long stretches on one chord. Keep the strum steady while you wait for the change.'],
    sheet: `[Verse 1]
Oh, when the [G]saints go marching in,
oh, when the saints go marching [D]in,
oh Lord, I [G]want to [G7]be in that [C]number,
when the [G]saints go [D]marching [G]in.

[Verse 2]
Oh, when the [G]sun refuse to shine,
oh, when the sun refuse to [D]shine,
oh Lord, I [G]want to [G7]be in that [C]number,
when the [G]sun re[D]fuse to [G]shine.

[Verse 3]
Oh, when the [G]trumpet sounds its call,
oh, when the trumpet sounds its [D]call,
oh Lord, I [G]want to [G7]be in that [C]number,
when the [G]trumpet [D]sounds its [G]call.`,
  },
  {
    id: 'oh-susanna', title: 'Oh! Susanna', artist: 'Stephen Foster', year: '1848', origin: 'One of the first American hit songs; it travelled west with the Gold Rush.',
    key: 'G', bpm: 112, timeSig: '4/4', strum: 'D D U - U D U', difficulty: 1, tags: ['folk', 'upbeat', 'beginner'],
    tips: ['Two chords for the whole verse. Perfect for locking in your first steady strum.', 'The chorus adds C. Reach for it on the word "Oh".'],
    sheet: `[Verse 1]
I [G]come from Alabama with my banjo on my [D]knee,
I'm [G]going to Louisiana, my [D]true love for to [G]see.
It [G]rained all night the day I left, the weather it was [D]dry,
the [G]sun so hot I froze to death, Su[D]sanna, don't you [G]cry.

[Chorus]
[C]Oh! Susanna, [G]oh don't you cry for [D]me,
for I [G]come from Alabama with my [D]banjo on my [G]knee.

[Verse 2]
I [G]had a dream the other night when everything was [D]still,
I [G]thought I saw Susanna a-[D]coming down the [G]hill.
The [G]buckwheat cake was in her mouth, the tear was in her [D]eye,
says [G]I, I'm coming from the south, Su[D]sanna, don't you [G]cry.`,
  },
  {
    id: 'home-on-the-range', title: 'Home on the Range', artist: 'Brewster Higley and Daniel Kelley', year: '1873', origin: 'The unofficial anthem of the American West and the state song of Kansas.',
    key: 'G', bpm: 92, timeSig: '3/4', strum: 'D - D U D U', difficulty: 2, tags: ['folk', 'country', 'waltz'],
    tips: ['A relaxed waltz. Let the first beat of each bar be the loudest.', 'The G7 is a passing chord into C: lift one finger from G and add the pinky on the high e.'],
    sheet: `[Verse 1]
Oh, [G]give me a home where the [C]buffalo roam,
where the [G]deer and the antelope [D]play,
where [G]seldom is heard a dis[C]couraging word,
and the [G]skies are not [D]cloudy all [G]day.

[Chorus]
[G]Home, [D]home on the [G]range,
where the [Em]deer and the [A7]antelope [D]play,
where [G]seldom is heard a dis[C]couraging word,
and the [G]skies are not [D]cloudy all [G]day.

[Verse 2]
How [G]often at night when the [C]heavens are bright
with the [G]light from the glittering [D]stars,
have I [G]stood there amazed and [C]asked as I gazed
if their [G]glory ex[D]ceeds that of [G]ours.`,
  },
  {
    id: 'red-river-valley', title: 'Red River Valley', artist: 'Traditional', origin: 'A cowboy song of farewell, sung across North America since the 1890s.',
    key: 'G', bpm: 100, timeSig: '4/4', strum: 'D - D U - U D U', difficulty: 1, tags: ['folk', 'country', 'ballad', 'beginner'],
    tips: ['The classic G, C, D progression. Learn this and hundreds of songs open up.', 'Practise the D to G change: it comes on the last word of every line.'],
    sheet: `[Verse 1]
From this [G]valley they say you are [D]going,
we will [G]miss your bright eyes and sweet [D]smile,
for they [G]say you are [G7]taking the [C]sunshine
that has [G]brightened our [D]pathway a [G]while.

[Chorus]
Come and [G]sit by my side if you [D]love me,
do not [G]hasten to bid me a[D]dieu,
but re[G]member the [G7]Red River [C]Valley
and the [G]cowboy who [D]loved you so [G]true.

[Verse 2]
Won't you [G]think of the valley you're [D]leaving,
oh how [G]lonely, how sad it will [D]be,
oh [G]think of the [G7]fond heart you're [C]breaking
and the [G]grief you are [D]causing to [G]me.`,
  },
  {
    id: 'swing-low', title: 'Swing Low, Sweet Chariot', artist: 'Wallace Willis', year: '1860s', origin: 'An African-American spiritual, now sung everywhere from churches to rugby grounds.',
    key: 'G', bpm: 76, timeSig: '4/4', strum: 'D - - U - U D -', difficulty: 1, tags: ['spiritual', 'gospel', 'slow', 'beginner'],
    tips: ['Slow and swaying. Fewer strums per bar than you think.', 'G to C on "coming for to carry me home" is the whole song in miniature.'],
    sheet: `[Chorus]
Swing [G]low, sweet [C]chari[G]ot,
coming for to carry me [D]home.
Swing [G]low, sweet [C]chari[G]ot,
coming for to [D]carry me [G]home.

[Verse 1]
I [G]looked over Jordan and [C]what did I [G]see,
coming for to carry me [D]home?
A [G]band of angels [C]coming after [G]me,
coming for to [D]carry me [G]home.

[Verse 2]
If [G]you get there be[C]fore I [G]do,
coming for to carry me [D]home,
tell [G]all my friends I'm [C]coming [G]too,
coming for to [D]carry me [G]home.`,
  },
  {
    id: 'will-the-circle', title: 'Will the Circle Be Unbroken', artist: 'Ada Habershon and Charles Gabriel', year: '1907', origin: 'A hymn that became a bluegrass and country standard.',
    key: 'G', bpm: 110, timeSig: '4/4', strum: 'D - D U - U D U', difficulty: 1, tags: ['gospel', 'country', 'bluegrass', 'beginner'],
    tips: ['Boom-chick feel: pick the bass note on beats one and three, strum on two and four.', 'G, C and D only. A great song for playing with friends.'],
    sheet: `[Verse 1]
I was [G]standing by my window
on one [C]cold and cloudy [G]day,
when I saw the hearse come rolling
for to [D]carry my mother a[G]way.

[Chorus]
Will the [G]circle be unbroken,
by and [C]by, Lord, by and [G]by?
There's a better home a-waiting
in the [D]sky, Lord, in the [G]sky.

[Verse 2]
Lord, I [G]told the undertaker,
"Under[C]taker, please drive [G]slow,
for this body you are hauling,
Lord, I [D]hate to see her [G]go."

[Verse 3]
I [G]followed close behind her,
tried to [C]hold up and be [G]brave,
but I could not hide my sorrow
when they [D]laid her in the [G]grave.`,
  },
  {
    id: 'silent-night', title: 'Silent Night', artist: 'Franz Gruber and Joseph Mohr', year: '1818', origin: 'Written for Christmas Eve in a small Austrian church, now sung in more than 300 languages.',
    key: 'C', bpm: 90, timeSig: '3/4', strum: 'D - - D U D', difficulty: 1, tags: ['carol', 'christmas', 'waltz', 'beginner'],
    tips: ['Three chords and a gentle waltz. Ideal for a first performance.', 'Hold the C chord for two full bars at the start of each verse.'],
    sheet: `[Verse 1]
[C]Silent night, holy night,
[G7]all is calm, [C]all is bright
[F]round yon virgin [C]mother and child,
[F]holy infant so [C]tender and mild,
[G7]sleep in heavenly [C]peace,
[C]sleep in [G7]heavenly [C]peace.

[Verse 2]
[C]Silent night, holy night,
[G7]shepherds quake [C]at the sight,
[F]glories stream from [C]heaven afar,
[F]heavenly hosts sing [C]alleluia,
[G7]Christ the Saviour is [C]born,
[C]Christ the [G7]Saviour is [C]born.`,
  },
  {
    id: 'jingle-bells', title: 'Jingle Bells', artist: 'James Lord Pierpont', year: '1857', origin: 'Written for Thanksgiving, adopted by Christmas, and the first song broadcast from space.',
    key: 'G', bpm: 120, timeSig: '4/4', strum: 'D D U - U D U', difficulty: 1, tags: ['christmas', 'upbeat', 'beginner'],
    tips: ['Bright and brisk. Keep your wrist loose for the fast down-up strums.', 'The chorus is two chords for a long time, then a quick C, D, G to finish.'],
    sheet: `[Verse 1]
[G]Dashing through the snow in a one-horse open [C]sleigh,
o'er the fields we [D]go, laughing all the [G]way.
Bells on bobtail ring, making spirits [C]bright,
what fun it is to [D]ride and sing a sleighing song to[G]night.

[Chorus]
[G]Jingle bells, jingle bells, jingle all the way,
[C]oh what fun it [G]is to ride in a [A7]one-horse open [D]sleigh.
[G]Jingle bells, jingle bells, jingle all the way,
[C]oh what fun it [G]is to ride in a [D]one-horse open [G]sleigh.`,
  },
  {
    id: 'happy-birthday', title: 'Happy Birthday to You', artist: 'Patty and Mildred Hill', year: '1893', origin: 'The most-sung song in English. Every guitarist gets asked to play it eventually.',
    key: 'G', bpm: 96, timeSig: '3/4', strum: 'D - D U D U', difficulty: 1, tags: ['celebration', 'waltz', 'beginner'],
    tips: ['Starts on the third beat: strum G, G, then the first word lands on the D chord bar.', 'Three chords. Learn it in G, then try it in C so you can match whoever is singing.'],
    sheet: `[Verse]
Happy [G]birthday to [D]you,
happy [D]birthday to [G]you,
happy [G]birthday dear [C]friend,
happy [G]birthday [D]to [G]you.`,
  },
  {
    id: 'twinkle-twinkle', title: 'Twinkle, Twinkle, Little Star', artist: 'Jane Taylor', year: '1806', origin: 'An English lullaby set to a French melody Mozart also wrote variations on.',
    key: 'C', bpm: 92, timeSig: '4/4', strum: 'D - D - D - D -', difficulty: 1, tags: ['lullaby', 'children', 'beginner'],
    tips: ['One down strum per beat. The simplest possible rhythm, so focus on clean chords.', 'Try singing the melody while you strum: your first step towards playing and singing at once.'],
    sheet: `[Verse 1]
[C]Twinkle, twinkle, [F]little [C]star,
[F]how I [C]wonder [G7]what you [C]are.
[C]Up a[F]bove the [C]world so [G7]high,
[C]like a [F]diamond [C]in the [G7]sky.
[C]Twinkle, twinkle, [F]little [C]star,
[F]how I [C]wonder [G7]what you [C]are.`,
  },
  {
    id: 'wayfaring-stranger', title: 'Wayfaring Stranger', artist: 'Traditional', origin: 'An American folk and gospel song from the early 1800s, haunting and in a minor key.',
    key: 'Am', bpm: 76, timeSig: '4/4', strum: 'D - - U - U D -', difficulty: 2, tags: ['folk', 'gospel', 'minor', 'slow'],
    tips: ['Sparse and dark. Leave gaps between strums and let the Am ring.', 'The chorus moves to the major chords C and F before falling back to Am.'],
    sheet: `[Verse 1]
I am a [Am]poor wayfaring [Dm]stranger,
[Am]travelling through this [E]world of [Am]woe,
yet there's no [Am]sickness, toil nor [Dm]danger
in that bright [Am]land to [E]which I [Am]go.

[Chorus]
I'm going [C]there to see my [F]father,
I'm going [C]there no more to [E]roam.
I'm only [Am]going over [Dm]Jordan,
I'm only [Am]going [E]over [Am]home.

[Verse 2]
I know dark [Am]clouds will gather [Dm]round me,
I know my [Am]way is rough and [E]steep,
yet beauteous [Am]fields lie just be[Dm]fore me
where God's re[Am]deemed their [E]vigils [Am]keep.`,
  },
  {
    id: 'man-of-constant-sorrow', title: 'Man of Constant Sorrow', artist: 'Traditional', year: '1913', origin: 'An Appalachian folk song first published by Dick Burnett, later a bluegrass standard.',
    key: 'G', bpm: 104, timeSig: '4/4', strum: 'D - D U - U D U', difficulty: 2, tags: ['folk', 'bluegrass', 'country'],
    tips: ['Drive the strum with a strong downbeat. This song wants attitude.', 'Each line ends with a long held chord: use it to set up the next change.'],
    sheet: `[Verse 1]
I [G]am a man of constant [C]sorrow,
I've seen [D]trouble all my [G]days.
I bid farewell to old Ken[C]tucky,
the place [D]where I was born and [G]raised.

[Verse 2]
For [G]six long years I've been in [C]trouble,
no pleasure [D]here on earth I [G]find,
for in this world I'm bound to [C]ramble,
I have no [D]friends to help me [G]now.

[Verse 3]
It's [G]fare thee well, my own true [C]lover,
I never ex[D]pect to see you a[G]gain,
for I'm bound to ride that northern [C]railroad,
perhaps I'll [D]die upon this [G]train.`,
  },
];

export const findSong = (id: string) => SONGS.find((s) => s.id === id);
