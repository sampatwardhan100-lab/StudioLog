// StudioLog screen language: Hindi (hi) and Marathi (mr) in full; Gujarati, Bengali, Tamil, Telugu and Kannada for the main screens (js/i18n-more.js).
// Translates the app's own wording on screen only — your data, invoice PDFs and messages to clients stay as they are.
// Everyday studio words (GST, invoice, mixing, UPI) stay the way people say them.

const D = {
  // navigation & titles
  'Board': ['बोर्ड', 'बोर्ड'], 'Quick': ['झटपट', 'झटपट'], 'Ledger': ['खाता', 'खातेवही'], 'Invoices': ['इनवॉइस', 'इनवॉइस'], 'Clients': ['क्लाइंट', 'क्लायंट'],
  'More': ['और', 'अधिक'], 'Reports': ['रिपोर्ट', 'अहवाल'], 'Settings': ['सेटिंग्स', 'सेटिंग्ज'], 'Files': ['फ़ाइलें', 'फाइल्स'], 'Profiles': ['प्रोफ़ाइल', 'प्रोफाइल'],
  'Profile': ['प्रोफ़ाइल', 'प्रोफाइल'], 'Quotations': ['कोटेशन', 'कोटेशन'], 'Credit notes': ['क्रेडिट नोट', 'क्रेडिट नोट'], 'Drafts': ['ड्राफ़्ट', 'मसुदे'],
  // statuses
  'Unbilled': ['बिल बाकी', 'बिल बाकी'], 'Invoiced': ['इनवॉइस भेजा', 'इनवॉइस पाठवले'], 'Paid': ['पैसे मिले', 'पैसे मिळाले'], 'Booked': ['बुक', 'बुक केले'],
  'To finish': ['अधूरा', 'अपूर्ण'], 'Unpaid': ['बकाया', 'थकीत'], 'Overdue': ['देरी', 'मुदत संपली'], 'Draft': ['ड्राफ़्ट', 'मसुदा'], 'Part-paid': ['आंशिक भुगतान', 'अंशतः भरले'],
  'Cancelled': ['रद्द', 'रद्द'], 'Later': ['बाद में', 'नंतर'], 'Active': ['चालू', 'सुरू'], 'Not synced': ['सिंक नहीं', 'सिंक नाही'], 'Synced': ['सिंक हुआ', 'सिंक झाले'], 'Offline': ['ऑफ़लाइन', 'ऑफलाइन'],
  'Not signed in': ['साइन इन नहीं', 'साइन इन नाही'], 'Advance': ['एडवांस', 'आगाऊ'], 'Part payment': ['आंशिक भुगतान', 'अंशतः भरणा'],
  // common buttons
  'Close': ['बंद करें', 'बंद करा'], 'Save': ['सेव करें', 'जतन करा'], 'Cancel': ['रद्द करें', 'रद्द करा'], 'Delete': ['हटाएँ', 'हटवा'], 'Edit': ['बदलें', 'बदला'], 'Done': ['हो गया', 'झाले'],
  'Copy': ['कॉपी', 'कॉपी'], 'Share': ['शेयर करें', 'शेअर करा'], 'Share…': ['शेयर करें…', 'शेअर करा…'], 'Undo': ['वापस लें', 'पूर्ववत'], 'Redo': ['फिर से', 'पुन्हा करा'], 'Search': ['खोजें', 'शोधा'],
  'Next': ['आगे', 'पुढे'], 'Skip': ['छोड़ें', 'वगळा'], 'Create': ['बनाएँ', 'तयार करा'], 'Upload': ['अपलोड करें', 'अपलोड करा'], 'Install': ['इंस्टॉल करें', 'इन्स्टॉल करा'], 'Install app': ['ऐप इंस्टॉल करें', 'ॲप इन्स्टॉल करा'],
  'Select': ['चुनें', 'निवडा'], 'Manage': ['संभालें', 'व्यवस्थापन'], 'Preview': ['झलक', 'पूर्वावलोकन'], 'Remind': ['याद दिलाएँ', 'आठवण द्या'], 'Log': ['लॉग करें', 'नोंद करा'], 'Log it': ['लॉग करें', 'नोंद करा'],
  'Open now': ['अभी खोलें', 'आता उघडा'], 'Clear all': ['सब हटाएँ', 'सर्व काढा'], 'Show entries': ['एंट्री दिखाएँ', 'नोंदी दाखवा'], 'Accept': ['स्वीकार करें', 'स्वीकारा'], 'Decline': ['मना करें', 'नाकारा'],
  'Leave': ['छोड़ें', 'सोडा'], 'Remove': ['हटाएँ', 'काढा'], 'Open': ['खोलें', 'उघडा'], 'View': ['देखें', 'पाहा'], 'Email': ['ईमेल', 'ईमेल'], 'WhatsApp': ['WhatsApp', 'WhatsApp'],
  'Start now': ['अभी शुरू करें', 'आता सुरू करा'], 'Statement': ['स्टेटमेंट', 'स्टेटमेंट'], 'Entries': ['एंट्री', 'नोंदी'], 'Make invoice': ['इनवॉइस बनाएँ', 'इनवॉइस बनवा'],
  'Send PDF': ['PDF भेजें', 'PDF पाठवा'], 'Record payment': ['भुगतान दर्ज करें', 'पैसे मिळाल्याची नोंद'], 'Payment reminder': ['भुगतान रिमाइंडर', 'पैशांची आठवण'], 'More actions': ['और विकल्प', 'आणखी पर्याय'],
  'Download PDF': ['PDF डाउनलोड', 'PDF डाउनलोड'], 'Open / Print': ['खोलें / प्रिंट', 'उघडा / प्रिंट'], 'Copy message text': ['संदेश कॉपी करें', 'संदेश कॉपी करा'], 'WhatsApp message': ['WhatsApp संदेश', 'WhatsApp संदेश'],
  'Duplicate, credit note…': ['कॉपी, क्रेडिट नोट…', 'कॉपी, क्रेडिट नोट…'], 'Save draft': ['ड्राफ़्ट सेव करें', 'मसुदा जतन करा'], 'Issue invoice': ['इनवॉइस जारी करें', 'इनवॉइस जारी करा'],
  'Back up': ['बैकअप', 'बॅकअप'], 'Back up now': ['अभी बैकअप लें', 'आता बॅकअप घ्या'], 'Back up your data': ['अपने डेटा का बैकअप लें', 'तुमच्या डेटाचा बॅकअप घ्या'],
  // board
  'This month': ['इस महीने', 'या महिन्यात'], 'Last month': ['पिछला महीना', 'मागील महिना'], '6 months': ['6 महीने', '6 महिने'], 'This FY': ['यह वित्त वर्ष', 'हे आर्थिक वर्ष'], 'All time': ['शुरू से', 'सुरुवातीपासून'],
  'To collect · all time': ['वसूली बाकी · शुरू से', 'येणे बाकी · सुरुवातीपासून'], 'Not invoiced yet': ['अभी इनवॉइस नहीं', 'अजून इनवॉइस नाही'], 'Invoices unpaid': ['बकाया इनवॉइस', 'थकीत इनवॉइस'],
  'not invoiced yet': ['अभी इनवॉइस नहीं', 'अजून इनवॉइस नाही'], 'awaiting payment': ['भुगतान बाकी', 'पैसे येणे बाकी'], 'money received': ['पैसे मिले', 'पैसे मिळाले'],
  'By the date of the work · the three add up to the total': ['काम की तारीख़ के हिसाब से · तीनों मिलकर कुल', 'कामाच्या तारखेनुसार · तिन्ही मिळून एकूण'],
  'What do these mean?': ['इनका मतलब क्या है?', 'याचा अर्थ काय?'], '+ Set a monthly goal': ['+ महीने का लक्ष्य रखें', '+ महिन्याचे लक्ष्य ठरवा'], 'Monthly goal': ['महीने का लक्ष्य', 'महिन्याचे लक्ष्य'],
  'To follow up': ['याद दिलाना है', 'पाठपुरावा करायचा'], 'Upcoming': ['आने वाले', 'येणारे'], 'Bookings to confirm': ['पक्की करनी बुकिंग', 'खात्री करायच्या बुकिंग'], 'Did these happen?': ['क्या ये हुए?', 'हे झाले का?'],
  'Did they happen?': ['क्या ये हुए?', 'हे झाले का?'], 'Didn’t happen': ['नहीं हुआ', 'झाले नाही'], 'Latest entries': ['ताज़ा एंट्री', 'अलीकडील नोंदी'], 'Backlog by client': ['क्लाइंट के हिसाब से बाकी', 'क्लायंटनुसार बाकी'],
  'Shortcuts': ['शॉर्टकट', 'शॉर्टकट'], 'My shortcuts': ['मेरे शॉर्टकट', 'माझे शॉर्टकट'], 'Add a shortcut': ['शॉर्टकट जोड़ें', 'शॉर्टकट जोडा'], 'Add shortcut': ['शॉर्टकट जोड़ें', 'शॉर्टकट जोडा'],
  'Customise Board': ['बोर्ड बदलें', 'बोर्ड बदला'], 'Sections': ['हिस्से', 'विभाग'], 'At a glance': ['एक नज़र में', 'एका नजरेत'], 'No client yet': ['अभी क्लाइंट नहीं', 'अजून क्लायंट नाही'],
  'Not counted': ['गिनती में नहीं', 'मोजले नाही'], 'Nothing unbilled.': ['कुछ भी बिल बाकी नहीं।', 'काहीही बिल बाकी नाही.'], 'No bookings': ['कोई बुकिंग नहीं', 'बुकिंग नाही'],
  'Tap to book a session': ['सेशन बुक करने के लिए टैप करें', 'सेशन बुक करण्यासाठी टॅप करा'], 'Received this month': ['इस महीने मिले', 'या महिन्यात मिळाले'], 'Pending payments': ['बाकी भुगतान', 'येणे बाकी'],
  'Waiting to be paid': ['भुगतान का इंतज़ार', 'पैसे येणे बाकी'], 'unpaid': ['बकाया', 'थकीत'], 'unbilled': ['बिल बाकी', 'बिल बाकी'], 'clear': ['साफ़', 'बाकी नाही'], 'reimbursements': ['खर्च वापसी', 'खर्च परतावा'],
  // quick tab
  'Log a session in plain words': ['सीधे शब्दों में सेशन लिखें', 'साध्या शब्दांत सेशन लिहा'], 'Log from the bar below, for example:': ['नीचे वाली पट्टी में लिखें, जैसे:', 'खालच्या पट्टीत लिहा, उदा.:'],
  'Add entry': ['एंट्री जोड़ें', 'नोंद जोडा'], 'Add entry manually': ['हाथ से एंट्री जोड़ें', 'हाताने नोंद जोडा'], 'Fill in a form': ['फ़ॉर्म भरें', 'फॉर्म भरा'], 'New entry': ['नई एंट्री', 'नवीन नोंद'],
  'Book a session': ['सेशन बुक करें', 'सेशन बुक करा'], 'Future date → Booked': ['आगे की तारीख़ → बुक', 'पुढची तारीख → बुक'], 'Start a timer': ['टाइमर शुरू करें', 'टायमर सुरू करा'], 'Stop the timer': ['टाइमर रोकें', 'टायमर थांबवा'],
  'Times the session for you': ['सेशन का समय अपने आप', 'सेशनचा वेळ आपोआप'], 'Log the session': ['सेशन लॉग करें', 'सेशनची नोंद करा'], 'Payment received': ['भुगतान मिला', 'पैसे मिळाले'], 'Clears what they owe': ['बकाया साफ़ करता है', 'थकबाकी पूर्ण करते'],
  'What can I type?': ['मैं क्या लिख सकता हूँ?', 'मी काय लिहू शकतो?'], 'Patterns that learn from you': ['आपसे सीखने वाले उदाहरण', 'तुमच्याकडून शिकणारी उदाहरणे'], 'New invoice': ['नया इनवॉइस', 'नवीन इनवॉइस'], '+ New invoice': ['+ नया इनवॉइस', '+ नवीन इनवॉइस'],
  'New quotation': ['नया कोटेशन', 'नवीन कोटेशन'], 'Upload PDFs': ['PDF अपलोड करें', 'PDF अपलोड करा'], 'Search everything': ['सब में खोजें', 'सगळीकडे शोधा'], 'Add client & price': ['क्लाइंट और दाम जोड़ें', 'क्लायंट आणि किंमत जोडा'],
  'Start a session timer': ['सेशन टाइमर शुरू करें', 'सेशन टायमर सुरू करा'], 'Runs in the background — even if you close the app': ['पीछे चलता रहता है — ऐप बंद करने पर भी', 'मागे चालू राहतो — ॲप बंद केले तरी'],
  'Decide when I stop': ['रोकते समय तय करूँगा', 'थांबवताना ठरवीन'], 'Project (optional)': ['प्रोजेक्ट (वैकल्पिक)', 'प्रोजेक्ट (ऐच्छिक)'], 'Tip: you can also type': ['सुझाव: आप यह भी लिख सकते हैं', 'टीप: तुम्ही असेही लिहू शकता'],
  'in the quick bar.': ['क्विक बार में।', 'क्विक बारमध्ये.'], 'Pause': ['रोकें', 'थांबवा'], 'Resume': ['जारी रखें', 'पुन्हा सुरू'], 'Stop & log': ['रोकें और लॉग करें', 'थांबवा आणि नोंदवा'],
  'What you can type': ['आप क्या लिख सकते हैं', 'तुम्ही काय लिहू शकता'], 'Tap one to put it in the quick bar': ['किसी पर टैप करें, वह क्विक बार में आ जाएगा', 'एकावर टॅप करा, ते क्विक बारमध्ये येईल'], 'Your usual': ['आपके रोज़ के', 'तुमचे नेहमीचे'], 'Patterns': ['उदाहरण', 'उदाहरणे'],
  'Hours & work': ['घंटे और काम', 'तास आणि काम'], 'Start–end time': ['शुरू–खत्म समय', 'सुरुवात–शेवट वेळ'], 'Already paid': ['पहले से भुगतान', 'आधीच पैसे मिळाले'], 'Money received': ['पैसे मिले', 'पैसे मिळाले'],
  'Cleared everything': ['सब चुकता', 'सर्व फेडले'], 'On a project': ['प्रोजेक्ट पर', 'प्रोजेक्टवर'], 'Paid for a project': ['प्रोजेक्ट का भुगतान', 'प्रोजेक्टचे पैसे'], 'Per song / per day': ['प्रति गाना / प्रति दिन', 'प्रति गाणे / प्रति दिवस'],
  'Special rate': ['खास रेट', 'विशेष दर'], 'Reimbursement': ['खर्च वापसी', 'खर्च परतावा'], 'Reimbursements': ['खर्च वापसी', 'खर्च परतावा'], 'Booking': ['बुकिंग', 'बुकिंग'], 'Quotation': ['कोटेशन', 'कोटेशन'], 'Note for later': ['बाद के लिए नोट', 'नंतरसाठी नोंद'],
  // ledger & filters
  'All': ['सब', 'सर्व'], 'Filters': ['फ़िल्टर', 'फिल्टर'], 'Filter the Ledger': ['खाता फ़िल्टर करें', 'खातेवही फिल्टर करा'], 'Pick what to show': ['क्या दिखाना है चुनें', 'काय दाखवायचे ते निवडा'],
  'All clients': ['सभी क्लाइंट', 'सर्व क्लायंट'], 'Kind of entry': ['एंट्री का प्रकार', 'नोंदीचा प्रकार'], 'Everything': ['सब कुछ', 'सर्व काही'], 'Counted on the Board?': ['बोर्ड में गिना जाए?', 'बोर्डवर मोजायचे?'],
  'All entries': ['सभी एंट्री', 'सर्व नोंदी'], 'Only what counts on the Board': ['सिर्फ़ जो बोर्ड में गिना जाता है', 'फक्त बोर्डवर मोजले जाणारे'], 'Only hidden & kept-apart': ['सिर्फ़ छिपी और अलग रखी', 'फक्त लपवलेल्या व वेगळ्या'],
  'Search client, project, task': ['क्लाइंट, प्रोजेक्ट, काम खोजें', 'क्लायंट, प्रोजेक्ट, काम शोधा'], 'Nothing matches your search.': ['कुछ नहीं मिला।', 'काहीही सापडले नाही.'],
  'Session': ['सेशन', 'सेशन'], 'Sessions': ['सेशन', 'सेशन'], 'Flat deal': ['फ़्लैट डील', 'फ्लॅट डील'], 'Flat Deal': ['फ़्लैट डील', 'फ्लॅट डील'], 'Flat Deals': ['फ़्लैट डील', 'फ्लॅट डील'], 'Flat fee': ['फ़्लैट फ़ीस', 'फ्लॅट फी'],
  // entry form
  'Client': ['क्लाइंट', 'क्लायंट'], 'Date': ['तारीख़', 'तारीख'], 'Hours': ['घंटे', 'तास'], 'Rate': ['रेट', 'दर'], 'Rate ₹': ['रेट ₹', 'दर ₹'], 'Rate ₹/hr': ['रेट ₹/घंटा', 'दर ₹/तास'], 'Amount': ['रकम', 'रक्कम'], 'Amount ₹': ['रकम ₹', 'रक्कम ₹'],
  'Start': ['शुरू', 'सुरुवात'], 'End': ['खत्म', 'शेवट'], 'Break': ['ब्रेक', 'ब्रेक'], 'Status': ['स्थिति', 'स्थिती'], 'Type': ['प्रकार', 'प्रकार'], 'Task': ['काम', 'काम'], 'Service': ['सर्विस', 'सेवा'],
  'Description': ['विवरण', 'वर्णन'], 'Notes': ['नोट्स', 'टिपा'], 'Notes / times (optional)': ['नोट्स / समय (वैकल्पिक)', 'टिपा / वेळ (ऐच्छिक)'], 'Project / track': ['प्रोजेक्ट / ट्रैक', 'प्रोजेक्ट / ट्रॅक'],
  'Discount': ['छूट', 'सूट'], 'Discount ₹': ['छूट ₹', 'सूट ₹'], 'Duration': ['अवधि', 'कालावधी'], 'Receipt photo': ['रसीद की फ़ोटो', 'पावतीचा फोटो'], 'Add a photo of the bill': ['बिल की फ़ोटो जोड़ें', 'बिलाचा फोटो जोडा'],
  'Hide from Board totals': ['बोर्ड के जोड़ से छिपाएँ', 'बोर्डच्या बेरजेतून लपवा'], 'Stays in the Ledger, marked Hidden': ['खाते में रहेगा, “छिपा” लिखा', 'खातेवहीत राहील, “लपवलेले” म्हणून'],
  'Fill any two of start, end and hours — the third is worked out.': ['शुरू, खत्म और घंटे में से कोई दो भरें — तीसरा अपने आप आ जाएगा।', 'सुरुवात, शेवट आणि तास यापैकी कोणतेही दोन भरा — तिसरे आपोआप येईल.'],
  'Mark paid…': ['भुगतान मिला…', 'पैसे मिळाले…'], 'Mark as paid': ['भुगतान मिला', 'पैसे मिळाले'], 'Received on': ['मिलने की तारीख़', 'मिळाल्याची तारीख'], 'Mode': ['तरीका', 'पद्धत'],
  'Pick the client': ['क्लाइंट चुनें', 'क्लायंट निवडा'], 'Select client…': ['क्लाइंट चुनें…', 'क्लायंट निवडा…'], '＋ New client…': ['＋ नया क्लाइंट…', '＋ नवीन क्लायंट…'], 'New client name': ['नए क्लाइंट का नाम', 'नवीन क्लायंटचे नाव'],
  // clients
  'New client': ['नया क्लाइंट', 'नवीन क्लायंट'], '+ New client': ['+ नया क्लाइंट', '+ नवीन क्लायंट'], 'Add client': ['क्लाइंट जोड़ें', 'क्लायंट जोडा'], 'Name': ['नाम', 'नाव'], 'Phone': ['फ़ोन', 'फोन'],
  'Address': ['पता', 'पत्ता'], 'WhatsApp / phone': ['WhatsApp / फ़ोन', 'WhatsApp / फोन'], 'WhatsApp number': ['WhatsApp नंबर', 'WhatsApp नंबर'], 'Hide this client': ['यह क्लाइंट छिपाएँ', 'हा क्लायंट लपवा'],
  'Engineering fee for this client ₹/hr': ['इस क्लाइंट की फ़ीस ₹/घंटा', 'या क्लायंटची फी ₹/तास'], 'Saved rates': ['सेव किए रेट', 'जतन केलेले दर'], 'Billed': ['बिल हुआ', 'बिल केले'], 'Total fees': ['कुल फ़ीस', 'एकूण फी'],
  'Advance held': ['एडवांस जमा', 'आगाऊ जमा'], 'Use on what’s due': ['बकाया में लगाएँ', 'थकबाकीत वापरा'], 'Refunded / clear': ['लौटा दिया / हटाएँ', 'परत केले / काढा'], 'Client link': ['क्लाइंट लिंक', 'क्लायंट लिंक'], 'Create client link': ['क्लाइंट लिंक बनाएँ', 'क्लायंट लिंक बनवा'],
  'Turn off this link': ['यह लिंक बंद करें', 'ही लिंक बंद करा'], 'Total due': ['कुल बकाया', 'एकूण येणे'], 'Not invoiced': ['इनवॉइस नहीं', 'इनवॉइस नाही'], 'Edit anything before sending.': ['भेजने से पहले कुछ भी बदल लें।', 'पाठवण्यापूर्वी काहीही बदला.'],
  // invoices
  'Invoice': ['इनवॉइस', 'इनवॉइस'], 'Due': ['देय', 'देय'], 'Due date': ['देय तारीख़', 'देय तारीख'], 'Due on receipt': ['मिलते ही देय', 'मिळताच देय'], 'Total': ['कुल', 'एकूण'], 'Payment': ['भुगतान', 'पैसे'],
  'Received': ['मिला', 'मिळाले'], 'Sheet': ['शीट', 'शीट'], 'Cards': ['कार्ड', 'कार्ड'], 'Line items': ['लाइनें', 'ओळी'], 'Qty': ['मात्रा', 'नग'], 'Unit': ['इकाई', 'एकक'], 'Bill to': ['बिल किसको', 'बिल कोणाला'],
  'Send PDF opens your share menu — WhatsApp, Mail, Files…': ['PDF भेजें से शेयर मेनू खुलता है — WhatsApp, मेल, फ़ाइलें…', 'PDF पाठवा केल्यावर शेअर मेनू उघडतो — WhatsApp, मेल, फाइल्स…'],
  'Attach a PDF': ['PDF जोड़ें', 'PDF जोडा'], 'Payment reminder in calendar': ['कैलेंडर में भुगतान रिमाइंडर', 'कॅलेंडरमध्ये पैशांची आठवण'], 'Save this PDF to Files': ['यह PDF फ़ाइलों में सेव करें', 'ही PDF फाइल्समध्ये जतन करा'],
  // glossary
  'What the words mean': ['शब्दों का मतलब', 'शब्दांचा अर्थ'], 'Statuses and terms in StudioLog': ['StudioLog की स्थितियाँ और शब्द', 'StudioLog मधील स्थिती आणि शब्द'], 'Other words': ['और शब्द', 'इतर शब्द'],
  'Work you’ve done that isn’t on an invoice yet.': ['किया हुआ काम जो अभी किसी इनवॉइस में नहीं है।', 'केलेले काम जे अजून इनवॉइसमध्ये नाही.'],
  'On an invoice you’ve sent — waiting for the money.': ['भेजे गए इनवॉइस में — पैसों का इंतज़ार।', 'पाठवलेल्या इनवॉइसमध्ये — पैशांची वाट.'],
  'Money received — either directly or because its invoice was paid.': ['पैसे मिल गए — सीधे या इनवॉइस के भुगतान से।', 'पैसे मिळाले — थेट किंवा इनवॉइस भरल्यामुळे.'],
  'A future session. On the day, it moves to Unbilled when you confirm it happened.': ['आगे का सेशन। उस दिन, हुआ यह पक्का करने पर “बिल बाकी” में आ जाता है।', 'पुढचे सेशन. त्या दिवशी, झाले हे निश्चित केल्यावर “बिल बाकी” मध्ये येते.'],
  'Money a client paid ahead. It’s used up automatically on their next work.': ['क्लाइंट ने पहले से दिए पैसे। उनके अगले काम में अपने आप लग जाते हैं।', 'क्लायंटने आधी दिलेले पैसे. त्यांच्या पुढच्या कामात आपोआप वापरले जातात.'],
  'Less than the full amount: the paid part is marked Paid, the rest stays Unbilled.': ['पूरी रकम से कम: दिया हुआ हिस्सा “पैसे मिले”, बाकी “बिल बाकी” रहता है।', 'पूर्ण रकमेपेक्षा कमी: दिलेला भाग “पैसे मिळाले”, बाकी “बिल बाकी” राहतो.'],
  'A fixed price for a project instead of per hour. Sessions inside it show “in flat deal”.': ['घंटे की जगह प्रोजेक्ट का तय दाम। उसके सेशन पर “फ़्लैट डील में” दिखता है।', 'तासाऐवजी प्रोजेक्टची ठरलेली किंमत. त्यातील सेशनवर “फ्लॅट डीलमध्ये” दिसते.'],
  'A price you send before the work. It can be turned into an invoice later.': ['काम से पहले भेजा गया दाम। बाद में इसे इनवॉइस बना सकते हैं।', 'कामाआधी पाठवलेली किंमत. नंतर याचे इनवॉइस बनवता येते.'],
  'Reduces an invoice you already sent (a discount or refund) without editing the original.': ['भेजे गए इनवॉइस को घटाता है (छूट या वापसी), असली इनवॉइस बदले बिना।', 'पाठवलेले इनवॉइस कमी करते (सूट किंवा परतावा), मूळ न बदलता.'],
  'Entries you hid or kept in a package — they stay in the Ledger but not on the Board totals.': ['छिपाई या पैकेज में रखी एंट्री — खाते में रहती हैं, बोर्ड के जोड़ में नहीं।', 'लपवलेल्या किंवा पॅकेजमधील नोंदी — खातेवहीत राहतात, बोर्डच्या बेरजेत नाहीत.'],
  'Your data is only on this device. Sign in (Settings → Account) to back it up and use it on other devices.': ['आपका डेटा सिर्फ़ इस डिवाइस पर है। बैकअप और दूसरे डिवाइस के लिए साइन इन करें (सेटिंग्स → अकाउंट)।', 'तुमचा डेटा फक्त या डिव्हाइसवर आहे. बॅकअप आणि इतर डिव्हाइससाठी साइन इन करा (सेटिंग्ज → अकाउंट).'],
  'Work done, not on an invoice yet': ['काम हुआ, अभी इनवॉइस नहीं', 'काम झाले, अजून इनवॉइस नाही'], 'On an invoice, waiting for payment': ['इनवॉइस में, भुगतान बाकी', 'इनवॉइसमध्ये, पैसे येणे बाकी'],
  'A future session in your calendar': ['आपके कैलेंडर में आगे का सेशन', 'तुमच्या कॅलेंडरमधील पुढचे सेशन'], 'Saved without a client or price — finish it later': ['बिना क्लाइंट या दाम के सेव — बाद में पूरा करें', 'क्लायंट किंवा किंमतीशिवाय जतन — नंतर पूर्ण करा'],
  // goal
  'How much work you want to log each month': ['हर महीने कितना काम लॉग करना चाहते हैं', 'दर महिन्याला किती काम नोंदवायचे आहे'], 'Goal ₹ per month': ['लक्ष्य ₹ प्रति महीना', 'लक्ष्य ₹ दरमहा'],
  // sharing
  'Shared with you': ['आपसे शेयर किया गया', 'तुमच्यासोबत शेअर केलेले'], 'View only': ['सिर्फ़ देखने के लिए', 'फक्त पाहण्यासाठी'], 'Invitations': ['न्योते', 'आमंत्रणे'], 'Can view': ['देख सकते हैं', 'पाहू शकतात'], 'Can edit': ['बदल सकते हैं', 'बदलू शकतात'],
  'Add a person by email': ['ईमेल से व्यक्ति जोड़ें', 'ईमेलने व्यक्ती जोडा'], 'People you add open this profile in their own StudioLog': ['जिन्हें आप जोड़ेंगे वे अपने StudioLog में यह प्रोफ़ाइल खोल सकेंगे', 'तुम्ही जोडलेले लोक त्यांच्या StudioLog मध्ये ही प्रोफाइल उघडू शकतील'],
  'Not shared with anyone yet.': ['अभी किसी से शेयर नहीं।', 'अजून कोणासोबत शेअर नाही.'], '+ New profile': ['+ नई प्रोफ़ाइल', '+ नवीन प्रोफाइल'], 'Switch profile': ['प्रोफ़ाइल बदलें', 'प्रोफाइल बदला'],
  // settings
  'Account': ['अकाउंट', 'अकाउंट'], 'Appearance': ['दिखावट', 'स्वरूप'], 'Theme': ['थीम', 'थीम'], 'Light': ['लाइट', 'लाइट'], 'Dark': ['डार्क', 'डार्क'], 'System': ['सिस्टम जैसा', 'सिस्टमप्रमाणे'],
  'System follows your phone’s light or dark mode.': ['फ़ोन के लाइट या डार्क मोड के हिसाब से।', 'फोनच्या लाइट किंवा डार्क मोडनुसार.'], 'Language': ['भाषा', 'भाषा'],
  'Business profile': ['बिज़नेस प्रोफ़ाइल', 'व्यवसाय प्रोफाइल'], 'Business profile (prints on invoices)': ['बिज़नेस प्रोफ़ाइल (इनवॉइस पर छपता है)', 'व्यवसाय प्रोफाइल (इनवॉइसवर छापले जाते)'], 'Rate card': ['रेट कार्ड', 'दरपत्रक'],
  'Rate card · services & rates': ['रेट कार्ड · सर्विस और रेट', 'दरपत्रक · सेवा आणि दर'], 'Invoice design': ['इनवॉइस डिज़ाइन', 'इनवॉइस डिझाइन'], 'Invoice defaults': ['इनवॉइस की डिफ़ॉल्ट बातें', 'इनवॉइसचे डिफॉल्ट'], 'Numbering': ['नंबरिंग', 'क्रमांक'],
  'GST & tax': ['GST और टैक्स', 'GST आणि कर'], 'Tax & deductions': ['टैक्स और कटौती', 'कर आणि कपात'], 'Signature': ['हस्ताक्षर', 'सही'], 'Backup & data': ['बैकअप और डेटा', 'बॅकअप आणि डेटा'], 'Opens in': ['खुलता है', 'उघडते'],
  'Export CSV': ['CSV एक्सपोर्ट', 'CSV एक्सपोर्ट'], 'Export Excel': ['Excel एक्सपोर्ट', 'Excel एक्सपोर्ट'], 'Export JSON': ['JSON एक्सपोर्ट', 'JSON एक्सपोर्ट'], 'Import JSON': ['JSON इंपोर्ट', 'JSON इम्पोर्ट'],
  'Load demo data': ['डेमो डेटा लोड करें', 'डेमो डेटा लोड करा'], 'Delete all my data…': ['मेरा सारा डेटा हटाएँ…', 'माझा सर्व डेटा हटवा…'], 'Your full name': ['आपका पूरा नाम', 'तुमचे पूर्ण नाव'], 'Your state': ['आपका राज्य', 'तुमचे राज्य'],
  'Studio or brand name': ['स्टूडियो या ब्रांड का नाम', 'स्टुडिओ किंवा ब्रँडचे नाव'], 'Business / brand name': ['बिज़नेस / ब्रांड नाम', 'व्यवसाय / ब्रँड नाव'], 'Business / brand': ['बिज़नेस / ब्रांड', 'व्यवसाय / ब्रँड'],
  'Default service': ['डिफ़ॉल्ट सर्विस', 'डिफॉल्ट सेवा'], 'Hourly service': ['घंटे वाली सर्विस', 'तासावार सेवा'], '+ Add service': ['+ सर्विस जोड़ें', '+ सेवा जोडा'], 'Start from a template': ['टेम्पलेट से शुरू करें', 'टेम्पलेटपासून सुरू करा'],
  'Charge GST': ['GST लगाएँ', 'GST लावा'], 'No GST': ['GST नहीं', 'GST नाही'], 'Round totals to the rupee': ['जोड़ को रुपये तक गोल करें', 'बेरीज रुपयापर्यंत पूर्ण करा'], 'Payment terms (days)': ['भुगतान की शर्तें (दिन)', 'पैसे देण्याची मुदत (दिवस)'],
  'Scan-to-pay QR on invoices': ['इनवॉइस पर स्कैन करके भुगतान QR', 'इनवॉइसवर स्कॅन करून पैसे QR'], 'UPI ID': ['UPI ID', 'UPI ID'], 'Monthly retainer': ['मासिक रिटेनर', 'मासिक रिटेनर'],
  'Sign in': ['साइन इन', 'साइन इन'], 'Create account': ['अकाउंट बनाएँ', 'अकाउंट तयार करा'], 'Create account or sign in': ['अकाउंट बनाएँ या साइन इन करें', 'अकाउंट तयार करा किंवा साइन इन करा'], 'Continue with Google': ['Google से जारी रखें', 'Google ने पुढे चला'],
  'Continue as guest': ['मेहमान की तरह जारी रखें', 'पाहुणा म्हणून पुढे चला'], 'Try the demo': ['डेमो आज़माएँ', 'डेमो पाहा'], 'Password': ['पासवर्ड', 'पासवर्ड'], 'Forgot password': ['पासवर्ड भूल गए', 'पासवर्ड विसरलात'], 'Show password': ['पासवर्ड दिखाएँ', 'पासवर्ड दाखवा'],
  'Remember me on this device': ['इस डिवाइस पर याद रखें', 'या डिव्हाइसवर लक्षात ठेवा'], 'New here?': ['नए हैं?', 'नवीन आहात?'], 'or': ['या', 'किंवा'], 'Set up StudioLog': ['StudioLog सेट करें', 'StudioLog सेट करा'],
  // reports
  'Billed vs received': ['बिल बनाम मिला', 'बिल विरुद्ध मिळाले'], 'Billed vs received by month': ['महीने के हिसाब से बिल बनाम मिला', 'महिन्यानुसार बिल विरुद्ध मिळाले'], 'Outstanding (all years)': ['बकाया (सभी वर्ष)', 'थकबाकी (सर्व वर्षे)'],
  'Outstanding by age (days past due)': ['कितने दिन से बकाया', 'किती दिवसांपासून थकबाकी'], 'Hours by task': ['काम के हिसाब से घंटे', 'कामानुसार तास'], 'By client': ['क्लाइंट के हिसाब से', 'क्लायंटनुसार'], 'Month': ['महीना', 'महिना'],
  // files
  'Keep every old invoice, receipt and contract here — searchable, in one place.': ['हर पुराना इनवॉइस, रसीद और कॉन्ट्रैक्ट यहाँ रखें — एक जगह, खोजने लायक।', 'प्रत्येक जुने इनवॉइस, पावती आणि करार इथे ठेवा — एकाच ठिकाणी, शोधता येईल असे.'],
  'Download all': ['सब डाउनलोड करें', 'सर्व डाउनलोड करा'], 'None yet': ['अभी कुछ नहीं', 'अजून काही नाही'],
  // misc
  'Main': ['मुख्य', 'मुख्य'], 'Other': ['अन्य', 'इतर'], 'Custom': ['अपना', 'स्वतःचे'], 'days': ['दिन', 'दिवस'], 'hrs': ['घंटे', 'तास'], 'Hrs': ['घंटे', 'तास'], 'Loading StudioLog…': ['StudioLog खुल रहा है…', 'StudioLog उघडत आहे…'],
  'Undo (Ctrl/⌘+Z)': ['वापस लें (Ctrl/⌘+Z)', 'पूर्ववत (Ctrl/⌘+Z)'], 'Redo (Ctrl/⌘+Shift+Z)': ['फिर से (Ctrl/⌘+Shift+Z)', 'पुन्हा (Ctrl/⌘+Shift+Z)'], 'Search (/ or ⌘K)': ['खोजें (/ या ⌘K)', 'शोधा (/ किंवा ⌘K)'],
  'Sync status — open settings': ['सिंक स्थिति — सेटिंग्स खोलें', 'सिंक स्थिती — सेटिंग्ज उघडा'], 'Manual entry': ['हाथ से एंट्री', 'हाताने नोंद'], 'Packages': ['पैकेज', 'पॅकेज'], 'Retainer': ['रिटेनर', 'रिटेनर'],
  'View only — you can’t log in this shared profile.': ['सिर्फ़ देखने के लिए — इस शेयर प्रोफ़ाइल में लॉग नहीं कर सकते।', 'फक्त पाहण्यासाठी — या शेअर प्रोफाइलमध्ये नोंद करता येणार नाही.'],
  'Copied.': ['कॉपी हो गया।', 'कॉपी झाले.'], 'Saved.': ['सेव हो गया।', 'जतन झाले.'], 'Removed.': ['हटा दिया।', 'काढले.'], 'Undone': ['वापस लिया', 'पूर्ववत केले'], 'Redone': ['फिर से किया', 'पुन्हा केले'], 'Restored.': ['वापस आ गया।', 'परत आले.'],
  // more labels
  "Time": ["समय", "वेळ"], "Total engineering fees": ["कुल इंजीनियरिंग फ़ीस", "एकूण इंजिनिअरिंग फी"], "· logs as Paid": ["· “पैसे मिले” में जाएगा", "· “पैसे मिळाले” म्हणून नोंद"], "Total received": ["कुल मिला", "एकूण मिळाले"], "Pays": ["चुकाता है", "भरते"], "Due now": ["अभी बकाया", "आता थकीत"], "Language": ["भाषा", "भाषा"],
  "+ Discount": ["+ छूट", "+ सूट"],
  "+ Flat fee": ["+ फ़्लैट फ़ीस", "+ फ्लॅट फी"],
  "+ Hourly service": ["+ घंटे वाली सर्विस", "+ तासावार सेवा"],
  "+ Reimbursement": ["+ खर्च वापसी", "+ खर्च परतावा"],
  "Add GST to new invoices": ["नए इनवॉइस में GST जोड़ें", "नवीन इनवॉइसमध्ये GST जोडा"],
  "Adds an expense to their bill.": ["उनके बिल में खर्च जोड़ता है।", "त्यांच्या बिलात खर्च जोडते."],
  "Amount INR": ["रकम INR", "रक्कम INR"],
  "Bank / payment block (first line prints bold)": ["बैंक / भुगतान विवरण (पहली लाइन बोल्ड छपती है)", "बँक / पैसे भरण्याचा तपशील (पहिली ओळ ठळक छापली जाते)"],
  "Bill for": ["किस अवधि का बिल", "कोणत्या कालावधीचे बिल"],
  "Billed (net of credits)": ["बिल हुआ (क्रेडिट घटाकर)", "बिल केले (क्रेडिट वजा करून)"],
  "Clears only that project’s dues.": ["सिर्फ़ उस प्रोजेक्ट का बकाया साफ़ करता है।", "फक्त त्या प्रोजेक्टची थकबाकी पूर्ण करते."],
  "Client GST No": ["क्लाइंट GST नंबर", "क्लायंट GST क्रमांक"],
  "Credit note": ["क्रेडिट नोट", "क्रेडिट नोट"],
  "Credit note prefix": ["क्रेडिट नोट प्रीफ़िक्स", "क्रेडिट नोट उपसर्ग"],
  "Default TDS %": ["डिफ़ॉल्ट TDS %", "डिफॉल्ट TDS %"],
  "Default notes": ["डिफ़ॉल्ट नोट्स", "डिफॉल्ट टिपा"],
  "Default terms": ["डिफ़ॉल्ट शर्तें", "डिफॉल्ट अटी"],
  "Design": ["डिज़ाइन", "डिझाइन"],
  "Draft on day": ["इस दिन ड्राफ़्ट बने", "या दिवशी मसुदा"],
  "Drafts a quotation.": ["कोटेशन का ड्राफ़्ट बनाता है।", "कोटेशनचा मसुदा बनवते."],
  "Draw": ["बनाएँ", "काढा"],
  "Everything here prints on the PDF": ["यहाँ की हर बात PDF पर छपती है", "इथले सर्व PDF वर छापले जाते"],
  "Export .xlsx": [".xlsx एक्सपोर्ट", ".xlsx एक्सपोर्ट"],
  "Future dates save as Booked.": ["आगे की तारीख़ें “बुक” में सेव होती हैं।", "पुढच्या तारखा “बुक” म्हणून जतन होतात."],
  "Hours are worked out, the break taken off.": ["घंटे अपने आप निकलते हैं, ब्रेक घटाकर।", "तास आपोआप मोजले जातात, ब्रेक वजा करून."],
  "Import old data (CSV · Excel · XML)": ["पुराना डेटा लाएँ (CSV · Excel · XML)", "जुना डेटा आणा (CSV · Excel · XML)"],
  "Invoice design for this client": ["इस क्लाइंट का इनवॉइस डिज़ाइन", "या क्लायंटचे इनवॉइस डिझाइन"],
  "Invoice number": ["इनवॉइस नंबर", "इनवॉइस क्रमांक"],
  "Invoice prefix": ["इनवॉइस प्रीफ़िक्स", "इनवॉइस उपसर्ग"],
  "Invoice templates — choose, edit, import": ["इनवॉइस टेम्पलेट — चुनें, बदलें, लाएँ", "इनवॉइस टेम्पलेट — निवडा, बदला, आणा"],
  "Invoice wording for the default service": ["डिफ़ॉल्ट सर्विस के लिए इनवॉइस पर लिखा जाने वाला", "डिफॉल्ट सेवेसाठी इनवॉइसवरील मजकूर"],
  "Keeps work grouped by project.": ["काम को प्रोजेक्ट के हिसाब से रखता है।", "काम प्रोजेक्टनुसार ठेवते."],
  "Last used": ["आख़िरी बार", "शेवटचा वापर"],
  "Line on the invoice": ["इनवॉइस पर लाइन", "इनवॉइसवरील ओळ"],
  "Lines from logged sessions": ["लॉग किए सेशन से लाइनें", "नोंदवलेल्या सेशनमधून ओळी"],
  "Logged": ["लॉग हुआ", "नोंदवले"],
  "Logs the work as Paid, with how it was paid.": ["काम को “पैसे मिले” में लॉग करता है, कैसे मिले उसके साथ।", "काम “पैसे मिळाले” म्हणून नोंदवते, कसे मिळाले त्यासह."],
  "Marks everything they owe as paid today.": ["उनका सारा बकाया आज चुकता दिखाता है।", "त्यांची सर्व थकबाकी आज भरली म्हणून दाखवते."],
  "Monthly · GST summary": ["मासिक · GST सारांश", "मासिक · GST सारांश"],
  "My design": ["मेरा डिज़ाइन", "माझे डिझाइन"],
  "Name on invoice": ["इनवॉइस पर नाम", "इनवॉइसवरील नाव"],
  "Next invoice:": ["अगला इनवॉइस:", "पुढचे इनवॉइस:"],
  "No backup saved from this device yet": ["इस डिवाइस से अभी कोई बैकअप नहीं", "या डिव्हाइसवरून अजून बॅकअप नाही"],
  "No client yet — finish it from the Board.": ["अभी क्लाइंट नहीं — बोर्ड से पूरा करें।", "अजून क्लायंट नाही — बोर्डवरून पूर्ण करा."],
  "No signature yet": ["अभी हस्ताक्षर नहीं", "अजून सही नाही"],
  "Not backed up yet": ["अभी बैकअप नहीं", "अजून बॅकअप नाही"],
  "Notes & terms": ["नोट्स और शर्तें", "टिपा आणि अटी"],
  "Notes (printed)": ["नोट्स (छपते हैं)", "टिपा (छापल्या जातात)"],
  "One line per rate": ["हर रेट की एक लाइन", "प्रत्येक दराची एक ओळ"],
  "One line per session": ["हर सेशन की एक लाइन", "प्रत्येक सेशनची एक ओळ"],
  "Project details": ["प्रोजेक्ट विवरण", "प्रोजेक्ट तपशील"],
  "Project name": ["प्रोजेक्ट का नाम", "प्रोजेक्टचे नाव"],
  "Quotation prefix": ["कोटेशन प्रीफ़िक्स", "कोटेशन उपसर्ग"],
  "Quotes valid (days)": ["कोटेशन वैध (दिन)", "कोटेशन वैध (दिवस)"],
  "Round total to nearest rupee": ["कुल को रुपये तक गोल करें", "एकूण रुपयापर्यंत पूर्ण करा"],
  "Save these details to the client profile": ["यह विवरण क्लाइंट प्रोफ़ाइल में सेव करें", "हा तपशील क्लायंट प्रोफाइलमध्ये जतन करा"],
  "See invoiced entries": ["इनवॉइस वाली एंट्री देखें", "इनवॉइस झालेल्या नोंदी पाहा"],
  "See paid entries": ["भुगतान वाली एंट्री देखें", "पैसे मिळालेल्या नोंदी पाहा"],
  "See unbilled entries": ["बिल बाकी एंट्री देखें", "बिल बाकी नोंदी पाहा"],
  "Sessions · Hours · Invoices": ["सेशन · घंटे · इनवॉइस", "सेशन · तास · इनवॉइस"],
  "Short codes (comma separated)": ["छोटे नाम (कॉमा से अलग)", "लघु नावे (स्वल्पविरामाने वेगळी)"],
  "Show live preview": ["लाइव झलक दिखाएँ", "थेट पूर्वावलोकन दाखवा"],
  "State": ["राज्य", "राज्य"],
  "TDS deducted by client": ["क्लाइंट ने काटा TDS", "क्लायंटने कापलेला TDS"],
  "TDS note on new invoices": ["नए इनवॉइस पर TDS नोट", "नवीन इनवॉइसवर TDS टीप"],
  "Taxable": ["टैक्स योग्य", "करपात्र"],
  "Terms (printed)": ["शर्तें (छपती हैं)", "अटी (छापल्या जातात)"],
  "The current month (in advance)": ["चालू महीना (पहले से)", "चालू महिना (आगाऊ)"],
  "Turn on only if you’re GST-registered": ["तभी चालू करें जब आप GST में रजिस्टर्ड हों", "GST नोंदणी असेल तरच चालू करा"],
  "Uses per-unit prices from the rate card.": ["रेट कार्ड के प्रति-इकाई दाम लेता है।", "दरपत्रकातील प्रति-एकक किंमत वापरते."],
  "Your name (header)": ["आपका नाम (ऊपर)", "तुमचे नाव (वर)"],
  "Your name (printed as the invoice header)": ["आपका नाम (इनवॉइस के ऊपर छपता है)", "तुमचे नाव (इनवॉइसच्या वर छापले जाते)"],
  "client link": ["क्लाइंट लिंक", "क्लायंट लिंक"],
  "deducted · collected": ["काटा · वसूला", "कापले · वसूल"],
  "exactly as the PDF": ["बिल्कुल PDF जैसा", "अगदी PDF सारखे"],
  "qty": ["मात्रा", "नग"],
  "sent today": ["आज भेजा", "आज पाठवले"],
  "unpaid balance": ["बकाया रकम", "थकीत रक्कम"],
  "· client": ["· क्लाइंट", "· क्लायंट"],
  "· client’s rate": ["· क्लाइंट का रेट", "· क्लायंटचा दर"],
  "· incl.": ["· शामिल", "· समाविष्ट"],
  "· minutes": ["· मिनट", "· मिनिटे"],
  "· next number": ["· अगला नंबर", "· पुढचा क्रमांक"],
  "· optional": ["· वैकल्पिक", "· ऐच्छिक"],
  "· restarts at 001 every April.": ["· हर अप्रैल 001 से फिर शुरू।", "· दर एप्रिलला 001 पासून पुन्हा."],
  "· tracked": ["· गिना गया", "· मोजले"],
  "· used when a line doesn’t name one": ["· जब लाइन में नाम न हो", "· ओळीत नाव नसेल तेव्हा"],
  "— state —": ["— राज्य —", "— राज्य —"],
  "— your data stays on this device only.": ["— आपका डेटा सिर्फ़ इस डिवाइस पर रहता है।", "— तुमचा डेटा फक्त या डिव्हाइसवर राहतो."],
  "Sign in to make a": ["बनाने के लिए साइन इन करें:", "बनवण्यासाठी साइन इन करा:"],
  "Load demo data in Settings →": ["सेटिंग्स में डेमो डेटा लोड करें →", "सेटिंग्जमध्ये डेमो डेटा लोड करा →"],
  "Linked to 1 logged entry": ["1 लॉग एंट्री से जुड़ा", "1 नोंदीशी जोडलेले"],
  "Job description wording": ["काम के विवरण का शब्द", "कामाच्या वर्णनाचा मजकूर"],
  "Client / default (My design)": ["क्लाइंट / डिफ़ॉल्ट (मेरा डिज़ाइन)", "क्लायंट / डिफॉल्ट (माझे डिझाइन)"],
  "Default (My design)": ["डिफ़ॉल्ट (मेरा डिज़ाइन)", "डिफॉल्ट (माझे डिझाइन)"],
  "Mark unpaid": ["बकाया करें", "थकीत करा"], "Invoice it (already paid)": ["इनवॉइस बनाएँ (भुगतान हो चुका)", "इनवॉइस बनवा (पैसे मिळाले आहेत)"],
  "On invoice": ["इनवॉइस पर", "इनवॉइसवर"], "Paid without an invoice": ["बिना इनवॉइस भुगतान", "इनवॉइसशिवाय पैसे मिळाले"], "Project": ["प्रोजेक्ट", "प्रोजेक्ट"],
  "Sign out": ["साइन आउट", "साइन आउट"], "Payments": ["भुगतान", "भरणा"], "Nothing to invoice there.": ["यहाँ इनवॉइस करने को कुछ नहीं।", "इथे इनवॉइस करण्यासारखे काही नाही."],
  "Pick entries of one client.": ["एक ही क्लाइंट की एंट्री चुनें।", "एकाच क्लायंटच्या नोंदी निवडा."], "Those entries are already paid.": ["इन एंट्री का भुगतान हो चुका है।", "या नोंदींचे पैसे आधीच मिळाले आहेत."],
  "Timeline": ["टाइमलाइन", "टाइमलाइन"], "Your clients": ["आपके क्लाइंट", "तुमचे क्लायंट"], "Edit client": ["क्लाइंट बदलें", "क्लायंट बदला"], "+ Log": ["+ लॉग करें", "+ नोंद करा"],
  "Nothing due": ["कुछ बाकी नहीं", "काही बाकी नाही"], "Sound when money comes in": ["पैसे आने पर आवाज़", "पैसे आल्यावर आवाज"], "Pull down to search": ["नीचे खींचकर खोजें", "खाली ओढून शोधा"],
  "Open ready to type": ["खुलते ही लिखने को तैयार", "उघडताच लिहायला तयार"], "QR colour": ["QR का रंग", "QR रंग"], "Pull to search": ["खोजने के लिए खींचें", "शोधण्यासाठी ओढा"], "Let go to search": ["छोड़ें, खोज खुलेगी", "सोडा, शोध उघडेल"],
  "Add & make invoice": ["जोड़ें और इनवॉइस बनाएँ", "जोडा आणि इनवॉइस बनवा"], "Save & make invoice": ["सेव करें और इनवॉइस बनाएँ", "सेव्ह करा आणि इनवॉइस बनवा"],
  "Google Sheets": ["Google शीट्स", "Google शीट्स"], "Create my Google Sheet": ["मेरी Google शीट बनाएँ", "माझी Google शीट बनवा"], "Update Google Sheet now": ["Google शीट अभी अपडेट करें", "Google शीट आता अपडेट करा"],
  "Open the sheet": ["शीट खोलें", "शीट उघडा"], "Stop using this sheet": ["यह शीट बंद करें", "ही शीट वापरणे थांबवा"], "Keep it updated while I work": ["काम करते समय अपडेट रखें", "काम करताना अपडेट ठेवा"],
  "Log": ["लॉग", "नोंदी"], "Money": ["पैसे", "पैसे"], "Overview": ["सारांश", "आढावा"], "To invoice": ["इनवॉइस करना है", "इनवॉइस करायचे"], "Got this month": ["इस महीने मिले", "या महिन्यात मिळाले"],
  "Ready to invoice": ["इनवॉइस के लिए तैयार", "इनवॉइससाठी तयार"], "Coming up": ["आने वाले", "पुढील"], "Invoices & quotations": ["इनवॉइस और कोटेशन", "इनवॉइस आणि कोटेशन"],
  "Just type what you did.": ["बस लिखें आपने क्या किया।", "फक्त लिहा तुम्ही काय केले."], "Nothing logged today yet — type below.": ["आज अभी कुछ लॉग नहीं — नीचे लिखें।", "आज अजून काही नोंद नाही — खाली लिहा."],
  "Search the log — client, project, invoice no.": ["लॉग में खोजें — क्लाइंट, प्रोजेक्ट, इनवॉइस नं.", "नोंदींमध्ये शोधा — क्लायंट, प्रोजेक्ट, इनवॉइस क्र."],
  "Today": ["आज", "आज"], "Yesterday": ["कल", "काल"], "Tomorrow": ["कल (आने वाला)", "उद्या"],
  "History": ["इतिहास", "इतिहास"], "Sort": ["क्रम", "क्रम"], "Newest": ["नया पहले", "नवीन आधी"], "Oldest": ["पुराना पहले", "जुने आधी"], "Amount": ["रकम", "रक्कम"], "Hours": ["घंटे", "तास"],
  "Your own words": ["अपने शब्दों में", "तुमच्या शब्दांत"], "Your language": ["आपकी भाषा", "तुमची भाषा"],
  "Paid before this invoice": ["इस इनवॉइस से पहले भुगतान", "या इनवॉइसच्या आधी पैसे मिळाले"],
};

