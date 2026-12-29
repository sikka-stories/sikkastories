/* Words for accounts, games and leaderboards (English, Hindi, Marathi). */
window.UI2 = {
  en: {
    navBooks: "Books", navPlay: "Play and win", signIn: "Sign in", friend: "Friend",
    guestNote: "No account needed. You can read every book as a guest.",
    accTitle: "My account",
    accIntro: "An account is optional. It saves your progress and lets you join the weekly competitions.",
    offNote: "Accounts are not switched on yet. Everything else works as usual.",
    tabNew: "New account", tabLogin: "I have an account",
    pickName: "Pick your nickname", adjective: "Word 1", animal: "Word 2", randomName: "Surprise me",
    nickNote: "Your nickname is made from fixed words and numbers, so it never has your real name.",
    pickAvatar: "Pick your picture", password: "Password", passwordHint: "At least 6 characters. Do not use your real name.",
    consentTitle: "Parent or teacher, please read",
    consentText: "This account saves: the nickname, the picture, a password (kept scrambled), which books were opened and read, how quiz answers change, game scores and tokens. It never saves a real name, email, phone number, photo or location. Other players see only the nickname, picture and score. The site owner can see the activity of each nickname. The account can be deleted at any time from this page. Details are on the About page.",
    consentParent: "I am the parent or guardian", consentTeacher: "I am the teacher",
    consentBox: "I agree that this child may have an account, and I have read what is saved.",
    create: "Create my account", login: "Log in", nick: "Nickname", logout: "Log out", working: "Please wait...",
    errNoSession: "Could not start. Check your internet and try again.",
    errBadLogin: "Wrong nickname or password.", errLocked: "Too many tries. Please wait 10 minutes.",
    errTaken: "That nickname is taken. Tap Surprise me.", errWeak: "Password must be 6 or more characters and different from the nickname.",
    errTooMany: "Too many accounts were made on this device today. Try again tomorrow.", errNet: "Could not reach the server. Try again.",
    errConsent: "Please choose parent or teacher and tick the box.", errGeneric: "Something went wrong. Please try again.",
    hello: "Hello", tokens: "Tokens", rank: "Rank", crowns: "Weekly crowns",
    nextRank: "{n} more tokens to become {r}", topRank: "You are at the top rank!",
    myReading: "My reading", qRight: "right", opened: "opened", readEnd: "read to the end", perfect: "quiz perfect", noReading: "Open a book and it will show up here.",
    delTitle: "Delete my account", delText: "This removes your nickname, scores, tokens and progress for ever. It cannot be undone.",
    delPw: "Type your password to confirm", delBtn: "Delete everything", deleted: "Your account is deleted.",
    ranks: ["Paisa", "Sikka", "Note", "Saver", "Banker", "Treasurer", "Governor"],
    playTitle: "Play and win", playSub: "Quick games. Score high to climb this week's leaderboard.",
    guestPlay: "Playing as a guest: your best score stays on this device. Make an account to join the leaderboard.",
    makeAcc: "Make an account", goAcc: "My account",
    start: "Start", timeLeft: "Time", score: "Score", over: "Time is up!", rankNow: "This week you are #{n}", yourScore: "Your score", yourBest: "Your best",
    saved: "Score saved! +{n} tokens", savedNo: "Score saved!", notSaved: "Score not saved",
    playAgain: "Play again", back: "Back to games", nextQ: "Next",
    board: "Leaderboard", thisWeek: "This week", allTime: "All time", overall: "All games",
    resets: "New week starts in {d}d {h}h (Monday)", you: "You", noScores: "No scores yet. Be the first!",
    hall: "Past winners", noHall: "Winners will appear here after the first week ends.",
    prizes: "Every Monday the top 3 of each competition win tokens: 1st 50, 2nd 30, 3rd 20, and the 1st place gets a crown.",
    boardOff: "Online leaderboards are not switched on yet.",
    dailyDone: "You already played today's quiz. Come back tomorrow!",
    correct: "Correct!", wrong: "Not quite",
    q_coin: "How much money is this?", q_change: "You pay {pay}. The price is {price}. How much change?",
    q_best: "Which is the better buy?", pack: "Pack", for_: "for", scamQ: "Is this message a scam or safe?", needQ: "Need or want?",
    scam: "Scam", safe: "Safe", perUnit: "per",
    q_pickNeed: "Which of these is a need?", q_pickWant: "Which of these is a want?", q_odd: "Which one is different from the other three?",
    q_pickScam: "Which message is a scam?", q_pickSafe: "Which message is safe?", q_total: "What is the total?",
    q_many: "One {a}: {p}. How many can you buy with {m}?", q_more: "{a}: {p}. You have: {h}. How much more do you need?",
    q_moreto: "How much more makes {g}?", q_fewest: "Pay {x} with the fewest coins and notes (₹1, 2, 5, 10, 20, 50). How many are needed?",
    q_ncoins: "How many {c} coins make {x}?", q_unit: "{q} {unit} for {p}. What does 100 {unit} cost?",
    q_disc: "Price: {p}. Discount: {d}% off. What do you pay?", q_deal: "Price: {p}. Which deal gives the lower price?",
    offPct: "{d}% off", offAmt: "₹{x} off", q_fill: "Fill in the blank",
    games: {
      "quiz-sprint": ["Quiz Sprint", "Answer money questions from all the books. 60 seconds.", "⚡"],
      "daily-quiz": ["Daily Quiz", "The same 5 questions for everyone today. One try a day.", "📅"],
      "need-or-want": ["Need or Want?", "Sort things fast. 60 seconds.", "⚖️"],
      "right-change": ["Right Change", "Work out the change you get back. 60 seconds.", "🧾"],
      "best-buy": ["Best Buy", "Which pack gives more for your money? 60 seconds.", "🛒"],
      "scam-or-safe": ["Scam or Safe?", "Spot the scam message. 60 seconds.", "🛡️"],
      "coin-count": ["Coin Count", "Add up the coins and notes. 60 seconds.", "🪙"]
    }
  },
  hi: {
    navBooks: "किताबें", navPlay: "खेलो और जीतो", signIn: "साइन इन", friend: "दोस्त",
    guestNote: "खाता ज़रूरी नहीं है। मेहमान बनकर हर किताब पढ़ सकते हो।",
    accTitle: "मेरा खाता",
    accIntro: "खाता बनाना ज़रूरी नहीं है। इससे तुम्हारी प्रगति सहेजी जाती है और तुम हर हफ़्ते की प्रतियोगिताओं में भाग ले सकते हो।",
    offNote: "खाते अभी चालू नहीं हैं। बाकी सब पहले की तरह चलता है।",
    tabNew: "नया खाता", tabLogin: "मेरा खाता है",
    pickName: "अपना उपनाम चुनो", adjective: "शब्द 1", animal: "शब्द 2", randomName: "मुझे चौंकाओ",
    nickNote: "उपनाम तय शब्दों और अंकों से बनता है, इसलिए उसमें तुम्हारा असली नाम कभी नहीं होता।",
    pickAvatar: "अपनी तस्वीर चुनो", password: "पासवर्ड", passwordHint: "कम से कम 6 अक्षर। अपना असली नाम मत रखना।",
    consentTitle: "माता-पिता या शिक्षक कृपया पढ़ें",
    consentText: "इस खाते में ये सहेजा जाता है: उपनाम, तस्वीर, पासवर्ड (कूटबद्ध रूप में), कौन-सी किताबें खोली और पढ़ी गईं, क्विज़ के जवाब कैसे बदले, खेल के स्कोर और टोकन। असली नाम, ईमेल, फ़ोन नंबर, फ़ोटो या लोकेशन कभी नहीं सहेजे जाते। दूसरे खिलाड़ियों को सिर्फ़ उपनाम, तस्वीर और स्कोर दिखता है। साइट के मालिक हर उपनाम की गतिविधि देख सकते हैं। खाता किसी भी समय इसी पेज से हटाया जा सकता है। ब्योरा परिचय पेज पर है।",
    consentParent: "मैं माता-पिता या अभिभावक हूँ", consentTeacher: "मैं शिक्षक हूँ",
    consentBox: "मैं सहमत हूँ कि इस बच्चे का खाता बन सकता है, और मैंने पढ़ लिया है कि क्या सहेजा जाता है।",
    create: "मेरा खाता बनाओ", login: "लॉग इन", nick: "उपनाम", logout: "लॉग आउट", working: "कृपया रुको...",
    errNoSession: "शुरू नहीं हो पाया। इंटरनेट जाँचकर फिर कोशिश करो।",
    errBadLogin: "उपनाम या पासवर्ड ग़लत है।", errLocked: "बहुत कोशिशें हो गईं। कृपया 10 मिनट रुको।",
    errTaken: "यह उपनाम लिया जा चुका है। 'मुझे चौंकाओ' दबाओ।", errWeak: "पासवर्ड कम से कम 6 अक्षर का हो और उपनाम से अलग हो।",
    errTooMany: "आज इस डिवाइस पर बहुत खाते बन गए। कल फिर कोशिश करो।", errNet: "सर्वर तक नहीं पहुँच पाए। फिर कोशिश करो।",
    errConsent: "कृपया माता-पिता या शिक्षक चुनें और बॉक्स पर निशान लगाएँ।", errGeneric: "कुछ गड़बड़ हो गई। फिर कोशिश करो।",
    hello: "नमस्ते", tokens: "टोकन", rank: "दर्जा", crowns: "साप्ताहिक ताज",
    nextRank: "{r} बनने के लिए {n} टोकन और चाहिए", topRank: "तुम सबसे ऊँचे दर्जे पर हो!",
    myReading: "मेरी पढ़ाई", qRight: "सही", opened: "बार खोली", readEnd: "बार अंत तक पढ़ी", perfect: "क्विज़ पूरा सही", noReading: "कोई किताब खोलो, वह यहाँ दिखेगी।",
    delTitle: "मेरा खाता हटाओ", delText: "इससे तुम्हारा उपनाम, स्कोर, टोकन और प्रगति हमेशा के लिए हट जाएँगे। इसे वापस नहीं किया जा सकता।",
    delPw: "पक्का करने के लिए पासवर्ड लिखो", delBtn: "सब कुछ हटाओ", deleted: "तुम्हारा खाता हट गया।",
    ranks: ["पैसा", "सिक्का", "नोट", "बचतकर्ता", "बैंकर", "खज़ांची", "गवर्नर"],
    playTitle: "खेलो और जीतो", playSub: "छोटे-छोटे खेल। ज़्यादा स्कोर करो और इस हफ़्ते के लीडरबोर्ड पर ऊपर चढ़ो।",
    guestPlay: "तुम मेहमान की तरह खेल रहे हो: तुम्हारा सबसे अच्छा स्कोर इसी डिवाइस पर रहेगा। लीडरबोर्ड में आने के लिए खाता बनाओ।",
    makeAcc: "खाता बनाओ", goAcc: "मेरा खाता",
    start: "शुरू करो", timeLeft: "समय", score: "स्कोर", over: "समय ख़त्म!", rankNow: "इस हफ़्ते तुम #{n} पर हो", yourScore: "तुम्हारा स्कोर", yourBest: "तुम्हारा सबसे अच्छा",
    saved: "स्कोर सहेजा गया! +{n} टोकन", savedNo: "स्कोर सहेजा गया!", notSaved: "स्कोर सहेजा नहीं जा सका",
    playAgain: "फिर खेलो", back: "खेलों पर वापस", nextQ: "आगे",
    board: "लीडरबोर्ड", thisWeek: "इस हफ़्ते", allTime: "अब तक", overall: "सभी खेल",
    resets: "नया हफ़्ता {d} दिन {h} घंटे में शुरू होगा (सोमवार)", you: "तुम", noScores: "अभी कोई स्कोर नहीं। पहले तुम बनो!",
    hall: "पिछले विजेता", noHall: "पहला हफ़्ता ख़त्म होने के बाद विजेता यहाँ दिखेंगे।",
    prizes: "हर सोमवार हर प्रतियोगिता के पहले 3 को टोकन मिलते हैं: पहले को 50, दूसरे को 30, तीसरे को 20, और पहले स्थान वाले को ताज।",
    boardOff: "ऑनलाइन लीडरबोर्ड अभी चालू नहीं है।",
    dailyDone: "तुम आज का क्विज़ खेल चुके हो। कल फिर आना!",
    correct: "सही!", wrong: "ठीक नहीं",
    q_coin: "यह कुल कितने पैसे हैं?", q_change: "तुमने {pay} दिए। दाम {price} है। बाक़ी कितने मिलेंगे?",
    q_best: "कौन-सा सौदा बेहतर है?", pack: "पैक", for_: "का", scamQ: "यह संदेश धोखा है या सुरक्षित?", needQ: "ज़रूरत या चाहत?",
    scam: "धोखा", safe: "सुरक्षित", perUnit: "प्रति",
    q_pickNeed: "इनमें से कौन-सी चीज़ ज़रूरत है?", q_pickWant: "इनमें से कौन-सी चीज़ चाहत है?", q_odd: "बाक़ी तीन से अलग कौन-सा है?",
    q_pickScam: "कौन-सा संदेश धोखा है?", q_pickSafe: "कौन-सा संदेश सुरक्षित है?", q_total: "कुल कितने रुपये हुए?",
    q_many: "एक {a}: {p}। {m} में कितने मिलेंगे?", q_more: "{a}: {p}। तुम्हारे पास: {h}। और कितने रुपये चाहिए?",
    q_moreto: "{g} पूरे करने के लिए और कितने चाहिए?", q_fewest: "{x} देने के लिए सबसे कम कितने सिक्के और नोट लगेंगे? (₹1, 2, 5, 10, 20, 50)",
    q_ncoins: "{c} के कितने सिक्कों से {x} बनते हैं?", q_unit: "{q} {unit} के {p}। 100 {unit} का दाम कितना है?",
    q_disc: "दाम: {p}। छूट: {d}%। कितने रुपये देने होंगे?", q_deal: "दाम: {p}। किस छूट से दाम कम होगा?",
    offPct: "{d}% की छूट", offAmt: "₹{x} की छूट", q_fill: "खाली जगह भरो",
    games: {
      "quiz-sprint": ["क्विज़ स्प्रिंट", "सभी किताबों के पैसों के सवालों के जवाब दो। 60 सेकंड।", "⚡"],
      "daily-quiz": ["रोज़ का क्विज़", "आज सबके लिए वही 5 सवाल। दिन में एक कोशिश।", "📅"],
      "need-or-want": ["ज़रूरत या चाहत?", "चीज़ों को जल्दी से छाँटो। 60 सेकंड।", "⚖️"],
      "right-change": ["सही बाक़ी पैसे", "वापस मिलने वाले पैसे निकालो। 60 सेकंड।", "🧾"],
      "best-buy": ["सबसे अच्छा सौदा", "किस पैक में पैसों का ज़्यादा फ़ायदा है? 60 सेकंड।", "🛒"],
      "scam-or-safe": ["धोखा या सुरक्षित?", "धोखे वाला संदेश पहचानो। 60 सेकंड।", "🛡️"],
      "coin-count": ["सिक्के गिनो", "सिक्कों और नोटों का जोड़ निकालो। 60 सेकंड।", "🪙"]
    }
  },
  mr: {
    navBooks: "पुस्तके", navPlay: "खेळ आणि जिंक", signIn: "साइन इन", friend: "मित्र",
    guestNote: "खात्याची गरज नाही. पाहुणा म्हणून प्रत्येक पुस्तक वाचता येतं.",
    accTitle: "माझं खातं",
    accIntro: "खातं बनवणं ऐच्छिक आहे. त्यामुळे तुझी प्रगती जतन होते आणि तू दर आठवड्याच्या स्पर्धांत भाग घेऊ शकतोस.",
    offNote: "खाती अजून सुरू केलेली नाहीत. बाकी सगळं पूर्वीसारखंच चालतं.",
    tabNew: "नवं खातं", tabLogin: "माझं खातं आहे",
    pickName: "तुझं टोपणनाव निवड", adjective: "शब्द 1", animal: "शब्द 2", randomName: "मला चकित कर",
    nickNote: "टोपणनाव ठरावीक शब्द आणि अंकांपासून बनतं, म्हणून त्यात तुझं खरं नाव कधीच नसतं.",
    pickAvatar: "तुझं चित्र निवड", password: "पासवर्ड", passwordHint: "किमान 6 अक्षरं. तुझं खरं नाव वापरू नकोस.",
    consentTitle: "पालक किंवा शिक्षकांनी कृपया वाचा",
    consentText: "या खात्यात हे जतन होतं: टोपणनाव, चित्र, पासवर्ड (कूटबद्ध स्वरूपात), कोणती पुस्तकं उघडली आणि वाचली, क्विझची उत्तरं कशी बदलली, खेळांचे गुण आणि टोकन. खरं नाव, ईमेल, फोन नंबर, फोटो किंवा ठिकाण कधीही जतन केलं जात नाही. इतर खेळाडूंना फक्त टोपणनाव, चित्र आणि गुण दिसतात. साइटचे मालक प्रत्येक टोपणनावाची हालचाल पाहू शकतात. खातं कधीही याच पानावरून हटवता येतं. तपशील परिचय पानावर आहेत.",
    consentParent: "मी पालक आहे", consentTeacher: "मी शिक्षक आहे",
    consentBox: "या मुलाचं खातं बनवण्यास माझी संमती आहे, आणि काय जतन होतं ते मी वाचलं आहे.",
    create: "माझं खातं बनव", login: "लॉग इन", nick: "टोपणनाव", logout: "लॉग आउट", working: "कृपया थांब...",
    errNoSession: "सुरू होऊ शकलं नाही. इंटरनेट तपासून पुन्हा प्रयत्न कर.",
    errBadLogin: "टोपणनाव किंवा पासवर्ड चुकला आहे.", errLocked: "खूप प्रयत्न झाले. कृपया 10 मिनिटं थांब.",
    errTaken: "हे टोपणनाव आधीच घेतलं आहे. 'मला चकित कर' दाब.", errWeak: "पासवर्ड किमान 6 अक्षरांचा असावा आणि टोपणनावापेक्षा वेगळा असावा.",
    errTooMany: "आज या डिव्हाइसवर खूप खाती बनली. उद्या पुन्हा प्रयत्न कर.", errNet: "सर्व्हरपर्यंत पोहोचता आलं नाही. पुन्हा प्रयत्न कर.",
    errConsent: "कृपया पालक किंवा शिक्षक निवडा आणि चौकटीत खूण करा.", errGeneric: "काहीतरी चुकलं. पुन्हा प्रयत्न कर.",
    hello: "नमस्कार", tokens: "टोकन", rank: "दर्जा", crowns: "साप्ताहिक मुकुट",
    nextRank: "{r} होण्यासाठी आणखी {n} टोकन हवीत", topRank: "तू सर्वोच्च दर्जावर आहेस!",
    myReading: "माझं वाचन", qRight: "बरोबर", opened: "वेळा उघडलं", readEnd: "वेळा शेवटपर्यंत वाचलं", perfect: "क्विझ पूर्ण बरोबर", noReading: "एखादं पुस्तक उघड, ते इथे दिसेल.",
    delTitle: "माझं खातं हटव", delText: "यामुळे तुझं टोपणनाव, गुण, टोकन आणि प्रगती कायमची हटतात. हे परत करता येत नाही.",
    delPw: "खात्री करण्यासाठी पासवर्ड लिही", delBtn: "सगळं हटव", deleted: "तुझं खातं हटवलं.",
    ranks: ["पैसा", "सिक्का", "नोट", "बचतकार", "बँकर", "खजिनदार", "गव्हर्नर"],
    playTitle: "खेळ आणि जिंक", playSub: "छोटे छोटे खेळ. जास्त गुण मिळव आणि या आठवड्याच्या लीडरबोर्डवर वर चढ.",
    guestPlay: "तू पाहुणा म्हणून खेळतो आहेस: तुझे सर्वोत्तम गुण याच डिव्हाइसवर राहतील. लीडरबोर्डवर येण्यासाठी खातं बनव.",
    makeAcc: "खातं बनव", goAcc: "माझं खातं",
    start: "सुरू कर", timeLeft: "वेळ", score: "गुण", over: "वेळ संपली!", rankNow: "या आठवड्यात तू #{n} वर आहेस", yourScore: "तुझे गुण", yourBest: "तुझे सर्वोत्तम",
    saved: "गुण जतन झाले! +{n} टोकन", savedNo: "गुण जतन झाले!", notSaved: "गुण जतन होऊ शकले नाहीत",
    playAgain: "पुन्हा खेळ", back: "खेळांकडे परत", nextQ: "पुढे",
    board: "लीडरबोर्ड", thisWeek: "या आठवड्यात", allTime: "आतापर्यंत", overall: "सर्व खेळ",
    resets: "नवा आठवडा {d} दिवस {h} तासांत सुरू होईल (सोमवार)", you: "तू", noScores: "अजून गुण नाहीत. पहिला तू हो!",
    hall: "मागील विजेते", noHall: "पहिला आठवडा संपल्यावर विजेते इथे दिसतील.",
    prizes: "दर सोमवारी प्रत्येक स्पर्धेतील पहिल्या 3 जणांना टोकन मिळतात: पहिल्याला 50, दुसऱ्याला 30, तिसऱ्याला 20, आणि पहिल्या क्रमांकाला मुकुट.",
    boardOff: "ऑनलाइन लीडरबोर्ड अजून सुरू केलेला नाही.",
    dailyDone: "तू आजचा क्विझ खेळला आहेस. उद्या पुन्हा ये!",
    correct: "बरोबर!", wrong: "बरोबर नाही",
    q_coin: "हे एकूण किती पैसे आहेत?", q_change: "तू {pay} दिले. किंमत {price} आहे. किती सुट्टे पैसे परत मिळतील?",
    q_best: "कोणती खरेदी जास्त फायद्याची?", pack: "पॅक", for_: "चा", scamQ: "हा संदेश फसवणूक आहे की सुरक्षित?", needQ: "गरज की इच्छा?",
    scam: "फसवणूक", safe: "सुरक्षित", perUnit: "प्रति",
    q_pickNeed: "यापैकी कोणती गोष्ट गरज आहे?", q_pickWant: "यापैकी कोणती गोष्ट इच्छा आहे?", q_odd: "उरलेल्या तिघांपेक्षा वेगळं कोणतं?",
    q_pickScam: "कोणता संदेश फसवणूक आहे?", q_pickSafe: "कोणता संदेश सुरक्षित आहे?", q_total: "एकूण किती रुपये झाले?",
    q_many: "एक {a}: {p}. {m} मध्ये किती मिळतील?", q_more: "{a}: {p}. तुझ्याकडे: {h}. आणखी किती रुपये हवेत?",
    q_moreto: "{g} पूर्ण करायला आणखी किती हवेत?", q_fewest: "{x} देण्यासाठी सर्वात कमी किती नाणी आणि नोटा लागतील? (₹1, 2, 5, 10, 20, 50)",
    q_ncoins: "{c} च्या किती नाण्यांचे {x} होतात?", q_unit: "{q} {unit} चे {p}. 100 {unit} ची किंमत किती?",
    q_disc: "किंमत: {p}. सवलत: {d}%. किती रुपये द्यावे लागतील?", q_deal: "किंमत: {p}. कोणत्या सवलतीने किंमत कमी होईल?",
    offPct: "{d}% सवलत", offAmt: "₹{x} सवलत", q_fill: "रिकाम्या जागी योग्य शब्द भर",
    games: {
      "quiz-sprint": ["क्विझ स्प्रिंट", "सर्व पुस्तकांतील पैशांच्या प्रश्नांची उत्तरं दे. 60 सेकंद.", "⚡"],
      "daily-quiz": ["रोजचा क्विझ", "आज सर्वांसाठी तेच 5 प्रश्न. दिवसातून एकच प्रयत्न.", "📅"],
      "need-or-want": ["गरज की इच्छा?", "वस्तू पटकन वेगळ्या कर. 60 सेकंद.", "⚖️"],
      "right-change": ["बरोबर सुट्टे पैसे", "परत मिळणारे पैसे काढ. 60 सेकंद.", "🧾"],
      "best-buy": ["सर्वोत्तम खरेदी", "कोणत्या पॅकमध्ये पैशांचा जास्त फायदा? 60 सेकंद.", "🛒"],
      "scam-or-safe": ["फसवणूक की सुरक्षित?", "फसवणुकीचा संदेश ओळख. 60 सेकंद.", "🛡️"],
      "coin-count": ["नाणी मोजा", "नाणी आणि नोटांची बेरीज काढ. 60 सेकंद.", "🪙"]
    }
  }
};

