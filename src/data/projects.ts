export const projectsData = [
  {
    slug: 'guardiansense',
    title: 'Guardian Sense',
    subtitle: 'On-device accident detection and connected response portals',
    category: 'Applied AI & Mobile',
    year: '2024',
    featured: true,
    image: '/GS.jpg',
    github: 'https://github.com/Abdullahar990/GuardianSense',
    sourceLabel: 'View repository',
    summary:
      'A Flutter app that detects unusual motion using smartphone sensors and on-device machine learning, connected to hospital, police and admin response portals.',
    overviewTitle: 'Detect an incident close to the source.',
    overview:
      'An accident-detection model is useful only when its output can reach the people who need it. Guardian Sense connects a mobile detection pipeline with incident records and response dashboards. The Flutter app processes accelerometer and gyroscope data locally with ONNX models. Supabase and a Node.js API connect those incidents to three Next.js portals, where responders can review and manage them.',
    scope:
      'Detection runs on the phone; incident sharing and the response portals need a network connection. The figures below the introduction are project-reported detection benchmarks, rather than a guarantee of emergency response time.',
    nextIteration:
      'Evaluate false positives across more devices and everyday motion, then measure battery use and end-to-end alert delivery separately from model inference.',
    metrics: [
      { label: 'Reported detection accuracy', value: '92%' },
      { label: 'Reported inference latency', value: '<800ms' },
      { label: 'Sensor sampling rate', value: '50 Hz' },
      { label: 'Response interfaces', value: '3 portals' },
    ],
    tech: ['Flutter', 'ONNX', 'TensorFlow', 'Python', 'Next.js', 'Node.js', 'Supabase'],
    architectureDetails: [
      {
        title: 'Keep inference on the device',
        description:
          'Export the Python-trained models to ONNX so the Flutter client can analyse sensor windows locally, without sending every sample to a server.',
      },
      {
        title: 'Combine two views of motion',
        description:
          'An LSTM autoencoder models movement over time. An Isolation Forest adds an anomaly score, helping the pipeline distinguish unusual motion from its baseline.',
      },
      {
        title: 'Separate response workflows',
        description:
          'Hospital, police and admin portals share incident data through Supabase and a Node.js API, while each interface presents the information relevant to its users.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'SENSOR INPUT',
        title: 'Accelerometer & gyroscope data',
        desc: 'The phone samples acceleration and rotation at 50 Hz, building a short window of motion data for the detection pipeline.',
      },
      {
        step: '02',
        tag: 'LOCAL INFERENCE',
        title: 'LSTM autoencoder via ONNX',
        desc: 'The on-device model reconstructs a motion window. A larger difference between the input and reconstruction indicates movement outside the learned baseline.',
      },
      {
        step: '03',
        tag: 'ANOMALY DETECTION',
        title: 'Isolation Forest scoring',
        desc: 'An additional anomaly model scores the sensor features. The detection logic combines the model outputs to decide whether to raise an incident.',
      },
      {
        step: '04',
        tag: 'CONNECTED RESPONSE',
        title: 'Incident records & response portals',
        desc: 'An incident is shared through Supabase and backend services. Hospital, police and admin interfaces let responders view incidents and manage their status.',
      },
    ],
  },
  {
    slug: 'check-inn',
    title: 'Check INN, Chill Out',
    subtitle: 'A hotel discovery and booking interface prototype',
    category: 'Frontend Engineering',
    year: '2024',
    featured: false,
    image: '/Hotel.jpg',
    github: 'https://github.com/Abdullahar990/check-inn-chill-out',
    sourceLabel: 'View repository',
    summary:
      'A Next.js interface prototype for exploring hotel listings, viewing room details and entering booking or property information, with reusable guest and owner components.',
    overviewTitle: 'Make the journey from browsing to booking clear.',
    overview:
      'Hotel interfaces serve two different audiences: guests looking for a stay and owners presenting a property. This project explores both journeys through a set of Next.js and React screens. Shared navigation, image galleries and form components keep the experience consistent, while CSS Modules give each view its own layout.',
    scope:
      'This is a frontend prototype with sample listings and local form state. It demonstrates the interface and navigation; it does not process payments or persist hotel reservations.',
    nextIteration:
      'Connect the screens to a property and availability API, then add accessible form validation and test the complete reservation journey.',
    metrics: [
      { label: 'Framework', value: 'Next.js + React' },
      { label: 'Styling', value: 'CSS Modules' },
      { label: 'User journeys', value: 'Guest + owner' },
      { label: 'Project scope', value: 'UI prototype' },
    ],
    tech: ['Next.js', 'React', 'HTML5', 'CSS Modules', 'JavaScript'],
    architectureDetails: [
      {
        title: 'Reuse the shared pieces',
        description:
          'Navigation, category controls, image galleries and user details live in reusable components, keeping repeated screens consistent and easier to maintain.',
      },
      {
        title: 'Design for both audiences',
        description:
          'Guest screens focus on listings, room details and the booking journey. Owner screens focus on property information and the form for adding a hotel.',
      },
      {
        title: 'Keep form state local',
        description:
          'React state manages property fields, facility selections and image previews, allowing the owner interface to be explored before a backend is connected.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'DISCOVERY',
        title: 'Browse sample hotel listings',
        desc: 'A listing grid combines destination photos, nightly prices and ratings. Category navigation gives guests another route into the available screens.',
      },
      {
        step: '02',
        tag: 'ROOM DETAILS',
        title: 'Inspect a property',
        desc: 'A room detail page brings the photo gallery, amenities, guest capacity and sample booking information into one view.',
      },
      {
        step: '03',
        tag: 'BOOKING INTERFACE',
        title: 'Continue to the reservation screens',
        desc: 'The reserve action leads into the booking and payment interface. These screens demonstrate the proposed guest journey using sample data.',
      },
      {
        step: '04',
        tag: 'OWNER INTERFACE',
        title: 'Enter property details',
        desc: 'An owner form collects hotel information, facility selections and image previews in local state, ready for a future API integration.',
      },
    ],
  },
  {
    slug: 'disease-prediction',
    title: 'Disease Prediction System',
    subtitle: 'A symptom classification experiment with KNN and Flask',
    category: 'Machine Learning & Flask',
    year: '2023',
    featured: false,
    image: '/DPA.jpg',
    github: 'https://github.com/Abdullahar990/Disease-Prediction-App',
    sourceLabel: 'View repository',
    summary:
      'A machine learning demonstration that converts selected symptoms into a binary feature vector and returns a K-Nearest Neighbors prediction through a Flask interface.',
    overviewTitle: 'Connect a trained model to a usable interface.',
    overview:
      'This project follows a model from tabular training data to a small web application. A K-Nearest Neighbors classifier uses ten neighbors to classify symptom vectors. The training script compares feature subsets by removing a symptom, retraining and measuring the change in score. Flask loads the saved model and maps the selected symptoms into the same feature order used during training.',
    scope:
      'The application returns a predicted dataset label. It is a machine learning demonstration, without clinical validation or a medical diagnosis workflow.',
    nextIteration:
      'Use a separate validation split for feature selection, reserve the test set for final evaluation, and make model uncertainty and dataset limitations clearer in the interface.',
    metrics: [
      { label: 'Classifier', value: 'KNN · 10 neighbors' },
      { label: 'Feature evaluation', value: 'Removal + retraining' },
      { label: 'Serving layer', value: 'Python / Flask' },
      { label: 'Data preparation', value: 'NumPy / Pandas' },
    ],
    tech: ['Python', 'Scikit-learn', 'Flask', 'NumPy', 'Pandas'],
    architectureDetails: [
      {
        title: 'Evaluate the symptom features',
        description:
          'The training script removes individual features and retrains the classifier to compare scores, then saves a model trained on a selected symptom subset.',
      },
      {
        title: 'Start with a simple classifier',
        description:
          'K-Nearest Neighbors with ten neighbors provides a straightforward baseline for comparing the binary symptom input against labeled training examples.',
      },
      {
        title: 'Match training and serving inputs',
        description:
          'A saved feature list defines the input order. The Flask endpoint builds a matching binary vector, loads the model with joblib and returns one predicted label.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'DATA PREPARATION',
        title: 'Build the symptom matrix',
        desc: 'Pandas separates symptom features from the target label in the training and testing CSV files, preparing the inputs for a KNN classifier.',
      },
      {
        step: '02',
        tag: 'FEATURE EVALUATION',
        title: 'Compare reduced feature sets',
        desc: 'The script removes a feature, retrains and compares its score. A selected subset is used to train the saved model and export the symptom list.',
      },
      {
        step: '03',
        tag: 'CLASSIFICATION',
        title: 'KNN with ten neighbors',
        desc: 'Selected symptoms become a binary input vector. The classifier compares it with labeled training examples and chooses a predicted class.',
      },
      {
        step: '04',
        tag: 'WEB RESPONSE',
        title: 'Return the model prediction',
        desc: 'The Flask prediction endpoint returns a JSON response containing the predicted label for the symptom selection.',
      },
    ],
  },
  {
    slug: 'spare-parts',
    title: 'Spare Parts Management',
    subtitle: 'A PHP and MySQL interface for inventory records',
    category: 'Full-Stack Systems & SQL',
    year: '2023',
    featured: false,
    image: '/Spare.jpg',
    github: 'https://github.com/Abdullahar990/Spare-Parts-Management-System',
    sourceLabel: 'View repository',
    summary:
      'A PHP and MySQL application for managing product, supplier and user records, with table views, database operations and a dashboard of record counts.',
    overviewTitle: 'Bring day-to-day inventory records into one place.',
    overview:
      'Inventory work depends on keeping products, suppliers and users easy to find and update. This project brings those records into a PHP application backed by MySQL. PDO handles database access, separate pages support record operations, and a dashboard summarizes the number of users, products and suppliers.',
    scope:
      'The repository demonstrates inventory record management and database-backed views. Authentication and input handling would need further review before using it in a live warehouse.',
    nextIteration:
      'Strengthen account lookup, authorization and input validation, then add stock movement history and verified low-stock reporting.',
    metrics: [
      { label: 'Backend', value: 'PHP / PDO' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Records', value: 'Products + suppliers' },
      { label: 'Dashboard', value: 'SQL counts' },
    ],
    tech: ['PHP', 'MySQL', 'PDO', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    architectureDetails: [
      {
        title: 'Use a relational data model',
        description:
          'MySQL stores the product, supplier and user records. PHP pages read those relationships to present product details and their associated suppliers.',
      },
      {
        title: 'Keep database access explicit',
        description:
          'PDO is used for database queries, including prepared statements for record lookups and updates. The project also uses password verification against stored hashes.',
      },
      {
        title: 'Give operations a clear overview',
        description:
          'A dashboard runs SQL count queries for users, products and suppliers, then displays those totals in a chart alongside links to the record management views.',
      },
    ],
    stages: [
      {
        step: '01',
        tag: 'SESSION ENTRY',
        title: 'Open the management interface',
        desc: 'A PHP login flow verifies a password against stored hashes and establishes a session used to access the management pages.',
      },
      {
        step: '02',
        tag: 'DATABASE ACCESS',
        title: 'Read product & supplier records',
        desc: 'PDO queries retrieve the data needed for product, supplier and user views, with related records combined in the interface.',
      },
      {
        step: '03',
        tag: 'RECORD OPERATIONS',
        title: 'Manage the inventory catalog',
        desc: 'Dedicated pages provide forms and table actions for adding, viewing, updating or deleting the records supported by the application.',
      },
      {
        step: '04',
        tag: 'DASHBOARD SUMMARY',
        title: 'Show current record counts',
        desc: 'SQL count queries summarize users, products and suppliers. A dashboard chart presents those totals for a quick overview.',
      },
    ],
  },
  {
    slug: 'forest-segmentation',
    title: 'Forest Segmentation',
    subtitle: 'A U-Net comparison for marking forest pixels',
    category: 'Computer Vision & Deep Learning',
    year: '2025',
    featured: false,
    image: '/forest-samples.jpg',
    imageAlt:
      'Ten test samples in four columns: aerial image, ground truth mask, mask predicted by the model trained from scratch, and the transfer model output, which is one flat black square in every row.',
    imageCaption:
      'Saved notebook output. Each row shows the input, the ground truth, the scratch model and the transfer model. In the masks, white is forest. The transfer column is a single value in every sample; the plot draws a constant image as black, and the test metrics show that value is forest.',
    github: 'https://github.com/Abdullahar990/Forest_Segmentation',
    sourceLabel: 'View repository',
    summary:
      'A university deep learning assignment comparing a U-Net with a ResNet50 encoder trained from scratch against ImageNet transfer learning. The transfer run failed to learn.',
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
    featured: false,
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
    featured: false,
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
        description:
          'Images and their label files are divided 80/20 with a fixed random state, so the split can be repeated.',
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
