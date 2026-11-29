// Dialogue step: ai = app's line; o = [Simple, Natural, Confident] reply templates
const LEVELS=[
{n:'Level 1',t:'Beginner Foundations',
 dlg:[
 {t:'Greetings & Introductions',steps:[
  {ai:'Hello! Nice to meet you. What is your name?',o:['My name is Sara.','Hi! I\'m Sara. Nice to meet you too.','Hello, I\'m Sara. It\'s a pleasure to meet you.']},
  {ai:'Where are you from?',o:['I am from Pakistan.','I\'m from Lahore, in Pakistan.','I come from Lahore, a big and busy city in Pakistan.']},
  {ai:'What do you do?',o:['I am a student.','I\'m a student. I study computer science.','I\'m studying computer science, and I really enjoy it.']}]},
 {t:'My Daily Routine',steps:[
  {ai:'What time do you wake up every day?',o:['I wake up at six.','I usually wake up at six in the morning.','I usually wake up around six, so I have time for a calm breakfast.']},
  {ai:'What did you do yesterday?',o:['I went to work.','Yesterday I went to work and then I met a friend.','Yesterday I worked all day, and in the evening I met a friend for tea.']}]}],
 scr:['I like to drink tea in the morning','She goes to school every day','We played cricket yesterday','My brother works in a bank'],
 say:['Good morning, how are you today?','I live with my family in Lahore.','I would like a glass of water, please.','Thank you very much for your help.']},
{n:'Level 2',t:'Everyday Situations',
 dlg:[
 {t:'Ordering Food',steps:[
  {ai:'Welcome! What would you like to order?',o:['I want a burger, please.','Can I have a chicken burger and a cold drink, please?','I\'d like a chicken burger with fries, and could I get a lemonade too?']},
  {ai:'Would you like anything else?',o:['No, thank you.','No, that\'s all for now. Thanks!','That\'s everything for now, thank you. How much is the total?']}]},
 {t:'Asking Directions',steps:[
  {ai:'You look lost. Can I help you?',o:['Where is the bank?','Excuse me, could you tell me where the bank is?','Excuse me, I\'m looking for the nearest bank. Do you know how to get there?']},
  {ai:'Go straight and turn left at the traffic light.',o:['Thank you.','Great, thanks! Is it far from here?','Perfect, thank you so much. Is it a long walk from here?']}]},
 {t:'At the Clinic',steps:[
  {ai:'Good afternoon. What seems to be the problem?',o:['I have a headache.','I\'ve had a headache since yesterday.','I\'ve had a bad headache and a slight fever since yesterday morning.']}]}],
 scr:['Could you tell me where the station is','I would like to book an appointment','How much does this shirt cost','Can I pay by card please'],
 say:['Excuse me, where is the nearest pharmacy?','I have an appointment at four o\'clock.','Could you speak a little more slowly, please?','I\'d like a table for two, please.']},
{n:'Level 3',t:'Conversational Fluency & Flow',
 dlg:[
 {t:'Sharing Opinions',steps:[
  {ai:'Do you think people should learn English from a young age?',o:['Yes, I think so.','Yes, I think it helps a lot because it is useful everywhere.','Honestly, I think so. It opens many doors, and children learn languages quickly.']},
  {ai:'Some people say online classes are better than school. What do you think?',o:['I do not agree.','I see your point, but I don\'t completely agree.','That\'s a fair point, but personally I think face-to-face learning works better, because you can ask questions right away.']}]},
 {t:'Telling a Story',steps:[
  {ai:'Tell me about a memorable day in your life.',o:['I went to a wedding.','Last year I went to a wedding, and it was really fun.','Well, last year I went to a family wedding. At first I felt shy, but then I had a wonderful time.']},
  {ai:'That sounds nice! What happened next?',o:['We ate food.','After that, we ate together and talked for hours.','After that, we all sat together, shared some great food, and talked until midnight.']}]}],
 scr:['To be honest I think it depends on the situation','That is a good point but I see it differently','After that we decided to go home early','By the way what do you do on weekends'],
 say:['Well, to be honest, I think it depends.','That\'s a good point, but I see it differently.','Anyway, as I was saying, it was a great trip.','By the way, what do you usually do on weekends?']}
];