/* More words: finish screen, listening, sharing, learning path, certificate, previews. */
Object.assign(window.UI2.en, {
  bigIdea: "Big idea", level: "Level {n} of 5",
  g1: "Start here: the basics", g2: "Everyday money", g3: "Growing and protecting money", g4: "Level up: smarter money choices",
  month: "30 short stories, one a day. Learn the basics of money in 1 month.",
  jStory: "Story", jQuiz: "Quiz", jPromise: "Promise",
  listen: "Listen", stopListen: "Stop", noVoice: "This device has no voice for this language.",
  finTitle: "You finished!", finWell: "Well done, {name}!",
  finStampYes: "Stamp earned. Every quiz answer was right.", finStampNo: "Get every quiz answer right to earn this book's stamp.",
  finCount: "Stamps: {n} of {m}", finNext: "Up next",
  qsum: "Quiz score: {n} of {m} right", qDev: "Saved on this device. Log in to keep it on your account.", qAcc: "Saved to your account.",
  copyLink: "Copy link", copied: "Link copied", telegram: "Telegram", shareTitle: "Share this book", qrAlt: "QR code that opens this book", qrNote: "Scan to open this book",
  certBtn: "Print my certificate", certTitle: "Certificate of Money Smarts", certTiers: ["Money Starter", "Money Explorer", "Money Champion", "Money Master"],
  certThis: "This certifies that", certText: "has earned {n} stamps by reading Sikka Stories and answering every quiz question right.", certDate: "Date", certNone: "Earn at least 5 stamps to print a certificate.", certBack: "Back to the books",
  peekT: "A peek inside", peek1: "A story page", peek2: "A quiz", peek3: "Your promise",
  flyerHead: "Free money stories for children", flyerSub: "Read in English, Hindi or Marathi. You are the hero of every story. No sign-up needed.", flyerScan: "Scan to start reading", flyerPrint: "Print this flyer", flyerLink: "Printable flyer"
});
Object.assign(window.UI2.hi, {
  bigIdea: "मुख्य बात", level: "स्तर {n} / 5",
  g1: "यहाँ से शुरू करो: बुनियादी बातें", g2: "रोज़मर्रा के पैसे", g3: "पैसे बढ़ाना और बचाना", g4: "आगे बढ़ो: समझदार पैसों के फ़ैसले",
  month: "30 छोटी कहानियाँ, रोज़ एक। एक महीने में पैसों की बुनियादी बातें सीखो।",
  jStory: "कहानी", jQuiz: "क्विज़", jPromise: "वादा",
  listen: "सुनो", stopListen: "रोको", noVoice: "इस डिवाइस में इस भाषा की आवाज़ नहीं है।",
  finTitle: "तुमने पूरी कर ली!", finWell: "शाबाश, {name}!",
  finStampYes: "स्टैम्प मिल गया। क्विज़ के सारे जवाब सही थे।", finStampNo: "इस किताब का स्टैम्प पाने के लिए क्विज़ के सारे जवाब सही करो।",
  finCount: "स्टैम्प: {n} / {m}", finNext: "अगली किताब",
  qsum: "क्विज़ स्कोर: {m} में से {n} सही", qDev: "इस डिवाइस पर सेव है। अकाउंट में रखने के लिए लॉग इन करो।", qAcc: "तुम्हारे अकाउंट में सेव है।",
  copyLink: "लिंक कॉपी करो", copied: "लिंक कॉपी हो गया", telegram: "टेलीग्राम", shareTitle: "यह किताब शेयर करो", qrAlt: "इस किताब को खोलने वाला QR कोड", qrNote: "इस किताब को खोलने के लिए स्कैन करो",
  certBtn: "मेरा प्रमाणपत्र प्रिंट करो", certTitle: "पैसों की समझ का प्रमाणपत्र", certTiers: ["पैसा शुरुआती", "पैसा खोजी", "पैसा चैंपियन", "पैसा मास्टर"],
  certThis: "यह प्रमाणित करता है कि", certText: "ने सिक्का स्टोरीज़ पढ़कर और क्विज़ के हर सवाल का सही जवाब देकर {n} स्टैम्प कमाए हैं।", certDate: "तारीख", certNone: "प्रमाणपत्र प्रिंट करने के लिए कम से कम 5 स्टैम्प कमाओ।", certBack: "किताबों पर वापस",
  peekT: "अंदर की झलक", peek1: "कहानी का पन्ना", peek2: "क्विज़", peek3: "तुम्हारा वादा",
  flyerHead: "बच्चों के लिए मुफ़्त पैसों की कहानियाँ", flyerSub: "अंग्रेज़ी, हिंदी या मराठी में पढ़ो। हर कहानी के हीरो तुम हो। साइन-अप की ज़रूरत नहीं।", flyerScan: "पढ़ना शुरू करने के लिए स्कैन करो", flyerPrint: "यह फ्लायर प्रिंट करो", flyerLink: "प्रिंट करने वाला फ्लायर"
});
Object.assign(window.UI2.mr, {
  bigIdea: "मुख्य कल्पना", level: "पातळी {n} / 5",
  g1: "इथून सुरू कर: मूलभूत गोष्टी", g2: "रोजचे पैसे", g3: "पैसे वाढवणे आणि जपणे", g4: "पुढे जा: शहाणे पैशांचे निर्णय",
  month: "30 छोट्या गोष्टी, रोज एक. एका महिन्यात पैशांच्या मूलभूत गोष्टी शिका.",
  jStory: "गोष्ट", jQuiz: "प्रश्नमंजुषा", jPromise: "वचन",
  listen: "ऐक", stopListen: "थांबव", noVoice: "या उपकरणात या भाषेचा आवाज नाही.",
  finTitle: "तू पूर्ण केलंस!", finWell: "शाब्बास, {name}!",
  finStampYes: "स्टॅम्प मिळाला. प्रश्नमंजुषेची सगळी उत्तरं बरोबर होती.", finStampNo: "या पुस्तकाचा स्टॅम्प मिळवण्यासाठी प्रश्नमंजुषेची सगळी उत्तरं बरोबर दे.",
  finCount: "स्टॅम्प: {n} / {m}", finNext: "पुढचं पुस्तक",
  qsum: "प्रश्नमंजुषा गुण: {m} पैकी {n} बरोबर", qDev: "या उपकरणावर जतन केलं आहे. खात्यात ठेवण्यासाठी लॉग इन कर.", qAcc: "तुझ्या खात्यात जतन केलं आहे.",
  copyLink: "लिंक कॉपी कर", copied: "लिंक कॉपी झाली", telegram: "टेलिग्राम", shareTitle: "हे पुस्तक शेअर कर", qrAlt: "हे पुस्तक उघडणारा QR कोड", qrNote: "हे पुस्तक उघडण्यासाठी स्कॅन कर",
  certBtn: "माझं प्रमाणपत्र प्रिंट कर", certTitle: "पैशांच्या समजुतीचं प्रमाणपत्र", certTiers: ["पैसा सुरुवातीचा", "पैसा शोधक", "पैसा चॅम्पियन", "पैसा मास्टर"],
  certThis: "हे प्रमाणित करतं की", certText: "ने सिक्का स्टोरीज वाचून आणि प्रश्नमंजुषेच्या प्रत्येक प्रश्नाचं बरोबर उत्तर देऊन {n} स्टॅम्प मिळवले आहेत.", certDate: "तारीख", certNone: "प्रमाणपत्र प्रिंट करण्यासाठी किमान 5 स्टॅम्प मिळव.", certBack: "पुस्तकांकडे परत",
  peekT: "आतली झलक", peek1: "गोष्टीचं पान", peek2: "प्रश्नमंजुषा", peek3: "तुझं वचन",
  flyerHead: "मुलांसाठी मोफत पैशांच्या गोष्टी", flyerSub: "इंग्रजी, हिंदी किंवा मराठीत वाच. प्रत्येक गोष्टीचा हीरो तू आहेस. साइन-अपची गरज नाही.", flyerScan: "वाचायला सुरुवात करण्यासाठी स्कॅन कर", flyerPrint: "हा फ्लायर प्रिंट कर", flyerLink: "प्रिंट करण्याचा फ्लायर"
});

