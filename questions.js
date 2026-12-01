'use strict';
// Each entry: category, level, question, four choices, zero-based correct answer, explanation.
const questions = [];
function add(category, level, prompt, choices, answer, explanation) {
  questions.push({ id: questions.length + 1, category, level, prompt, choices, answer, explanation });
}
const G = 'Grammar', V = 'Vocabulary', I = 'Idioms', R = 'Reading';
// GRAMMAR — EASY
add(G,'Easy','Choose the correct sentence.', ['She don’t like coffee.','She doesn’t like coffee.','She doesn’t likes coffee.','She not like coffee.'],1,'After does not / doesn’t, use the base verb: like.');
add(G,'Easy','My brother _____ to school by bus.', ['go','goes','going','gone'],1,'A third-person singular subject takes goes in the present simple.');
add(G,'Easy','We _____ watching a movie right now.', ['is','am','are','be'],2,'We takes are in the present continuous.');
add(G,'Easy','There _____ three apples on the table.', ['is','are','was','be'],1,'Use there are for plural nouns.');
add(G,'Easy','Which word is the past tense of “buy”?', ['buyed','bought','buying','buys'],1,'Buy is irregular: buy, bought, bought.');
add(G,'Easy','I _____ a new book yesterday.', ['read','reads','reading','am read'],0,'Read is spelled the same in present and past, but pronounced differently.');
add(G,'Easy','Choose the correct article: “She has _____ umbrella.”', ['a','an','the a','no article'],1,'Umbrella begins with a vowel sound, so use an.');
add(G,'Easy','They _____ play football on Sundays.', ['does','do','is','has'],1,'With they, use do for present-simple questions and emphasis.');
add(G,'Easy','This is _____ bag.', ['me','mine','my','I'],2,'My is a possessive determiner before a noun.');
add(G,'Easy','The cat is _____ the chair.', ['under','because','slowly','happy'],0,'Under is a preposition of place.');
add(G,'Easy','I have _____ orange and two bananas.', ['a','an','many','some an'],1,'Use an before a vowel sound.');
add(G,'Easy','Choose the correct question.', ['Where you live?','Where do you live?','Where does you live?','Where living you?'],1,'Present-simple questions with you use do.');
add(G,'Easy','She is taller _____ her sister.', ['then','than','that','to'],1,'Comparatives use than.');
add(G,'Easy','We _____ at home last night.', ['was','were','are','be'],1,'We takes were in the past simple.');
add(G,'Easy','How _____ water do you drink?', ['many','much','few','any of'],1,'Water is uncountable, so use much.');
// GRAMMAR — MEDIUM
add(G,'Medium','If I _____ enough time, I will call you.', ['will have','had','have','having'],2,'The first conditional uses if + present simple, will + verb.');
add(G,'Medium','By the time we arrived, the concert _____.', ['starts','has started','had started','start'],2,'The past perfect describes an earlier past action.');
add(G,'Medium','This report _____ by Friday.', ['must finish','must be finished','must finishing','must finished'],1,'Modal passive: must + be + past participle.');
add(G,'Medium','I have lived here _____ 2021.', ['for','since','during','from'],1,'Since introduces a starting point in time.');
add(G,'Medium','She suggested _____ the museum.', ['visit','to visit','visiting','visited'],2,'Suggest is commonly followed by a gerund.');
add(G,'Medium','Neither my friends nor my brother _____ available.', ['are','is','were','be'],1,'With neither...nor, the verb agrees with the closer subject.');
add(G,'Medium','I wish I _____ more free time.', ['have','will have','had','having'],2,'Use a past form for an unreal present wish.');
add(G,'Medium','The woman _____ car was stolen called the police.', ['who','whose','which','whom'],1,'Whose shows possession in a relative clause.');
add(G,'Medium','He is used to _____ early.', ['wake','wakes','waking','woke'],2,'Be used to is followed by a noun or -ing form.');
add(G,'Medium','You _____ smoke in this building; it is forbidden.', ['must not','need not','might','could'],0,'Must not expresses prohibition.');
add(G,'Medium','If it rains, the match _____ postponed.', ['is','was','will be','has'],2,'The first conditional predicts a future result.');
add(G,'Medium','There are _____ students today than yesterday.', ['less','little','fewer','much'],2,'Use fewer with countable plural nouns.');
add(G,'Medium','I would rather _____ at home tonight.', ['stay','to stay','staying','stayed'],0,'Would rather takes the base form of the verb.');
add(G,'Medium','This is the student _____ won the competition.', ['which','whose','who','where'],2,'Who refers to people as the subject of a clause.');
add(G,'Medium','She asked me where I _____.', ['live','am living','lived','will live'],2,'Reported questions usually shift present to past after a past reporting verb.');
// GRAMMAR — HARD
add(G,'Hard','Hardly _____ the station when the train departed.', ['we reached','had we reached','we had reached','did we reached'],1,'After hardly at the beginning, invert had and subject.');
add(G,'Hard','Were I _____ the offer, I would relocate.', ['accept','to accept','accepted','accepting'],1,'Formal inverted conditionals use were + subject + to-infinitive.');
add(G,'Hard','Not only _____ late, but he also forgot the tickets.', ['he arrived','arrived he','did he arrive','he did arrive'],2,'Negative adverbials at the start trigger subject–auxiliary inversion.');
add(G,'Hard','The committee insisted that he _____ present.', ['is','was','be','will be'],2,'The mandative subjunctive uses the base form be.');
add(G,'Hard','By next June, she _____ here for ten years.', ['works','will have worked','had worked','has working'],1,'Future perfect marks completion by a future reference point.');
add(G,'Hard','No sooner _____ than the lights went out.', ['we had sat down','had we sat down','did we sat down','we sat'],1,'No sooner at the start requires inversion with had.');
add(G,'Hard','If he had listened, he _____ the error now.', ['would avoid','would have avoided','would be avoiding','will avoid'],2,'A mixed conditional connects an unreal past cause with a present result.');
add(G,'Hard','Little _____ what awaited them.', ['they knew','did they know','they did know','had they knowing'],1,'Fronted negative little triggers auxiliary inversion.');
add(G,'Hard','The more she practises, _____ she becomes.', ['the confident','more confident','the more confident','most confident'],2,'Parallel comparatives use the more..., the more....');
add(G,'Hard','He denied _____ informed of the decision.', ['to have been','having been','have been','being have'],1,'Deny takes a gerund; having been emphasizes earlier passive action.');
add(G,'Hard','I would sooner you _____ anything about it.', ['do not say','did not say','will not say','not saying'],1,'Would sooner + person uses past simple for preference about the present.');
add(G,'Hard','So complex _____ that few understood it.', ['the problem was','was the problem','did the problem','problem be'],1,'Fronted so + adjective triggers inversion with be.');
add(G,'Hard','Had they been warned, they _____ another route.', ['take','will take','would have taken','had taken'],2,'Inverted third conditional: had + subject + past participle.');
add(G,'Hard','It is essential that every applicant _____ a form.', ['submits','submit','submitted','will submit'],1,'After essential that, formal English can use the subjunctive base form.');
add(G,'Hard','She spoke as though she _____ the answer all along.', ['knows','has known','had known','will know'],2,'Had known conveys an unreal earlier knowledge in this context.');
// VOCABULARY — EASY
add(V,'Easy','What is a synonym of “happy”?', ['sad','joyful','angry','tired'],1,'Joyful means happy.');
add(V,'Easy','Which word is the opposite of “expensive”?', ['cheap','valuable','costly','rare'],0,'Cheap means not expensive.');
add(V,'Easy','Where can you borrow books?', ['bakery','library','hospital','stadium'],1,'A library lends books to readers.');
add(V,'Easy','What does “enormous” mean?', ['very tiny','very large','very noisy','very slow'],1,'Enormous means extremely large.');
add(V,'Easy','Which item tells the time?', ['wallet','clock','pillow','plate'],1,'A clock shows the time.');
add(V,'Easy','What is the opposite of “early”?', ['fast','late','bright','near'],1,'Late is the opposite of early.');
add(V,'Easy','Which word describes cold weather?', ['freezing','delicious','crowded','gentle'],0,'Freezing describes extremely cold conditions.');
add(V,'Easy','A “chef” works mainly in a _____.', ['kitchen','garage','library','bank'],0,'A chef prepares food in a kitchen.');
add(V,'Easy','What is a synonym of “begin”?', ['end','start','break','delay'],1,'Begin and start are synonyms.');
add(V,'Easy','Which one is a type of transport?', ['train','spoon','pencil','mirror'],0,'A train transports passengers and goods.');
add(V,'Easy','What does “silent” mean?', ['very loud','making no sound','very bright','moving quickly'],1,'Silent means without sound.');
add(V,'Easy','Choose the word meaning “a place to sleep.”', ['bed','desk','stove','gate'],0,'A bed is furniture used for sleeping.');
add(V,'Easy','What is the opposite of “empty”?', ['full','plain','wide','clear'],0,'Full means containing as much as possible.');
add(V,'Easy','Which word means “to repair”?', ['fix','lose','hide','drop'],0,'Fix means to make something work again.');
add(V,'Easy','A “journey” is a _____.', ['meal','trip','mistake','conversation'],1,'A journey is travel from one place to another.');
// VOCABULARY — MEDIUM
add(V,'Medium','Choose the closest meaning of “reluctant.”', ['eager','unwilling','certain','amused'],1,'Reluctant means hesitant or unwilling.');
add(V,'Medium','What does “reliable” mean?', ['can be trusted','very costly','unpredictable','easy to break'],0,'Reliable people and things can be depended upon.');
add(V,'Medium','Choose the correct collocation: “_____ a decision.”', ['do','make','take up','put'],1,'Make a decision is the standard collocation.');
add(V,'Medium','What does “postpone” mean?', ['move to a later time','cancel forever','complete early','remember clearly'],0,'Postpone means delay until later.');
add(V,'Medium','Which word best completes: “a _____ opportunity”?', ['rare','slimly','rarity','rarifiedly'],0,'Rare opportunity is a natural adjective–noun pairing.');
add(V,'Medium','“Brief” most nearly means _____.', ['lengthy','short','hidden','complicated'],1,'Brief means short in time or length.');
add(V,'Medium','What does “achieve” mean?', ['succeed in reaching a goal','avoid a task','change a rule','explain a word'],0,'Achieve means accomplish something.');
add(V,'Medium','Choose the opposite of “generous.”', ['kind','selfish','grateful','polite'],1,'Selfish is a common antonym of generous.');
add(V,'Medium','“Eventually” means _____.', ['at the beginning','at last','every day','by chance'],1,'Eventually means finally, after some time.');
add(V,'Medium','Which expression means “investigate”?', ['look into','look after','look up to','look out'],0,'Look into means investigate.');
add(V,'Medium','A “deadline” is _____.', ['a final time limit','a long journey','a daily routine','a job interview'],0,'A deadline is the latest time something must be done.');
add(V,'Medium','What is the meaning of “accurate”?', ['correct and precise','fast and loud','new and exciting','simple and cheap'],0,'Accurate means free from errors.');
add(V,'Medium','Choose the verb: “_____ responsibility.”', ['take','get on','have up','put off'],0,'Take responsibility means accept accountability.');
add(V,'Medium','Which word means “not enough”?', ['abundant','insufficient','optional','available'],1,'Insufficient means not enough.');
add(V,'Medium','What is a “substantial” improvement?', ['a tiny change','a significant one','a delayed one','an imaginary one'],1,'Substantial means large or important.');
// VOCABULARY — HARD
add(V,'Hard','“Ubiquitous” most nearly means _____.', ['rarely seen','present everywhere','difficult to hear','short-lived'],1,'Ubiquitous means widespread or found everywhere.');
add(V,'Hard','Choose the closest meaning of “mitigate.”', ['worsen','alleviate','predict','ignore'],1,'Mitigate means make less severe.');
add(V,'Hard','What does “meticulous” mean?', ['careless','extremely careful','easily distracted','very anxious'],1,'Meticulous describes great attention to detail.');
add(V,'Hard','“Ambiguous” means _____.', ['open to multiple interpretations','very urgent','fully explained','impossible to obtain'],0,'Ambiguous language can have more than one meaning.');
add(V,'Hard','A “catalyst” is something that _____.', ['prevents progress','causes or speeds change','copies a document','erases a memory'],1,'A catalyst initiates or accelerates a process.');
add(V,'Hard','Choose the opposite of “exacerbate.”', ['aggravate','alleviate','intensify','compound'],1,'Exacerbate means worsen; alleviate means ease.');
add(V,'Hard','“Pragmatic” is closest in meaning to _____.', ['practical','idealistic','mysterious','ceremonial'],0,'Pragmatic approaches focus on practical outcomes.');
add(V,'Hard','“Ephemeral” describes something _____.', ['long-lasting','short-lived','extremely heavy','intensely bright'],1,'Ephemeral things last only briefly.');
add(V,'Hard','“Scrutinize” means _____.', ['examine closely','approve immediately','conceal carefully','discard randomly'],0,'Scrutinize means inspect in detail.');
add(V,'Hard','An “incongruous” detail is _____.', ['perfectly fitting','out of place','easy to prove','quietly reassuring'],1,'Incongruous means not matching its surroundings or context.');
add(V,'Hard','“Tenacious” most closely means _____.', ['persistent','forgetful','indifferent','fragile'],0,'Tenacious means determined and not easily giving up.');
add(V,'Hard','“Prolific” writers produce _____.', ['very little work','a great deal of work','only short stories','unpublished work'],1,'Prolific means producing large quantities.');
add(V,'Hard','“Ostensibly” means _____.', ['secretly','apparently or supposedly','by accident','without doubt'],1,'Ostensibly describes what appears or is claimed to be the case.');
add(V,'Hard','A “nuanced” argument is _____.', ['lacking detail','subtly differentiated','clearly false','overly brief'],1,'Nuanced arguments account for fine distinctions.');
add(V,'Hard','“Impeccable” means _____.', ['flawless','unusual','expensive','forgettable'],0,'Impeccable means without fault.');
// IDIOMS — EASY
add(I,'Easy','What does “piece of cake” mean?', ['a dessert','very easy','very expensive','a small problem'],1,'A piece of cake means something is very easy.');
add(I,'Easy','“Break a leg!” means _____.', ['run faster','good luck','be careful','stop acting'],1,'People say break a leg to wish someone luck.');
add(I,'Easy','If you “hit the books,” you _____.', ['study hard','close a library','write a novel','play sports'],0,'Hit the books means start studying seriously.');
add(I,'Easy','“Under the weather” means _____.', ['outside','feeling ill','very excited','staying dry'],1,'Under the weather means not feeling well.');
add(I,'Easy','“Once in a blue moon” means _____.', ['very often','very rarely','every night','next week'],1,'The idiom describes a rare event.');
add(I,'Easy','“Spill the beans” means _____.', ['cook dinner','reveal a secret','make a mess','leave quickly'],1,'To spill the beans is to reveal secret information.');
add(I,'Easy','“Cost an arm and a leg” means _____.', ['be extremely expensive','be dangerous','be free','be very easy'],0,'It means something costs a lot of money.');
add(I,'Easy','“Call it a day” means _____.', ['check the date','stop working for now','celebrate a birthday','make a phone call'],1,'It means finish work for the time being.');
add(I,'Easy','“Keep an eye on” means _____.', ['watch carefully','ignore entirely','remember a name','look away'],0,'To keep an eye on something is to monitor it.');
add(I,'Easy','“Get the ball rolling” means _____.', ['play basketball','start an activity','stop a meeting','win a prize'],1,'It means initiate something.');
add(I,'Easy','“In hot water” means _____.', ['taking a bath','in trouble','feeling relaxed','cooking soup'],1,'The idiom means being in a difficult situation.');
add(I,'Easy','“On cloud nine” means _____.', ['very happy','very tired','confused','on an airplane'],0,'It describes great happiness.');
add(I,'Easy','“Give me a hand” means _____.', ['shake hands','help me','wave goodbye','raise your hand'],1,'Give someone a hand means offer assistance.');
add(I,'Easy','“The last straw” means _____.', ['a small drink','the final problem someone can tolerate','the newest idea','a farm tool'],1,'The last straw is the final annoyance that makes a situation unbearable.');
add(I,'Easy','“A night owl” is someone who _____.', ['likes waking early','stays up late','loves birds','works outside'],1,'Night owls prefer being active late at night.');
// IDIOMS — MEDIUM
add(I,'Medium','“The ball is in your court” means _____.', ['you must decide or act next','you have won a match','you need to play tennis','you should stop talking'],0,'It is your turn to make a decision or take action.');
add(I,'Medium','“Bite the bullet” means _____.', ['eat quickly','face something difficult','take a shortcut','start an argument'],1,'It means accept and endure an unpleasant situation.');
add(I,'Medium','“Burn the midnight oil” means _____.', ['work or study late','waste electricity','wake up early','light a candle'],0,'It means work late into the night.');
add(I,'Medium','“Beat around the bush” means _____.', ['avoid the main point','work outdoors','win an argument','give clear instructions'],0,'The idiom describes avoiding direct discussion.');
add(I,'Medium','“Cut corners” means _____.', ['take the shortest path','do something cheaply by skipping steps','solve a difficult puzzle','share the workload'],1,'Cut corners means sacrifice quality to save time or money.');
add(I,'Medium','“Back to square one” means _____.', ['return to the starting point','draw a new shape','work at home','lose one point'],0,'It means having to start again.');
add(I,'Medium','“On the same page” means _____.', ['reading together','in agreement','sharing a room','arriving on time'],1,'It means sharing the same understanding.');
add(I,'Medium','“Pull someone’s leg” means _____.', ['help them walk','joke with or tease them','argue with them','follow them'],1,'To pull someone’s leg is to playfully fool them.');
add(I,'Medium','“Take it with a grain of salt” means _____.', ['believe it fully','be skeptical about it','make it taste better','ignore the speaker'],1,'It means not accepting something as completely reliable.');
add(I,'Medium','“Hit the nail on the head” means _____.', ['describe exactly what is right','repair a roof','make a mistake','avoid a difficult question'],0,'It means identify the exact truth or problem.');
add(I,'Medium','“A blessing in disguise” means _____.', ['a hidden gift','a good thing that first seemed bad','a clever costume','an unexpected visitor'],1,'Something that initially appears unfortunate but turns out beneficial.');
add(I,'Medium','“Throw in the towel” means _____.', ['give up','start cleaning','begin a fight','make a promise'],0,'It means admit defeat or stop trying.');
add(I,'Medium','“Off the hook” means _____.', ['in charge','free from blame or obligation','late for work','unable to decide'],1,'It means released from a difficult obligation or punishment.');
add(I,'Medium','“See eye to eye” means _____.', ['agree','compete','argue','stare'],0,'To see eye to eye is to agree.');
add(I,'Medium','“Miss the boat” means _____.', ['lose a travel ticket','miss an opportunity','arrive early','forget a meeting'],1,'It means fail to act before an opportunity passes.');
// IDIOMS — HARD
add(I,'Hard','“Move the goalposts” means _____.', ['change the rules unfairly during a process','train for a match','make an impossible promise','improve your performance'],0,'Moving the goalposts means changing criteria to make success harder.');
add(I,'Hard','“A poisoned chalice” describes _____.', ['an attractive offer with hidden problems','an unusually expensive gift','a public celebration','a difficult memory'],0,'A poisoned chalice is an apparently desirable opportunity with drawbacks.');
add(I,'Hard','“Toe the line” means _____.', ['act independently','follow rules or authority','change direction','avoid responsibility'],1,'Toe the line means conform to rules or expectations.');
add(I,'Hard','“A double-edged sword” is _____.', ['something with both benefits and risks','an impossible task','an obvious advantage','a very simple solution'],0,'It refers to something that has positive and negative effects.');
add(I,'Hard','“Throw a spanner in the works” means _____.', ['make a plan more efficient','cause a plan to fail or be delayed','repair a machine','offer an apology'],1,'The idiom means disrupt a process or plan.');
add(I,'Hard','“A Pyrrhic victory” is _____.', ['a victory at too great a cost','an easy win','an unexpected draw','a match without a winner'],0,'It is a win whose losses outweigh its benefits.');
add(I,'Hard','“Play devil’s advocate” means _____.', ['argue the opposing view to test ideas','deliberately break rules','support an unpopular person','refuse to take sides'],0,'A devil’s advocate challenges a position to test its strength.');
add(I,'Hard','“Keep something at bay” means _____.', ['keep it away or under control','hide it from friends','make it stronger','discuss it later'],0,'Keep at bay means hold something back.');
add(I,'Hard','“Go against the grain” means _____.', ['follow tradition','act contrary to what is normal','work very slowly','make a wooden object'],1,'It means do something that conflicts with conventions or preferences.');
add(I,'Hard','“A red herring” is _____.', ['a misleading distraction','a very strong argument','an obvious mistake','an accurate prediction'],0,'A red herring directs attention away from the real issue.');
add(I,'Hard','“Read between the lines” means _____.', ['understand an unstated meaning','read more quickly','ignore the details','edit an essay'],0,'It means infer something not explicitly said.');
add(I,'Hard','“Put the cart before the horse” means _____.', ['do things in the wrong order','rush into danger','make steady progress','rethink a goal'],0,'The idiom means reverse the logical order of actions.');
add(I,'Hard','“The elephant in the room” means _____.', ['an obvious issue nobody wants to discuss','a minor issue','a surprise guest','an exaggerated claim'],0,'It is an obvious but uncomfortable topic being avoided.');
add(I,'Hard','“Steal someone’s thunder” means _____.', ['take credit or attention from another person','predict a storm','copy a competitor legally','make a loud noise'],0,'It means overshadow someone by taking attention or praise.');
add(I,'Hard','“A storm in a teacup” means _____.', ['a small issue exaggerated into a crisis','a very dangerous storm','a secret plan','an unexpected reward'],0,'It describes excessive upset over a trivial matter.');
// READING — short context passages inside the question itself
add(R,'Easy','“Maya usually cycles to school, but today she took the bus because it was raining.” Why did Maya take the bus?', ['Her bicycle was stolen.','It was raining.','She woke up late.','She wanted to shop.'],1,'The sentence explicitly says it was raining.');
add(R,'Easy','“Leo has two dogs and one cat. All three animals live with him.” How many pets does Leo have?', ['One','Two','Three','Four'],2,'Two dogs plus one cat equals three pets.');
add(R,'Easy','“The museum opens at 9 a.m. and closes at 5 p.m.” When does it close?', ['9 a.m.','Noon','5 p.m.','7 p.m.'],2,'The passage states 5 p.m.');
add(R,'Easy','“Emma packed a jacket because the forecast said it would be cold.” What did Emma pack?', ['An umbrella','A jacket','A hat','A blanket'],1,'Emma packed a jacket.');
add(R,'Easy','“The blue train arrives before the red train.” Which train arrives first?', ['Red','Blue','Both together','Not enough information'],1,'Blue arrives before red.');
add(R,'Easy','“Sam drinks tea every morning but coffee only on Saturdays.” What does Sam drink every morning?', ['Coffee','Tea','Milk','Juice'],1,'The passage says tea every morning.');
add(R,'Easy','“The library is closed on Sundays.” Can you visit the library on Sunday?', ['Yes, all day','Yes, at noon','No','Only in the evening'],2,'The library is closed on Sunday.');
add(R,'Easy','“Nora’s birthday is in April; her brother’s is in May.” Whose birthday is first in the year?', ['Nora’s','Her brother’s','Both on the same day','Cannot tell'],0,'April comes before May.');
add(R,'Easy','“Paul bought four notebooks and gave one to his friend.” How many notebooks did Paul keep?', ['One','Two','Three','Four'],2,'Four minus one is three.');
add(R,'Easy','“The green box is heavier than the yellow box.” Which box is lighter?', ['Green','Yellow','Both are equal','Neither'],1,'If green is heavier, yellow is lighter.');
add(R,'Easy','“Anna works at a hospital. She helps patients every day.” Where does Anna work?', ['At a school','At a hospital','At a bank','At a museum'],1,'The passage explicitly names the hospital.');
add(R,'Easy','“The concert begins at 7 p.m. Tickets must be collected before 6:30 p.m.” When should tickets be collected?', ['After 7 p.m.','Before 6:30 p.m.','At midnight','Tomorrow'],1,'The instructions say before 6:30 p.m.');
add(R,'Easy','“No food or drink is allowed in the computer room.” Which is allowed?', ['Eating chips','Drinking juice','Using a computer','Eating lunch'],2,'The restriction concerns food and drink, not computers.');
add(R,'Easy','“Omar has already finished his project, but Lisa is still working on hers.” Who has finished?', ['Lisa','Both','Neither','Omar'],3,'Omar has already finished.');
add(R,'Easy','“The café serves breakfast until 11 a.m.” Is breakfast available at 10 a.m.?', ['Yes','No','Only on Fridays','Not enough information'],0,'10 a.m. is before the 11 a.m. cutoff.');
// READING — MEDIUM
add(R,'Medium','“Despite heavy traffic, Amir arrived on time because he left an hour earlier than usual.” What helped Amir be punctual?', ['Taking a taxi','Leaving earlier','Avoiding the city','Canceling the meeting'],1,'Leaving early helped him arrive on time despite traffic.');
add(R,'Medium','“The workshop was originally set for Wednesday, but the organizer moved it forward to Tuesday.” When is it now?', ['Monday','Tuesday','Wednesday','Thursday'],1,'Moving it forward one day from Wednesday means Tuesday.');
add(R,'Medium','“The product received positive reviews, although several customers complained about battery life.” Which conclusion is supported?', ['Everyone loved the battery.','The reviews were mixed in some respects.','The product was recalled.','There were no complaints.'],1,'Positive reviews coexisted with some criticism.');
add(R,'Medium','“Only applicants who have submitted both a résumé and a cover letter will be considered.” What is necessary?', ['A résumé only','A cover letter only','Both documents','Neither document'],2,'Both documents are explicitly required.');
add(R,'Medium','“Most students preferred the morning class; however, a small group chose the evening session.” What does however indicate?', ['Cause','Contrast','Sequence','Example'],1,'However introduces a contrasting idea.');
add(R,'Medium','“Although the hotel was expensive, we stayed because it was near the conference venue.” Why did they stay?', ['The rooms were free.','It was conveniently located.','They received a refund.','The weather was warm.'],1,'Proximity to the venue mattered more than price.');
add(R,'Medium','“The city plans to replace several car lanes with protected bicycle lanes next spring.” What change is planned?', ['More parking spaces','Protected bike lanes','A new airport','Free bus tickets'],1,'The passage says protected bicycle lanes are planned.');
add(R,'Medium','“All volunteers must register by Friday. Those who register later will be placed on a waiting list.” What happens after Friday?', ['Automatic acceptance','Placement on a waiting list','Free admission','No registration needed'],1,'Late volunteers go on a waiting list.');
add(R,'Medium','“The first prototype was lightweight but fragile; the new version is slightly heavier and much stronger.” What was traded off?', ['Strength for colour','Weight for durability','Price for speed','Size for flexibility'],1,'The new version gains strength at the cost of some weight.');
add(R,'Medium','“The author does not reject technology; rather, she argues that it must be used thoughtfully.” What is her view?', ['All technology is harmful.','Technology should be used carefully.','Technology is unnecessary.','Technology has no effects.'],1,'The author advocates thoughtful rather than total use or rejection.');
add(R,'Medium','“The flight is scheduled for 18:20, but boarding ends 20 minutes beforehand.” When does boarding end?', ['18:00','18:20','18:40','17:20'],0,'Twenty minutes before 18:20 is 18:00.');
add(R,'Medium','“Unless it rains, the outdoor festival will go ahead.” Under what condition might it not go ahead?', ['If it rains','If it is sunny','If tickets sell out','If it is Friday'],0,'Unless it rains means the event is expected except if it rains.');
add(R,'Medium','“The researcher repeated the experiment to check whether the original result was consistent.” Why repeat it?', ['To save time','To test reliability','To change the hypothesis','To recruit more staff'],1,'Repeating tests whether results can be reproduced.');
add(R,'Medium','“Visitors may enter the gallery free on Mondays, whereas other days require tickets.” Which day is free?', ['Tuesday','Sunday','Friday','Monday'],3,'The sentence explicitly says Mondays.');
add(R,'Medium','“Ben has completed the design, but approval from the client is still pending.” What remains?', ['Creating the design','Client approval','Meeting the designer','Starting the project'],1,'The design is complete; approval is still pending.');
// READING — HARD
add(R,'Hard','“The policy’s immediate effects appear modest, yet its long-term consequences may be substantial.” What contrast is the writer making?', ['Costs versus benefits','Short-term versus long-term effects','Urban versus rural areas','Opinions versus facts'],1,'The text contrasts modest immediate effects with possibly major future ones.');
add(R,'Hard','“While not denying the benefits of remote work, the manager cautions against assuming it suits every role.” What is the manager’s position?', ['Complete rejection','Qualified support','Unconditional enthusiasm','No opinion'],1,'The manager recognizes benefits but adds a qualification.');
add(R,'Hard','“The discovery was hailed as definitive, a claim later tempered by conflicting evidence.” What happened to the claim?', ['It became more certain.','Its certainty was weakened.','It was never published.','It was immediately confirmed.'],1,'Conflicting evidence weakened the initial certainty.');
add(R,'Hard','“Correlation between screen time and lower test scores, by itself, does not establish causation.” What cannot be concluded?', ['The variables are related.','Screen time definitely causes lower scores.','The scores were measured.','A correlation was reported.'],1,'A correlation alone cannot establish a causal relationship.');
add(R,'Hard','“Rather than abolishing the program, the council opted for a phased reduction.” What did the council decide?', ['Immediate cancellation','Gradual reduction','Major expansion','No changes'],1,'Phased reduction means decreasing it in stages.');
add(R,'Hard','“The proposal is not without merit, though its projected savings rest on optimistic assumptions.” What is implied?', ['It has strengths but uncertain savings.','It is definitely profitable.','It has no redeeming features.','The assumptions were independently verified.'],0,'The writer acknowledges merit while questioning savings estimates.');
add(R,'Hard','“The historian treats the diary as a valuable source, albeit one shaped by its author’s personal biases.” What is the caveat?', ['The diary is fictional.','The author may be subjective.','It contains no dates.','It was recently discovered.'],1,'Personal bias may affect the diary’s account.');
add(R,'Hard','“A majority endorsed the reform in principle but objected to the proposed timetable.” What did they oppose?', ['The general idea','The schedule','All reform','The voting process'],1,'They supported the idea but not the timetable.');
add(R,'Hard','“If the preliminary findings withstand peer review, they could reshape the field.” What is the conditional requirement?', ['More advertising','Successful peer review','A larger budget','Immediate publication'],1,'The prediction depends on the findings withstanding review.');
add(R,'Hard','“Sales rebounded in the final quarter, offsetting—but not erasing—earlier losses.” What was the full-year result?', ['Losses were entirely eliminated.','Some losses remained.','Sales never improved.','Profits doubled.'],1,'The rebound made up some, but not all, losses.');
add(R,'Hard','“The editor’s praise was so measured that readers could scarcely discern whether it was approval at all.” What describes the praise?', ['Unreserved','Ambivalent','Hostile','Enthusiastic'],1,'Measured praise makes approval ambiguous.');
add(R,'Hard','“Notwithstanding widespread skepticism, the initiative exceeded its initial targets.” What did the initiative do?', ['Fail despite support','Succeed despite doubts','Avoid setting targets','Increase public skepticism'],1,'It exceeded targets despite skepticism.');
add(R,'Hard','“Her account is persuasive insofar as it explains the immediate causes, but it neglects structural factors.” What is the criticism?', ['It includes too much historical detail.','It overlooks deeper factors.','It never mentions causes.','It is entirely unconvincing.'],1,'The account leaves out deeper structural explanations.');
add(R,'Hard','“The apparent consensus dissolved as soon as the details became public.” What does this imply?', ['Agreement was fragile.','Details reinforced unity.','No one had discussed it.','Consensus grew over time.'],0,'Agreement disappeared when details became known.');
add(R,'Hard','“The new method improves accuracy at the expense of speed.” What is the trade-off?', ['Faster but less precise','More precise but slower','Cheaper but more complex','Simpler and faster'],1,'Accuracy increases while speed decreases.');

