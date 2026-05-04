const ideas = [
  "Rearrange your room in a completely different layout, even if it feels weird at first, and see how a new environment changes your mood and energy.",
  "Watch a movie from a genre you normally never choose, and try to enjoy it without judging it too quickly.",
  "Create a playlist that perfectly matches a rainy evening vibe, then sit near a window and just listen without doing anything else.",
  "Try cooking or making a snack using only whatever random ingredients you already have at home and see what crazy combination you end up with.",
  "Spend time scrolling through old photos or memories and relive moments you had completely forgotten about.",
  "Go outside for a slow walk without headphones and just observe everything around you like you're noticing the world for the first time.",
  "Pick a random topic like space, oceans, or ancient history and fall into a deep YouTube or internet rabbit hole about it.",
  "Try to draw something from memory without looking at references, even if it turns out messy or funny.",
  "Challenge yourself to stay offline for one hour and just exist without any screen, noticing how it actually feels.",
  "Make a list of your favorite movies or shows and rank them based on how they made you feel rather than how good they were.",
  "Sit with your favorite music and imagine a full movie scene playing in your head like you’re directing it.",
  "Try learning a random dance move from a video and practice it until you can do it without thinking too much.",
  "Look up random interesting facts about the universe or human brain and see how weird reality actually is.",
  "Play a game you used to love as a kid and see if it still feels the same or completely different now.",
  "Spend time customizing your phone or desktop setup to make it look aesthetic and uniquely yours.",
  "Try writing a short funny story with a completely absurd plot that makes no sense but is fun to imagine.",
  "Watch a documentary about something totally random and see if it sparks curiosity about a new topic.",
  "Make a bucket list of fun experiences you want to try someday, even if they seem unrealistic or far away.",
  "Sit in silence for a few minutes and just observe your thoughts like you're watching them pass by.",
  "Try guessing the endings of a show or movie before it happens and see how close you get.",
  "Go on a mini adventure nearby, even if it’s just exploring a place you’ve never paid attention to before.",
  "Create a fun challenge for yourself like speaking in a different accent for an hour just for entertainment.",
  "Watch random short videos and try not to laugh or react, turning it into a mini game.",
  "Try making a drink or mocktail at home and give it a creative name like it’s from a fancy menu.",
  "Spend time imagining what your dream house would look like and mentally design every room in detail.",
  "Play music loudly and just vibe with it without caring about anything else for a while.",
  "Try watching something in a different language and see how much you can understand from context alone.",
  "Create a random story using three completely unrelated words and connect them somehow.",
  "Look at the sky during sunset or night and just sit there appreciating how it changes over time.",
  "Try to imitate characters from movies or shows just for fun and see how accurate you can get.",
  "Open a random Wikipedia page and keep clicking links until you end up somewhere completely unexpected.",
  "Make a list of things that instantly make you happy, even if they are small or simple.",
  "Spend time organizing your playlist by moods like chill, hype, emotional, or late-night vibes.",
  "Watch behind-the-scenes videos of movies and understand how scenes are actually created.",
  "Try to remember your earliest childhood memory and write or think about it in detail.",
  "Play a simple game like guessing songs from the first few seconds and test yourself.",
  "Look at old trends or memes and see how internet humor has changed over time.",
  "Try building something small with whatever you have, like stacking objects creatively just for fun.",
  "Watch a stand-up comedy show and notice what makes it funny and engaging.",
  "Spend time daydreaming about a completely different life scenario and explore it in your mind.",
  "Try to predict what your life might look like five years from now in a fun and imaginative way.",
  "Create a random nickname generator for yourself and see what weird names you come up with.",
  "Watch a thriller or mystery and try solving it before the reveal happens.",
  "Make a list of fictional worlds you would love to live in and why.",
  "Try to recreate a scene from a movie using only things available around you.",
  "Spend time listening to instrumental music and let your imagination build stories around it.",
  "Play a game where you describe objects in your room in the most dramatic way possible.",
  "Watch a travel vlog and imagine yourself experiencing that place in real life.",
  "Try to stay completely still and silent for a few minutes like a statue challenge.",
  "Make a list of your favorite childhood cartoons and revisit one episode.",
  "Try to guess random facts about something before searching it up and see how wrong or right you are.",
  "Spend time looking at aesthetic setups online and get ideas for your own space.",
  "Play a game where you only speak using questions for a few minutes just for fun.",
  "Try imagining conversations between completely unrelated fictional characters.",
  "Watch a horror or suspense clip and see how your reactions change over time.",
  "Make up your own game rules for something simple and try playing it.",
  "Spend time just lying down and listening to ambient sounds around you.",
  "Try to create the most random and funny sentence you can think of.",
  "Watch a random episode of a show you’ve never seen and try to understand the story.",
  "Pick a random year and explore what happened during that time in music, movies, and culture.",
  "Try to memorize something random like a poem or a set of lines just for fun.",
  "Spend time exploring different music genres and see which one surprises you.",
  "Imagine you are in a game and your current surroundings are a level you need to explore.",
  "Create a fun imaginary scenario like surviving on an island and think how you would manage.",
  "Try to laugh for no reason and see how quickly it actually becomes real laughter.",
  "Watch a random short film and analyze how it tells a story in a limited time.",
  "Spend time appreciating small details around you that you normally ignore.",
  "Try making a mini challenge like balancing something on your head while walking.",
  "Look at constellations or stars if visible and imagine shapes or patterns in them.",
  "Play a guessing game where you predict outcomes of random things happening around you.",
  "Spend time just relaxing with no goal, no pressure, and no need to be productive at all."
];

let but=document.getElementById("box");
let bdy=document.querySelector("#whole");
let d=document.createElement("div");
d.style.fontSize = "clamp(14px, 3vw, 20px)";
d.style.backgroundColor = "#D5B9B2";
d.style.minHeight = "200px";
d.style.width = "90%";
d.style.maxWidth = "950px";
d.style.display = "flex";
d.style.flexDirection = "column";
d.style.justifyContent = "center";
d.style.alignItems = "center";
d.style.textAlign = "center";
d.style.marginTop = "30px";
d.style.borderRadius = "20px";
d.style.fontFamily = "JetBrains Mono, monospace";
d.style.padding = "10px";
d.style.boxSizing = "border-box";

var count=0;
function ideacreator(){
let a=Math.floor(Math.random()*ideas.length);
let ri=ideas[a];
d.innerHTML=`
  <h2 style="margin:0;">IDEA</h2>
  <p>${ri}</p>`;
if(count==0){
  count=1;
  bdy.append(d);
  
}
}
but.addEventListener("click",ideacreator);

