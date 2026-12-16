/* Academic project details — sourced strictly from Sanjay's uploaded
 * project documentation (task brief of Dec 2026). Only figures that the
 * reports themselves state are shown (Random Forest 62.93% BOW;
 * Xception ≈82.66%). No other numerical results are invented, and the
 * workflow diagrams are clearly labelled illustrative — never
 * screenshots or experimental evidence. */

export const academicDetails = {
  'fake-news-detection': {
    meta: [
      '🏷️ Category: Artificial Intelligence | Machine Learning | Natural Language Processing',
      '✅ Status: Completed'
    ],
    sections: [
      {
        type: 'prose',
        title: 'Project Overview',
        paras: [
          'Developed an academic research project investigating the detection of fake news on social media using Natural Language Processing and machine-learning classification techniques.',
          'The study compares classical machine-learning classifiers over engineered text features and reports the strongest configuration from the project report.'
        ]
      },
      {
        type: 'prose',
        title: 'Problem Statement',
        paras: [
          'Social media distributes huge volumes of news content, mixing genuine reporting with fabricated stories. Manual verification cannot keep up with the volume and speed of sharing, so fake and real news need to be separated automatically from the text itself.'
        ]
      },
      {
        type: 'prose',
        title: 'Research Objective',
        paras: [
          'Investigate how well Natural Language Processing features (Bag of Words and TF-IDF) combined with machine-learning classifiers can detect fake news, and compare the explored algorithms to identify the strongest reported model.'
        ]
      },
      {
        type: 'steps',
        title: 'Methodology',
        items: [
          { n: '01', title: 'Text preprocessing & data cleaning', text: 'Prepare raw news text for modelling.' },
          { n: '02', title: 'Stop-word removal, tokenization & lemmatization', text: 'Normalize the text corpus into analysis-ready tokens.' },
          { n: '03', title: 'Bag of Words (BOW) vectorization', text: 'Represent documents as word-count feature vectors.' },
          { n: '04', title: 'TF-IDF feature extraction', text: 'Weight terms by importance across the corpus.' },
          { n: '05', title: 'Machine-learning classification', text: 'Train and compare the explored classifiers on the engineered features.' },
          { n: '06', title: 'Tuning & evaluation', text: 'PCA, t-SNE, Grid Search and learning-curve analysis, with performance evaluated using accuracy, precision, recall and F1-score.' }
        ]
      },
      {
        type: 'diagram',
        title: 'System Architecture / Workflow',
        diagram: 'fake-news'
      },
      {
        type: 'chips',
        title: 'Technologies & Tools',
        items: ['Natural Language Processing', 'Bag of Words', 'TF-IDF', 'Tokenization', 'Lemmatization', 'Stop-word Removal', 'PCA', 't-SNE', 'Grid Search', 'Learning Curves']
      },
      {
        type: 'chips',
        title: 'Algorithms & Models',
        items: ['Naïve Bayes', 'Decision Tree', 'Random Forest', 'Logistic Regression', 'Support Vector Machine (SVM)', 'Multi-Layer Perceptron (MLP)']
      },
      {
        type: 'prose',
        title: 'Experimental Results',
        paras: [
          'Random Forest achieved 62.93% accuracy using Bag of Words according to the project report.',
          'Logistic Regression also showed strong performance when Bag of Words was combined with speaker background and political affiliation features.',
          'No other numerical results are reported here — unsupported metrics for the remaining algorithms are intentionally not displayed.'
        ]
      },
      {
        type: 'checks',
        title: 'Key Findings',
        items: [
          'Random Forest with Bag of Words is the strongest configuration reported in the project report (62.93% accuracy).',
          'Logistic Regression performs strongly when BOW features are enriched with speaker background and political affiliation.',
          'Six machine-learning algorithms were compared over the same NLP feature pipelines.',
          'Feature engineering choice (BOW vs TF-IDF vs enriched features) materially influences classification performance.'
        ]
      },
      {
        type: 'checks',
        title: 'Key Learning Outcomes',
        items: [
          'NLP preprocessing and feature engineering.',
          'Text classification with classical machine-learning models.',
          'Machine-learning algorithm comparison.',
          'Model evaluation and interpretation (accuracy, precision, recall, F1-score).',
          'Challenges involving dataset bias and misinformation detection.'
        ]
      }
    ]
  },

  'deepfake-detection': {
    meta: [
      '🏷️ Category: Artificial Intelligence | Deep Learning | Computer Vision',
      '✅ Status: Completed'
    ],
    sections: [
      {
        type: 'prose',
        title: 'Project Overview',
        paras: [
          'Developed an academic deepfake image detection research project using deep-learning techniques to distinguish genuine images from manipulated or AI-generated images.',
          'The research focuses on image-based real/fake classification — it does not claim real-time video, audio or multimodal deepfake detection.'
        ]
      },
      {
        type: 'prose',
        title: 'Problem Statement',
        paras: [
          'Manipulated and AI-generated images (deepfakes) are increasingly difficult to distinguish from genuine photographs by eye. An automated image-based approach is needed to classify images as real or fake with measurable accuracy.'
        ]
      },
      {
        type: 'prose',
        title: 'Research Objective',
        paras: [
          'Build and compare a two-stage deep-learning pipeline for deepfake image detection: a custom CNN baseline versus transfer learning with the pre-trained Xception architecture, and quantify which approach classifies real/fake images better.'
        ]
      },
      {
        type: 'steps',
        title: 'Methodology',
        items: [
          { n: 'S1', title: 'Stage 1 — Custom CNN baseline', text: 'Build a custom Convolutional Neural Network with convolutional, pooling, dense and dropout layers; extract visual features from images and evaluate a baseline classification model.' },
          { n: 'S2', title: 'Stage 2 — Transfer learning', text: 'Use the pre-trained Xception architecture with ImageNet weights for real/fake image classification, finished with a dense output layer using sigmoid activation.' },
          { n: '03', title: 'Data preparation', text: 'Dlib-based face extraction and image resizing to 224 × 224 for binary real/fake classification.' },
          { n: '04', title: 'Training experiments', text: 'Nadam and SGD optimizer experiments on Google Colab GPU infrastructure.' }
        ]
      },
      {
        type: 'diagram',
        title: 'System Architecture / Workflow',
        diagram: 'deepfake'
      },
      {
        type: 'chips',
        title: 'Technologies & Tools',
        items: ['TensorFlow', 'Keras', 'Python', 'Dlib', 'Google Colab (GPU)', 'ImageNet Pre-trained Weights', '224 × 224 Image Resizing', 'Binary Classification']
      },
      {
        type: 'chips',
        title: 'Algorithms & Models',
        items: ['Custom CNN (convolution, pooling, dense, dropout)', 'Xception Transfer Learning', 'Sigmoid Output Layer', 'Nadam Optimizer', 'SGD Optimizer']
      },
      {
        type: 'prose',
        title: 'Experimental Results',
        paras: [
          'The research report states that the Xception transfer-learning approach achieved approximately 82.66% classification accuracy, improving on the custom CNN baseline.',
          'No other numerical results are reported here — unsupported metrics are intentionally not displayed.'
        ]
      },
      {
        type: 'checks',
        title: 'Key Findings',
        items: [
          'Transfer learning with Xception (~82.66% accuracy per the report) improves on the custom CNN baseline.',
          'A two-stage design — custom CNN first, then pre-trained architectures — gives a clear comparison path.',
          'Face extraction with Dlib and fixed 224 × 224 inputs standardize the classification pipeline.',
          'Optimizer choice (Nadam vs SGD) is a practical lever for deep-learning training performance.'
        ]
      },
      {
        type: 'checks',
        title: 'Key Learning Outcomes',
        items: [
          'CNN architecture and feature extraction.',
          'Deep-learning model training.',
          'Transfer learning with pre-trained architectures.',
          'Image classification (binary real/fake).',
          'Model evaluation and optimization.',
          'Challenges involving dataset size and computational resources.'
        ]
      }
    ]
  }
}

/* Workflow diagrams (illustrative only — never presented as screenshots
 * or experimental evidence). Node chains per the academic documentation. */
export const academicWorkflows = {
  'fake-news': {
    accent: 'cyan',
    caption: 'Illustrative workflow diagram — not a screenshot or experimental evidence',
    nodes: [
      { icon: '📰', label: 'News Text' },
      { icon: '🧹', label: 'Data Preprocessing' },
      { icon: '🔤', label: 'Tokenization' },
      { icon: '🔢', label: 'BOW / TF-IDF' },
      { icon: '🤖', label: 'ML Classification' },
      { icon: '✅', label: 'Fake / Real Prediction' }
    ]
  },
  deepfake: {
    accent: 'violet',
    caption: 'Illustrative workflow diagram — not a screenshot or experimental evidence',
    nodes: [
      { icon: '🖼️', label: 'Input Image' },
      { icon: '👤', label: 'Face Extraction' },
      { icon: '📐', label: 'Image Preprocessing' },
      { icon: '🧠', label: 'CNN / Xception' },
      { icon: '✨', label: 'Feature Extraction' },
      { icon: '🔍', label: 'Real / Fake Classification' }
    ]
  }
}