// sentences with numbers in them
const P = [
  [/^(\d+) entr(?:y|ies) ·$/, ['$1 एंट्री ·', '$1 नोंदी ·']], [/^(\d+) entr(?:y|ies)$/, ['$1 एंट्री', '$1 नोंदी']], [/^(\d+) items? ·$/, ['$1 आइटम ·', '$1 बाबी ·']],
  [/^(\d+) not invoiced$/, ['$1 का इनवॉइस नहीं', '$1 चे इनवॉइस नाही']], [/^(\d+) overdue$/, ['$1 देरी से', '$1 मुदत संपलेले']], [/^(\d+) days? overdue$/, ['$1 दिन देरी', '$1 दिवस उशीर']],
  [/^(\d+) unpaid invoices? ·$/, ['$1 बकाया इनवॉइस ·', '$1 थकीत इनवॉइस ·']], [/^(\d+) invoices?$/, ['$1 इनवॉइस', '$1 इनवॉइस']], [/^(\d+) invoices? · (\d+) overdue$/, ['$1 इनवॉइस · $2 देरी से', '$1 इनवॉइस · $2 मुदत संपलेले']],
  [/^(\d+) with open balance$/, ['$1 पर बकाया', '$1 वर थकबाकी']], [/^(\d+) to confirm$/, ['$1 पक्के करने हैं', '$1 निश्चित करायचे']], [/^Line items · (\d+)$/, ['लाइनें · $1', 'ओळी · $1']],
  [/^vs (\w{3})$/, ['$1 के मुक़ाबले', '$1 च्या तुलनेत']], [/^Work logged · (.+)$/, ['लॉग किया काम · $1', 'नोंदवलेले काम · $1']], [/^You’ve logged this (\d+) times$/, ['आपने यह $1 बार लॉग किया', 'तुम्ही हे $1 वेळा नोंदवले']],
  [/^(\d+) clients · (\d+) entries · (\d+) documents$/, ['$1 क्लाइंट · $2 एंट्री · $3 दस्तावेज़', '$1 क्लायंट · $2 नोंदी · $3 कागदपत्रे']], [/^Goal (.+)$/, ['लक्ष्य $1', 'लक्ष्य $1']], [/^(.+) to go$/, ['$1 बाकी', '$1 बाकी']],
  [/^Fees · (.+)$/, ['फ़ीस · $1', 'फी · $1']], [/^Next no\. · FY (.+)$/, ['अगला नंबर · FY $1', 'पुढचा क्रमांक · FY $1']], [/^Linked to (\d+) logged entries$/, ['$1 लॉग एंट्री से जुड़ा', '$1 नोंदींशी जोडलेले']], [/^Net (\d+)$/, ['$1 दिन में', '$1 दिवसांत']],
  [/^Share “(.+)”$/, ['“$1” शेयर करें', '“$1” शेअर करा']], [/^from (.+) · (can edit|view only)$/, ['$1 से · $2', '$1 कडून · $2']],
];
const SUFFIX = /\s*(›|…|:)$/;
import { MORE_LANGS, moreTranslator } from './i18n-more.js';
export const LANGS = { en: 'English', hi: 'हिंदी', mr: 'मराठी', ...MORE_LANGS };
export function makeTranslator(lang) {
  const k = lang === 'hi' ? 0 : lang === 'mr' ? 1 : -1;
  if (k < 0) return moreTranslator(lang);
  const tr = (s) => {
    if (D[s]) return D[s][k];
    const m = s.match(SUFFIX); if (m) { const base = s.slice(0, -m[0].length); if (D[base]) return D[base][k] + m[0]; }
    for (const [rx, t] of P) { if (rx.test(s)) return s.replace(rx, t[k]); }
    return null;
  };
  return tr;
}
// translate a part of the page in place; the invoice preview, inputs and anything marked data-notr stay as they are
const SKIP = 'script,style,textarea,input,select option[data-notr],svg,[data-notr],#edPrev,#dvPrev,.pdfprev,.num-only';
export function translateTree(root, tr) {
  if (!tr || !root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && !n.parentElement.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT) });
  const nodes = []; let n; while ((n = w.nextNode())) nodes.push(n);
  nodes.forEach((t) => {
    const raw = t.nodeValue; const s = raw.replace(/\s+/g, ' ').trim(); if (!s || s.length < 2 || /^[\d₹.,:\s%·/×+\-–—↑↓()]+$/.test(s)) return;
    const x = tr(s); if (x && x !== s) t.nodeValue = raw.replace(s.length === raw.trim().length ? raw.trim() : s, x);
  });
  (root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label]') : []).forEach((e) => {
    if (e.closest('[data-notr],#edPrev,#dvPrev')) return;
    for (const a of ['placeholder', 'title', 'aria-label']) { const v = e.getAttribute(a); if (v) { const x = tr(v.trim()); if (x) e.setAttribute(a, x); } }
  });
}
