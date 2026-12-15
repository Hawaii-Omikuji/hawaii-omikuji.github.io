// Made by build_phone.py from the game. Do not edit here: change the game, then run build_phone.py.
const TEACHINGS = [
  ['日日是好日', 'Nichinichi kore kōjitsu', 'Every day is a good day.', 'Not every day is easy. Every day is yours to live.'],
  ['一顆明珠', 'Ikka myōju', 'The whole world is one bright pearl.', 'Your worries and your blessings are part of the same bright pearl. Nothing is left out.'],
  ['柳緑花紅', 'Yanagi wa midori, hana wa kurenai', 'The willow is green, the flower is red.', "You don't need to be anyone else this year. Be exactly who you are."],
  ['一華開五葉', 'Ikka kai goyō', 'One flower opens five petals.', 'What you plant with care will open in its own time.'],
  ['一期一会', 'Ichigo ichie', 'One time, one meeting.', 'The people in front of you today will never be met in quite this way again.'],
  ['喫茶去', 'Kissako', 'Have a cup of tea.', 'Whoever comes to your door this year, offer them tea first. Talk second.'],
  ['平常心是道', 'Heijōshin kore dō', 'Ordinary mind is the Way.', 'Washing dishes, driving to work, waiting in line: this is the practice too.'],
  ['愛語', 'Aigo', 'Kind words.', 'One kind word at the dinner table can change the whole evening.'],
  ['行雲流水', 'Kōun ryūsui', 'Moving clouds, flowing water.', 'Plans will change this year. Flow around the rock the way water does.'],
  ['歩歩是道場', 'Hoho kore dōjō', 'Every step is the practice hall.', 'You do not need a temple to practice. The grocery line will do.'],
  ['照顧脚下', 'Shōko kyakka', 'Look at your own feet.', 'Before fixing the world, line up your slippers at the door.'],
  ['知足', 'Chisoku', 'Know what is enough.', 'Before asking for more, count what you have.'],
  ['主人公', 'Shujinkō', 'You are the master of your life.', 'Each morning, call your own name and answer: "Yes, I\'m here."'],
  ['冷暖自知', 'Reidan jichi', 'Only you know if the water is warm.', 'Advice helps. But only you can step in and feel it.'],
  ['回光返照', 'Ekō henshō', 'Turn the light around.', "Before pointing out someone's mistake, take one breath and look at your own."],
  ['本来無一物', 'Honrai muichimotsu', 'Originally, not a single thing.', 'The labels you carry are not who you are. Set one down this year.'],
  ['一日不作一日不食', 'Ichinichi nasazareba ichinichi kurawazu', 'A day without work is a day without food.', 'Do one useful thing for someone today, however small.'],
  ['莫妄想', 'Maku mōzō', "Don't chase worries.", 'Most of what you worry about has not happened. Come back to this breath.'],
  ['諸悪莫作', 'Shoaku makusa', 'Do no harm.', 'Not hurting anyone today is already a good deed. Start there.'],
  ['一円相', 'Ichiensō', 'The circle.', 'Unfinished is part of the circle too. A slow start is still a start.'],
];
const LEVELS = [ // kanji, romaji, English, chance
  ['大吉', 'Daikichi', 'Great Blessing', 20], ['吉', 'Kichi', 'Blessing', 25], ['中吉', 'Chūkichi', 'Middle Blessing', 20],
  ['小吉', 'Shōkichi', 'Small Blessing', 20], ['末吉', 'Suekichi', 'Blessing to Come', 15]];