Object.assign(window.UI2.en, { navMain: "Main menu", peekA1: "Story page from a Sikka Stories book", peekA2: "Quiz page with questions to answer", peekA3: "Promise page that a child can sign" });
Object.assign(window.UI2.hi, {
  navMain: "मुख्य मेनू", peekA1: "सिक्का स्टोरीज़ की किताब का कहानी वाला पन्ना", peekA2: "सवालों वाला क्विज़ का पन्ना", peekA3: "वादे का पन्ना, जिस पर बच्चा हस्ताक्षर कर सकता है",
  adjN: ["बहादुर", "समझदार", "खुश", "फुर्तीला", "शांत", "निडर", "बुद्धिमान", "भाग्यशाली", "दयालु", "चतुर", "खिला-खिला", "ताकतवर", "कोमल", "चमकीला", "तेज़", "स्वाभिमानी"],
  nounN: ["बाघ", "पांडा", "गरुड़", "डॉल्फ़िन", "बाज़", "शेर", "ऊदबिलाव", "कोआला", "गैंडा", "मोर", "तोता", "खरगोश", "कछुआ", "बंदर", "ज़ेबरा", "हाथी"]
});
Object.assign(window.UI2.mr, {
  navMain: "मुख्य मेनू", peekA1: "सिक्का स्टोरीजच्या पुस्तकातलं गोष्टीचं पान", peekA2: "प्रश्न असलेलं प्रश्नमंजुषेचं पान", peekA3: "वचनाचं पान, ज्यावर मूल सही करू शकतं",
  adjN: ["शूर", "हुशार", "आनंदी", "चपळ", "शांत", "धाडसी", "ज्ञानी", "भाग्यवान", "दयाळू", "चतुर", "हसरा", "बलवान", "सौम्य", "तेजस्वी", "वेगवान", "स्वाभिमानी"],
  nounN: ["वाघ", "पांडा", "गरुड", "डॉल्फिन", "ससाणा", "सिंह", "पाणमांजर", "कोआला", "गेंडा", "मोर", "पोपट", "ससा", "कासव", "माकड", "झेब्रा", "हत्ती"]
});