// EXTENDED DECK: at least 20 unique questions PER category and difficulty.
add(G,'Easy','She can _____ very well.', ['sings','sing','singing','sang'],1,'After the modal can, use the base form sing.');
add(G,'Easy','Did you _____ to the park yesterday?', ['went','going','go','goes'],2,'Did already marks past tense; use go.');
add(G,'Easy','Choose the correct phrase.', ['an hour','a hour','an university','a honest man'],0,'Hour begins with a silent h, giving it a vowel sound.');
add(G,'Easy','There _____ a pencil in my bag.', ['are','were','is','be'],2,'There is agrees with the singular pencil.');
add(G,'Easy','The children _____ in the garden now.', ['plays','is playing','play yesterday','are playing'],3,'Children is plural and now suggests present continuous.');
add(G,'Medium','_____ feeling tired, she finished the report.', ['Despite','Although','Because','However'],0,'Despite takes a noun or -ing phrase.');
add(G,'Medium','If I were you, I _____ apologize.', ['will','would','can','had'],1,'The second conditional uses if + past, would + base verb.');
add(G,'Medium','This is the first time I _____ sushi.', ['tried','have tried','try','had try'],1,'This is the first time commonly uses the present perfect.');
add(G,'Medium','He told me that he _____ the film before.', ['has seen','sees','had seen','will see'],2,'Reported speech can use past perfect for an earlier experience.');
add(G,'Medium','The bridge _____ in 1998.', ['built','was built','has built','was building by'],1,'A completed past passive uses was + past participle.');
add(G,'Hard','Not until the meeting ended _____ the mistake.', ['we noticed','did we notice','we did notice','had we notice'],1,'Fronted negative not until triggers subject–auxiliary inversion.');
add(G,'Hard','But for your help, I _____ the deadline.', ['would miss','will have missed','would have missed','had missed'],2,'But for expresses an unreal past condition here.');
add(G,'Hard','Under no circumstances _____ the safety instructions.', ['you should ignore','should you ignore','you ignore','did you ignored'],1,'Fronted negative phrases require inversion.');
add(G,'Hard','The plan, _____ ambitious, remains achievable.', ['albeit','despite','although of','nevertheless'],0,'Albeit means although and can introduce an adjective.');
add(G,'Hard','It was not until dawn _____ they discovered the error.', ['when','which','that','where'],2,'The cleft construction uses it was not until ... that ....');
add(V,'Easy','What does “fragile” mean?', ['easily broken','very loud','extremely hot','hard to find'],0,'Fragile objects can break easily.');
add(V,'Easy','What does “ancient” mean?', ['brand new','very old','expensive','tiny'],1,'Ancient means belonging to a very distant past.');
add(V,'Easy','“Arrive” means _____.', ['leave quickly','reach a place','look around','pack a bag'],1,'Arrive means reach a destination.');
add(V,'Easy','Which word is closest to “beautiful”?', ['lovely','weak','noisy','serious'],0,'Lovely can describe something beautiful.');
add(V,'Easy','What is an antonym of “difficult”?', ['hard','easy','complex','tricky'],1,'Easy is the opposite of difficult.');
add(V,'Medium','“Plausible” means _____.', ['believable','impossible','secret','ancient'],0,'Plausible ideas seem reasonable or likely.');
add(V,'Medium','Choose the closest meaning of “evaluate.”', ['forget','assess','avoid','postpone'],1,'To evaluate means assess something.');
add(V,'Medium','“Take into account” means _____.', ['ignore','consider','remove','predict'],1,'It means include something in your thinking.');
add(V,'Medium','“Run out of” supplies means _____.', ['obtain more','finish all that you have','give away a few','organize'],1,'If you run out, none remain.');
add(V,'Medium','What does “inevitable” mean?', ['unavoidable','unlikely','temporary','optional'],0,'Inevitable means certain to happen or be impossible to prevent.');
add(V,'Hard','“Obfuscate” most nearly means _____.', ['clarify','make unclear','celebrate','accelerate'],1,'Obfuscate means make something hard to understand.');
add(V,'Hard','“Salient” means _____.', ['most noticeable or important','completely hidden','randomly selected','easily broken'],0,'Salient points are the prominent or relevant ones.');
add(V,'Hard','“Recalcitrant” describes someone who is _____.', ['cooperative','resistant to authority','easily persuaded','extremely generous'],1,'Recalcitrant means stubbornly resistant to control.');
add(V,'Hard','“Equivocal” statements are _____.', ['unambiguous','deliberately unclear','entirely factual','very concise'],1,'Equivocal can mean ambiguous or open to multiple interpretations.');
add(V,'Hard','“Fortuitous” describes something _____.', ['carefully planned','occurring by chance','scientifically proven','unavoidably harmful'],1,'Fortuitous means happening by chance, often luckily.');
add(I,'Easy','A “couch potato” is someone who _____.', ['exercises often','spends much time sitting watching TV','enjoys cooking','works outdoors'],1,'It is a humorous term for a sedentary person.');
add(I,'Easy','“Hold your horses!” means _____.', ['hurry up','wait a moment','ride faster','make a decision'],1,'It tells someone to slow down or wait.');
add(I,'Easy','“Out of the blue” means _____.', ['unexpectedly','very clearly','on a sunny day','in secret'],0,'Out of the blue describes an unexpected event.');
add(I,'Easy','A “bookworm” is a person who _____.', ['loves reading','collects insects','writes dictionaries','dislikes school'],0,'A bookworm enjoys reading many books.');
add(I,'Easy','“Sleep on it” means _____.', ['make a decision immediately','think about it overnight','sleep longer','forget the question'],1,'It means delay a decision to think it over.');
add(I,'Medium','“Get cold feet” means _____.', ['feel nervous before an action','forget your shoes','walk in snow','stop feeling tired'],0,'It means become nervous about doing something.');
add(I,'Medium','“Read the room” means _____.', ['notice how people feel','read aloud','search a building','check a map'],0,'It means be aware of the mood of a group.');
add(I,'Medium','“In the same boat” means _____.', ['having a similar situation','going on holiday','working on a ship','being good friends'],0,'It means sharing the same experience or problem.');
add(I,'Medium','“By the skin of your teeth” means _____.', ['very easily','only just or barely','quickly','without trying'],1,'It means narrowly succeeding.');
add(I,'Medium','“Face the music” means _____.', ['attend a concert','accept the consequences','become a musician','ignore criticism'],1,'It means confront the results of your actions.');
add(I,'Hard','“Take the bull by the horns” means _____.', ['confront a difficult problem directly','avoid dangerous work','choose an easy solution','lose your patience'],0,'It means tackle a challenge decisively.');
add(I,'Hard','“Burn bridges” means _____.', ['destroy future relationships or options','build a new career','move to another city','make a difficult decision'],0,'Burning bridges can make future cooperation impossible.');
add(I,'Hard','“Fly in the face of” something means _____.', ['strongly contradict it','offer support','follow quietly','explain in detail'],0,'It means directly oppose or defy something.');
add(I,'Hard','“Have an axe to grind” means _____.', ['hold a personal agenda or grievance','learn a new skill','have a problem with tools','be exceptionally unbiased'],0,'It means have a private reason for promoting a viewpoint.');
add(I,'Hard','“Put a pin in it” means _____.', ['postpone a discussion','repeat a point loudly','make something permanent','finish immediately'],0,'It means leave a topic to return to later.');
add(R,'Easy','“Rita leaves home at eight. Her first lesson begins at nine.” When does the lesson begin?', ['At seven','At eight','At nine','At ten'],2,'The passage states that the lesson begins at nine.');
add(R,'Easy','“The school has a basketball court and a swimming pool.” Which facility is mentioned?', ['A cinema','A swimming pool','A theatre','A library'],1,'A swimming pool is explicitly mentioned.');
add(R,'Easy','“Jason painted his bedroom yellow, not blue.” What colour is the bedroom?', ['Blue','Green','Yellow','Red'],2,'Jason chose yellow.');
add(R,'Easy','“The twins share a bicycle but each has their own helmet.” What do the twins share?', ['A bicycle','A helmet','A jacket','A classroom'],0,'They share one bicycle.');
add(R,'Easy','“The ticket costs six dollars for adults and three for children.” Which ticket costs less?', ['Adult','Child','Both are equal','Neither'],1,'Three dollars is less than six dollars.');
add(R,'Medium','“Even though attendance fell, the club expanded its range of activities.” What happened?', ['Attendance grew as activities decreased.','Activities increased despite lower attendance.','The club closed.','Membership fees doubled.'],1,'The club offered more activities even with lower attendance.');
add(R,'Medium','“The train was delayed by 15 minutes, so Mia missed the start but not the end of the lecture.” Which statement is correct?', ['Mia attended the whole lecture.','Mia missed part of the lecture.','Mia missed the entire lecture.','The train arrived early.'],1,'Mia missed the opening but attended the remainder.');
add(R,'Medium','“The new cafe attracts locals mainly because its prices are lower, although the menu is smaller.” What attracts customers most?', ['A larger menu','Lower prices','Free deliveries','Longer opening hours'],1,'Lower prices are identified as the main attraction.');
add(R,'Medium','“The report distinguishes between temporary fluctuations and a sustained trend.” What distinction is made?', ['Short-lived changes versus lasting patterns','Price versus quality','People versus places','Demand versus supply'],0,'Fluctuations may be temporary, while sustained trends persist.');
add(R,'Medium','“Maria submitted the application before the deadline but had not yet received confirmation.” What is still missing?', ['The application form','The deadline','Confirmation','Her signature'],2,'Her application was submitted, but confirmation had not arrived.');
add(R,'Hard','“The study’s sample was large, but its participants were drawn exclusively from one city.” What limits generalization?', ['Sample size','Geographic concentration','Number of researchers','Length of the abstract'],1,'A single-city sample may not represent other populations.');
add(R,'Hard','“The committee’s endorsement was provisional, contingent on an independent audit.” What must happen for the endorsement to stand?', ['The budget must increase.','An independent audit must be completed satisfactorily.','The committee must resign.','New members must be elected.'],1,'The endorsement depends on an independent audit.');
add(R,'Hard','“The evidence is suggestive rather than conclusive; several alternative explanations remain viable.” What is the appropriate conclusion?', ['The hypothesis is proven.','The question remains unresolved.','All alternatives are false.','The study has no value.'],1,'Suggestive evidence does not settle the issue definitively.');
add(R,'Hard','“A decline in unemployment coincided with a rise in inflation, though neither can be attributed solely to the other.” What does the text caution against?', ['Examining economic data','Attributing one change entirely to the other','Comparing two time series','Reporting inflation figures'],1,'Co-occurrence alone cannot establish full causal attribution.');
add(R,'Hard','“The proposal promises efficiency but offers scant evidence that its benefits would extend beyond major urban centres.” What is the writer questioning?', ['Its legality','Its wider applicability','Its immediate cost','Its historical origins'],1,'The writer doubts that the claimed benefits apply broadly.');

function shuffle(arr) {
  const result = arr.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = require('node:crypto').randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function createDeck(category, difficulty, count) {
  const pool = questions.filter(q => category === 'Mixed' || q.category === category);
  const exact = shuffle(pool.filter(q => q.level === difficulty));
  const remaining = shuffle(pool.filter(q => q.level !== difficulty));
  // At least 20 exact-level questions exist in each category, with no repeats.
  const selected = [...exact.slice(0, count), ...remaining.slice(0, Math.max(0, count - exact.length))];
  return shuffle(selected).map(item => {
    const choices = shuffle(item.choices.map((text, i) => ({ text, correct: i === item.answer })));
    return {
      id: item.id,
      category: item.category,
      level: item.level,
      prompt: item.prompt,
      choices: choices.map(c => c.text),
      answer: choices.findIndex(c => c.correct),
      explanation: item.explanation,
    };
  });
}
module.exports = { questions, createDeck };
