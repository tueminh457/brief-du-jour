/* All the reading in the app: museum rooms, film studies, briefs and albums.
   Room: k key, n name, d dates, p place, w wall color, i text color on the wall, c palette [hex, name],
   one a one-line summary, why, spot how to recognise it, who names to know, steal ideas to borrow, album on a record cover,
   film where to see it, task, pics Wikipedia articles whose free picture is shown [article, caption], wiki article to read next */
const ROOMS=[
{k:'renaissance',n:'Renaissance',d:'1400 to 1600',p:'Italy and Flanders',w:'#7c2f28',i:'#fbeedd',c:[['#7c2f28','brick red'],['#2f4a6b','lapis blue'],['#c79a4b','gold'],['#e6cfae','skin and stone'],['#46553a','olive']],
one:'Artists learned to make a flat wall look like a window.',
why:'Rich merchants and the Church paid for art to show their power. Painters studied ancient Rome, the human body and geometry, and worked out how to draw real depth.',
spot:['Lines on floors and ceilings meet at one point','Calm, balanced groups, often shaped like a triangle','People with real weight, standing in real places','Every object can carry a meaning: a dog for loyalty, a candle for God'],
who:'Botticelli, Leonardo da Vinci, Michelangelo, Raphael, Jan van Eyck',
steal:['Use one vanishing point to pull every eye to a single spot','Hide small symbols that reward a second look','Build a group photo as a triangle'],
album:'The singer in the center, with everything they care about placed around them like clues.',
film:'Romeo and Juliet (1968)',task:'Take a photo of a hallway or street where every line leads to one small thing.',
pics:[['The Birth of Venus','Botticelli, The Birth of Venus, about 1485'],['Arnolfini Portrait','Jan van Eyck, The Arnolfini Portrait, 1434. Look for the mirror.']],wiki:'Renaissance art'},

{k:'baroque',n:'Baroque',d:'1600 to 1750',p:'Rome, then all of Europe',w:'#1f1613',i:'#f3dfc0',c:[['#1f1613','near black'],['#8e2417','blood red'],['#d9a441','candle gold'],['#5b3a21','walnut'],['#efe0c5','linen']],
one:'Drama. One strong light, deep shadow, and the exact second something happens.',
why:'The Catholic Church wanted art that made people feel something straight away. Kings liked it too, because it made them look enormous.',
spot:['Bright light against near-black shadow, called chiaroscuro','Diagonal lines instead of calm triangles','Ordinary faces and dirty feet, even in holy scenes','Gold, velvet, and curtains that seem to move'],
who:'Caravaggio, Artemisia Gentileschi, Bernini, Rembrandt, Vermeer',
steal:['Light one thing and let the rest disappear','Freeze the second before or after the big moment','Use one red object in a dark frame'],
album:'A face half lost in black, lit from one side, as if someone just opened a door.',
film:'Girl with a Pearl Earring (2003)',task:'Photograph one object at night with a single lamp from the side. Move the lamp five times.',
pics:[['The Calling of Saint Matthew','Caravaggio, The Calling of Saint Matthew, 1599 to 1600. The light does the pointing.'],['Girl with a Pearl Earring','Vermeer, Girl with a Pearl Earring, about 1665']],wiki:'Baroque painting'},

{k:'rococo',n:'Rococo',d:'1720 to 1780',p:'Paris',w:'#f0c9cd',i:'#4c1f30',c:[['#f0c9cd','powder pink'],['#bcd8d2','pale mint'],['#f6e3b4','butter'],['#9fb7d6','sky silk'],['#b98b4e','soft gilt']],
one:'Baroque goes to a private party. Smaller, lighter, pinker and full of secrets.',
why:'French nobles left the stiff court of Louis XIV for pretty houses in Paris. Art became about pleasure, flirting and conversation. The Revolution ended the party.',
spot:['Curves shaped like C and S, shells and ribbons','Pastel walls with thin gold trim','Designs that are lopsided on purpose','Gardens, swings, letters and stolen looks'],
who:'Watteau, Boucher, Fragonard, Élisabeth Vigée Le Brun',
steal:['Break symmetry: let one side of a frame grow wild','Pair a sweet palette with a sharp or sad subject','Add one detail that hints at gossip'],
album:'Candy colors and lace around a song that is really about being trapped.',
film:'Marie Antoinette (2006), in the Films page',task:'Draw a frame where the left side is neat and the right side has overgrown.',
pics:[['The Swing (Fragonard)','Fragonard, The Swing, about 1767. Follow who is looking at whom.'],['The Embarkation for Cythera','Watteau, The Embarkation for Cythera, 1717']],wiki:'Rococo'},

{k:'neoclassical',n:'Neoclassical and Regency',d:'1760 to 1830',p:'Rome, Paris, London',w:'#d5dccf',i:'#25332c',c:[['#d5dccf','pale sage'],['#f6f2e6','plaster white'],['#8a9f97','grey green'],['#b5604a','terracotta'],['#25332c','bottle green']],
one:'Back to ancient Greece and Rome: clean, serious and white.',
why:'Pompeii was being dug up, and people were tired of Rococo frills. Reason, duty and simple beauty became the fashion. In Britain this leads to the world of Jane Austen.',
spot:['Columns, straight lines and lots of empty space','Figures arranged in a row like a carved frieze','Thin white dresses with a waist just under the chest, copied from statues','Wreaths, urns and Greek key borders'],
who:'Jacques-Louis David, Angelica Kauffman, Antonio Canova, Ingres',
steal:['Let empty space do the talking','Line people up flat, like a frieze','Limit yourself to white, one grey and one earth color'],
album:'One figure in white on an empty wall. The type is small, centered and carved.',
film:'Pride & Prejudice (2005), in the Films page',task:'Redesign a loud poster you dislike using only one typeface and two colors.',
pics:[['Oath of the Horatii','David, Oath of the Horatii, 1784. Straight lines for the men, soft curves for the women.'],['Portrait of Madame Récamier','David, Portrait of Madame Récamier, 1800']],wiki:'Neoclassicism'},

{k:'gothic',n:'Romantic and Gothic',d:'1780 to 1850',p:'Germany and Britain',w:'#26323f',i:'#e6e4da',c:[['#26323f','storm blue'],['#6f7f86','fog'],['#b9b6a3','dead grass'],['#6d1f2b','dried rose'],['#0f1418','ruin black']],
one:'Feeling beats reason. Storms, ruins, ghosts and one small person.',
why:'Factories were filling cities with smoke. Artists ran the other way, to wild nature, the Middle Ages and nightmares. This is where Frankenstein comes from.',
spot:['Tiny people in front of huge nature','Ruins, graveyards, moonlight and fog','Pointed arches and tall thin windows','A figure seen from behind, so you stand in their place'],
who:'Caspar David Friedrich, Henry Fuseli, J. M. W. Turner, Francisco Goya',
steal:['Show a person from behind and let the view tell their mood','Make the place feel alive and slightly dangerous','Shrink the hero until they look lost'],
album:'A tiny figure at the bottom edge and a sky that takes up everything else.',
film:'Crimson Peak (2015), in the Films page',task:'Photograph a friend from behind facing something much bigger than them.',
pics:[['Wanderer Above the Sea of Fog','Friedrich, Wanderer Above the Sea of Fog, about 1818'],['The Nightmare','Fuseli, The Nightmare. He painted several versions from 1781 on.']],wiki:'Romanticism'},

{k:'ukiyoe',n:'Ukiyo-e',d:'1670 to 1900',p:'Edo, now Tokyo',w:'#1e3f66',i:'#f4ecd8',c:[['#1e3f66','Prussian blue'],['#e8dcc0','washi paper'],['#c8452f','seal red'],['#7ea3a8','sea grey'],['#2a2a2a','key-block black']],
one:'Cheap color prints of actors, beauties, travel and weather. The pop posters of their day.',
why:'City people in Edo had money and wanted fun. Publishers printed thousands of sheets from carved wood. The name means pictures of the floating world.',
spot:['Flat areas of color inside a clear dark outline','Things cut off boldly at the edge of the frame','Very high or very low viewpoints','Patterns, rain and waves drawn as rhythm'],
who:'Hokusai, Hiroshige, Utamaro, Sharaku',
steal:['Crop hard: let something important leave the frame','Draw weather as a pattern','Put a huge object close and the whole world tiny behind it'],
album:'A giant close-up shape in front, with the story happening small in the distance.',
film:'Isle of Dogs (2018)',task:'Take five photos where the main subject is cut by the edge. Keep the strongest.',
pics:[['The Great Wave off Kanagawa','Hokusai, The Great Wave off Kanagawa, about 1831. Find Mount Fuji.'],['Sudden Shower over Shin-Ōhashi Bridge and Atake','Hiroshige, Sudden Shower over Shin-Ōhashi Bridge and Atake, 1857']],wiki:'Ukiyo-e'},

{k:'dongho',n:'Tranh Đông Hồ',d:'1600s to today',p:'Bắc Ninh, Việt Nam',w:'#f0dfb6',i:'#3b2317',c:[['#f0dfb6','shell paper'],['#b8432b','red earth'],['#e0a92e','hoa hòe yellow'],['#3f6b52','leaf green'],['#241c18','bamboo ash']],
one:'Bright woodblock prints made for Tết, to bring luck home and tease the powerful.',
why:'Families bought new prints every Lunar New Year and pasted them on the wall. Many are wishes for children, money or peace. Some, like the Rats’ Wedding, are jokes about corrupt officials.',
spot:['Paper coated in crushed shell, so it shimmers','Only a few colors, all from nature: red stone, hoa hòe flowers, indigo, bamboo ash, ground shell','Thick black outlines printed last','Swirls on the pigs, for yin and yang'],
who:'Village families such as the Nguyễn Đăng family. Look for Lợn âm dương, Đàn gà and Đám cưới chuột.',
steal:['Choose five colors you could make by hand','Turn a wish into an animal','Hide a joke about today inside an old, friendly style'],
album:'The band as a parade of animals, each one carrying something from the lyrics.',
film:'Not on screen often. What story would you tell in this style?',task:'Design a good luck print for something people wish for now, like Wi-Fi or sleep.',
pics:[['Đông Hồ painting','Đám cưới chuột, the Rats’ Wedding. The rats bring the cat gifts so it leaves them alone.']],wiki:'Đông Hồ painting'},

{k:'nguyen',n:'Nguyễn court, Huế',d:'1802 to 1945',p:'Huế, Việt Nam',w:'#a3231f',i:'#fdeec4',c:[['#a3231f','lacquer red'],['#e3b23c','royal gold'],['#1f6f78','enamel teal'],['#2d4b8e','porcelain blue'],['#f7ecd2','rice white']],
one:'The last royal court of Việt Nam. Lacquer, silk, enamel and walls made of broken porcelain.',
why:'The Nguyễn moved the capital to Huế and built a whole city of palaces and tombs. Emperor Khải Định’s tomb, built from 1920 to 1931, mixes Vietnamese motifs with European architecture.',
spot:['Khảm sành sứ: pictures made from pieces of porcelain and glass','Dragons, phoenixes, clouds, and bats for good fortune','Pháp lam: painted enamel on metal, in bright flat colors','Red and gold inside, with rank shown through color and pattern'],
who:'Mostly unnamed court craftsmen. Visit the Imperial City, and the tombs of Tự Đức and Khải Định.',
steal:['Build an image out of broken pieces','Give every person a rank through color','Mix two cultures openly and let the join show'],
album:'A portrait made of porcelain shards. Up close it’s broken plates. From far away it’s a face.',
film:'Phượng Khấu (2020 series)',task:'Make a small collage of a flower using only pieces cut from packaging.',
pics:[['Tomb of Khải Định','The tomb of Khải Định, Huế, 1920 to 1931'],['Imperial City of Huế','Ngọ Môn, the south gate of the Imperial City']],wiki:'Tomb of Khải Định'},

{k:'impressionism',n:'Impressionism',d:'1870 to 1890',p:'Paris',w:'#a9c3d6',i:'#1f2f45',c:[['#a9c3d6','river blue'],['#f2b38a','sunrise peach'],['#e9e2c8','haze'],['#6f8f7a','willow'],['#6a5f8c','violet shadow']],
one:'Paint what the light does right now, before it changes.',
why:'Cameras could already copy reality. Paint in tubes let artists work outdoors, and Paris was new, bright and busy. Critics used Impressionist as an insult, and the artists kept it.',
spot:['Short, visible brush marks that mix in your eye','Shadows in blue and violet instead of black','Everyday life: cafés, trains, boats, dancers','Off-center views, partly learned from Japanese prints'],
who:'Claude Monet, Berthe Morisot, Edgar Degas, Édouard Manet, Mary Cassatt',
steal:['Color your shadows','Show the same thing at four times of day','Leave the edges soft where the feeling matters more than the fact'],
album:'A blurred, sunlit moment you almost remember. No hard outlines, not even on the lettering.',
film:'A Sunday in the Country (1984)',task:'Photograph the same corner at 7:00, 12:00, 17:00 and 21:00. Pull a palette from each.',
pics:[['Impression, Sunrise','Monet, Impression, Sunrise, 1872. It gave the movement its name.'],['A Bar at the Folies-Bergère','Manet, A Bar at the Folies-Bergère, 1882. Check the mirror. Does it add up?']],wiki:'Impressionism'},

{k:'nouveau',n:'Art Nouveau',d:'1890 to 1910',p:'Brussels, Paris, Vienna, Barcelona',w:'#3d5a47',i:'#f6e8c3',c:[['#3d5a47','moss'],['#d8a94a','honey gold'],['#c97b5a','faded coral'],['#f1e2bd','cream'],['#5a3b52','plum']],
one:'Everything grows. Stairs, lamps, letters and hair all turn into plants.',
why:'Machines were making ugly copies of old styles. Designers wanted something new and handmade that covered everything, from a door handle to a metro station.',
spot:['Long whip-like curves','Women with endless hair, framed by flowers','Lettering drawn to fit the picture','Stained glass, iron stems, dragonflies and lilies'],
who:'Alphonse Mucha, Hector Guimard, Gustav Klimt, Antoni Gaudí, Victor Horta',
steal:['Draw the letters and the picture as one thing','Put a halo or arch behind a person to make them an icon','Outline the outside thickly and the inside thinly'],
album:'The title grows out of the singer’s hair and wraps the whole cover.',
film:'The Grand Budapest Hotel (2014). Its lobby was built inside an Art Nouveau store.',task:'Draw your name so that every letter is part of one plant.',
pics:[['The Kiss (Klimt)','Klimt, The Kiss, 1907 to 1908. Compare the pattern on his robe with hers.'],['Portrait of Adele Bloch-Bauer I','Klimt, Portrait of Adele Bloch-Bauer I, 1907'],['Casa Batlló','Gaudí, Casa Batlló, Barcelona, 1904 to 1906']],wiki:'Art Nouveau'},

{k:'bauhaus',n:'Bauhaus',d:'1919 to 1933',p:'Weimar, Dessau, Berlin',w:'#efece4',i:'#191919',c:[['#d8352a','red'],['#f2b91d','yellow'],['#1f4fa3','blue'],['#191919','black'],['#efece4','paper']],
one:'A school that said a chair, a poster and a house should all follow the same clear logic.',
why:'After the First World War, Germany needed to rebuild cheaply and well. Artists and craftspeople studied side by side. The school closed in 1933 under Nazi pressure, and its teachers carried the ideas around the world.',
spot:['Circle, square, triangle','Red, yellow and blue with black and white','Letters without serifs, sometimes all lowercase','Steel tubes, glass and no decoration'],
who:'Walter Gropius, Anni Albers, Wassily Kandinsky, Marianne Brandt, Herbert Bayer',
steal:['Start with three shapes and no more','Ask what each part does, and delete it if you can’t answer','Turn text into a building block'],
album:'One shape per instrument, sized by how loud it is.',
film:'Playtime (1967) makes fun of where it led',task:'Redraw your favorite film poster using only circles, squares and triangles.',
pics:[['Bauhaus','The Bauhaus building in Dessau, by Walter Gropius, 1925 to 1926'],['Barcelona chair','Mies van der Rohe and Lilly Reich, Barcelona chair, 1929']],wiki:'Bauhaus'},

{k:'deco',n:'Art Deco',d:'1920 to 1940',p:'Paris, New York, Shanghai, Sài Gòn',w:'#12393b',i:'#f3dca6',c:[['#12393b','peacock'],['#d9ac55','brass'],['#0c0c0e','lacquer black'],['#e9dcc3','ivory'],['#a8443a','lipstick']],
one:'Speed, money and jazz. Geometry dressed for the evening.',
why:'After the war people wanted glamour. Cars, ocean liners and skyscrapers were exciting. The name comes from a big design fair in Paris in 1925.',
spot:['Sunbursts, zigzags, fans and stepped shapes','Perfect symmetry','Black, gold, chrome and shiny lacquer','Tall, thin letters with very high or very low middles'],
who:'Tamara de Lempicka, Cassandre, Erté, Jean Dunand, Eileen Gray',
steal:['Mirror half of your design','Use thin gold lines on something very dark','Look up at your subject so it towers'],
album:'A skyscraper made of piano keys, seen from the ground.',
film:'The Great Gatsby (2013)',task:'Design a fan pattern with only straight lines and arcs, then make it into a ticket.',
pics:[['Eastern Columbia Building','Eastern Columbia Building, Los Angeles, 1930'],['Palais de Tokyo','Palais de Tokyo, Paris, 1937']],wiki:'Art Deco'},

{k:'indochine',n:'Indochine modern',d:'1925 to 1945',p:'Hà Nội, Việt Nam',w:'#4a1e17',i:'#f3d9a4',c:[['#4a1e17','sơn mài brown'],['#c08a2d','gold leaf'],['#8c1c13','cinnabar'],['#d8c7a0','raw silk'],['#53624a','banana leaf']],
one:'Vietnamese painters took French training and turned it into something of their own, on silk and lacquer.',
why:'Victor Tardieu and Nam Sơn opened a fine arts school in Hà Nội in 1925. Students learned oil painting there, then went back to silk and lacquer and made both modern. The school is now Vietnam University of Fine Arts.',
spot:['Soft silk paintings with quiet faces and little shadow','Lacquer in brown, red, black, gold and eggshell','Áo dài, lilies, gardens and children','Asian flat space mixed with European bodies'],
who:'Nguyễn Phan Chánh, Tô Ngọc Vân, Nguyễn Gia Trí, Lê Phổ, Mai Trung Thứ, Lê Thị Lựu',
steal:['Let the material show: silk, gold leaf, eggshell','Lower the contrast until the picture whispers','Take one foreign idea and one local one, and join them on purpose'],
album:'A singer asleep among lilies, on dark lacquer, with the title in gold leaf.',
film:'The Scent of Green Papaya (1993), in the Films page, set a little later',task:'Make a portrait with no pure white and no pure black.',
pics:[['Vietnam University of Fine Arts','Vietnam University of Fine Arts, Hà Nội, the school that began it']],wiki:'Vietnam University of Fine Arts'},

{k:'surrealism',n:'Surrealism',d:'1924 to 1950s',p:'Paris, Brussels, Mexico City',w:'#8fb3cf',i:'#1d2430',c:[['#8fb3cf','flat sky'],['#e7c9a0','desert'],['#b4422f','curtain red'],['#2c3a2e','night hedge'],['#f5f1e6','cloud']],
one:'Dreams painted as if they were facts.',
why:'After the war, being reasonable did not look so clever. Artists read Freud and went looking in dreams and accidents for a deeper truth.',
spot:['Normal things in the wrong place or the wrong size','Painted very carefully, so the impossible looks real','Empty deserts and long shadows','Faces hidden, bodies half object'],
who:'René Magritte, Leonora Carrington, Salvador Dalí, Remedios Varo, Meret Oppenheim',
steal:['Change one rule of reality and keep all the others','Swap a material: a fur cup, a stone cloud','Hide the face and see if the picture gets stronger'],
album:'A perfectly normal living room, except for the sea inside the television.',
film:'Spellbound (1945). Dalí designed the dream.',task:'Pick two objects near you. Give one the material of the other and draw it.',
pics:[['Las Pozas','Las Pozas, the surreal garden Edward James built in Mexico']],wiki:'Surrealism'},

{k:'swiss',n:'Swiss Style',d:'1950 to 1970',p:'Zürich and Basel',w:'#d9291c',i:'#ffffff',c:[['#d9291c','signal red'],['#ffffff','white'],['#111111','black'],['#8c8c8c','grey'],['#f4f4f1','paper']],
one:'A grid, one typeface, one photo. Nothing in the way of the message.',
why:'Switzerland speaks several languages, and the world was getting more global. Designers wanted information anyone could read quickly. Most websites and apps still use their rules.',
spot:['Everything lines up on an invisible grid','Text starts at the left and has a ragged right edge','Sans-serif letters, few sizes, big jumps between them','Huge empty areas and real photos instead of drawings'],
who:'Josef Müller-Brockmann, Armin Hofmann, Emil Ruder, Adrian Frutiger',
steal:['Use two sizes of type: tiny and enormous','Tilt the whole grid once, for energy','Remove one more thing'],
album:'The track list is the cover. The longest song gets the longest line.',
film:'Helvetica (2007 documentary)',task:'Lay out tomorrow’s to-do list as a poster with one typeface and one red shape.',
pics:[],wiki:'International Typographic Style'},

{k:'pop',n:'Pop Art',d:'1955 to 1970',p:'London and New York',w:'#ffd21f',i:'#17130a',c:[['#ffd21f','ad yellow'],['#e5322d','soup red'],['#1b6fd0','comic blue'],['#f58fb0','bubblegum'],['#17130a','ink']],
one:'If ads, comics and celebrities are everywhere, then that’s what art should be about.',
why:'Shops, television and magazines filled daily life after the war. Pop artists copied that look, partly out of love and partly as a warning.',
spot:['Bright flat color and thick outlines','Dots, like cheap printing','The same image again and again','Brands, food, film stars and comics'],
who:'Andy Warhol, Roy Lichtenstein, Yayoi Kusama, Richard Hamilton, Corita Kent',
steal:['Repeat one image until it means something else','Treat an ordinary object like a celebrity','Print it slightly wrong on purpose'],
album:'The singer’s breakfast, photographed like a luxury product, nine times.',
film:'Pierrot le Fou (1965)',task:'Choose the most boring thing in your kitchen and make it a star.',
pics:[],wiki:'Pop art'},

{k:'psychedelic',n:'Psychedelic posters',d:'1965 to 1971',p:'San Francisco and London',w:'#ef5a24',i:'#2a0a3a',c:[['#ef5a24','hot orange'],['#7b2fa0','violet'],['#f7c313','sun'],['#1aa38c','acid teal'],['#e63a86','magenta']],
one:'Concert posters you had to stare at to read. This is where rock music got its look.',
why:'Young musicians and artists in San Francisco wanted posters that felt like the music. They borrowed Art Nouveau’s curves and made the colors vibrate.',
spot:['Letters melted to fill a shape','Opposite colors side by side, so the edges buzz','Swirls, eyes, flowers and halos','Hard to read, on purpose'],
who:'Wes Wilson, Victor Moscoso, Bonnie MacLean, Hapshash and the Coloured Coat, Milton Glaser',
steal:['Fill one shape completely with letters','Put two opposite colors of equal strength together','Make people work a little to read it, if the reward is good'],
album:'The lyrics poured into the shape of the singer’s profile.',
film:'Yellow Submarine (1968)',task:'Write one line of your own inside the outline of a hand, with no gaps.',
pics:[],wiki:'Psychedelic art'},

{k:'memphis',n:'Memphis',d:'1981 to 1988',p:'Milan',w:'#f7a8c4',i:'#1c1c2b',c:[['#f7a8c4','pink laminate'],['#2bb6a8','turquoise'],['#ffcf33','yellow'],['#1c1c2b','black squiggle'],['#f05a3c','orange']],
one:'Good taste is boring. Let the shelf look like a robot.',
why:'Ettore Sottsass and his friends were tired of serious modern design. They mixed cheap plastic with expensive wood and gave the 1980s its shapes. The name comes from a Bob Dylan song that kept playing at their first meeting.',
spot:['Squiggles, confetti and black and white stripes','Colors that should not work together','Furniture made of stacked shapes','Plastic treated like marble'],
who:'Ettore Sottsass, Nathalie du Pasquier, Michele De Lucchi, Martine Bedin, Peter Shire',
steal:['Mix a cheap material with a precious one','Give every part its own pattern, then share one color between them','Design something useful that also has a personality'],
album:'A pile of toy-like instruments that looks ready to fall over.',
film:'Ruthless People (1986)',task:'Draw a chair that looks like your best friend.',
pics:[],wiki:'Memphis Group'}
];

