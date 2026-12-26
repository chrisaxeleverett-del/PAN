// ---------- The films ----------
// To add one: copy a whole { ... }, block, then change the words inside.
// A film with an empty video ("") stays hidden until you add its link.
const filmRows = [
  {
    mood: "When you feel lost",
    films: [
      {
        name: "Alike",
        line: "Finding your own colours",
        video: "https://youtu.be/PDHIyrfMl_U",
        story: "In a busy, grey world, a father slowly notices that routine is draining the colour out of his curious little boy.",
        message: [
          "I hope you never feel that you have to become someone else just to fit into the world. You don't have to follow everybody else's timeline, expectations or definition of success. Keep the things that make you you: your curiosity, your little eccentricities, your imagination and everything that makes life interesting.",
          "I hope you never become so occupied with getting through life that you forget to actually live it."
        ]
      },
      {
        name: "Optimistic Nihilism",
        line: "Making your own meaning",
        video: "https://youtu.be/MBRqu0YOH14",
        story: "What if the universe has no built-in purpose? It sounds bleak at first, then turns into something freeing: we get to choose our own.",
        message: [
          "I know this one might take a little while to digest. Its perspective is rather unusual, but I find something strangely comforting about it.",
          "Perhaps life doesn't come with a predetermined purpose. Perhaps we're simply here, given a little time to experience this extraordinary and sometimes ridiculous universe.",
          "So don't spend your entire life worrying about whether you're doing enough, becoming enough or achieving enough.",
          "I hope you remember to enjoy the little things, too. You don't have to make your life extraordinary for it to be worth living."
        ]
      }
    ]
  },
  {
    mood: "When you need a lil reminder of why being u is more than enough and just perfectly right",
    films: [
      {
        name: "The Reflection in Me",
        line: "See yourself with kinder eyes",
        video: "https://youtu.be/D9OOXCu5XMg",
        story: "A girl's reflection starts talking to her, and has something kind to say.",
        message: [
          "I hope you learn to see yourself through kinder eyes, the same kindness you showed to me and to others around you.",
          "I hope that when you look in the mirror, you don't see only the things you wish were different. I hope you also see the person who has made it through difficult days, who continues to learn, who cares about others and who deserves to be cared for, too.",
          "You don't have to earn your worth through achievements, appearances or the approval of other people.",
          "Please be as gentle with yourself as you would be with someone you dearly love. You deserve that, too."
        ]
      },
      {
        name: "The Boy, the Mole, the Fox and the Horse",
        line: "You're enough, just as you are",
        video: "",
        story: "Moments from a gentle story about four unlikely friends, and what they learn about kindness, fear and belonging.",
        message: [
          "I chose this because I think there are things we all need to be reminded of occasionally.",
          "You don't have to have all the answers. You don't have to be composed all the time, and you certainly don't have to pretend that everything is alright when it isn't.",
          "Asking for help doesn't make you weak. Taking a break doesn't make you lazy. Having difficult days doesn't make you any less wonderful.",
          "You are allowed to be a work in progress. And I hope you always find people with whom you can feel safe enough to put down your armour, take a breath and simply be yourself."
        ]
      }
    ]
  },
  {
    mood: "When you need a little reminder of how your gentle soul make an impact on the lives of others, or when u feel you don't matter",
    films: [
      {
        name: "Unsung Hero",
        line: "The kindness nobody sees",
        video: "https://youtu.be/uaWA2GbcnJU",
        story: "A man does small kind things every day and gets no fame or money for it, but the world around him quietly changes.",
        message: [
          "This is one of the films I particularly want you to watch.",
          "You know, I sometimes wonder whether people realise how much their little gestures mean to the people around them. A few kind words, a little patience, a thoughtful gesture or simply being there when someone needs company can mean an awful lot.",
          "I think that's something beautiful about you, too.",
          "You might not always see the impact you have on people. You might not even remember some of the little things you've done. But that doesn't mean they didn't matter.",
          "I hope you never underestimate the goodness you bring into other people's lives. And just as importantly, I hope you remember to extend that same kindness to yourself. You don't always have to be the person giving it. Sometimes, I hope you'll allow yourself to receive it."
        ]
      },
      {
        name: "Umbrella",
        line: "The stories we cannot see",
        video: "https://youtu.be/Bl1FOKpFY2Q",
        story: "A boy in an orphanage sees a girl with a yellow umbrella, and she learns why it means so much to him.",
        message: [
          "I hope this reminds you that even the little things you do , the little kindness can change someone's day, make their lives a lil better as you have made my life joyful and warm again and again. ",
          "Everyone carries a story. Some are beautiful, some are painful, and some are things people don't know how to put into words.",
          "And perhaps we should remember that we, too, are sometimes misunderstood.",
          "I hope that your birght soul never dim fade even when the life is curel to you, may your pure heart never get stained with bitterness, and that may you be surrounded by people who is kind and gentle to you just as much as you are to them."
        ]
      }
    ]
  },
  {
    mood: "When you need courage or when you feel scared while piloting through uncertainties life throw at us",
    films: [
      {
        name: "Soar",
        line: "Helping a friend fly",
        video: "https://youtu.be/eDkpVwrhYfo",
        story: "A girl who dreams of building airplanes meets a tiny pilot who has crashed, and helps him get back home.",
        message: [
          "You're about to take off somewhere new, and I couldn't be prouder. Some days it might feel like your wings aren't ready yet. That's okay. Nobody gets it right on the first try.",
          "Wherever you land, I hope you remember there's someone on the ground cheering for you, looking up, and waving from the ground, and I promise that I will always be the lil mcqueen car cheering for you, my Precious."
        ]
      },
      {
        name: "Piper",
        line: "Try it a different way",
        video: "https://youtu.be/WIPV1iwzrzg",
        story: "A baby bird is scared of the waves, until she learns to see them differently.",
        message: [
          "I hope you remember that being afraid doesn't mean you're incapable.",
          "You don't have to force yourself to be fearless or pretend that something doesn't frighten you. Give yourself time to understand things, make mistakes and try again.",
          "And if something doesn't work the first time, perhaps there's another way to approach it.",
          "I hope you never let the fear of getting things wrong stop you from discovering something wonderful."
        ]
      },
      {
        name: "HOPE",
        line: "The courage to keep going",
        video: "https://youtu.be/1P3ZgLOy-w8",
        story: "A newborn sea turtle makes the long, difficult journey from its egg to the ocean.",
        message: [
          "I hope this little story reminds you that even when life feels overwhelming, you don't have to figure everything out immediately.",
          "You don't need to see the entire path ahead of you. Sometimes, all you need is enough courage to take the next step.",
          "And please remember that progress doesn't always look impressive. Sometimes, simply getting through a difficult day is an achievement worth acknowledging.",
          "Be patient with yourself. You're allowed to grow at your own pace."
        ]
      }
    ]
  }
];

