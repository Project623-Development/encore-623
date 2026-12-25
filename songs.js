/* Song title/artist references only; no music, lyrics or protected media. 
   Decade refers to the listed artist's widely known recording era. */
const catalogGroups = {
"1900s–1940s":`George M. Cohan|Give My Regards to Broadway
George M. Cohan|You're a Grand Old Flag
Al Jolson|Swanee
Al Jolson|My Mammy
Bessie Smith|Downhearted Blues
Bessie Smith|Nobody Knows You When You're Down and Out
Louis Armstrong|West End Blues
Louis Armstrong|When the Saints Go Marching In
Cab Calloway|Minnie the Moocher
Bing Crosby|White Christmas
Bing Crosby|Swinging on a Star
Judy Garland|Over the Rainbow
Judy Garland|The Trolley Song
Fred Astaire|Cheek to Cheek
Fred Astaire|The Way You Look Tonight
Billie Holiday|God Bless the Child
Billie Holiday|Lover Man
Glenn Miller|Moonlight Serenade
The Andrews Sisters|Boogie Woogie Bugle Boy
Nat King Cole|Nature Boy
Nat King Cole|The Christmas Song
Doris Day|Sentimental Journey`,
"1950s":`Elvis Presley|Hound Dog
Elvis Presley|Love Me Tender
Elvis Presley|Don't Be Cruel
Elvis Presley|Jailhouse Rock
Chuck Berry|Johnny B. Goode
Chuck Berry|Roll Over Beethoven
Little Richard|Tutti Frutti
Little Richard|Long Tall Sally
Buddy Holly|Peggy Sue
Buddy Holly|That'll Be the Day
Ritchie Valens|La Bamba
The Everly Brothers|Bye Bye Love
The Everly Brothers|All I Have to Do Is Dream
The Platters|Only You
The Platters|The Great Pretender
The Platters|Smoke Gets in Your Eyes
Patti Page|Tennessee Waltz
Doris Day|Que Sera, Sera
Frank Sinatra|Come Fly with Me
Dean Martin|That's Amore
Nat King Cole|Unforgettable
Perry Como|Catch a Falling Star
Sam Cooke|You Send Me
Connie Francis|Who's Sorry Now?
Fats Domino|Blueberry Hill`,
"1960s":`The Beatles|Hey Jude
The Beatles|Yesterday
The Beatles|All You Need Is Love
The Beatles|Twist and Shout
The Beatles|Help!
The Rolling Stones|Satisfaction
The Rolling Stones|Paint It Black
The Beach Boys|Good Vibrations
The Beach Boys|Wouldn't It Be Nice
Aretha Franklin|Respect
Aretha Franklin|Chain of Fools
Aretha Franklin|Think
Ben E. King|Stand by Me
The Temptations|My Girl
The Supremes|Stop! In the Name of Love
The Supremes|You Can't Hurry Love
The Jackson 5|I Want You Back
Marvin Gaye|I Heard It Through the Grapevine
Otis Redding|(Sittin' On) The Dock of the Bay
Etta James|At Last
The Righteous Brothers|Unchained Melody
Neil Diamond|Sweet Caroline
Frank Sinatra|My Way
Louis Armstrong|What a Wonderful World
Sonny & Cher|I Got You Babe
Simon & Garfunkel|The Sound of Silence
The Monkees|I'm a Believer
Tom Jones|It's Not Unusual
Patsy Cline|Crazy
Roy Orbison|Oh, Pretty Woman
The Mamas & the Papas|California Dreamin'`,
"1970s":`Queen|Bohemian Rhapsody
The Beatles|Let It Be
Queen|We Will Rock You
Queen|We Are the Champions
ABBA|Dancing Queen
ABBA|Mamma Mia
ABBA|Take a Chance on Me
ABBA|Waterloo
Bee Gees|Stayin' Alive
Bee Gees|How Deep Is Your Love
Elton John|Your Song
Elton John|Rocket Man
Elton John|Tiny Dancer
Billy Joel|Piano Man
Billy Joel|Just the Way You Are
Eagles|Hotel California
Eagles|Take It Easy
Fleetwood Mac|Dreams
Fleetwood Mac|Go Your Own Way
Gloria Gaynor|I Will Survive
Donna Summer|Last Dance
Earth, Wind & Fire|September
Stevie Wonder|Superstition
Stevie Wonder|Isn't She Lovely
Al Green|Let's Stay Together
Roberta Flack|Killing Me Softly with His Song
Carpenters|(They Long to Be) Close to You
Carpenters|Top of the World
Dolly Parton|Jolene
Dolly Parton|I Will Always Love You
John Denver|Take Me Home, Country Roads
John Denver|Annie's Song
Olivia Newton-John & John Travolta|You're the One That I Want
Kenny Rogers|The Gambler
The Village People|Y.M.C.A.
Thelma Houston|Don't Leave Me This Way
Aerosmith|Dream On
David Bowie|Heroes`,
"1980s":`Michael Jackson|Billie Jean
Michael Jackson|Beat It
Michael Jackson|Thriller
Michael Jackson|Man in the Mirror
Whitney Houston|I Wanna Dance with Somebody
Whitney Houston|Greatest Love of All
Whitney Houston|How Will I Know
Madonna|Like a Prayer
Madonna|Material Girl
Madonna|Like a Virgin
Prince|Purple Rain
Prince|When Doves Cry
Cyndi Lauper|Girls Just Want to Have Fun
Cyndi Lauper|Time After Time
Bon Jovi|Livin' on a Prayer
Bon Jovi|You Give Love a Bad Name
Journey|Don't Stop Believin'
Journey|Open Arms
Toto|Africa
A-ha|Take On Me
Rick Astley|Never Gonna Give You Up
Tina Turner|What's Love Got to Do with It
George Michael|Faith
Wham!|Careless Whisper
Wham!|Wake Me Up Before You Go-Go
Phil Collins|Against All Odds
Phil Collins|In the Air Tonight
Bryan Adams|Summer of '69
Bruce Springsteen|Dancing in the Dark
Queen|Another One Bites the Dust
Queen|I Want to Break Free
Kenny Loggins|Footloose
Bonnie Tyler|Total Eclipse of the Heart
Foreigner|I Want to Know What Love Is
Pat Benatar|Hit Me With Your Best Shot
Lionel Richie|Hello
Lionel Richie|All Night Long
Diana Ross|I'm Coming Out
The Police|Every Breath You Take
Survivor|Eye of the Tiger
Duran Duran|Hungry Like the Wolf`,
"1990s":`Whitney Houston|I Will Always Love You
Faith Hill|Breathe
Whitney Houston|I Have Nothing
Celine Dion|My Heart Will Go On
Celine Dion|Because You Loved Me
Celine Dion|It's All Coming Back to Me Now
Mariah Carey|Hero
Mariah Carey|Vision of Love
Mariah Carey|Always Be My Baby
Mariah Carey|All I Want for Christmas Is You
Backstreet Boys|I Want It That Way
Backstreet Boys|Everybody (Backstreet's Back)
NSYNC|Tearin' Up My Heart
Spice Girls|Wannabe
Spice Girls|Say You'll Be There
Britney Spears|...Baby One More Time
Christina Aguilera|Genie in a Bottle
TLC|Waterfalls
TLC|No Scrubs
Destiny's Child|Bills, Bills, Bills
Oasis|Wonderwall
Oasis|Don't Look Back in Anger
Nirvana|Smells Like Teen Spirit
Radiohead|Creep
Green Day|Good Riddance (Time of Your Life)
Goo Goo Dolls|Iris
Aerosmith|I Don't Want to Miss a Thing
Bryan Adams|(Everything I Do) I Do It for You
Shania Twain|Man! I Feel Like a Woman!
Shania Twain|You're Still the One
Garth Brooks|Friends in Low Places
LeAnn Rimes|How Do I Live
Boyz II Men|End of the Road
Boyz II Men|I'll Make Love to You
Seal|Kiss from a Rose
Hanson|MMMBop
Ricky Martin|Livin' la Vida Loca
Los del Río|Macarena
Alanis Morissette|Ironic
Sarah McLachlan|Angel
The Cranberries|Zombie
The Cranberries|Linger
4 Non Blondes|What's Up?`,
"2000s":`Taylor Swift|Tim McGraw
Taylor Swift|Teardrops on My Guitar
Taylor Swift|Our Song
Taylor Swift|Picture to Burn
Taylor Swift|Should've Said No
Taylor Swift|Love Story
Taylor Swift|You Belong with Me
Taylor Swift|Fearless
Taylor Swift|White Horse
Taylor Swift|Fifteen
Taylor Swift|The Best Day
Beyoncé|Halo
Beyoncé|Single Ladies (Put a Ring on It)
Beyoncé feat. Jay-Z|Crazy in Love
Alicia Keys|If I Ain't Got You
Alicia Keys|Fallin'
Rihanna|Umbrella
Rihanna|Don't Stop the Music
Lady Gaga|Poker Face
Lady Gaga|Bad Romance
Lady Gaga|Just Dance
Kelly Clarkson|Since U Been Gone
Kelly Clarkson|Because of You
Pink|So What
Pink|Who Knew
Katy Perry|Hot N Cold
Katy Perry|I Kissed a Girl
Britney Spears|Toxic
Christina Aguilera|Beautiful
Christina Aguilera|Fighter
Avril Lavigne|Complicated
Avril Lavigne|Sk8er Boi
Coldplay|Fix You
Coldplay|Viva la Vida
Maroon 5|This Love
Maroon 5|She Will Be Loved
The Killers|Mr. Brightside
The Killers|Somebody Told Me
Linkin Park|In the End
Linkin Park|Numb
Evanescence|Bring Me to Life
Evanescence|My Immortal
Snow Patrol|Chasing Cars
James Blunt|You're Beautiful
Daniel Powter|Bad Day
Jason Mraz|I'm Yours
Plain White T's|Hey There Delilah
Gnarls Barkley|Crazy
OutKast|Hey Ya!
Adele|Chasing Pavements
Miley Cyrus|The Climb
High School Musical Cast|Breaking Free
Carrie Underwood|Before He Cheats
Rascal Flatts|Bless the Broken Road`,
"2010s":`Taylor Swift|Mine
Taylor Swift|Back to December
Taylor Swift|Mean
Taylor Swift|Enchanted
Taylor Swift|Sparks Fly
Taylor Swift|Long Live
Taylor Swift|Ours
Taylor Swift|Red
Taylor Swift|Begin Again
Taylor Swift|I Knew You Were Trouble
Taylor Swift|We Are Never Ever Getting Back Together
Taylor Swift|22
Taylor Swift|All Too Well
Taylor Swift|Everything Has Changed
Taylor Swift|Shake It Off
Taylor Swift|Blank Space
Taylor Swift|Style
Taylor Swift|Out of the Woods
Taylor Swift|Wildest Dreams
Taylor Swift|Bad Blood
Taylor Swift|Clean
Taylor Swift|Welcome to New York
Taylor Swift|New Romantics
Taylor Swift|Look What You Made Me Do
Taylor Swift|...Ready for It?
Taylor Swift|Delicate
Taylor Swift|Gorgeous
Taylor Swift|Getaway Car
Taylor Swift|Call It What You Want
Taylor Swift|Don't Blame Me
Taylor Swift|Lover
Taylor Swift|Cruel Summer
Taylor Swift|You Need to Calm Down
Taylor Swift|ME!
Taylor Swift|The Archer
Taylor Swift|Cornelia Street
Taylor Swift|Paper Rings
Taylor Swift|Daylight
Taylor Swift|The Man
Adele|Rolling in the Deep
Adele|Someone Like You
Adele|Hello
Adele|Set Fire to the Rain
Bruno Mars|Just the Way You Are
Bruno Mars|Grenade
Bruno Mars|When I Was Your Man
Bruno Mars|Locked Out of Heaven
Bruno Mars|That's What I Like
Mark Ronson feat. Bruno Mars|Uptown Funk
Ed Sheeran|Thinking Out Loud
Ed Sheeran|Perfect
Ed Sheeran|Shape of You
Ed Sheeran|Photograph
Katy Perry|Firework
Katy Perry|Roar
Katy Perry|Teenage Dream
Lady Gaga|Born This Way
Lady Gaga & Bradley Cooper|Shallow
Sia|Chandelier
Sia|Cheap Thrills
Demi Lovato|Skyscraper
Demi Lovato|Heart Attack
Idina Menzel|Let It Go
Ariana Grande|Problem
Ariana Grande|No Tears Left to Cry
Ariana Grande|Thank U, Next
Billie Eilish|Bad Guy
Billie Eilish|Ocean Eyes
Shawn Mendes|Stitches
Shawn Mendes|Treat You Better
Camila Cabello|Havana
Justin Bieber|Love Yourself
Justin Bieber|Sorry
One Direction|What Makes You Beautiful
One Direction|Story of My Life
Harry Styles|Sign of the Times
Imagine Dragons|Radioactive
Imagine Dragons|Believer
The Weeknd|Can't Feel My Face
The Weeknd|Starboy
Sam Smith|Stay With Me
Sam Smith|I'm Not the Only One
John Legend|All of Me
Lewis Capaldi|Someone You Loved
Hozier|Take Me to Church
Lorde|Royals
Miley Cyrus|Wrecking Ball
Miley Cyrus|Malibu
Rachel Platten|Fight Song
Pharrell Williams|Happy
Meghan Trainor|All About That Bass
BTS|Boy With Luv
Luis Fonsi & Daddy Yankee|Despacito
Shakira|Waka Waka (This Time for Africa)
Dan + Shay|Speechless
Chris Stapleton|Tennessee Whiskey
Kacey Musgraves|Rainbow`,
"2020s":`Taylor Swift|Cardigan
Taylor Swift|Exile
Taylor Swift|August
Taylor Swift|Betty
Taylor Swift|The 1
Taylor Swift|My Tears Ricochet
Taylor Swift|Invisible String
Taylor Swift|Mirrorball
Taylor Swift|Willow
Taylor Swift|Champagne Problems
Taylor Swift|Gold Rush
Taylor Swift|Evermore
Taylor Swift|Tolerate It
Taylor Swift|Anti-Hero
Taylor Swift|Lavender Haze
Taylor Swift|Bejeweled
Taylor Swift|Midnight Rain
Taylor Swift|Maroon
Taylor Swift|Karma
Taylor Swift|You're on Your Own, Kid
Taylor Swift|Mastermind
Taylor Swift|All Too Well (10 Minute Version)
Taylor Swift|Is It Over Now?
Taylor Swift|Hits Different
Taylor Swift|Fortnight
Taylor Swift|I Can Do It With a Broken Heart
Taylor Swift|Down Bad
Taylor Swift|The Tortured Poets Department
Taylor Swift|Who's Afraid of Little Old Me?
Taylor Swift|So Long, London
Taylor Swift|But Daddy I Love Him
Taylor Swift|The Smallest Man Who Ever Lived
Taylor Swift|So High School
Taylor Swift|The Black Dog
Olivia Rodrigo|Drivers License
Olivia Rodrigo|Good 4 U
Olivia Rodrigo|Vampire
Olivia Rodrigo|Deja Vu
Olivia Rodrigo|Traitor
Sabrina Carpenter|Espresso
Sabrina Carpenter|Please Please Please
Sabrina Carpenter|Taste
Chappell Roan|Good Luck, Babe!
Chappell Roan|Pink Pony Club
Chappell Roan|HOT TO GO!
Billie Eilish|Happier Than Ever
Billie Eilish|What Was I Made For?
Billie Eilish|Birds of a Feather
Miley Cyrus|Flowers
Dua Lipa|Levitating
Dua Lipa|Dance the Night
Harry Styles|As It Was
Harry Styles|Watermelon Sugar
The Weeknd|Save Your Tears
Adele|Easy on Me
Ariana Grande|We Can't Be Friends (Wait for Your Love)
Doja Cat|Say So
Doja Cat|Paint the Town Red
SZA|Kill Bill
SZA|Snooze
BTS|Dynamite
BTS|Butter
Jung Kook feat. Latto|Seven
BLACKPINK|Pink Venom
Teddy Swims|Lose Control
Benson Boone|Beautiful Things
Stephen Sanchez|Until I Found You
Måneskin|Beggin'
Lady Gaga & Bruno Mars|Die With a Smile
Hozier|Too Sweet
Shaboozey|A Bar Song (Tipsy)
Luke Combs|Fast Car
Lainey Wilson|Heart Like a Truck
Morgan Wallen|Last Night
Jelly Roll|Need a Favor`,
"Filipino favorites":`Freddie Aguilar|Anak
Asin|Masdan Mo ang Kapaligiran
APO Hiking Society|Panalangin
APO Hiking Society|When I Met You
Rey Valera|Kahit Maputi Na ang Buhok Ko
Rey Valera|Pangako Sa 'Yo
Regine Velasquez|Araw Gabi
Regine Velasquez|Pangarap Ko Ang Ibigin Ka
Gary Valenciano|Sana Maulit Muli
Gary Valenciano|Take Me Out of the Dark
Martin Nievera|Be My Lady
Martin Nievera|You Are My Song
Lea Salonga|Bakit Labis Kitang Mahal
Lea Salonga|On My Own
Sharon Cuneta|Bituing Walang Ningning
Sharon Cuneta|Mr. DJ
Jaya|Dahil Tanging Ikaw
Lani Misalucha|Bukas Na Lang Kita Mamahalin
Rico J. Puno|Macho Gwapito
Ogie Alcasid|Bakit Ngayon Ka Lang
Ogie Alcasid|Nandito Ako
Eraserheads|Ang Huling El Bimbo
Eraserheads|Pare Ko
Eraserheads|With a Smile
Parokya ni Edgar|Harana
Parokya ni Edgar|Your Song (My One and Only You)
Rivermaya|214
Rivermaya|Kisapmata
Bamboo|Hallelujah
Hale|The Day You Said Goodnight
Sponge Cola|Jeepney
Kamikazee|Narda
Yeng Constantino|Hawak Kamay
Yeng Constantino|Ikaw
Sarah Geronimo|Tala
Sarah Geronimo|Forever's Not Enough
KZ Tandingan|Mahal Ko o Mahal Ako
Moira Dela Torre|Tagpuan
Moira Dela Torre|Malaya
Ben&Ben|Leaves
Ben&Ben|Kathang Isip
December Avenue|Kung 'Di Rin Lang Ikaw
Juan Karlos|Buwan
Arthur Nery|Pagsamo
Zack Tabudlo|Binibini
SB19|MAPA
SB19|GENTO
BINI|Pantropiko
BINI|Salamin, Salamin
Lola Amour|Raining in Manila`
};
const songCatalog=Object.entries(catalogGroups).flatMap(([era,records])=>records.split('\n').map(row=>{const [artist,title]=row.split('|');return {artist,title,era,id:artist+' — '+title}}));
