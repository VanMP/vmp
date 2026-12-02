export type StackItem = {
  name: string;
  nameEn?: string;
  category: "Python" | "R" | "Aquisição de Dados" | "Visualização";
  categoryEn: "Python" | "R" | "Data Acquisition" | "Visualization";
  note: string;
  noteEn: string;
};

export const stackItems: StackItem[] = [
  // Python
  {
    name: "Python",
    category: "Python",
    categoryEn: "Python",
    note: "Análise estatística, pipelines analíticos, modelação preditiva e automação.",
    noteEn: "Statistical analysis, analytical pipelines, predictive modelling and automation."
  },
  {
    name: "Pandas",
    category: "Python",
    categoryEn: "Python",
    note: "Limpeza, estruturação e transformação reprodutível de dados tabulares.",
    noteEn: "Reproducible cleaning, structuring and transformation of tabular data."
  },
  {
    name: "NumPy & SciPy",
    category: "Python",
    categoryEn: "Python",
    note: "Computação científica, álgebra linear, distribuições e otimização não linear (L-BFGS-B, SLSQP).",
    noteEn: "Scientific computing, linear algebra, distributions and non-linear optimisation (L-BFGS-B, SLSQP)."
  },
  {
    name: "Scikit-learn",
    category: "Python",
    categoryEn: "Python",
    note: "Modelação supervisionada e não supervisionada, validação cruzada, métricas e calibração.",
    noteEn: "Supervised and unsupervised modelling, cross-validation, metrics and calibration."
  },
  {
    name: "Statsmodels",
    category: "Python",
    categoryEn: "Python",
    note: "Regressões lineares e logísticas (GLM), testes de hipóteses e diagnóstico de colinearidade.",
    noteEn: "Linear and logistic regression (GLM), hypothesis tests and collinearity diagnostics."
  },
  {
    name: "Prophet",
    category: "Python",
    categoryEn: "Python",
    note: "Previsão de séries temporais com tendência, sazonalidade e efeitos de feriados ou eventos.",
    noteEn: "Time series forecasting with trend, seasonality and holiday or event effects."
  },
  {
    name: "PLN (Processamento de Texto)",
    nameEn: "NLP (Text Processing)",
    category: "Python",
    categoryEn: "Python",
    note: "Processamento de texto: entidades (NER), embeddings semânticos, tokenização, regex e mineração de texto.",
    noteEn: "Text processing: named entities (NER), semantic embeddings, tokenisation, regex and text mining."
  },
  {
    name: "PyMC / Stan",
    category: "Python",
    categoryEn: "Python",
    note: "Modelação bayesiana, amostragem MCMC (NUTS), distribuições posteriores e incerteza.",
    noteEn: "Bayesian modelling, MCMC sampling (NUTS), posterior distributions and uncertainty."
  },

  // R
  {
    name: "R",
    category: "R",
    categoryEn: "R",
    note: "Computação estatística para inferência, desenho experimental, bioestatística e testes de hipóteses.",
    noteEn: "Statistical computing for inference, experimental design, biostatistics and hypothesis tests."
  },
  {
    name: "Tidyverse",
    category: "R",
    categoryEn: "R",
    note: "Manipulação e estruturação de dados com pipelines reprodutíveis (dplyr, tidyr, purrr).",
    noteEn: "Data manipulation and structuring with reproducible pipelines (dplyr, tidyr, purrr)."
  },
  {
    name: "ggplot2",
    category: "R",
    categoryEn: "R",
    note: "Gramática dos Gráficos para diagnóstico visual, dispersão multivariada e gráficos de publicação.",
    noteEn: "Grammar of Graphics for visual diagnostics, multivariate distributions and publication-ready charts."
  },
  {
    name: "lme4 & Survival",
    category: "R",
    categoryEn: "R",
    note: "Modelos de efeitos mistos hierárquicos e análise de sobrevivência (Kaplan-Meier, Cox).",
    noteEn: "Hierarchical mixed-effects models and survival analysis (Kaplan-Meier, Cox)."
  },
  {
    name: "Forecast & Fable",
    category: "R",
    categoryEn: "R",
    note: "Séries temporais com ARIMA/SARIMAX, suavização exponencial (ETS) e decomposição estrutural.",
    noteEn: "Time series with ARIMA/SARIMAX, exponential smoothing (ETS) and structural decomposition."
  },

  // Aquisição de Dados
  {
    name: "SQL",
    category: "Aquisição de Dados",
    categoryEn: "Data Acquisition",
    note: "Consultas analíticas com Window Functions, CTEs, agregações e joins em bases transacionais e analíticas.",
    noteEn: "Analytical queries with Window Functions, CTEs, aggregations and joins across transactional and analytical databases."
  },
  {
    name: "Snowflake",
    category: "Aquisição de Dados",
    categoryEn: "Data Acquisition",
    note: "Data warehouse em cloud para consultas analíticas, com armazenamento e computação separados.",
    noteEn: "Cloud data warehouse for analytical queries, with separated storage and compute."
  },
  {
    name: "Google BigQuery",
    category: "Aquisição de Dados",
    categoryEn: "Data Acquisition",
    note: "Data warehouse serverless para análise SQL e processamento distribuído (OLAP).",
    noteEn: "Serverless data warehouse for SQL analysis and distributed processing (OLAP)."
  },
  {
    name: "Bancos Não Estruturados",
    nameEn: "Unstructured Databases",
    category: "Aquisição de Dados",
    categoryEn: "Data Acquisition",
    note: "Ingestão e extração de dados semiestruturados e não estruturados (JSON, logs e NoSQL).",
    noteEn: "Ingestion and extraction of semi-structured and unstructured data (JSON, logs and NoSQL)."
  },

  // Visualização
  {
    name: "Power BI",
    category: "Visualização",
    categoryEn: "Visualization",
    note: "Modelação dimensional (Star Schema), métricas DAX e relatórios interativos.",
    noteEn: "Dimensional modelling (Star Schema), DAX metrics and interactive reports."
  },
  {
    name: "Tableau",
    category: "Visualização",
    categoryEn: "Visualization",
    note: "Exploração visual, dashboards analíticos e comunicação de métricas.",
    noteEn: "Visual exploration, analytical dashboards and communication of metrics."
  },
  {
    name: "Streamlit",
    category: "Visualização",
    categoryEn: "Visualization",
    note: "Aplicações analíticas e simuladores interativos de preços, cenários e modelos quantitativos.",
    noteEn: "Interactive analytical applications and simulators for pricing, scenarios and quantitative models."
  }
];