// ---------- Parts of the page ----------
const rowsBox = document.getElementById("rows");
const filmBox = document.getElementById("film-box");
const filmTitle = document.getElementById("film-title");
const filmStory = document.getElementById("film-story");
const filmMessage = document.getElementById("film-message");
const cinemaScreen = document.getElementById("screen");
const youtubeLink = document.getElementById("youtube-link");

// Finds the video's ID inside a YouTube link
function getVideoId(link) {
  const found = link.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return found ? found[1] : null;
}

// ---------- Open and close a film ----------
function openFilm(film, videoId) {
  filmTitle.textContent = film.name;
  filmStory.textContent = film.story;
  youtubeLink.href = `https://www.youtube.com/watch?v=${videoId}`;

  filmMessage.innerHTML = "";
  film.message.forEach((words) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = words;
    filmMessage.appendChild(paragraph);
  });

  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&playsinline=1`;
  frame.title = film.name;
  frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  cinemaScreen.innerHTML = "";
  cinemaScreen.appendChild(frame);

  document.body.classList.add("watching");
  filmBox.showModal();
  filmBox.scrollTop = 0;
}

// Removing the video also stops its sound
filmBox.addEventListener("close", () => {
  cinemaScreen.innerHTML = "";
  document.body.classList.remove("watching");
});

document.getElementById("close-film").addEventListener("click", () => filmBox.close());

// Tapping the dark area outside closes it too
filmBox.addEventListener("click", (event) => {
  if (event.target === filmBox) filmBox.close();
});

// ---------- Build one film cover ----------
function makeCard(film, videoId) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "film-card";

  const cover = document.createElement("img");
  cover.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  cover.alt = "";
  cover.loading = "lazy";

  const name = document.createElement("span");
  name.className = "film-name";
  name.textContent = film.name;

  const line = document.createElement("span");
  line.className = "film-line";
  line.textContent = film.line;

  card.append(cover, name, line);
  card.addEventListener("click", () => openFilm(film, videoId));
  return card;
}

// ---------- Build the rows ----------
filmRows.forEach((row) => {
  const list = document.createElement("div");
  list.className = "film-list";

  row.films.forEach((film) => {
    const videoId = getVideoId(film.video);
    if (videoId) list.appendChild(makeCard(film, videoId));
  });

  if (!list.children.length) return;

  const section = document.createElement("section");
  section.className = "film-row";
  const heading = document.createElement("h2");
  heading.textContent = row.mood;
  section.append(heading, list);
  rowsBox.appendChild(section);
});