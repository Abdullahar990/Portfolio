export const notebookGroups = [
  {
    title: 'Object detection',
    entries: [
      {
        name: 'Player-Detection',
        description:
          'A YOLOv8n model trained to detect cricket players for 50 epochs at 640 px. No metric was saved.',
        tools: 'Python, Ultralytics YOLOv8',
      },
      {
        name: 'Fabric-Defect-Detection',
        description:
          'A YOLOv8n model trained for 100 epochs to detect holes, knots and stains in fabric. No metric was saved.',
        tools: 'Python, Ultralytics YOLOv8',
      },
    ],
  },
  {
    title: 'Neural networks',
    entries: [
      {
        name: 'mnist_number_classification',
        description:
          'A small convolutional network that classifies handwritten digits. The saved test accuracy is 0.9724 after 5 epochs.',
        tools: 'Python, Keras',
      },
      {
        name: 'Deep_Neural_network',
        description:
          'A neural network written from scratch with layers of 2, 20, 7, 5 and 1 units. In the saved run the cost stays at 0.6931, so it did not learn.',
        tools: 'Python, NumPy, Scikit-learn',
      },
      {
        name: 'Two_Layer_Neural_network',
        description:
          'A network written from scratch with one hidden layer of 3 units, trained on the make_moons data.',
        tools: 'Python, NumPy, Scikit-learn',
      },
    ],
  },
  {
    title: 'Classical computer vision',
    entries: [
      {
        name: 'Contours',
        description: 'Thresholds a photo, finds contours and draws a bounding box around each one.',
        tools: 'Python, OpenCV, Matplotlib',
        image: {
          src: '/notebooks/contours.png',
          width: 552,
          height: 381,
          alt: 'A sunset sky with two lines of flying birds, each bird in a small green box, and one large green box around the dark hills below.',
        },
      },
      {
        name: 'Sobel_and_Canny_Edge_Detection',
        description:
          'Compares Sobel gradients in each direction and their combined magnitude, then runs Canny edge detection.',
        tools: 'Python, OpenCV, NumPy',
        image: {
          src: '/notebooks/sobel.jpg',
          width: 1200,
          height: 301,
          alt: 'Four panels of a cat photo: the grayscale original, the horizontal Sobel gradient, the vertical Sobel gradient, and the combined magnitude showing edges as white lines on black.',
        },
      },
      {
        name: 'Thresh_Holding',
        description: 'Applies an adaptive Gaussian threshold to an image.',
        tools: 'Python, OpenCV',
      },
      {
        name: 'Feature_Matching',
        description:
          'Matches ORB features between an image and its rotated copy using brute-force Hamming distance.',
        tools: 'Python, OpenCV',
        image: {
          src: '/notebooks/feature-matching.png',
          width: 552,
          height: 296,
          alt: 'A grayscale cat photo beside its copy rotated 90 degrees, joined by many pale blue lines between matched keypoints.',
        },
      },
      {
        name: 'SIFT_and_Orb_implementation',
        description: 'Detects keypoints in an image with SIFT and with ORB and draws both results.',
        tools: 'Python, OpenCV',
      },
      {
        name: 'Geometric_Operation_and_Spatial_Operation',
        description:
          'Practice with resizing, translation, rotation, histograms, thresholding and filtering.',
        tools: 'Python, OpenCV, Pillow, NumPy',
      },
      {
        name: 'Basic_PIL_and_OPENCV_operations',
        description:
          'Practice with loading images, splitting channels, flipping, cropping and drawing.',
        tools: 'Python, OpenCV, Pillow',
      },
      {
        name: 'Color_Detection',
        description:
          'Masks yellow in a webcam feed using HSV ranges and draws a box from the matching area.',
        tools: 'Python, OpenCV, Pillow',
      },
      {
        name: 'lucas_kunade_optical_flow',
        description: 'Tracks sparse optical flow in a webcam feed with the Lucas-Kanade method.',
        tools: 'Python, OpenCV',
      },
    ],
  },
  {
    title: 'Small programs',
    entries: [
      {
        name: 'To-Do-List',
        description:
          'A to-do list in plain JavaScript with priorities and countdowns, saved in the browser.',
        tools: 'HTML, CSS, JavaScript',
        live: 'https://abdullah-todo-list.vercel.app',
      },
      {
        name: 'Snake-Game-in-Python',
        description: 'The classic snake game in a desktop window.',
        tools: 'Python, Tkinter',
      },
      {
        name: 'Timed-Math-Challenge',
        description:
          'Asks 10 arithmetic questions in the console, then prints the time taken and the number of wrong attempts.',
        tools: 'Python',
      },
      {
        name: 'madlib-generator',
        description: 'Asks for words and fills them into the placeholders of a story file.',
        tools: 'Python',
      },
      {
        name: 'CodeAlpha_Image_Gallery.',
        description: 'A slideshow and image gallery made as an internship task.',
        tools: 'HTML, CSS, JavaScript',
      },
    ],
  },
];
