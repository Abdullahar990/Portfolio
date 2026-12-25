export const projectsData = [
  {
    slug: 'vehicle-counter',
    shots: {
      desktop:
        'Vehicle Counter after a count: a city freeway with traffic both ways and a line across it, with 14 vehicles counted in and 22 out.',
      phone: 'Vehicle Counter on a phone after a count of the same freeway video.',
    },
    featured: {
      line: 'Vehicle counting that runs in your browser.',
      description:
        'YOLOv8n finds vehicles and counts those that cross a line in a video. A video you choose never leaves your device.',
    },
    title: 'Vehicle Counter',
    subtitle: 'Vehicle detection and line counting in the browser',
    category: 'Computer Vision & Web',
    year: '2025',
    github: 'https://github.com/Abdullahar990/vehicle_counter_app',
    sourceLabel: 'View repository',
    live: [{ label: 'Live demo', url: 'https://abdullah-vehicle-counter.vercel.app' }],
    summary:
      'Counts vehicles that cross a line in a video. YOLOv8n runs in the browser with ONNX Runtime Web, so a video you choose never leaves your device.',
    overviewTitle: 'Run the detector where the video is.',
    overview:
      'This is a browser port of a Flask app, which is kept in legacy-flask/. YOLOv8n is exported to ONNX and run with ONNX Runtime Web, through WebGPU when it is available and on the processor otherwise. A small tracker follows each box between frames, and a line counter records vehicles moving in or out.',
    scope:
      'The bundled clip is 14 seconds of a city freeway with traffic both ways, from Mixkit under its Free License. On it this browser version counts 14 vehicles in (13 cars, 1 truck) and 22 out (21 cars, 1 bus). The original Python version counts 14 cars in and 21 cars out: close, but not the same. No accuracy has been measured. The tracker is simpler than the one in Python, so vehicles that hide each other can swap identities. Only the first 60 seconds of a video are analysed.',
    nextIteration:
      'Label several videos, measure counting accuracy by vehicle class and handle vehicles that hide each other.',
    metrics: [
      { label: 'Model', value: 'YOLOv8n' },
      { label: 'Sample clip, in / out', value: '14 / 22' },
      { label: 'Python version, in / out', value: '14 / 21' },
      { label: 'Measured accuracy', value: 'None' },
    ],
    tech: ['JavaScript', 'ONNX Runtime Web', 'YOLOv8n', 'WebGPU', 'Web Workers'],
    architectureDetails: [
      {
        title: 'Keep the video on the device',
        description:
          'Detection runs in the browser, so there is no upload and no inference server.',
      },
      {
        title: 'Write a small tracker',
        description:
          'Boxes are matched between frames by overlap and speed, which is enough to follow a vehicle up to the line.',
      },
      {
        title: 'Check against Python',
        description:
          'A test replays saved detections of the sample clip and expects this version’s own counts, which are close to but not the same as the Python version’s.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'VIDEO INPUT',
        title: 'Read frames',
        desc: 'The page takes the sample clip or your own video and analyses one frame every 0.08 seconds.',
      },
      {
        step: '02',
        tag: 'DETECTION',
        title: 'YOLOv8n in the browser',
        desc: 'The ONNX model finds cars, motorcycles, buses and trucks in each analysed frame.',
      },
      {
        step: '03',
        tag: 'TRACKING',
        title: 'Follow each vehicle',
        desc: 'The tracker keeps an identity for each box across frames, including short gaps.',
      },
      {
        step: '04',
        tag: 'COUNTING',
        title: 'Count line crossings',
        desc: 'A vehicle is counted in when its centre moves down over the line, and out when it moves up.',
      },
    ],
  },
  {
    slug: 'check-inn',
    shots: {
      desktop:
        'Check INN: a photo with the heading Pick a city, book a room, above a search for place and dates.',
      phone: 'Check INN on a phone: the same heading and the search for place and dates.',
    },
    photo: {
      author: 'Alexkom000',
      source: 'https://commons.wikimedia.org/wiki/File:2025-10-27_Sunset_in_Ferrel_2.jpg',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
    featured: {
      line: 'Hotel booking where the database blocks double booking.',
      description:
        'Guests book and cancel stays and owners manage hotels, built with Next.js and Supabase. The hotels are made up and there are no real payments.',
    },
    title: 'Check INN, Chill Out',
    subtitle: 'A hotel booking demo with guest and owner accounts',
    category: 'Full-Stack Web',
    year: '2025',
    github: 'https://github.com/Abdullahar990/check-inn-chill-out',
    sourceLabel: 'View repository',
    live: [{ label: 'Live demo', url: 'https://abdullah-check-inn.vercel.app' }],
    summary:
      'A hotel booking demo built with Next.js and Supabase. Guests book and cancel stays, owners manage hotels, and the database blocks double booking. The hotels are made up.',
    overviewTitle: 'Let the database enforce the booking rules.',
    overview:
      'Visitors can browse hotels without an account, then start a temporary account as a guest or an owner. Data lives in Supabase Postgres with row level security on every table. A Postgres exclusion constraint stops two confirmed stays from overlapping in one room, and this is tested with simultaneous requests.',
    scope:
      'This is a demo: no real bookings or payments. Payment is simulated and no card details are asked for. Temporary accounts and their data are deleted after 24 hours. There is no photo upload, and hotels an owner adds are visible only to that account.',
    nextIteration: 'Add photo upload for owners and keep accounts that can be signed into again.',
    metrics: [
      { label: 'Database', value: 'Supabase Postgres' },
      { label: 'Roles', value: 'Guest + owner' },
      { label: 'Double booking', value: 'Blocked by constraint' },
      { label: 'Demo accounts', value: 'Deleted after 24 h' },
    ],
    tech: ['Next.js', 'React', 'Supabase', 'PostgreSQL'],
    architectureDetails: [
      {
        title: 'Put access rules in the database',
        description:
          'Row level security limits what anonymous visitors, guests and owners can read or change.',
      },
      {
        title: 'Prevent double booking with a constraint',
        description:
          'An exclusion constraint rejects overlapping confirmed stays in a room, even when requests arrive together.',
      },
      {
        title: 'Collect no card data',
        description: 'The payment step is simulated and has no card fields.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'DISCOVERY',
        title: 'Browse hotels',
        desc: 'Anyone can browse and filter the made-up hotels without an account.',
      },
      {
        step: '02',
        tag: 'ACCOUNT',
        title: 'Start as guest or owner',
        desc: 'A temporary account is created from a username, with one of two roles.',
      },
      {
        step: '03',
        tag: 'BOOKING',
        title: 'Book or cancel a stay',
        desc: 'A database function makes the booking, and the exclusion constraint rejects an overlap.',
      },
      {
        step: '04',
        tag: 'OWNER TOOLS',
        title: 'Manage hotels',
        desc: 'Owners add, edit and delete their hotels and see the stays at them.',
      },
    ],
  },
  {
    slug: 'guardiansense',
    shots: {
      desktop:
        'GuardianSense hospital portal: a queue of made-up incidents with their status and a Dispatch button for each unassigned one.',
      phone: 'The hospital portal on a phone, with the same queue of made-up incidents.',
    },
    title: 'Guardian Sense',
    subtitle: 'Phone-based accident detection and three response portals',
    category: 'Applied AI & Mobile',
    year: '2026',
    figure: {
      src: '/guardiansense-results.png',
      width: 1600,
      height: 296,
      alt: 'Four bar charts of accuracy, precision, recall, F1, AUC-ROC and average precision. Scores are near 1 on the labelled IMU set and much lower on the other three tests, lowest on the uncontrolled test.',
      caption:
        'The repository’s saved evaluation report. From left: controlled test, general controlled test, uncontrolled test and labelled IMU set.',
    },
    github: 'https://github.com/Abdullahar990/GuardianSense',
    sourceLabel: 'View repository',
    live: [
      { label: 'Admin portal', url: 'https://abdullah-guardiansense-admin.vercel.app' },
      { label: 'Hospital portal', url: 'https://abdullah-guardiansense-hospital.vercel.app' },
      { label: 'Police portal', url: 'https://abdullah-guardiansense-police.vercel.app' },
    ],
    summary:
      'A full-stack team project and prototype: a Flutter app that looks for crash-like motion with on-device machine learning, plus admin, hospital and police web portals. Test results are strong on one labelled set and weak on uncontrolled driving.',
    overviewTitle: 'Detect an incident close to the source.',
    overview:
      'Guardian Sense was a team project. The Flutter app reads the phone’s accelerometer, gyroscope and GPS speed, runs an LSTM autoencoder and an Isolation Forest as ONNX models on the phone, and writes an incident with its location to Supabase. Admin, hospital and police portals built with Next.js, with a Node.js API, are used to view and manage incidents.',
    scope:
      'The repository’s saved report gives accuracy / F1 of 0.803 / 0.626 on the controlled test, 0.527 / 0.670 on the general controlled test, 0.441 / 0.351 on the uncontrolled test and 0.998 / 0.992 on the labelled IMU set. It is not ready for real use. The normal rows of the labelled set were also used in training, the score weights and threshold were chosen on each test set, and the crash labels of the controlled test were calculated from the same sensor signals. So these are not independent results. The web demo uses made-up data and is not connected to emergency services, and the phone app is not connected to the demo.',
    nextIteration:
      'Test on data kept out of training, fix the threshold before testing, evaluate the same decision rule that the phone uses, and reduce false alarms on uncontrolled driving.',
    metrics: [
      { label: 'Accuracy / F1, controlled test', value: '0.803 / 0.626' },
      { label: 'Accuracy / F1, general controlled', value: '0.527 / 0.670' },
      { label: 'Accuracy / F1, uncontrolled test', value: '0.441 / 0.351' },
      { label: 'Accuracy / F1, labelled set (partly trained on)', value: '0.998 / 0.992' },
    ],
    tech: ['Flutter', 'ONNX', 'TensorFlow', 'Python', 'Next.js', 'Node.js', 'Supabase'],
    architectureDetails: [
      {
        title: 'Keep inference on the device',
        description:
          'The Python-trained models are exported to ONNX, so the Flutter app can score motion data without sending every reading to a server.',
      },
      {
        title: 'Require both models to agree',
        description:
          'The app raises an incident only when the Isolation Forest marks the reading as unusual and the LSTM reconstruction error is above its threshold.',
      },
      {
        title: 'Separate response workflows',
        description:
          'Admin, hospital and police portals share incident data through Supabase and a Node.js API, and each shows what its users need.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'SENSOR INPUT',
        title: 'Accelerometer & gyroscope data',
        desc: 'Once a second the app turns the latest sensor readings and GPS speed into 28 features. It skips detection below 5 km/h.',
      },
      {
        step: '02',
        tag: 'LOCAL INFERENCE',
        title: 'LSTM autoencoder via ONNX',
        desc: 'The model reconstructs a window of 15 rows. A larger difference between input and reconstruction means the motion is further from what it learned as normal.',
      },
      {
        step: '03',
        tag: 'ANOMALY DETECTION',
        title: 'Isolation Forest check',
        desc: 'A second model scores the newest row. Both models have to flag it before the app raises an incident.',
      },
      {
        step: '04',
        tag: 'CONNECTED RESPONSE',
        title: 'Incident records & response portals',
        desc: 'The app writes the incident and location to Supabase. The portals let responders view incidents and manage their status.',
      },
    ],
  },
  {
    slug: 'health-appointments',
    shots: {
      desktop:
        'Clinic Demo: the question Who would you like to see, a filter by field, and made-up doctors with their next free time.',
      phone: 'Clinic Demo on a phone, with the same list of made-up doctors.',
    },
    title: 'Health Appointments',
    subtitle: 'A clinic booking demo with a private clinic per visitor',
    category: 'Full-Stack Web',
    year: '2025',
    github: 'https://github.com/Abdullahar990/Health_management_App',
    sourceLabel: 'View repository',
    live: [{ label: 'Live demo', url: 'https://abdullah-health-demo.vercel.app' }],
    summary:
      'A clinic appointment demo built with Next.js and Supabase. Each visitor gets a private clinic with made-up doctors and patients, and can act as patient and admin.',
    overviewTitle: 'Rebuild a booking app so it can be tried safely.',
    overview:
      'The earlier version used MySQL, stored passwords in plain text and had API routes that never loaded. It now uses Supabase with no passwords. A visitor picks a doctor, a day and a time, then gives a name to get a private demo clinic with the visit booked in it, and can manage doctors as the admin. A unique constraint allows one appointment per doctor, date and time.',
    scope:
      'This is a student demo, not a health service: do not enter real health information. Accounts and their clinics are deleted after 24 hours. It sends no email or SMS messages. The database counts days in UTC.',
    nextIteration: 'Handle each visitor’s time zone when checking dates.',
    metrics: [
      { label: 'Database', value: 'Supabase Postgres' },
      { label: 'Double booking', value: 'Unique constraint' },
      { label: 'Demo clinic', value: 'Private per visitor' },
      { label: 'Slot length', value: '30 minutes' },
    ],
    tech: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Row Level Security'],
    architectureDetails: [
      {
        title: 'Separate visitors',
        description: 'Row level security limits every row to the account that owns it.',
      },
      {
        title: 'Change appointments through functions',
        description: 'Booking, rescheduling and check-in go through database functions.',
      },
      {
        title: 'Block double booking',
        description:
          'A unique constraint on doctor, date and time rejects a second booking for the same slot.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'DOCTOR & TIME',
        title: 'Choose a doctor and a time',
        desc: 'Patients pick a doctor, a day and a half-hour slot, filtering by specialization if they like.',
      },
      {
        step: '02',
        tag: 'BOOKING',
        title: 'Give a name and book',
        desc: 'The name creates a temporary account with a private clinic of made-up doctors and patients, with the visit booked in it.',
      },
      {
        step: '03',
        tag: 'CHANGES',
        title: 'Reschedule, check in or cancel',
        desc: 'Patients manage their appointments and read notifications.',
      },
      {
        step: '04',
        tag: 'ADMIN',
        title: 'Manage the clinic',
        desc: 'The admin view lists patients, edits doctors and deletes appointments.',
      },
    ],
  },
  {
    slug: 'spare-parts',
    shots: {
      desktop:
        'Spare Parts: a table of made-up products with suppliers, prices and stock bars; one part is out of stock and two are low.',
      phone: 'Spare Parts on a phone: the same products as a list with stock bars.',
    },
    title: 'Spare Parts Management',
    subtitle: 'An inventory app ported from PHP to Next.js and Supabase',
    category: 'Full-Stack Systems & SQL',
    year: '2024',
    github: 'https://github.com/Abdullahar990/Spare-Parts-Management-System',
    sourceLabel: 'View repository',
    live: [{ label: 'Live demo', url: 'https://abdullah-spare-parts.vercel.app' }],
    summary:
      'A port of a PHP and MySQL inventory app to Next.js and Supabase. Each visitor gets a private copy of made-up products and suppliers to edit.',
    overviewTitle: 'Move the app and close its old holes.',
    overview:
      'The original PHP and MySQL application is kept in legacy-php/. The port manages products and suppliers in Supabase Postgres. Starting the demo creates an anonymous account with its own sample data, and row level security keeps each visitor’s rows separate. The overview shows what is out or low, total stock value, products per supplier and a stock chart.',
    scope:
      'This is a demo with made-up data, deleted after 24 hours. The old login checked only the password and delete.php put the table name into SQL; both are gone. The Users page and image upload were not ported.',
    nextIteration: 'Add a history of stock movements.',
    metrics: [
      { label: 'Database', value: 'Supabase Postgres' },
      { label: 'Isolation', value: 'Row level security' },
      { label: 'Demo data', value: 'Private per visitor' },
      { label: 'Original', value: 'PHP + MySQL' },
    ],
    tech: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'PHP (original)'],
    architectureDetails: [
      {
        title: 'Give every row an owner',
        description:
          'Each table has an owner id and row level security, so a visitor can only read and change their own rows.',
      },
      {
        title: 'Save related records together',
        description: 'One database function saves a product and its suppliers in a single step.',
      },
      {
        title: 'Remove the unsafe parts',
        description:
          'The password-only login and the delete script that built SQL from a table name were not carried over.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'START',
        title: 'Create a private demo',
        desc: 'An anonymous account is created and filled once with made-up sample data.',
      },
      {
        step: '02',
        tag: 'RECORDS',
        title: 'Manage products & suppliers',
        desc: 'Visitors add, edit, search and delete records, and link products to suppliers.',
      },
      {
        step: '03',
        tag: 'OVERVIEW',
        title: 'See stock at a glance',
        desc: 'Out and low stock, total stock value, products per supplier and a chart summarise the data.',
      },
      {
        step: '04',
        tag: 'CLEANUP',
        title: 'Delete old demos',
        desc: 'An hourly job removes anonymous accounts older than 24 hours, with their data.',
      },
    ],
  },
  {
    slug: 'disease-prediction',
    shots: {
      desktop:
        'Symptom classifier: symptoms to tick in groups, three of them chosen, and a button that finds the closest match.',
      phone: 'The symptom classifier on a phone, with chosen symptoms in a bar at the bottom.',
    },
    title: 'Disease Prediction System',
    subtitle: 'A symptom classification demo with KNN and Flask',
    category: 'Machine Learning & Flask',
    year: '2025',
    github: 'https://github.com/Abdullahar990/Disease-Prediction-App',
    sourceLabel: 'View repository',
    live: [{ label: 'Live demo', url: 'https://abdullah-disease-demo.vercel.app' }],
    summary:
      'You tick symptoms and a k-nearest neighbours model shows which condition label in its training data is closest. A student demo, not medical advice.',
    overviewTitle: 'Show what the model can and cannot say.',
    overview:
      'A K-Nearest Neighbors classifier with 10 neighbours compares 74 yes/no symptoms with its training rows and returns one of 41 labels, through a Flask app. If none of the winning label’s training rows contain any ticked symptom, the page shows no clear match instead of a label.',
    scope:
      'This is not medical advice or a diagnosis. The 4,920 training rows contain only 152 distinct ones. No accuracy figure is saved in the repository, and the features were chosen using the test set.',
    nextIteration:
      'Get the data needed to retrain, use a separate validation split for feature selection and report accuracy on unseen rows.',
    metrics: [
      { label: 'Classifier', value: 'KNN · 10 neighbours' },
      { label: 'Training rows / distinct', value: '4,920 / 152' },
      { label: 'Symptoms / labels', value: '74 / 41' },
      { label: 'Saved accuracy', value: 'None' },
    ],
    tech: ['Python', 'Scikit-learn', 'Flask', 'NumPy', 'Pandas'],
    architectureDetails: [
      {
        title: 'Start with a simple classifier',
        description:
          'K-Nearest Neighbors returns the most common label among the 10 closest training rows.',
      },
      {
        title: 'Match training and serving inputs',
        description:
          'A saved feature list fixes the order of the 74 zeros and ones given to the model.',
      },
      {
        title: 'Refuse an empty match',
        description:
          'When the winning label shares no ticked symptom, the app says there is no clear match.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'SELECTION',
        title: 'Tick symptoms',
        desc: 'The page offers the symptoms the model was trained on.',
      },
      {
        step: '02',
        tag: 'INPUT VECTOR',
        title: 'Build 74 yes/no values',
        desc: 'The selection becomes a list of zeros and ones in the training order.',
      },
      {
        step: '03',
        tag: 'CLASSIFICATION',
        title: 'KNN with 10 neighbours',
        desc: 'The model finds the closest training rows and takes the most common label.',
      },
      {
        step: '04',
        tag: 'WEB RESPONSE',
        title: 'Show the label or no match',
        desc: 'The page shows the label and how many neighbours had it, or says there is no clear match.',
      },
    ],
  },
  {
    slug: 'campus-polls',
    shots: {
      desktop:
        'Campus Polls after a vote: four programming languages with their share as bars, the chosen one marked Your vote.',
      phone: 'Campus Polls on a phone, showing the same poll after a vote.',
    },
    title: 'Campus Polls',
    subtitle: 'A React polling demo that runs in the browser',
    category: 'Frontend Engineering',
    year: '2026',
    github: 'https://github.com/Abdullahar990/Poll-Creation-App',
    sourceLabel: 'View repository',
    live: [{ label: 'Live demo', url: 'https://abdullah-polls.vercel.app' }],
    summary:
      'Create a poll with four options, vote once per poll and watch the results until a 5-minute timer closes it. Everything stays in your browser.',
    overviewTitle: 'A polling flow with no server.',
    overview:
      'A React app with Redux Toolkit for state. Visitors can vote on the open poll as soon as the page loads, watch the results and create their own polls. Polls, votes and timers are saved in the browser.',
    scope:
      'There is no backend, so polls and votes are not shared with other people. One vote per poll is enforced per browser only, and clearing site data resets it.',
    nextIteration: 'Add a backend so people can vote in the same poll.',
    metrics: [
      { label: 'State', value: 'Redux Toolkit' },
      { label: 'Options per poll', value: '4' },
      { label: 'Poll length', value: '5 minutes' },
      { label: 'Backend', value: 'None' },
    ],
    tech: ['React', 'Redux Toolkit', 'JavaScript', 'localStorage'],
    architectureDetails: [
      {
        title: 'Keep state in one store',
        description: 'Redux Toolkit holds the polls and votes that the views read.',
      },
      {
        title: 'Persist in the browser',
        description: 'Saved data lets polls and timers survive a reload.',
      },
      {
        title: 'State the limit',
        description:
          'The vote limit works per browser, which suits a demo and not a real election.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'VOTE',
        title: 'Vote once',
        desc: 'No account is needed. The app accepts one vote per poll in each browser.',
      },
      {
        step: '02',
        tag: 'RESULTS',
        title: 'Watch the results',
        desc: 'After the vote, the bars show how each option is doing.',
      },
      {
        step: '03',
        tag: 'CREATE',
        title: 'Write a poll',
        desc: 'A poll has a question and four options.',
      },
      {
        step: '04',
        tag: 'CLOSE',
        title: 'Watch the timer',
        desc: 'A 5-minute timer closes the poll. Closed polls stay listed with their winner.',
      },
    ],
  },
  {
    slug: 'forest-segmentation',
    title: 'Forest Segmentation',
    subtitle: 'A U-Net comparison for marking forest pixels',
    category: 'Computer Vision & Deep Learning',
    year: '2025',
    image: '/forest-samples.jpg',
    figure: {
      src: '/forest-samples.jpg',
      width: 1100,
      height: 1976,
      alt: 'Ten test samples in four columns: aerial image, ground truth mask, mask predicted by the model trained from scratch, and the transfer model output, which is one flat black square in every row.',
      caption:
        'Saved notebook output. Each row shows the input, the ground truth, the scratch model and the transfer model. In the masks, white is forest. The transfer column is a single value in every sample; the plot draws a constant image as black, and the test metrics show that value is forest.',
    },
    github: 'https://github.com/Abdullahar990/Forest_Segmentation',
    sourceLabel: 'View repository',
    summary:
      'A university deep learning assignment comparing a U-Net with a ResNet50 encoder trained from scratch against ImageNet transfer learning.',
    overviewTitle: 'Two training runs, one of which failed.',
    overview:
      'The task is to mark which pixels of an aerial image are forest. Both runs use a U-Net with a ResNet50 encoder on the Kaggle augmented forest segmentation dataset, split into 3,575 training, 511 validation and 1,022 test images, at 128 × 128 with a batch size of 8. The model trained from scratch for 100 epochs reached a test IoU of 0.701, accuracy 0.774, precision 0.771, recall 0.886 and F1 0.824. The ImageNet transfer model, trained for 50 frozen and 50 fine-tuning epochs, reached IoU 0.599, accuracy 0.599, precision 0.599, recall 1.000 and F1 0.749.',
    scope:
      'A recall of 1.000 with precision equal to accuracy means the transfer model marked every pixel as forest. That run failed to learn and is not evidence that transfer learning is worse. The scratch model overfits: training accuracy was 0.961 against 0.774 on validation. The trained weights are not in the repository.',
    nextIteration:
      'Find out why the transfer run did not learn, starting with its input preprocessing and learning rates, then address the overfitting in the scratch model and compare the two again.',
    metrics: [
      { label: 'Test IoU, from scratch', value: '0.701' },
      { label: 'Test F1, from scratch', value: '0.824' },
      { label: 'Test images', value: '1,022' },
      { label: 'Input size', value: '128 × 128' },
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'ResNet50', 'U-Net'],
    architectureDetails: [
      {
        title: 'Share one architecture',
        description:
          'Both runs use a U-Net decoder over a ResNet50 encoder. The comparison is between random encoder weights and ImageNet weights.',
      },
      {
        title: 'Train the transfer model in two phases',
        description:
          'The encoder is frozen for 50 epochs, then the whole network is trained for another 50 at a lower learning rate.',
      },
      {
        title: 'Read the metrics together',
        description:
          'F1 of 0.749 alone looks usable. Recall of 1.000 next to precision equal to accuracy shows that the model predicts a single class.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'DATA SPLIT',
        title: 'Load images and masks',
        desc: 'Image and mask pairs are split into 3,575 training, 511 validation and 1,022 test samples, resized to 128 × 128 and batched in eights.',
      },
      {
        step: '02',
        tag: 'FROM SCRATCH',
        title: 'Train for 100 epochs',
        desc: 'The U-Net starts with an untrained ResNet50 encoder and is trained with a combined binary cross-entropy and Dice loss.',
      },
      {
        step: '03',
        tag: 'TRANSFER LEARNING',
        title: 'Freeze, then fine-tune',
        desc: 'A second model loads ImageNet encoder weights, trains 50 epochs with the encoder frozen and 50 more with all layers trainable.',
      },
      {
        step: '04',
        tag: 'EVALUATION',
        title: 'Compare on the test set',
        desc: 'IoU, accuracy, precision, recall and F1 are computed over all test pixels, alongside a grid of sample predictions.',
      },
    ],
  },
  {
    slug: 'license-plate',
    title: 'License Plate Reader',
    subtitle: 'Plate detection, tracking and OCR on video',
    category: 'Computer Vision & OCR',
    year: '2025',
    github: 'https://github.com/Abdullahar990/Lisence-Plate-Detection',
    sourceLabel: 'View repository',
    summary:
      'A notebook that finds number plates in video with a fine-tuned YOLO detector, follows each one with ByteTrack, reads it with Tesseract and votes across frames.',
    overviewTitle: 'Do not trust a single frame.',
    overview:
      'Reading text from moving video gives different results from frame to frame. This notebook runs a fine-tuned YOLO plate detector at a confidence of 0.5, keeps an id for each plate with ByteTrack, crops and thresholds the plate, and reads it with Tesseract. The reads for a track are collected, and once there are 100 of them the most common one is reported.',
    scope:
      'No accuracy was measured. The detector weights come from a file that is not in the repository, and the training of that detector is not in the notebook. A track with fewer than 100 reads is never reported.',
    nextIteration:
      'Label a test video and measure detection and reading accuracy, document where the detector weights came from, and report short tracks as well.',
    metrics: [
      { label: 'Detection confidence', value: '0.5' },
      { label: 'Tracker', value: 'ByteTrack' },
      { label: 'Reads per vote', value: '100' },
      { label: 'Measured accuracy', value: 'None' },
    ],
    tech: ['Python', 'Ultralytics YOLO', 'OpenCV', 'Tesseract', 'ByteTrack'],
    architectureDetails: [
      {
        title: 'Track before reading',
        description:
          'A ByteTrack id links the detections of one plate across frames, so its reads can be grouped together.',
      },
      {
        title: 'Prepare the crop for OCR',
        description:
          'Each crop is converted to grayscale, doubled in size and binarised with an Otsu threshold. Tesseract is limited to capital letters and digits.',
      },
      {
        title: 'Vote across frames',
        description:
          'Taking the most common of many reads reduces the effect of one bad frame. It does not show that the chosen text is correct.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'DETECTION',
        title: 'Find plates in each frame',
        desc: 'A fine-tuned YOLO model looks for number plates and keeps detections with a confidence of at least 0.5.',
      },
      {
        step: '02',
        tag: 'TRACKING',
        title: 'Assign a ByteTrack id',
        desc: 'The tracker carries an id from frame to frame for each detected plate.',
      },
      {
        step: '03',
        tag: 'OCR',
        title: 'Read the cropped plate',
        desc: 'The crop is thresholded and passed to Tesseract in single-line mode. Characters other than A to Z and 0 to 9 are removed.',
      },
      {
        step: '04',
        tag: 'VOTING',
        title: 'Keep the most common read',
        desc: 'Once a track has 100 reads, the most frequent text is reported and drawn on that frame.',
      },
    ],
  },
  {
    slug: 'face-mask',
    title: 'Face Mask Detection',
    subtitle: 'A YOLOv8n model fine-tuned on three mask classes',
    category: 'Computer Vision & Object Detection',
    year: '2025',
    github: 'https://github.com/Abdullahar990/Face_mask_detection',
    sourceLabel: 'View repository',
    summary:
      'A notebook that converts XML annotations to YOLO labels and fine-tunes YOLOv8n for 100 epochs to detect three kinds of face mask use.',
    overviewTitle: 'Turn annotations into a detector.',
    overview:
      'This notebook uses the Kaggle face mask detection dataset by andrewmvd. Its XML annotations are converted into YOLO label files for three classes: with mask, without mask and mask worn incorrectly. The images are split 80/20 into training and validation sets, and a YOLOv8n model is fine-tuned for 100 epochs at 640 pixels.',
    scope:
      'No metric was saved in the notebook and the trained weights are not in the repository, so there is no measured result to report.',
    nextIteration:
      'Rerun the training, save the validation metrics for each class together with the weights, and test on images from outside the dataset.',
    metrics: [
      { label: 'Base model', value: 'YOLOv8n' },
      { label: 'Training epochs', value: '100' },
      { label: 'Image size', value: '640 px' },
      { label: 'Saved metrics', value: 'None' },
    ],
    tech: ['Python', 'Ultralytics YOLOv8', 'OpenCV', 'Scikit-learn'],
    architectureDetails: [
      {
        title: 'Convert the box format',
        description:
          'Corner coordinates from each XML file become a normalised centre, width and height, with a numeric class id.',
      },
      {
        title: 'Split with a fixed seed',
        description: 'Images and their label files are divided 80/20 with a fixed random state.',
      },
      {
        title: 'Start from a small model',
        description:
          'Training begins from YOLOv8n weights and continues for 100 epochs on the three mask classes.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'ANNOTATIONS',
        title: 'Convert XML to YOLO labels',
        desc: 'Each annotated object is written as one label line with its class id and normalised box.',
      },
      {
        step: '02',
        tag: 'DATA SPLIT',
        title: 'Separate training and validation',
        desc: 'The image and label pairs are split 80/20 and described in a data.yaml file.',
      },
      {
        step: '03',
        tag: 'TRAINING',
        title: 'Fine-tune YOLOv8n',
        desc: 'The model trains for 100 epochs at an image size of 640 pixels.',
      },
      {
        step: '04',
        tag: 'INFERENCE',
        title: 'Draw the predictions',
        desc: 'The best weights from the run are loaded and applied to an image at a confidence of 0.35.',
      },
    ],
  },
];
