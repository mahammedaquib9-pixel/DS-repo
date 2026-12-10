// Central content registry for the whole library.
// This is the single source of truth that pages read from, so resources are
// never duplicated across sections. Existing data files stay untouched.
import { experiments } from "./experiments";
import { modules } from "./modules";
import { tools } from "./tools";
import { materials } from "./materials";
import { ccCourse, ccTotalPeriods } from "./cc";

/* ------------------------------------------------------------------ */
/* Data Science topics                                                 */
/* ------------------------------------------------------------------ */

const DS_GROUPS = [
  {
    id: "foundations",
    title: "Foundations",
    accent: "blue",
    topics: [
      {
        id: "introduction-to-data-science",
        title: "Introduction to Data Science",
        description: "What data science is, the workflow and the tools used across the lab.",
        moduleIds: ["module-01"],
        toolIds: ["python", "jupyter"],
      },
      {
        id: "python-programming",
        title: "Python Programming",
        description: "Python syntax, scripting and notebooks for data work.",
        experimentIds: ["exp-01", "exp-02", "exp-03"],
        moduleIds: ["module-01"],
        toolIds: ["python", "jupyter", "colab", "vscode"],
      },
      {
        id: "numpy",
        title: "NumPy",
        description: "Arrays, vectorised operations and numerical computing.",
        experimentIds: ["exp-03"],
        moduleIds: ["module-01"],
        toolIds: ["numpy"],
      },
      {
        id: "pandas",
        title: "Pandas",
        description: "DataFrames, file I/O, cleaning and aggregation.",
        experimentIds: ["exp-01", "exp-02"],
        moduleIds: ["module-01"],
        toolIds: ["pandas", "polars"],
      },
      {
        id: "sql-for-data-science",
        title: "SQL for Data Science",
        description: "Querying relational data and working with document stores.",
        toolIds: ["mysql", "mongodb"],
      },
    ],
  },
  {
    id: "preparation",
    title: "Data Preparation",
    accent: "purple",
    topics: [
      {
        id: "probability",
        title: "Probability",
        description: "Distributions, randomness and the foundations of inference.",
        toolIds: ["scipy", "statsmodels"],
      },
      {
        id: "statistics",
        title: "Statistics",
        description: "Descriptive statistics, correlation and hypothesis testing.",
        experimentIds: ["exp-07", "exp-08"],
        moduleIds: ["module-03"],
        toolIds: ["scipy", "statsmodels"],
      },
      {
        id: "data-preprocessing",
        title: "Data Preprocessing",
        description: "Missing values, encoding, scaling and cleaning pipelines.",
        experimentIds: ["exp-05", "exp-06"],
        moduleIds: ["module-02"],
        toolIds: ["pandas", "sklearn"],
      },
      {
        id: "feature-selection",
        title: "Feature Selection",
        description: "Choosing and transforming the features that matter.",
        experimentIds: ["exp-06"],
        moduleIds: ["module-02"],
        toolIds: ["sklearn"],
      },
    ],
  },
  {
    id: "analysis",
    title: "Analysis & Visualization",
    accent: "teal",
    topics: [
      {
        id: "exploratory-data-analysis",
        title: "Exploratory Data Analysis (EDA)",
        description: "Summarising datasets and spotting patterns and outliers.",
        experimentIds: ["exp-07", "exp-08", "exp-09"],
        moduleIds: ["module-03"],
        toolIds: ["pandas", "matplotlib", "seaborn"],
      },
      {
        id: "data-visualization",
        title: "Data Visualization",
        description: "Turning analysis into clear, readable charts.",
        experimentIds: ["exp-10", "exp-11", "exp-12"],
        moduleIds: ["module-04"],
        toolIds: ["matplotlib", "seaborn", "plotly"],
      },
      {
        id: "matplotlib",
        title: "Matplotlib",
        description: "Static charts, subplots and publication-ready figures.",
        experimentIds: ["exp-10", "exp-11"],
        moduleIds: ["module-04"],
        toolIds: ["matplotlib"],
      },
      {
        id: "seaborn",
        title: "Seaborn",
        description: "Statistical plots and themed visualisations.",
        experimentIds: ["exp-11"],
        moduleIds: ["module-04"],
        toolIds: ["seaborn"],
      },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    accent: "amber",
    topics: [
      {
        id: "machine-learning",
        title: "Machine Learning",
        description: "Building, training and evaluating learning models.",
        experimentIds: ["exp-13", "exp-14", "exp-15"],
        moduleIds: ["module-05"],
        toolIds: ["sklearn", "xgboost", "tensorflow", "keras", "pytorch"],
      },
      {
        id: "supervised-learning",
        title: "Supervised Learning",
        description: "Learning from labelled data for prediction.",
        experimentIds: ["exp-13", "exp-14"],
        moduleIds: ["module-05"],
        toolIds: ["sklearn", "xgboost"],
      },
      {
        id: "unsupervised-learning",
        title: "Unsupervised Learning",
        description: "Finding structure in unlabelled data.",
        moduleIds: ["module-05"],
        toolIds: ["sklearn"],
      },
      {
        id: "regression",
        title: "Regression",
        description: "Predicting continuous values and measuring fit.",
        experimentIds: ["exp-13"],
        moduleIds: ["module-05"],
        toolIds: ["sklearn", "statsmodels"],
      },
      {
        id: "classification",
        title: "Classification",
        description: "Predicting categories and evaluating accuracy.",
        experimentIds: ["exp-14"],
        moduleIds: ["module-05"],
        toolIds: ["sklearn", "xgboost"],
      },
      {
        id: "clustering",
        title: "Clustering",
        description: "Grouping similar records without labels.",
        moduleIds: ["module-05"],
        toolIds: ["sklearn"],
      },
      {
        id: "decision-trees",
        title: "Decision Trees",
        description: "Tree-based models for classification and regression.",
        toolIds: ["sklearn"],
      },
      {
        id: "random-forest",
        title: "Random Forest",
        description: "Ensembles of trees for robust predictions.",
        experimentIds: ["exp-14"],
        moduleIds: ["module-05"],
        toolIds: ["sklearn", "xgboost"],
      },
    ],
  },
  {
    id: "advanced",
    title: "Deep Learning & Advanced",
    accent: "rose",
    topics: [
      {
        id: "deep-learning",
        title: "Deep Learning",
        description: "Neural network workflows with modern frameworks.",
        experimentIds: ["exp-15"],
        moduleIds: ["module-05"],
        toolIds: ["tensorflow", "keras", "pytorch"],
      },
      {
        id: "neural-networks",
        title: "Neural Networks",
        description: "Layers, activation functions and training loops.",
        experimentIds: ["exp-15"],
        moduleIds: ["module-05"],
        toolIds: ["tensorflow", "keras", "pytorch"],
      },
      {
        id: "natural-language-processing",
        title: "Natural Language Processing (NLP)",
        description: "Working with text data and language models.",
        toolIds: ["tensorflow", "keras"],
      },
      {
        id: "big-data-analytics",
        title: "Big Data Analytics",
        description: "Handling large datasets efficiently.",
        toolIds: ["polars"],
      },
      {
        id: "data-science-projects",
        title: "Data Science Projects",
        description: "End-to-end projects that combine the full workflow.",
        experimentIds: ["exp-01", "exp-10", "exp-13", "exp-15"],
        moduleIds: ["module-05"],
      },
    ],
  },
];

export const dsTopicGroups = DS_GROUPS;
export const dsTopics = DS_GROUPS.flatMap((group) =>
  group.topics.map((topic) => ({ ...topic, group: group.title, groupId: group.id, accent: group.accent })),
);

/* ------------------------------------------------------------------ */
/* Cloud Computing topics                                              */
/* ------------------------------------------------------------------ */

const CC_GROUPS = [
  {
    id: "fundamentals",
    title: "Fundamentals",
    accent: "blue",
    topics: [
      { id: "introduction-to-cloud-computing", title: "Introduction to Cloud Computing", description: "Origin, concepts, goals, risks and characteristics.", moduleNumbers: ["01"] },
      { id: "cloud-computing-architecture", title: "Cloud Computing Architecture", description: "The cloud stack, composability and connecting to the cloud.", moduleNumbers: ["02"] },
      { id: "cloud-service-models", title: "Cloud Service Models (IaaS, PaaS, SaaS)", description: "IaaS, PaaS, SaaS, IDaaS and CaaS compared.", moduleNumbers: ["02", "03"] },
      { id: "cloud-deployment-models", title: "Cloud Deployment Models", description: "Public, private, hybrid and community clouds.", moduleNumbers: ["02"] },
      { id: "virtualization", title: "Virtualization", description: "Characteristics, taxonomy and Xen, VMware and Hyper-V.", moduleNumbers: ["01"] },
    ],
  },
  {
    id: "aws",
    title: "Amazon Web Services",
    accent: "amber",
    topics: [
      { id: "aws", title: "AWS", description: "Amazon Web Service components and services.", moduleNumbers: ["05"] },
      { id: "aws-ec2", title: "AWS EC2", description: "Machine images, pricing, system images and instances.", moduleNumbers: ["05"] },
      { id: "aws-s3", title: "AWS S3", description: "Simple Storage Service, EBS and CloudFront.", moduleNumbers: ["05"] },
      { id: "aws-lambda", title: "AWS Lambda", description: "Event-driven serverless functions.", moduleNumbers: [] },
      { id: "aws-iot-core", title: "AWS IoT Core", description: "Connecting and managing IoT devices at scale.", moduleNumbers: [] },
    ],
  },
  {
    id: "platforms",
    title: "Platforms & Providers",
    accent: "teal",
    topics: [
      { id: "microsoft-azure", title: "Microsoft Azure", description: "The Windows Azure platform and Microsoft cloud services.", moduleNumbers: ["04"] },
      { id: "google-cloud-platform", title: "Google Cloud Platform", description: "Google App Engine, the Google Toolkit and portfolio.", moduleNumbers: ["04"] },
      { id: "cloud-storage", title: "Cloud Storage", description: "Object, block and file storage in the cloud.", moduleNumbers: ["05"] },
      { id: "cloud-networking", title: "Cloud Networking", description: "Network capacity, scaling and connectivity.", moduleNumbers: ["03"] },
      { id: "cloud-security", title: "Cloud Security", description: "Identity, compliance and trust in the cloud.", moduleNumbers: ["03"] },
      { id: "cloud-databases", title: "Cloud Databases", description: "SimpleDB, RDS and choosing a database.", moduleNumbers: ["05"] },
    ],
  },
  {
    id: "modern",
    title: "Modern Cloud",
    accent: "purple",
    topics: [
      { id: "containers-and-docker", title: "Containers and Docker", description: "Packaging applications with containers.", moduleNumbers: [] },
      { id: "kubernetes", title: "Kubernetes", description: "Orchestrating containers at scale.", moduleNumbers: [] },
      { id: "serverless-computing", title: "Serverless Computing", description: "Running code without managing servers.", moduleNumbers: [] },
    ],
  },
  {
    id: "cc-projects",
    title: "Projects",
    accent: "rose",
    topics: [
      { id: "cloud-computing-projects", title: "Cloud Computing Projects", description: "Applied projects using cloud platforms and services.", moduleNumbers: [] },
    ],
  },
];

export const ccTopicGroups = CC_GROUPS;
export const ccTopics = CC_GROUPS.flatMap((group) =>
  group.topics.map((topic) => ({ ...topic, group: group.title, groupId: group.id, accent: group.accent })),
);

/* ------------------------------------------------------------------ */
/* Resource resolution                                                 */
/* ------------------------------------------------------------------ */

const byId = (list, id) => list.find((item) => item.id === id);

export function getDsTopicResources(topic) {
  const exps = (topic.experimentIds || []).map((id) => byId(experiments, id)).filter(Boolean);
  const mods = (topic.moduleIds || []).map((id) => byId(modules, id)).filter(Boolean);
  const toolList = (topic.toolIds || []).map((id) => byId(tools, id)).filter(Boolean);
  const mats = materials.filter((m) => (topic.moduleIds || []).includes(m.moduleId));

  return [
    {
      label: "Experiments",
      links: exps.map((e) => ({ label: `${e.number} · ${e.title}`, to: `/experiments/${e.id}/overview` })),
    },
    {
      label: "Modules",
      links: mods.map((m) => ({ label: `${m.number} · ${m.title}`, to: `/modules/${m.id}` })),
    },
    {
      label: "Tools",
      links: toolList.map((t) => ({ label: t.name, to: `/tools/${t.id}` })),
    },
    {
      label: "Study material",
      links: mats.map((m) => ({ label: m.title, to: `/materials/${m.id}` })),
    },
  ].filter((group) => group.links.length);
}

export function getCcTopicResources(topic) {
  const mods = (topic.moduleNumbers || [])
    .map((number) => ccCourse.modules.find((m) => m.number === number))
    .filter(Boolean);

  return mods.map((m) => ({
    label: `Module ${m.number} · ${m.title}`,
    links: m.sections.map((s) => ({
      label: s.heading,
      to: `/subjects/cloud-computing#module-${m.number}`,
    })),
  }));
}

/* ------------------------------------------------------------------ */
/* Stats & dashboard feeds                                             */
/* ------------------------------------------------------------------ */

export const dsStats = {
  topics: dsTopics.length,
  experiments: experiments.length,
  modules: modules.length,
  tools: tools.length,
  materials: materials.length,
};

export const ccStats = {
  topics: ccTopics.length,
  modules: ccCourse.modules.length,
  periods: ccTotalPeriods,
};

export function getLibraryStats() {
  return {
    subjects: 2,
    topics: dsStats.topics + ccStats.topics,
    experiments: dsStats.experiments,
    modules: dsStats.modules + ccStats.modules,
    tools: dsStats.tools,
    materials: dsStats.materials,
  };
}

// Curated feed of what is available in the library, used by the dashboard.
export function getRecentResources(limit = 6) {
  const items = [
    ...experiments.slice(-2).map((e) => ({
      label: e.title,
      sub: `Experiment ${e.number}`,
      path: `/experiments/${e.id}/overview`,
      kind: "Experiment",
    })),
    ...ccCourse.modules.slice(-2).map((m) => ({
      label: m.title,
      sub: `CC Module ${m.number}`,
      path: `/subjects/cloud-computing#module-${m.number}`,
      kind: "CC Module",
    })),
    ...modules.slice(0, 2).map((m) => ({
      label: m.title,
      sub: `DS Module ${m.number}`,
      path: `/modules/${m.id}`,
      kind: "DS Module",
    })),
    ...tools.slice(-3).map((t) => ({
      label: t.name,
      sub: t.category,
      path: `/tools/${t.id}`,
      kind: "Tool",
    })),
    ...materials.slice(0, 2).map((m) => ({
      label: m.title,
      sub: "Study material",
      path: `/materials/${m.id}`,
      kind: "Material",
    })),
  ];
  return items.slice(0, limit);
}
