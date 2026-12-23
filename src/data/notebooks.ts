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
          'A neural network written from scratch with layers of 2, 20, 7, 5 and 1 units. The saved run ends with a cost of 0.0001 and a training accuracy of 1.000 on synthetic data. There is no test set.',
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
        description:
          'Thresholds a photo of coins, finds the contours and draws a box around each one: 24 of 24.',
        tools: 'Python, OpenCV, Matplotlib',
        image: {
          src: '/notebooks/contours.png',
          width: 525,
          height: 417,
          alt: 'A grey photo of 24 coins, each inside its own green box.',
        },
      },
      {
        name: 'Sobel_and_Canny_Edge_Detection',
        description:
          'Compares Sobel gradients in each direction and their combined magnitude, then runs Canny edge detection.',
        tools: 'Python, OpenCV, NumPy',
        image: {
          src: '/notebooks/sobel.png',
          width: 1606,
          height: 289,
          alt: 'Four plots of a cat photo: the grey original, the horizontal Sobel gradient, the vertical Sobel gradient, and the combined magnitude with edges light on black.',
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
          'Matches ORB features between an image and its rotated copy using brute-force Hamming distance. It finds 496 matches.',
        tools: 'Python, OpenCV',
        image: {
          src: '/notebooks/feature-matching.png',
          width: 552,
          height: 346,
          alt: 'A grey cat photo beside its copy rotated 90 degrees, joined by many pale blue lines between matched keypoints.',
        },
      },
      {
        name: 'SIFT_and_Orb_implementation',
        description:
          'Detects keypoints in an image with SIFT (561) and with ORB (496) and draws both results.',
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
          'A to-do list in plain JavaScript with priorities and due dates in plain words, saved in the browser.',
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
