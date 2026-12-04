/* ==========================================================================
   content.js — THE ONLY FILE YOU NEED TO EDIT TO CHANGE WORDS, PHOTOS, SONGS
   --------------------------------------------------------------------------
   RULES FOR EDITING (important for beginners):
   1. Keep every piece of text inside "double quotes".
   2. Put a comma , after every item EXCEPT the last one in a list.
   3. Each paragraph is its own line of text inside the  text: [ ... ]  list.
   4. Save the file (Ctrl+S) and refresh the browser to see changes.

   HOW TO ADD A PHOTO (the .svg files are temporary placeholders - replace them with your .jpg files)
   - Put the picture file in the chapter's folder, e.g. assets/images/chapter-1/
   - Add a block inside that chapter's  photos: [ ... ]  list, like this:
         { src: "assets/images/chapter-1/photo-1.jpg", caption: "Your caption" },
   - To remove a photo, delete its block. To reorder, move the blocks up/down.
   - Use simple file names: lowercase, no spaces (photo-1.jpg, not My Photo.JPG).

   THEMES (each chapter has its own colours + falling decoration)
   - Change a chapter's  theme:  to one of:
     "default" (rose petals)   "start" (teal pixels)    "calls" (warm glowing dots)
     "sweet" (pink petals)     "booth" (sepia photobooth)   "dream" (periwinkle stars)
     "autumn" (falling leaves) "grateful" (golden petals)   "farewell" (soft dusk petals)

   HOW TO ADD VIDEOS (Chapter 4 uses these)
   - Put short .mp4 files in assets/videos/chapter-4/ (10-20 seconds, keep each under ~15 MB).
   - Inside that chapter add:   videos: [ { src: "assets/videos/chapter-4/video-1.mp4", caption: "..." }, ]
   - Optional thumbnail:  poster: "assets/images/chapter-4/thumb-1.jpg"

   ICONS (the little stickers at the top of a chapter) - edit each chapter's  icons: [ ... ]  list.
   Available names: clock, hourglass, calendar, camera, film, plane, ticket, gamepad, chat, headphones,
   phone, star, moon, sun, cloud, envelope, home, flower, leaf, signpost, heart, gift

   MUSIC BOX (epilogue)  - epilogue.musicBox:  label = the words above it, disc = the picture on the
   spinning disc, song = the audio file.

   HOW TO ADD A SONG
   - Put the audio file in assets/music/ (only music you own or have permission to use).
   - Write its path in the chapter's  song:  line, e.g. song: "assets/music/chapter-1.mp3",
   - If a chapter should have no song, leave it as  song: ""
   ========================================================================== */