/* Film studies. rooms: linked museum rooms. pal: an interpretation of the film's palette, not sampled from it */
const FILMS=[
{k:'pride',t:'Pride & Prejudice',y:2005,by:'Joe Wright',team:'Costumes: Jacqueline Durran. Production design: Sarah Greenwood.',when:'England, late 1790s',rooms:['neoclassical','gothic'],
pal:[['#8a7a4f','field'],['#d9cba4','linen'],['#5d6b57','wet grass'],['#7a4a34','earth'],['#9fb0b5','dawn']],
idea:'Make the past feel lived in. Mud, noise and sunrise instead of a clean tea party.',
real:'Jane Austen wrote the first version in the 1790s and published the book in 1813. By then the fashion was white dresses with a very high waist, inspired by Greek statues.',
changed:'The film is set in the late 1790s, not 1813. Joe Wright disliked the high waistline, and the team wanted to stand apart from the famous 1995 series.',
look:[['Clothes','Elizabeth wears earthy colors and sturdy fabrics, and in several scenes her hem is muddy. She walks everywhere, and you can see it. Darcy starts out stiff and buttoned up, and his clothes loosen as his pride does.'],['Rooms','The Bennet house is crowded, worn and full of animals and laundry. The rich houses are huge and quiet. You feel the money difference before anyone mentions it.'],['Color and light','Greens, browns and soft window light. Big moments happen at dawn or in the rain, so the weather plays the feelings.'],['Camera','At the ball the camera wanders from room to room in long moves, like a guest who overhears everyone.']],
lesson:'You can choose which year your story lives in. Accuracy is a tool, so decide what it’s for.',
task:'Choose a period you like. Write down one real detail you would keep, one you would change, and why.',
src:[['Varsity: Austen adaptations and period pieces','https://www.varsity.co.uk/fashion/32209'],['Wikipedia: Pride & Prejudice (2005 film)','https://en.wikipedia.org/wiki/Pride_%26_Prejudice_(2005_film)'],['Mimic of Modes: In defense of Pride & Prejudice','https://mimicofmodes.com/2014/08/01/in-defense-of-pride-prejudice-2005/'],['Irish Farmers Journal: Styling Austen’s women','https://www.farmersjournal.ie/life/fashion/period-fashion-special-styling-austen-s-women-292274']]},

{k:'marie',t:'Marie Antoinette',y:2006,by:'Sofia Coppola',team:'Costumes: Milena Canonero, who won an Oscar. Production design: K. K. Barrett.',when:'Versailles, 1770 to 1789',rooms:['rococo','neoclassical'],
pal:[['#f3c4cf','macaron pink'],['#bfe0d4','pistachio'],['#f7e2a8','lemon'],['#a9c6e3','sugar blue'],['#fbf6ee','cream']],
idea:'A teenager in a gold cage. Shoot history the way it felt to be fourteen, not the way it looks in a textbook.',
real:'Marie Antoinette arrived from Austria at fourteen. The court ran on strict ceremony, and Rococo taste was slowly giving way to simpler, classical style.',
changed:'The dresses are cut in the real style of the period, but the colors came from a box of Ladurée macarons that Coppola gave Canonero. The soundtrack is post-punk and New Romantic, and a pair of Converse sits among the silk shoes.',
look:[['Clothes','The dresses keep an authentic cut, then add accessories from the wrong century. It’s believable from far away and playful up close.'],['Rooms','The team had rare permission to film inside Versailles itself. The rooms are so large that she often looks like a doll someone put down.'],['Objects','Cakes, fans, shoes and flowers pile up until pleasure starts to look like panic.'],['Color and light','Pastels run through everything, from the food to the walls. As her life gets harder, the sweetness drains away.']],
lesson:'One surprising reference, like a box of sweets, can bring a whole team together.',
task:'Pick a food. Build a five-color palette from it, then design a room for a character who lives in that palette.',
src:[['Criterion: Girlhood in the Hall of Mirrors','https://www.criterion.com/current/posts/9337-marie-antoinette-girlhood-in-the-hall-of-mirrors'],['Harvard Gazette: Why Sofia Coppola gave Marie Antoinette sneakers','https://news.harvard.edu/gazette/story/2026/11/why-sofia-coppola-gave-marie-antoinette-sneakers/'],['Berlinale: Marie Antoinette','https://www.berlinale.de/en/2017/programme/201702901.html'],['W Magazine: Inside the set, 20 years later','https://www.wmagazine.com/wyouth/making-marie-antoinette-book-photos-andrew-durham-sofia-coppola-interview']]},

{k:'budapest',t:'The Grand Budapest Hotel',y:2014,by:'Wes Anderson',team:'Production design: Adam Stockhausen. Costumes: Milena Canonero.',when:'An invented country, 1932, 1968 and 1985',rooms:['nouveau','deco'],
pal:[['#e8a1ad','hotel pink'],['#a3242b','lift red'],['#5e3a72','uniform purple'],['#d9a066','caramel'],['#f3e3d3','icing']],
idea:'A memory of Europe that never quite existed, told like a box of cakes.',
real:'Between the wars, grand hotels in Central European spa towns were full of travelers. War and then communism changed that world completely.',
changed:'Zubrowka is not a real country, so the team invented everything, even its money. For the look, they studied old tinted travel photographs called photochroms at the Library of Congress.',
look:[['Rooms','The lobby was built inside an empty Art Nouveau department store in Görlitz, Germany. They made it twice: glamorous for the 1930s, then covered up with dull 1960s panels. The same space tells you what was lost.'],['Models','The hotel seen from outside is a handmade miniature in front of a painted landscape. It’s meant to look a little unreal.'],['Clothes','Purple uniforms make the staff stand out against the pink and red. You can always find Zero in a crowd.'],['Camera','Everything is centered and flat, like a stage. The shape of the picture changes for each time period, and the 1930s scenes are almost square.']],
lesson:'Invent the small things, such as labels, tickets and money. A fake world becomes real through its paper.',
task:'Invent a hotel. Design its key tag, its breakfast menu and its complaint form.',
src:[['Vice: The production designer on pastries and postcards','https://www.vice.com/en/article/the-grand-budapest-hotel-production-designer'],['The Hollywood Reporter: How an old store became the hotel','https://www.hollywoodreporter.com/news/berlin-how-wes-anderson-discovered-677336'],['The Credits: Adam Stockhausen goes handmade','https://www.motionpictures.org/the-credits/2014/03/the-grand-budapest-hotel-production-designer-adam-stockhausen/']]},

{k:'mood',t:'In the Mood for Love',y:2000,by:'Wong Kar-wai',team:'Production design, costumes and editing: William Chang. Camera: Christopher Doyle and Mark Lee Ping-bin.',when:'Hong Kong, from 1962',rooms:['deco','indochine'],
pal:[['#8e1f1c','curtain red'],['#2f4b3a','stairwell green'],['#c98d3a','lamp amber'],['#1d1a1c','night'],['#c7b7a0','wallpaper']],
idea:'Two people hold everything in, so the walls and dresses say it for them.',
real:'Many people from Shanghai had moved to Hong Kong and lived in small rented rooms, side by side. Women often wore a cheongsam to the office, at home and out.',
changed:'By 2000 the old Hong Kong had mostly gone, so most of the film was shot in Bangkok, which still looked right.',
look:[['Clothes','Su Li-zhen wears one beautiful cheongsam after another, with high collars that hold her upright. When the pattern changes, you know another day has passed.'],['Color','William Chang chose very vivid colors, to contrast with how restrained the characters are. He has named The Umbrellas of Cherbourg as an influence.'],['Rooms','Corridors, stairs and doorways are so narrow that two people must almost touch to pass.'],['Camera','We watch through doors, mirrors and curtains, like a neighbor who should not be looking. We never clearly see the husband and wife who are cheating.']],
lesson:'Put the emotion in the set, and let the actors stay quiet.',
task:'Photograph a conversation without showing either face.',
src:[['TCM: In the Mood for Love','https://www.tcm.com/articles/1281214/in-the-mood-for-love'],['CNN: Maggie Cheung’s cheongsams','https://amp.cnn.com/cnn/style/article/cheongsam-maggie-cheung-in-the-mood-for-love-remember-when'],['BFI: Wong Kar Wai on the film at 25','https://www.bfi.org.uk/sight-and-sound/interviews/wong-kar-wai-mood-love-25'],['Live Design: William Chang','https://www.livedesignonline.com/film-1']]},

{k:'papaya',t:'The Scent of Green Papaya',y:1993,by:'Trần Anh Hùng',team:'Camera: Benoît Delhomme. Production design: Alain Nègre.',when:'Sài Gòn, 1951, and about ten years later',rooms:['indochine','impressionism'],
pal:[['#6f8a4a','papaya green'],['#2e3f2a','wet leaf'],['#c9a46a','straw light'],['#7b4b2a','teak'],['#e9e1c9','rice']],
idea:'Look closely at small things: an ant, a drop of sap, the seeds inside a papaya.',
real:'The story begins in 1951, during the French war. The war is almost only heard, as sirens and planes, while a servant girl learns the work of a house.',
changed:'Not one scene was filmed in Việt Nam. The house, garden and street were all built on a soundstage outside Paris, from memory and research.',
look:[['Rooms','The house is open, with screens, shutters and courtyards. The camera glides sideways past them, so you’re always looking through something.'],['Objects','Bowls, water jars, a cricket cage. Each is treated with as much care as a face.'],['Light','Even the sunlight is artificial. It’s soft, green and humid, and it makes the set breathe.'],['Sound','Insects, frogs, water and chopping replace a lot of the dialogue.']],
lesson:'You don’t need the real place. You need the five details that make people believe in it.',
task:'List ten sounds and textures from your grandparents’ house. Choose three and design a scene with only those.',
src:[['Roger Ebert: The Scent of Green Papaya','https://www.rogerebert.com/reviews/the-scent-of-green-papaya-1994'],['Fandor: Benoît Delhomme interview','https://keyframe.fandor.com/crew-benoit-delhomme/'],['Wikipedia: The Scent of Green Papaya','https://en.wikipedia.org/wiki/The_Scent_of_Green_Papaya']]},

{k:'crimson',t:'Crimson Peak',y:2015,by:'Guillermo del Toro',team:'Costumes: Kate Hawley. Production design: Thomas E. Sanders.',when:'Buffalo and northern England, about 1900',rooms:['gothic','nouveau'],
pal:[['#d49a2a','butterfly gold'],['#14363b','moth teal'],['#7d1218','red clay'],['#1a1512','rotten wood'],['#dfe3e0','snow']],
idea:'A ghost story told in color. Gold is alive, blue-green is hungry, red is the secret.',
real:'Around 1900, new American money met old English families who had titles but no cash. Gothic novels had already made the haunted house a symbol for family secrets.',
changed:'The film pushes the period further than real life. The sleeves are bigger, the house is more rotten, and every shape has a job.',
look:[['Color','Buffalo is warm and golden, full of wealth. Allerdale Hall is cold and blue, a place of winter and hunger. Edith wears gold in both, so she glows where she doesn’t belong.'],['Clothes','Kate Hawley describes Edith as the butterfly and Lucille as the moth. Lucille’s dresses match the house, as if she grew out of its walls.'],['Rooms','The mansion was a real three-story set built in a Toronto studio. Its arches have rows of points like teeth, and red clay seeps up through the floor.'],['Hidden details','The wallpaper is made of butterfly and moth shapes, and the word fear is hidden in the pattern.']],
lesson:'Give each character a color, then break the rule at the moment that matters most.',
task:'Design a wallpaper for a character. Hide one word in it that they would never say out loud.',
src:[['The Credits: Kate Hawley talks Crimson Peak','https://www.motionpictures.org/2015/10/costume-designer-kate-hawley-talks-crimson-peak/'],['Yahoo: Mixing frills and chills','https://www.yahoo.com/entertainment/crimson-peak-costume-designer-mixes-frills-chills-victorian-170003778.html'],['AJC: Home is where the horror is','https://www.ajc.com/entertainment/movies/for-guillermo-del-toro-home-where-the-horror-crimson-peak/kh4LTJ6jqdwJQcrwQsJZYN'],['FIDM Museum: Crimson Peak','https://asufidmmuseum.asu.edu/learn/articles/crimson-peak-part-one']]}
];

