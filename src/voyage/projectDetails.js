export const portfolioProjects = [
  {
    id: 'automl',
    title: 'Mechanical Verification of Reasoning-Code Alignment in LLM-Driven AutoML Pipelines',
    summary: 'Our B.E. major project takes a tabular dataset, generates and runs a machine learning pipeline, and checks whether the actions and dataset statistics reported in its run trace agree with the code and data.',
    stack: ['Python', 'FastAPI', 'Streamlit', 'scikit-learn', 'Redis Queue', 'PostgreSQL', 'Ollama'],
    features: [
      'Five FastAPI services handle dataset upload, profiling, generation, analysis and API access. Streamlit lets users browse datasets and review runs.',
      'A Redis Queue worker runs generated Python code in a subprocess with time limits. PostgreSQL records the run outcomes.',
      'The trace check verifies that reported actions appear in the emitted code and reported dataset statistics match the profiler. The report proposes graph verification and independently recorded plans as future work.'
    ],
    result: 'Across 270 runs, 63 of the 90 runs prompted with dataset statistics produced a score. Seven of those 63 still failed the trace check.',
    links: [{label: 'Team source repositories', href: 'https://github.com/Major-Proj-AutoML'}]
  },
  {
    id: 'cold-chain',
    title: 'Cold Chain Logistics Assistant',
    summary: 'Dispatchers can ask which recorded temperatures crossed a threshold, look up readings near a location, and get suggested next steps with citations to operating procedures.',
    stack: ['Python', 'Streamlit', 'LangGraph', 'OpenRouter', 'MCP', 'SQL Server', 'Qdrant', 'Open-Meteo'],
    features: [
      'Four typed MCP tools find nearby readings, list fleet readings, return readings above a threshold, and count them. Each runs a bounded, parameterized query against a read-only SQL Server view.',
      'LangGraph combines telemetry with Qdrant retrieval of operating procedures. A separate Open-Meteo tool provides current weather context.',
      'Nearby results are sorted by distance and include timestamps. The data describes historical readings, while weather is fetched at query time.'
    ],
    links: [{label: 'Source code', href: 'https://github.com/Samarth-Ad/cold-chain-logistics'}]
  },
  {
    id: 'ultrasound',
    title: 'Fetal Brain Ultrasound Classification',
    summary: 'The workshop demo takes a fetal brain ultrasound image and predicts which of three visual groups it belongs to. The groups come from patterns in the images.',
    stack: ['Python', 'OpenCV', 'TensorFlow/Keras', 'VGG16', 'scikit-learn', 'imbalanced-learn'],
    features: [
      'A frozen VGG16 model extracts image features. K-Means groups the feature vectors into three clusters and supplies the labels for training.',
      'A custom CNN with three convolution and pooling blocks learns to assign new images to the clusters. Random oversampling balances the cluster labels.',
      'The notebook visualizes images by cluster and uses a confusion matrix to show where the CNN confuses groups.'
    ],
    result: 'I built the pipeline for a hands-on IEEE-VESIT workshop. The demo predicts cluster labels for teaching and exploration.',
    links: [{label: 'Try the model', href: 'https://huggingface.co/spaces/JetoDo/FetalBrainModel'}]
  }
];