/* ---------------------------------------------------------------------------
   New strings: Book of the week, Play and win challenge, Teacher corner, class print,
   class certificates, progress, install button and the book menu.
   Every Hindi and Marathi line below is marked // CHECK so a native reader can review it.
   Also to check: the hall heading "Past winners" above (hi: पिछले विजेता, mr: मागील विजेते).
   --------------------------------------------------------------------------- */
(function () {
  var N = {
    en: {
      navTeachers: "For teachers",
      botwT: "Book of the week", botwRead: "Read now", botwChal: "This week's challenge", dateTo: " to ", comingNext: "Coming next",
      playStripT: "Play and win this week", playNow: "Play now",
      chalT: "This week's challenge", chalLinked: "Linked to this week's book", noScoresWeek: "No scores yet this week. Be the first!",
      viewsN: "{n} visits",
      aboutViews: "Each visit adds one to an anonymous total that is shown at the top of the page. Only the number is stored, nothing about the visitor.",
      stampZero: "Get every quiz answer right to earn your first stamp", dayOf: "Day {n} of 30", welcome: "Welcome back, {name}",
      finCert: "Print my certificate",
      installBtn: "Save Sikka Stories to your phone", installIos: "On iPhone: tap the Share button, then tap Add to Home Screen.",
      installNote: "Books you have opened keep working without mobile data",
      saveMenu: "Save, print, share", pdfAs: "Save as PDF in {l}", blankN: "Blank {n}",
      tTitle: "For teachers",
      tIntro: "Sikka Stories is free and needs no sign-up. Every book prints as 12 A5 pages, and page 12 has the answer key.",
      tPlanT: "30 day class plan", tPlanSub: "One book a day for 30 days. Read it together, then talk about the big idea.",
      tDay: "Day", tBook: "Book", tTopic: "Topic", tIdea: "Big idea", tTalk: "Talk about it", tRead: "Read", tWs: "Print worksheet",
      tAllT: "Print every worksheet", tAllSub: "The quiz pages with answer keys for all 30 books, in one print job.",
      tLang: "Language", tAllBtn: "Print all 30 worksheets", tPrep: "Preparing {n} books",
      tClassT: "Class print: every child is the hero", tClassSub: "Print one book for the whole class. Every copy has that child's own name.",
      cpBook: "Book", cpLang: "Language", cpWhat: "What to print", cpFull: "Full book (12 pages each)", cpQuiz: "Quiz pages only (pages 10 to 12 each)",
      cpCount: "Number of learners", cpRows: "Learners", cpName: "Name", cpPaste: "Paste a list of names, one per line", cpUse: "Use this list",
      cpSetAll: "Set all to", cpKey: "Answer keys", cpKeyNo: "No answer key on student copies", cpKeyAll: "Answer key on every copy",
      cpTeacher: "Add one teacher copy with answers at the end", cpPrint: "Print", cpClear: "Clear class list",
      cpClearAsk: "Clear the whole class list from this device?", cpShrinkAsk: "This will remove learners who already have names. Continue?",
      cpPrivacy: "The names stay on this device only and are never sent anywhere.",
      cpTotal: "{n} learners × {p} pages = {t} A5 pages", cpTotalT: " + teacher copy ({p} pages)",
      cpGroupsNote: "That is a lot of paper. Print in groups instead:", cpGroup: "Print learners {a} to {b}",
      cpEmptyWarn: "{n} rows have no name.", cpFix: "Go back and fix", cpFriend: "Print them with the friendly word",
      cpDup: "same name as row {n}", cpPasteCut: "Only the first 60 names were used.", cpPasteLong: "Some names were longer than 20 characters and were cut.",
      cpTeacherLabel: "Teacher copy with answers", rowN: "Learner {n}", cpTeacherOnly: "The teacher copy prints with the last group.",
      ccT: "Class certificates", ccSub: "Print one certificate for each learner in the class list above.", ccTier: "Certificate level", ccN: "Books finished (5 to 30)", ccPrint: "Print certificates",
      tFlyerT: "Printable flyer", tFlyerSub: "A one page flyer with a QR code, to help Sikka Stories reach more children."
    },
    hi: {
      navTeachers: "शिक्षकों के लिए", // CHECK
      botwT: "इस हफ़्ते की किताब", botwRead: "अभी पढ़ो", botwChal: "इस हफ़्ते की चुनौती", dateTo: " से ", comingNext: "जल्द आ रही है", // CHECK
      playStripT: "इस हफ़्ते खेलो और जीतो", playNow: "अभी खेलो", // CHECK
      chalT: "इस हफ़्ते की चुनौती", chalLinked: "इस हफ़्ते की किताब से जुड़ा", noScoresWeek: "इस हफ़्ते अभी कोई स्कोर नहीं। पहले तुम बनो!", // CHECK
      viewsN: "{n} बार देखा गया", // CHECK
      aboutViews: "हर बार कोई साइट खोलता है तो एक बेनाम कुल संख्या में एक जुड़ जाता है, जो पन्ने के ऊपर दिखती है। सिर्फ़ संख्या सेव होती है, देखने वाले के बारे में कुछ नहीं।", // CHECK
      stampZero: "क्विज़ के हर सवाल का सही जवाब दो और अपना पहला स्टैम्प कमाओ", dayOf: "दिन {n} / 30", welcome: "फिर से स्वागत है, {name}", // CHECK
      finCert: "मेरा प्रमाणपत्र प्रिंट करो", // CHECK
      installBtn: "सिक्का स्टोरीज़ को अपने फ़ोन में सेव करो", installIos: "iPhone पर: शेयर बटन दबाओ, फिर \"होम स्क्रीन में जोड़ें\" दबाओ।", // CHECK
      installNote: "जो किताबें तुमने खोली हैं, वे मोबाइल डेटा के बिना भी चलती रहेंगी", // CHECK
      saveMenu: "सेव, प्रिंट, शेयर", pdfAs: "{l} में PDF सेव करो", blankN: "खाली जगह {n}", // CHECK
      tTitle: "शिक्षकों के लिए", // CHECK
      tIntro: "सिक्का स्टोरीज़ मुफ़्त है और इसमें साइन अप की ज़रूरत नहीं। हर किताब 12 A5 पन्नों में प्रिंट होती है, और पन्ना 12 पर उत्तर-कुंजी है।", // CHECK
      tPlanT: "30 दिन की कक्षा योजना", tPlanSub: "30 दिन, रोज़ एक किताब। साथ में पढ़ें, फिर मुख्य विचार पर बात करें।", // CHECK
      tDay: "दिन", tBook: "किताब", tTopic: "विषय", tIdea: "मुख्य विचार", tTalk: "बातचीत का सवाल", tRead: "पढ़ें", tWs: "वर्कशीट प्रिंट करें", // CHECK
      tAllT: "सारी वर्कशीट प्रिंट करें", tAllSub: "सभी 30 किताबों के क्विज़ पन्ने, उत्तर-कुंजी के साथ, एक ही प्रिंट में।", // CHECK
      tLang: "भाषा", tAllBtn: "सभी 30 वर्कशीट प्रिंट करें", tPrep: "{n} किताबें तैयार हो रही हैं", // CHECK
      tClassT: "कक्षा के लिए प्रिंट: हर बच्चा हीरो", tClassSub: "पूरी कक्षा के लिए एक किताब प्रिंट करें। हर प्रति पर उसी बच्चे का नाम होगा।", // CHECK
      cpBook: "किताब", cpLang: "भाषा", cpWhat: "क्या प्रिंट करना है", cpFull: "पूरी किताब (हर प्रति 12 पन्ने)", cpQuiz: "सिर्फ़ क्विज़ पन्ने (हर प्रति पन्ने 10 से 12)", // CHECK
      cpCount: "विद्यार्थियों की संख्या", cpRows: "विद्यार्थी", cpName: "नाम", cpPaste: "नामों की सूची चिपकाएँ, हर पंक्ति में एक नाम", cpUse: "यह सूची इस्तेमाल करें", // CHECK
      cpSetAll: "सभी को यह करें", cpKey: "उत्तर-कुंजी", cpKeyNo: "विद्यार्थी की प्रति पर उत्तर-कुंजी नहीं", cpKeyAll: "हर प्रति पर उत्तर-कुंजी", // CHECK
      cpTeacher: "अंत में उत्तरों के साथ एक शिक्षक प्रति जोड़ें", cpPrint: "प्रिंट करें", cpClear: "कक्षा की सूची मिटाएँ", // CHECK
      cpClearAsk: "इस डिवाइस से पूरी कक्षा की सूची मिटा दें?", cpShrinkAsk: "इससे नाम भरे हुए विद्यार्थी हट जाएँगे। आगे बढ़ें?", // CHECK
      cpPrivacy: "नाम सिर्फ़ इसी डिवाइस पर रहते हैं और कहीं नहीं भेजे जाते।", // CHECK
      cpTotal: "{n} विद्यार्थी × {p} पन्ने = {t} A5 पन्ने", cpTotalT: " + शिक्षक प्रति ({p} पन्ने)", // CHECK
      cpGroupsNote: "इसमें बहुत काग़ज़ लगेगा। समूहों में प्रिंट करें:", cpGroup: "विद्यार्थी {a} से {b} प्रिंट करें", // CHECK
      cpEmptyWarn: "{n} पंक्तियों में नाम नहीं है।", cpFix: "वापस जाएँ और नाम भरें", cpFriend: "\"दोस्त\" शब्द के साथ प्रिंट करें", // CHECK
      cpDup: "पंक्ति {n} जैसा ही नाम", cpPasteCut: "सिर्फ़ पहले 60 नाम लिए गए।", cpPasteLong: "कुछ नाम 20 अक्षरों से लंबे थे, उन्हें छोटा किया गया।", // CHECK
      cpTeacherLabel: "शिक्षक प्रति, उत्तरों के साथ", rowN: "विद्यार्थी {n}", cpTeacherOnly: "शिक्षक प्रति आख़िरी समूह के साथ प्रिंट होती है।", // CHECK
      ccT: "कक्षा के प्रमाणपत्र", ccSub: "ऊपर की कक्षा-सूची के हर विद्यार्थी के लिए एक प्रमाणपत्र प्रिंट करें।", ccTier: "प्रमाणपत्र का स्तर", ccN: "पूरी की गई किताबें (5 से 30)", ccPrint: "प्रमाणपत्र प्रिंट करें", // CHECK
      tFlyerT: "प्रिंट करने वाला फ्लायर", tFlyerSub: "QR कोड वाला एक पन्ने का फ्लायर, ताकि सिक्का स्टोरीज़ और बच्चों तक पहुँचे।" // CHECK
    },
    mr: {
      navTeachers: "शिक्षकांसाठी", // CHECK
      botwT: "या आठवड्याचं पुस्तक", botwRead: "आता वाच", botwChal: "या आठवड्याचं आव्हान", dateTo: " ते ", comingNext: "लवकरच येत आहे", // CHECK
      playStripT: "या आठवड्यात खेळ आणि जिंक", playNow: "आता खेळ", // CHECK
      chalT: "या आठवड्याचं आव्हान", chalLinked: "या आठवड्याच्या पुस्तकाशी जोडलेलं", noScoresWeek: "या आठवड्यात अजून गुण नाहीत. पहिला तू हो!", // CHECK
      viewsN: "{n} वेळा पाहिले", // CHECK
      aboutViews: "प्रत्येक भेटीमुळे एका निनावी एकूण संख्येत एकाची भर पडते, जी पानाच्या वरच्या भागात दिसते. फक्त संख्या साठवली जाते, पाहणाऱ्याबद्दल काहीही नाही.", // CHECK
      stampZero: "प्रश्नमंजुषेच्या प्रत्येक प्रश्नाचं बरोबर उत्तर दे आणि तुझा पहिला स्टॅम्प मिळव", dayOf: "दिवस {n} / 30", welcome: "पुन्हा स्वागत आहे, {name}", // CHECK
      finCert: "माझं प्रमाणपत्र प्रिंट कर", // CHECK
      installBtn: "सिक्का स्टोरीज तुझ्या फोनमध्ये सेव कर", installIos: "iPhone वर: शेअर बटण दाब, मग \"होम स्क्रीनवर जोडा\" दाब.", // CHECK
      installNote: "तू उघडलेली पुस्तकं मोबाइल डेटाशिवायही चालत राहतील", // CHECK
      saveMenu: "सेव, प्रिंट, शेअर", pdfAs: "{l} मध्ये PDF सेव कर", blankN: "रिकामी जागा {n}", // CHECK
      tTitle: "शिक्षकांसाठी", // CHECK
      tIntro: "सिक्का स्टोरीज मोफत आहे आणि साइन अप करण्याची गरज नाही. प्रत्येक पुस्तक 12 A5 पानांत प्रिंट होतं आणि पान 12 वर उत्तरसूची असते.", // CHECK
      tPlanT: "30 दिवसांची वर्गयोजना", tPlanSub: "30 दिवस, रोज एक पुस्तक. एकत्र वाचा, मग मुख्य कल्पनेवर बोला.", // CHECK
      tDay: "दिवस", tBook: "पुस्तक", tTopic: "विषय", tIdea: "मुख्य कल्पना", tTalk: "चर्चेचा प्रश्न", tRead: "वाचा", tWs: "वर्कशीट प्रिंट करा", // CHECK
      tAllT: "सर्व वर्कशीट प्रिंट करा", tAllSub: "सर्व 30 पुस्तकांची प्रश्नमंजुषेची पानं, उत्तरसूचीसह, एकाच प्रिंटमध्ये.", // CHECK
      tLang: "भाषा", tAllBtn: "सर्व 30 वर्कशीट प्रिंट करा", tPrep: "{n} पुस्तकं तयार होत आहेत", // CHECK
      tClassT: "वर्गासाठी प्रिंट: प्रत्येक मूल हीरो", tClassSub: "संपूर्ण वर्गासाठी एक पुस्तक प्रिंट करा. प्रत्येक प्रतीवर त्या मुलाचं स्वतःचं नाव असेल.", // CHECK
      cpBook: "पुस्तक", cpLang: "भाषा", cpWhat: "काय प्रिंट करायचं", cpFull: "पूर्ण पुस्तक (प्रत्येक प्रत 12 पानं)", cpQuiz: "फक्त प्रश्नमंजुषेची पानं (प्रत्येक प्रत पान 10 ते 12)", // CHECK
      cpCount: "विद्यार्थ्यांची संख्या", cpRows: "विद्यार्थी", cpName: "नाव", cpPaste: "नावांची यादी चिकटवा, प्रत्येक ओळीत एक नाव", cpUse: "ही यादी वापरा", // CHECK
      cpSetAll: "सर्वांना हे करा", cpKey: "उत्तरसूची", cpKeyNo: "विद्यार्थ्याच्या प्रतीवर उत्तरसूची नको", cpKeyAll: "प्रत्येक प्रतीवर उत्तरसूची", // CHECK
      cpTeacher: "शेवटी उत्तरांसह एक शिक्षक प्रत जोडा", cpPrint: "प्रिंट करा", cpClear: "वर्गाची यादी पुसा", // CHECK
      cpClearAsk: "या उपकरणावरून संपूर्ण वर्गाची यादी पुसायची?", cpShrinkAsk: "यामुळे नावं भरलेले विद्यार्थी निघून जातील. पुढे जायचं?", // CHECK
      cpPrivacy: "नावं फक्त याच उपकरणावर राहतात आणि कुठेही पाठवली जात नाहीत.", // CHECK
      cpTotal: "{n} विद्यार्थी × {p} पानं = {t} A5 पानं", cpTotalT: " + शिक्षक प्रत ({p} पानं)", // CHECK
      cpGroupsNote: "यासाठी खूप कागद लागेल. गटांमध्ये प्रिंट करा:", cpGroup: "विद्यार्थी {a} ते {b} प्रिंट करा", // CHECK
      cpEmptyWarn: "{n} ओळींमध्ये नाव नाही.", cpFix: "परत जा आणि नावं भरा", cpFriend: "\"मित्र\" या शब्दासह प्रिंट करा", // CHECK
      cpDup: "ओळ {n} सारखंच नाव", cpPasteCut: "फक्त पहिली 60 नावं घेतली.", cpPasteLong: "काही नावं 20 अक्षरांपेक्षा मोठी होती, ती लहान केली.", // CHECK
      cpTeacherLabel: "शिक्षक प्रत, उत्तरांसह", rowN: "विद्यार्थी {n}", cpTeacherOnly: "शिक्षक प्रत शेवटच्या गटासोबत प्रिंट होते.", // CHECK
      ccT: "वर्गाची प्रमाणपत्रं", ccSub: "वरील वर्गयादीतील प्रत्येक विद्यार्थ्यासाठी एक प्रमाणपत्र प्रिंट करा.", ccTier: "प्रमाणपत्राचा स्तर", ccN: "पूर्ण केलेली पुस्तकं (5 ते 30)", ccPrint: "प्रमाणपत्रं प्रिंट करा", // CHECK
      tFlyerT: "प्रिंट करण्याचा फ्लायर", tFlyerSub: "QR कोड असलेला एका पानाचा फ्लायर, म्हणजे सिक्का स्टोरीज आणखी मुलांपर्यंत पोहोचेल." // CHECK
    }
  };
  Object.keys(N).forEach(function (l) { Object.keys(N[l]).forEach(function (k) { window.UI2[l][k] = N[l][k]; }); });
})();