/* client | what to make | how it should feel | the odd rule | room */
const BRIEFS=`A perfume called After Rain|a poster|quiet, damp, hopeful|You can't show a bottle|impressionism
A night market in Đà Lạt|a festival poster|foggy and warm|Only one light source|baroque
A shop that repairs broken plates|a logo and a shopping bag|gentle, proud of its cracks|It must look broken|nguyen
A hotel for people who can't sleep|a room key and a welcome card|calm, slightly strange|No beds and no moons|surrealism
A Tết card for people living abroad|a folded card|homesick but funny|An animal has to be the hero|dongho
A tea brand run by three sisters|a box set of three|like a family argument|The boxes only make sense together|rococo
A library's midnight opening|a poster|secret and exciting|No books|gothic
A new metro line|a map and one poster|fast and friendly|Only circles and straight lines|bauhaus
A jazz bar with 20 seats|a menu|late, golden, a bit dangerous|It has to fold|deco
A museum of lost umbrellas|a ticket|silly but serious|Draw rain without drops|ukiyoe
A vegan butcher|a storefront sign|cheeky and bold|Use the colors of real meat|pop
A magazine about being bored|a first cover|slow, dry, clever|Leave 80% of it empty|swiss
A toy shop for adults|a window display|loud and joyful|Nothing may match|memphis
A silent disco in a temple garden|a flyer|electric but respectful|Only two colors|psychedelic
A silk scarf for a graduate|a square scarf|proud, a little scared|Hide a map in the border|indochine
A bakery that opens at 4 a.m.|a paper bag|sleepy, warm, flour everywhere|No pictures of bread|baroque
A garden wedding for two gardeners|an invitation|overgrown and tender|The text must grow|nouveau
A chess club for teenagers|a team jersey|sharp and cool|No chess pieces|bauhaus
A cat café that failed health inspection|an apology poster|guilty but adorable|No cats|rococo
A radio station for truck drivers|a sticker|lonely and warm|It must work at 5 cm wide|swiss
A candle that smells like your grandmother's kitchen|a label|soft, brown, full of memory|Describe it without the word grandmother|indochine
An opera about a phone breakup|a poster|huge feelings, tiny screen|The phone is the only light|baroque
A swimming pool built in 1935|an anniversary poster|glamorous, cold water|Perfect symmetry, broken once|deco
A bookshop for ghosts|a bookmark|polite and chilly|It must be nearly invisible|gothic
A soda from the future as imagined in 1965|a can|fizzy and wrong|Use a font that is hard to read|psychedelic
A kite festival in Huế|a banner|high, bright, ceremonial|Build it from pieces|nguyen
A sunscreen for painters|a tube and a box|messy sunlight|Only brush marks|impressionism
A bank for children|a savings book|trustworthy and playful|Three shapes only|bauhaus
A ramen shop with one stool|a street sign|small, steamy, proud|Crop the subject hard|ukiyoe
A clock that is always late|a product poster|charming, unreliable|The numbers are in the wrong order|surrealism
A hair salon in a former church|a price list|holy and vain|Every haircut gets a halo|nouveau
A supermarket's own-brand noodles|packaging|cheap and iconic|Repeat one image at least six times|pop
A rent strike|a street poster|angry, united, clear|One color plus black|swiss
A furniture shop that only sells one chair|a catalog cover|absurdly confident|The chair needs a personality|memphis
A lullaby app|an app icon and a start screen|dark, slow, safe|No stars|indochine
A mask for a masquerade|a wearable mask|flirty and hiding something|One half is unfinished|rococo
A school for lighthouse keepers|a crest|brave, wet, alone|The light is off|gothic
A lucky charm for exams|a small print|sincere and a bit silly|Five natural colors|dongho
A luxury train through Việt Nam|a luggage label|slow and rich|Show speed in a slow way|deco
A theater in an elevator|a poster|cramped, vertical, funny|It must be five times taller than wide|bauhaus
A honey from city rooftops|a jar label|sweet and concrete|Mix a plant with a building|nouveau
A perfume for liars|a bottle|smooth, beautiful, off|Something has to be false on second look|surrealism
A noodle cart's 40th birthday|a tablecloth pattern|crowded, proud, loud|Every element is something it sells|dongho
A museum guard's memoir|a book cover|patient and observant|The hero is seen from behind|gothic
A cold drink for a heat wave|a billboard|instant relief|No blue|pop
A royal dessert box|a gift box|formal, glittering, generous|Rank the sweets by color|nguyen
A dating app for shy people|three screens|gentle, no pressure|No faces and no hearts|impressionism
A new national holiday for naps|a poster|official and lazy|It must look like a government notice|swiss
A record shop closing sale|a window sticker|loud goodbye|Letters fill the whole shape|psychedelic
A pair of glasses for reading the sky|an instruction leaflet|scientific and dreamy|Explain it in four pictures|ukiyoe
A dance school in a garage|a poster|oily, elegant|One diagonal carries everything|baroque
A stationery set for secrets|a notebook, an envelope, a stamp|private and pretty|There's a hidden message|rococo
A playground in a gray city|a sign and one toy|rude to the buildings|Use three patterns|memphis
A wine nobody has heard of|a label|quiet confidence|No grapes, no castle, no gold|neoclassical
A statue that got tired|a museum poster|noble, human, funny|Only white and one color|neoclassical
A law firm that hates suits|a business card|serious and relaxed|One typeface, one size|neoclassical
A fan club for clouds|a membership card|light, nerdy|It must be a grid|impressionism
A garden of forgotten statues|a map|overgrown calm|Leave something out on purpose|neoclassical
A documentary about rice|a film poster|patient, golden, huge|The person must be tiny|indochine
A portrait studio for pets|a sample portrait|as serious as a king|Every object is a clue|renaissance
A friendship contract|a certificate|solemn and sweet|Build it as a triangle|renaissance
A restaurant with one long table|a menu cover|generous, crowded|Everything points to one dish|renaissance
A map of your childhood street|a map|small and epic|Use perspective wrongly|renaissance
A trial of a famous painting|a courtroom drama poster|tense, witty|The painting is a character|renaissance
A sports day for grandparents|a medal and a poster|strong, slow, golden|No ages and no gray hair|deco
A haunted karaoke room|a neon sign|funny, then not|One letter doesn't work|gothic
A flower shop that only delivers apologies|a card and wrapping|honest, awkward|The flower isn't shown|nouveau
A dictionary for a language of two people|a cover|intimate and precise|Only shapes, no letters|bauhaus
A weather forecast for moods|a set of six icons|clear and kind|No faces|ukiyoe
A fashion show in a fish market|an invitation|silver, cold, chic|It must feel wet|surrealism
A cinema that shows only endings|a season poster|bittersweet|Read it from bottom to top|swiss
A new flag for your family|a flag|proud and private|A child must be able to draw it|bauhaus
A birthday cake for a villain|a cake design|gorgeous and threatening|Use the sweetest palette you can|rococo
A travel guide to the inside of a fridge|a cover|adventurous, cold|Make it look like a real country|pop
A costume for the wind|a costume sketch|restless, light|No wings|nouveau
A protest by houseplants|three placards|small but furious|Plants can't write, so use pictures|dongho
A bridge between two rival villages|a ceremonial plaque|careful peace|Both sides must look equal|nguyen
A sleep mask for astronauts|a package|weightless, dark|Nothing touches the edge|surrealism
A cooking show on a sinking ship|a title card|cheerful panic|The horizon isn't level|psychedelic
A shelf that remembers what you put on it|a product page|warm technology|Give it a face without drawing one|memphis
A coat made for goodbyes|a fashion photo plan|long, heavy, cinematic|Shoot it from behind|gothic
A coffee sold only at bus stops|a cup|quick kindness|The cup changes when it's empty|swiss
A festival of small sounds|a poster|very quiet, very exact|The type gets smaller as you read|bauhaus
A fortune teller who is always right|a street sign|unsettling, polite|One eye, used once|psychedelic`.split('\n').map((l,i)=>{const[c,m,f,r,k]=l.split('|');return{id:'b'+i,c,m,f,r,k}});