const websiteContent = {

  // ---------- Cover page ----------
  title: "A Chapter I\u2019ll Always Keep",
  subtitle: "Some people become part of our story, even when their chapter ends.",
  coverNote: "A collection of memories",
  coverLabel: "For you",
  openButtonText: "Open Story",
  author: "Oscar M. Mendoza I",

  // Look of the cover, prologue and contents pages (see THEMES below).
  defaultTheme: "default",
  recipient: "Florina J. Decena",

  // ---------- Music ----------
  // Plays only AFTER the visitor taps "Open Story". Leave "" for no music.
  backgroundMusic: "assets/music/tingin.mp3",

  // ---------- Prologue (to be written by you later) ----------
  prologue: {
    label: "A note:",
    title: "Before You Begin",
    text: [
      "Happy 24th Birthday mahal, Anyways, I made this little memory book because there are so many things about us that I don't want to leave unsaid. I wanted to put together some of the moments we shared, from how we first met to the memories I still look back on.",
      "As you go through these pages, you'll see stories about our silly moments, our everyday calls, the times we spent together, and even the future we once imagined. Some might make you smile, while others might bring back memories we haven't thought about in a long time.",
      "I'm not making this to change anything or to ask for another chance. I just wanted to give our story a place where it can be remembered, with all the good moments, the mistakes, and everything in between.",
      "So, take your time going through it. You don't have to feel anything in particular, and you don't have to respond afterward. I just hope you can see how much those moments meant to me.",
      "This is a little piece of our story, something I'll always be thankful for."
    ],
    buttonText: "Turn the Page"
  },

  // ---------- Table of contents ----------
  contentsTitle: "Our Story",

  // ---------- Chapters ----------
  // "summary" = the short line shown in the table of contents (optional; leave "" to hide).
  chapters: [
    {
      id: "chapter-1",
      theme: "start",
      icons: ["gamepad", "chat", "star"],
      number: "1",
      title: "Where All Things Started, Pretenders to Lovers",
      summary: "",
      text: [
        "Who would've thought that our story would start in an online game? We first met in Farlight 84 when you joined our clan. At first, we weren't really close. We just played together with the others, talked a little, and enjoyed the game.",
        "Eventually, you messaged me on social media and asked for help getting the Momoi skin. I helped you finish the quests, and you even offered me diamonds as a thank-you, but I told you it was fine. After that, we started playing together more often and slowly got closer.",
        "Then came that one prank involving our younger clan member who had a crush on you. You used another account and pretended to be my female classmate. When he asked who you were, you casually said, 'I'm his girlfriend.' Everyone was surprised, especially when we later revealed that both accounts were actually you.",
        "Somehow, that little prank led us to pretend that we were a couple. But what started as a joke slowly became something real. We unexpectedly fell for each other, and before I knew it, you became my first girlfriend."
      ],
      song: "",
      photos: [
        { src: "assets/images/chapter-1/chapter-1-photo-1.jfif", caption: "Us in Farlight" },
        { src: "assets/images/chapter-1/chapter-1-photo-2.jfif", caption: "Honor of kings" },
        { src: "assets/images/chapter-1/chapter-1-photo-3.jfif", caption: "First Story ko sayo" }
      ]
    },
    {
      id: "chapter-2",
      theme: "calls",
      icons: ["sun", "phone", "headphones", "moon"],
      number: "2",
      title: "Our Everyday Kind of Love",
      summary: "",
      text: [
        "As we got closer, we started talking more and more, trying to learn everything about each other. Since we were in a long-distance relationship, we found our own ways to spend time together despite being far apart.",
        "We would play Farlight, explore different games on Roblox, or just try whatever game we felt like playing. Sometimes, we'd stay on call for almost 24 hours. We'd even fall asleep while still on call and wake up with the connection still there. Looking back, it was such a simple thing, but I always found it cute.",
        "We also had our little routines, like saying good morning when we woke up and goodnight before sleeping. We didn't need to do anything special all the time. Sometimes, just having you there was already enough.",
        "I think that's what I enjoyed most about us. It wasn't really about the games or how long we stayed on call. It was the bond we had and how you became part of my everyday life, even when you were miles away."
      ],
      song: "",
      photos: [
        { src: "assets/images/chapter-2/chapter-2-photo-1.jfif", caption: "you look pretty talaga huhu" },
        { src: "assets/images/chapter-2/chapter-2-photo-2.jfif", caption: "Fisch together" },
        { src: "assets/images/chapter-2/chapter-2-photo-3.jfif", caption: "Grow a Garden together" }
      ]
    },
    {
      id: "chapter-3",
      theme: "sweet",
      icons: ["flower", "gift", "headphones", "heart"],
      number: "3",
      title: "The Person Behind the Screen",
      summary: "",
      text: [
        "At first, I honestly thought you were masungit and didn't have much of a sense of humor. But as I got to know you better, I realized how wrong my first impression was.",
        "You were actually smart, kind, caring, and selfless. You were also clingy and sweet, sometimes a little clumsy, and you had your own funny little habits that I grew to love. I especially liked it whenever your Bisaya accent slipped into our conversations. Maybe it's because I'm Tagalog, but I always found it cute.",
        "You also had a way of making me smile just by being yourself. You never really forced me to do things just to make you happy. Most of the time, you just wanted to see me happy. And of course, I still remember how you rarely got jealous unless the girl was really pretty.",
        "More than being my girlfriend, you became someone I could open up to. I grew up without many people I could comfortably share my thoughts with, but with you, I felt like I had someone who really knew me. You were there during times when I felt like I had nobody else.",
        "You also showed how much you cared through the things you did for me. You gave me a Nintendo Switch, chocolates, clothes, and other gifts. But one gift I'll always remember is the headphones you gave me for my birthday.",
        "You probably remember how terrible my microphone sounded during our calls. It was like I was speaking from the bottom of the ocean. You remembered that and decided to get me headphones so our calls would sound better. What made it even more special was that you still gave them to me even though we were no longer together. You told me it would be your last gift to me.",
        "I know it might have seemed like just another gift, but to me, it meant a lot. It showed that you remembered even the little things about me. I'll always appreciate that."
      ],
      song: "",
      photos: [
        { src: "assets/images/chapter-3/chapter-3-photo-1.jfif", caption: "Prettyyyyyy" },
        { src: "assets/images/chapter-3/chapter-3-photo-2.jfif", caption: "Scaryyyyyyy" },
        { src: "assets/images/chapter-3/chapter-3-photo-3.jfif", caption: "toast toast?" },
        { src: "assets/images/chapter-3/chapter-3-photo-4.jfif", caption: "who da fak is this kitten?" }
      ]
    },
    {
      id: "chapter-4",
      theme: "booth",
      icons: ["clock", "hourglass", "calendar", "camera", "film", "plane"],
      number: "4",
      title: "Memories I Wish I Could Revisit",
      summary: "",
      text: [
        "After spending so much time together through a screen, we finally got to meet in person in Manila. We spent three days together, and honestly, everything felt so different. Hearing your voice in person, seeing you right in front of me, hugging you, kissing you, and finally sleeping beside you. It was something I had imagined for so long.",
        "I was really shy and nervous since almost everything was a first for me. Even holding your hand in the car made my palms sweat. You were actually the one who kissed me first because I was too shy to make a move. Funny how you were already my girlfriend, but being with you in person made me feel like I was dating my crush for the first time.",
        "We went to different malls, ate out, shopped, tried photobooths and arcades, sang karaoke, and did so many other things. I wish those three days could have lasted longer. Saying goodbye at the airport was probably the hardest part. I couldn't even look back because I knew I'd cry. I went home feeling empty, but at least I finally got to spend time with you, not through a screen, but right beside you."
      ],
      song: "",
      photos: [],
      videos: [
        { src: "assets/videos/chapter-4/chapter-4-video-1.mp4", caption: "BUKO" },
        { src: "assets/videos/chapter-4/chapter-4-video-2.mp4", caption: "First Photobooth together" },
        { src: "assets/videos/chapter-4/chapter-4-video-3.mp4", caption: "Chowking na hindi mauuliit" }
      ]
    },
    {
      id: "chapter-5",
      theme: "dream",
      icons: ["home", "plane", "moon", "star"],
      number: "5",
      title: "The Future We Once Imagined",
      summary: "",
      text: [
        "We used to talk a lot about what life would be like after graduation. You planned to work here as an RND in healthcare, while I wanted to pursue business. We imagined finally living together, building our careers, and starting the life we had always talked about.",
        "We weren't just thinking about big things, either. We looked forward to the simple stuff, like waking up beside each other, eating together, spending ordinary days at home, and having someone to come home to.",
        "Of course, we also wanted to travel, enjoy life, and experience more things together. But I think what mattered most to me was the thought of finally being in the same place and facing whatever challenges came our way as a team.",
        "We really thought we'd get to experience all of those things someday. It's sad that things didn't turn out that way, but I'll always remember how happy I was whenever we talked about our future together."
      ],
      song: "",
      photos: [
        { src: "assets/images/chapter-5/chapter-5-photo-1.jfif", caption: "You" },
        { src: "assets/images/chapter-5/chapter-5-photo-2.jfif", caption: "Me" },
        { src: "assets/images/chapter-5/chapter-5-photo-3.jfif", caption: "Cutieeee" },
        { src: "assets/images/chapter-5/chapter-5-photo-4.jfif", caption: "Ngii" }
      ]
    },
    {
      id: "chapter-6",
      theme: "autumn",
      icons: ["signpost", "leaf", "cloud", "moon"],
      number: "6",
      title: "Where Our Paths Changed",
      summary: "",
      text: [
        "Things weren't always easy between us. We had misunderstandings, arguments, and breakups. Sometimes you thought I was mad at you, while I thought you no longer cared about me. I felt hurt whenever you became distant, spent less time with me, or hid things from me. I started overthinking everything, and slowly, it changed the way I treated you.",
        "What I failed to see was that you were struggling too. You were having financial difficulties, feeling mentally drained from academics, and going through a time when you had no one to support you. Instead of being there for you, I became cold and let my own fears get in the way.",
        "Looking back, I wish I had done my best for you every single day. I wish I had continued courting you, reassuring you, helping you, and making you feel loved even in the smallest ways. I should have never stopped putting in that effort just because we were already together. I became too focused on what I wasn't receiving that I forgot what I should have been giving.",
        "We broke up several times, and I was often the one who ended things. But eventually, you got tired and gave up. This time, you didn't want to come back. I finally understood what I had taken for granted, but I couldn't undo the things I had done.",
        "When you finally decided to end things, I honestly thought we could still work it out, just like we had before. I kept thinking that if we ever got another chance, I would do things differently. I told myself I would give you my best this time.",
        "But unlike all the other times, we never found our way back to each other. I thought there would still be another chance to make things right, but there wasn't."
      ],
      song: "",
      photos: [
        { src: "assets/images/chapter-6/chapter-6-photo-1.jfif", caption: "naka block parin ako up until nung bday ko, anyways, nabasa ko yung greetings mo nung Bday ko hehe" },
        { src: "assets/images/chapter-6/chapter-6-photo-2.jfif", caption: "Photo after Break up" },
        { src: "assets/images/chapter-6/chapter-6-photo-3.jfif", caption: "Photo after break up" }
      ]
    },
    {
      id: "chapter-7",
      theme: "grateful",
      icons: ["sun", "heart", "flower", "star"],
      number: "7",
      title: "Thank You for Being Part of My Life",
      summary: "",
      text: [
        "Thank you for everything. Thank you for staying, believing in us, and always doing your best for our relationship, even when things weren't easy. You were always there for me, especially during the times when I was down. You never made me feel like I had to face everything alone, and I'll always appreciate that.",
        "What I regret is that when it was your turn to need someone, I wasn't there for you the way you were there for me. I wish I had given you the same comfort, patience, and support you always gave me.",
        "You changed me in ways I didn't fully understand until everything was over. You helped me recognize my mistakes and taught me lessons I'll carry with me. I'm thankful for the love you gave, the time you stayed, and everything you tried to do for us. I'll always be grateful that I got to have you in my life."
      ],
      song: "",
      photos: [
        { src: "assets/images/chapter-7/chapter-7-photo-1.jfif", caption: "First Karaoke together" },
        { src: "assets/images/chapter-7/chapter-7-photo-2.jfif", caption: "Book Lovers" },
        { src: "assets/images/chapter-7/chapter-7-photo-3.jfif", caption: "MOA" }
      ]
    }
  ],

  // ---------- Epilogue (the final letter) ----------
  // PLACEHOLDER: replace the "letter" lines with your complete farewell letter.
  // The last three lines below are the required ending from your blueprint.
  epilogue: {
    id: "epilogue",
      theme: "farewell",
      icons: ["envelope", "moon", "flower"],
    label: "Epilogue",
    title: "I Loved You, and Now I'm Letting You Go",
    letterHeading: "One Last Letter",
    letter: [
      "Please receive my final gift sayo, and then, i can finally move forward"
    ],
    closing: [
      
      "Happy Birthday to my first love and greatest love, always ka mag iingat and be happy okay? :)))) , I'll always be thankful that our paths crossed.",
      "I love you, Florina J. Decena.",
      "Goodbye mahal."
    ],
    song: "",
    // The music box at the end of the letter (a spinning disc + needle).
    musicBox: {
      label: "This Song Reminds me of you.",
      disc: "assets/images/epilogue/palayo.jfif",   // <- put your picture here (a square photo works best)
      discAlt: "The picture on the music box disc",
      song: "assets/music/palayo-sa-mundo.mp3"
    },
    photos: []
  },

  // ---------- Closing screen ----------
  closing: {
    title: "The End",
    text: "Thank you for reading.",
    buttonText: "Return to Beginning"
  }
};
