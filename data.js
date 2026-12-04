/*
  THE WISDOM CENTRE · DISPLAY DATA
  This is the only file that needs editing week to week.

  TIMETABLE
  One block per month, one line per day, columns in the same order as the printed sheet:
  Date | Hijri | Fajr | Fajr jamat | Sunrise | Dhuhr | Dhuhr jamat | Asr | Asr jamat | Maghrib | Isha | Isha jamat
  Write the Hijri month and year on the first line and whenever the month changes; otherwise just the day number.
  A " means "same as the line above", exactly like the printed timetable.

  SLIDES
  Shown on the right panel in order. "from" and "until" are optional (YYYY-MM-DD): a slide only shows between them.
*/
window.WISDOM_SITE = "https://majidadnane.github.io/wisdom-display/";   // online copy the stick checks for updates
// Where this file was loaded from, so posters listed below load from the same place
window.WISDOM_BASE = (document.currentScript && /^https?:/.test(document.currentScript.src)) ? document.currentScript.src.replace(/[^\/]*$/, '') : '';

window.WISDOM = {
  settings: {
    salahScreenMinutes: 10,     // how long the "Salah in progress" screen stays after each jamat
    maghribJamatAfter: 4,       // minutes after Maghrib begins
    jumuahKhutbah: "12:45",
    jumuahScreenMinutes: 45,    // khutbah and salah together
    slideSeconds: 20
  },

  timetable: {
    "2026-11": `
       1 | 21 Jumada I 1448 | 5:29 | 6:15 | 7:03 | 11:53 | 12:45 | 2:10 | 2:30 | 4:39 | 5:59 | 7:00
       2 | 22               | 5:29 | "    | 7:05 | 11:53 | "     | 2:10 | "    | 4:37 | 5:57 | "
       3 | 23               | 5:32 | "    | 7:07 | 11:53 | "     | 2:07 | "    | 4:36 | 5:56 | "
       4 | 24               | 5:34 | "    | 7:09 | 11:53 | "     | 2:06 | "    | 4:34 | 5:54 | "
       5 | 25               | 5:36 | "    | 7:11 | 11:53 | "     | 2:04 | "    | 4:32 | 5:52 | "
       6 | 26               | 5:37 | 6:30 | 7:13 | 11:53 | "     | 2:03 | "    | 4:30 | 5:50 | "
       7 | 27               | 5:39 | "    | 7:14 | 11:53 | "     | 2:02 | "    | 4:29 | 5:49 | "
       8 | 28               | 5:40 | "    | 7:16 | 11:53 | "     | 2:00 | "    | 4:27 | 5:47 | "
       9 | 29               | 5:42 | "    | 7:18 | 11:53 | "     | 1:59 | "    | 4:25 | 5:45 | "
      10 | 30               | 5:43 | "    | 7:20 | 11:53 | "     | 1:58 | "    | 4:24 | 5:44 | "
      11 | 1 Jumada II 1448 | 5:45 | "    | 7:22 | 11:53 | "     | 1:57 | "    | 4:22 | 5:42 | "
      12 | 2                | 5:46 | "    | 7:23 | 11:53 | "     | 1:55 | "    | 4:21 | 5:41 | "
      13 | 3                | 5:48 | 6:30 | 7:25 | 11:54 | "     | 1:54 | 2:15 | 4:19 | 5:39 | "
      14 | 4                | 5:49 | "    | 7:27 | 11:54 | "     | 1:53 | "    | 4:18 | 5:38 | "
      15 | 5                | 5:51 | "    | 7:29 | 11:54 | "     | 1:52 | "    | 4:16 | 5:36 | "
      16 | 6                | 5:52 | "    | 7:31 | 11:54 | "     | 1:51 | "    | 4:15 | 5:35 | "
      17 | 7                | 5:54 | "    | 7:32 | 11:54 | "     | 1:50 | "    | 4:13 | 5:33 | "
      18 | 8                | 5:55 | "    | 7:34 | 11:54 | "     | 1:49 | "    | 4:12 | 5:32 | "
      19 | 9                | 5:57 | "    | 7:36 | 11:55 | "     | 1:48 | "    | 4:11 | 5:31 | "
      20 | 10               | 5:58 | 6:45 | 7:38 | 11:55 | "     | 1:47 | "    | 4:10 | 5:30 | "
      21 | 11               | 6:00 | "    | 7:39 | 11:55 | "     | 1:46 | "    | 4:08 | 5:28 | "
      22 | 12               | 6:01 | "    | 7:41 | 11:55 | "     | 1:45 | "    | 4:07 | 5:27 | "
      23 | 13               | 6:02 | "    | 7:43 | 11:56 | "     | 1:45 | "    | 4:06 | 5:26 | "
      24 | 14               | 6:04 | "    | 7:44 | 11:56 | "     | 1:44 | "    | 4:05 | 5:25 | "
      25 | 15               | 6:05 | "    | 7:46 | 11:56 | "     | 1:43 | "    | 4:04 | 5:24 | "
      26 | 16               | 6:06 | "    | 7:47 | 11:57 | "     | 1:43 | "    | 4:03 | 5:23 | "
      27 | 17               | 6:07 | 6:45 | 7:49 | 11:57 | "     | 1:42 | "    | 4:02 | 5:22 | "
      28 | 18               | 6:09 | "    | 7:51 | 11:57 | "     | 1:41 | "    | 4:00 | 5:20 | "
      29 | 19               | 6:10 | "    | 7:52 | 11:58 | "     | 1:41 | "    | 4:01 | 5:21 | "
      30 | 20               | 6:11 | "    | 7:54 | 11:58 | "     | 1:40 | "    | 3:59 | 5:19 | "
    `,

    "2026-12": `
      1    | 21 Jumada II 1448  | 6:11   | 6:45   | 7:55   | 11:58   | 12:45   | 1:40   | 2:15   | 3:59   | 5:19   | 7:00
      2    | 22                 | 6:12   | "      | 7:56   | 11:58   | "       | 1:40   | "      | 3:58   | 5:18   | "
      3    | 23                 | 6:15   | "      | 7:58   | 11:59   | "       | 1:39   | "      | 3:58   | 5:18   | "
      4    | 24                 | 6:16   | "      | 7:59   | 11:59   | "       | 1:39   | "      | 3:57   | 5:17   | "
      5    | 25                 | 6:17   | "      | 8:01   | 12:00   | "       | 1:39   | "      | 3:57   | 5:17   | "
      6    | 26                 | 6:18   | "      | 8:02   | 12:00   | "       | 1:38   | "      | 3:56   | 5:16   | "
      7    | 27                 | 6:19   | "      | 8:03   | 12:01   | "       | 1:38   | "      | 3:56   | 5:16   | "
      8    | 28                 | 6:20   | "      | 8:04   | 12:01   | "       | 1:38   | "      | 3:56   | 5:16   | "
      9    | 29                 | 6:21   | "      | 8:05   | 12:02   | "       | 1:38   | "      | 3:54   | 5:14   | "
      10   | 1 Rajab 1448       | 6:22   | "      | 8:07   | 12:02   | "       | 1:38   | "      | 3:55   | 5:15   | "
      11   | 2                  | 6:23   | "      | 8:08   | 12:02   | "       | 1:38   | "      | 3:55   | 5:15   | "
      12   | 3                  | 6:24   | "      | 8:09   | 12:03   | "       | 1:38   | "      | 3:55   | 5:15   | "
      13   | 4                  | 6:24   | "      | 8:10   | 12:03   | "       | 1:38   | "      | 3:55   | 5:15   | "
      14   | 5                  | 6:25   | "      | 8:11   | 12:04   | "       | 1:38   | "      | 3:55   | 5:15   | "
      15   | 6                  | 6:26   | "      | 8:11   | 12:04   | "       | 1:38   | "      | 3:55   | 5:15   | "
      16   | 7                  | 6:27   | "      | 8:12   | 12:05   | "       | 1:39   | "      | 3:55   | 5:15   | "
      17   | 8                  | 6:27   | "      | 8:13   | 12:05   | "       | 1:39   | "      | 3:55   | 5:15   | "
      18   | 9                  | 6:28   | "      | 8:14   | 12:06   | "       | 1:39   | "      | 3:56   | 5:16   | "
      19   | 10                 | 6:29   | "      | 8:14   | 12:06   | "       | 1:40   | "      | 3:56   | 5:16   | "
      20   | 11                 | 6:29   | "      | 8:15   | 12:07   | "       | 1:40   | "      | 3:56   | 5:16   | "
      21   | 12                 | 6:30   | "      | 8:16   | 12:07   | "       | 1:41   | "      | 3:57   | 5:17   | "
      22   | 13                 | 6:30   | "      | 8:16   | 12:08   | "       | 1:41   | "      | 3:57   | 5:17   | "
      23   | 14                 | 6:30   | "      | 8:16   | 12:08   | "       | 1:42   | "      | 3:58   | 5:18   | "
      24   | 15                 | 6:31   | "      | 8:17   | 12:09   | "       | 1:42   | "      | 3:59   | 5:19   | "
      25   | 16                 | 6:31   | "      | 8:17   | 12:09   | "       | 1:43   | "      | 3:59   | 5:19   | "
      26   | 17                 | 6:31   | "      | 8:17   | 12:10   | "       | 1:44   | "      | 4:00   | 5:20   | "
      27   | 18                 | 6:32   | "      | 8:18   | 12:10   | "       | 1:44   | "      | 4:01   | 5:21   | "
      28   | 19                 | 6:32   | "      | 8:18   | 12:11   | "       | 1:45   | "      | 4:02   | 5:22   | "
      29   | 20                 | 6:32   | "      | 8:18   | 12:11   | "       | 1:46   | "      | 4:03   | 5:23   | "
      30   | 21                 | 6:32   | "      | 8:18   | 12:12   | "       | 1:47   | "      | 4:04   | 5:24   | "
      31   | 22                 | 6:32   | "      | 8:18   | 12:12   | "       | 1:47   | "      | 4:04   | 5:24   | "
    `
  },

  // RUNNING STRIP: messages that scroll along the bottom of the screen
  ticker: [
    "Please park considerately and respect our neighbours",
    "Keep your children with you at all times",
    "Please switch your phone to silent before entering the prayer hall",
    "Kindly keep the wudu area clean and dry for the next person",
    "Please leave quietly after Isha out of respect for local residents",
    "Support the WCIC: your donations keep this masjid running"
  ],

  slides: [
    { type: "image", src: "assets/spiritual-awakening.jpg", until: "2026-12-06",
      caption: "Spiritual Awakening with Sheikh Yahya Raaby · Sunday 6 December, 7pm" },
    { type: "image", src: "assets/winter-quran-camp.jpg", until: "2026-12-22",
      caption: "Winter Qur'an Camp · 19 to 22 December" },
    { type: "verse",
      arabic: "يُؤْتِي الْحِكْمَةَ مَن يَشَاءُ ۚ وَمَن يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا",
      english: "He grants wisdom to whom He wills, and whoever is granted wisdom has been given much good.",
      ref: "Al-Baqarah 2:269" },
    { type: "verse",
      arabic: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا",
      english: "Prayer has been prescribed for the believers at fixed times.",
      ref: "An-Nisa' 4:103" },
    { type: "verse",
      arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
      english: "It is in the remembrance of Allah that hearts find rest.",
      ref: "Ar-Ra'd 13:28" },
    { type: "verse", label: "Hadith",
      arabic: "الصَّلَاةُ عَلَى وَقْتِهَا",
      english: "Asked which deed Allah loves most, the Prophet ﷺ said: prayer offered at its proper time.",
      ref: "Sahih al-Bukhari" }
  ]
};