/* invented artists: name | sound | album | the story | how it should feel | room */
const ALBUMS=`Linh & the Low Tide|slow guitar pop|Salt Hours|Ten songs written during one night on a fishing boat|lonely, silver, half asleep|ukiyoe
Mister Velvet|disco|Second Dinner|A divorce, told entirely through parties|glamorous and tired|deco
Gà Trống|punk with folk drums|Wake the Village|Angry songs using old village rhythms|loud, funny, hand-printed|dongho
Odile Marsh|piano and strings|The House Is Breathing|She moved into her grandmother's empty home|cold rooms, warm hands|gothic
SUGARCOURT|hyperpop|Let Them Stream|Being famous at 19 and hating it|sweet until it hurts|rococo
The Night Clerks|jazz|Checkout Was at Noon|Stories from a hotel front desk|amber light, secrets|deco
An Nhiên|ambient|Mother-of-Pearl|Field recordings from Huế, slowed down|glittering and still|nguyen
Fern Machine|electronic|Photosynthesis for Beginners|Songs made with data from plants|green, precise, alive|nouveau
Bruno Tack|minimal techno|Eight Rectangles|Every track uses only eight sounds|strict and hypnotic|bauhaus
Marigold Exit|psychedelic rock|The Sun Has a Sister|A road trip that may not have happened|hot, melting, joyful|psychedelic
Hana Quill|folk|Letters I Corrected|Old love letters with the mistakes fixed|tender, crossed out|impressionism
Plastic Uncle|new wave|Good Morning, Appliances|A love album for household objects|bright, weird, clean|memphis
Thu Vọng|lacquer-dark trip hop|Gold Under Black|Family stories nobody tells at dinner|deep, slow, glowing|indochine
Saint Lorry|gospel and hip hop|Loading Bay Hymns|Night shifts and faith|heavy light, real faces|baroque
Null & Void Family|art rock|Everyone's Head Is a Room|Each song is a different dream|calm and impossible|surrealism
KIOSK|city pop|Exact Change|One day in the life of a corner shop|sunny, cheap, iconic|pop
Ada Lindqvist|solo violin|Without Ornament|She recorded alone, in one take|bare and brave|swiss
Paper Emperor|orchestral pop|Marble Boys|Growing up too well behaved|pale, elegant, cracking|neoclassical
Seven Cousins|choir and beats|Table for Thirty|A huge family reunion in twelve songs|crowded, golden, arguing|renaissance
Mưa Rào|bedroom pop|Wet Socks|A first love during rainy season in Sài Gòn|blue-gray, silly, sweet|impressionism
DEAR INSPECTOR|noir rap|Case Closed, Window Open|A detective who falls for the suspect|shadows and one red thing|baroque
Orbit Laundry|space funk|Spin Cycle|Two astronauts run a laundromat|round, shiny, playful|psychedelic
The Quiet Parade|marching band and synths|Small Flags|Celebrating things nobody celebrates|proud and shy|memphis
Moth Season|goth pop|Come to the Lamp|Loving people who are bad for you|velvet, dust, danger|gothic`.split('\n').map((l,i)=>{const[a,s,t,st,f,k]=l.split('|');return{id:'a'+i,a,s,t,st,f,k}});

/* one of these can be added to any album redesign */
const TWISTS=['It came out in 1925.','You may not show the artist.','Only two colors.','It has to work at the size of a stamp.','Make it from paper, by hand.','The title is the picture.','It’s sold in a food package.','A child made it.','Use one object and nothing else.','It must look good upside down.','It’s for a listener who can’t see, so make it for touch.','Swap the genre: make the sad album look happy.','Every single’s cover joins into one picture.','It came from Huế, 1830.','The cover shows the moment after the last song.','No text at all.','It has to look stolen from a museum.','Design only the back cover.'];
