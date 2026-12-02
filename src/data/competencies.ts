export type Competency = {
  id: string;
  number: number;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  icon: string;
  
  // 1. O que resolve (Linguagem de Negócio)
  businessImpact: string;
  businessImpactEn: string;
  
  // 2. Termos de Mercado (ATS & Recrutadores)
  marketTerms: string[];
  marketTermsEn?: string[];
  
  // 3. Arsenal Técnico & Estatístico
  technicalArsenal: string[];
  technicalArsenalEn?: string[];
  
  // Projetos Relacionados no Portfólio
  relatedProjectIds: string[];
  relatedStudyIds?: string[];
};

export const competencies: Competency[] = [
  {
    id: "experimentation-causal-decision",
    number: 1,
    title: "Experimentação & Decisão Causal",
    titleEn: "Experimentation & Causal Decision",
    tagline: "Testes controlados, mitigação de risco financeiro e inferência causal estrita",
    taglineEn: "Controlled testing, financial risk mitigation, and strict causal inference",
    icon: "chart-bar",
    businessImpact: "Avaliar o impacto de alterações de produto, preço ou campanhas com testes e métodos causais, considerando a incerteza e o risco de decisão.",
    businessImpactEn: "Evaluate product, pricing or campaign changes using experiments and causal methods, accounting for uncertainty and decision risk.",
    marketTerms: [
      "Validação de Lançamentos de Produto (Decisões de Go/No-Go)",
      "Mensuração de Incrementalidade Real vs. Coincidência",
      "Avaliação de Impacto de Políticas & Mudanças Regulatórias",
      "Testes Quase-Experimentais em Pilotos Regionais",
      "Mitigação de Risco Financeiro Sob Incerteza (Cálculo de Perda Esperada)",
      "Otimização de Eficiência Amostral & Redução de Custo de Teste",
      "Identificação de Efeitos Heterogêneos (Quem realmente responde à mudança)",
      "Auditoria & Prevenção de Viés de Seleção em Métricas de Negócio"
    ],
    marketTermsEn: [
      "Product Launch Validation (Go/No-Go Decisions)",
      "True Incrementality vs. Noise Measurement",
      "Policy & Regulatory Change Impact Assessment",
      "Quasi-Experimental Tests in Regional Pilots",
      "Financial Risk Mitigation Under Uncertainty (Expected Loss Calculation)",
      "Sample Efficiency Optimization & Test Cost Reduction",
      "Heterogeneous Treatment Effect Identification",
      "Selection Bias Auditing & Prevention in Business Metrics"
    ],
    technicalArsenal: [
      "Desenho Experimental Ótimo (D-Optimal Design) & Desenhos Fatoriais",
      "Redução de Variância via Covariáveis (CUPED)",
      "Inferência Bayesiana de Decisão (ROPE, Intervalos HDI & Perda Esperada)",
      "Controle Sintético Generalizado (Synthetic Control Methods)",
      "Diferenças em Diferenças (DiD) & Estudos de Eventos",
      "Pareamento por Escore de Propensão (Propensity Score Matching - PSM)",
      "Double Machine Learning (DML) & Estimação de Efeitos Heterogêneos (CATE)",
      "Testes Sequenciais & Monitoramento Contínuo sem Inflação de Falsos Positivos",
      "Análise de Poder Estatístico, MDE (Minimum Detectable Effect) & Amostragem"
    ],
    technicalArsenalEn: [
      "Optimal Experimental Design (D-Optimal) & Factorial Designs",
      "Variance Reduction via Covariates (CUPED)",
      "Bayesian Decision Inference (ROPE, HDI Intervals & Expected Loss)",
      "Generalized Synthetic Control Methods",
      "Difference-in-Differences (DiD) & Event Studies",
      "Propensity Score Matching (PSM)",
      "Double Machine Learning (DML) & Heterogeneous Treatment Effects (CATE)",
      "Sequential Testing & Continuous Monitoring without Alpha Inflation",
      "Statistical Power Analysis, MDE (Minimum Detectable Effect) & Sample Sizing"
    ],
    relatedProjectIds: ["bayesian-promotions"],
    relatedStudyIds: ["product-choice"]
  },
  {
    id: "pricing-demand-portfolio",
    number: 2,
    title: "Produto & Estratégia de Portfólio",
    titleEn: "Product & Portfolio Strategy",
    tagline: "Otimização de mix, escolha discreta, valoração de atributos e precificação",
    taglineEn: "Mix optimization, discrete choice, attribute valuation, and pricing",
    icon: "currency-dollar",
    businessImpact: "Analisar preferências, disposição a pagar e cenários de concorrência para apoiar decisões sobre funcionalidades, preços e portefólio.",
    businessImpactEn: "Analyse preferences, willingness to pay and competitive scenarios to support feature, pricing and portfolio decisions.",
    marketTerms: [
      "Estratégia de Precificação & Elasticidade de Demanda",
      "Otimização de Portfólio & Mix de Produtos",
      "Valoração de Funcionalidades & Pacotes (Bundling)",
      "Simulação de Cenários Competitivos & Market Share",
      "Análise de Canibalização entre Produtos/Planos",
      "Estimativa de Disposição a Pagar (Willingness to Pay - WTP)",
      "Racionalização de SKUs & Engenharia de Menu",
      "Validação de Demanda para Novos Lançamentos"
    ],
    marketTermsEn: [
      "Pricing Strategy & Price Elasticity of Demand",
      "Portfolio & Product Mix Optimization",
      "Feature Valuation & Product Bundling",
      "Competitive Scenario Simulation & Market Share",
      "Cannibalization Analysis Across Products/Tiers",
      "Willingness to Pay Estimation (WTP)",
      "SKU Rationalization & Menu Engineering",
      "Demand Validation for New Product Launches"
    ],
    technicalArsenal: [
      "Modelos de Escolha Discreta com Classes Latentes (LC-MNL)",
      "Logit Multinomial & Modelos de Escolha Hierárquica",
      "Decomposição de Utilidade Marginal (Part-Worth Utilities)",
      "Matrizes de Elasticidade Própria e Cruzada de Demanda",
      "Simulação Contrafactual de Partilha de Escolha (Choice Share)",
      "Otimização Numérica Não-Linear Restrita (L-BFGS-B / SciPy)",
      "Curvas de Sensibilidade de Preço & Demanda Compensada"
    ],
    technicalArsenalEn: [
      "Discrete Choice Models with Latent Classes (LC-MNL)",
      "Multinomial Logit & Hierarchical Choice Models",
      "Marginal Utility Decomposition (Part-Worth Utilities)",
      "Own-Price & Cross-Price Demand Elasticity Matrices",
      "Counterfactual Choice Share Simulation",
      "Constrained Non-Linear Numerical Optimization (L-BFGS-B / SciPy)",
      "Price Sensitivity Curves & Compensated Demand"
    ],
    relatedProjectIds: ["conjoint-portfolio-optimization"],
    relatedStudyIds: ["product-choice", "concept-evaluation"]
  },
  {
    id: "customer-lifecycle-retention",
    number: 3,
    title: "Experiência do Cliente, Satisfação & Retenção",
    titleEn: "Customer Experience, Satisfaction & Retention",
    tagline: "Acompanhamento longitudinal, jornada, prevenção de churn e otimização de LTV",
    taglineEn: "Longitudinal tracking, customer journey, churn prevention, and LTV optimization",
    icon: "user-group",
    businessImpact: "Acompanhar satisfação e jornada do cliente, identificar sinais de churn e apoiar decisões de retenção e valor do cliente (LTV).",
    businessImpactEn: "Track satisfaction and the customer journey, identify churn signals and support retention and customer lifetime value (LTV) decisions.",
    marketTerms: [
      "Acompanhamento Longitudinal de Satisfação (CSAT, NPS, CES)",
      "Mapeamento & Peso de Touchpoints na Jornada",
      "Prevenção & Diagnóstico de Churn (Cancelamento)",
      "Análise de Importância vs. Desempenho (Onde agir primeiro)",
      "Valor do Tempo de Vida do Cliente (LTV / CLV)",
      "Diagnóstico de Fricção & Atrito no Atendimento",
      "Segmentação Comportamental & Saúde da Base",
      "Priorização de Melhorias de Produto e Pós-Venda"
    ],
    marketTermsEn: [
      "Longitudinal Satisfaction Tracking (CSAT, NPS, CES)",
      "Touchpoint Journey Mapping & Weighting",
      "Churn Prevention & Diagnosis",
      "Importance-Performance Analysis (Priority Actions)",
      "Customer Lifetime Value (LTV / CLV)",
      "Support Friction & Friction Point Diagnostics",
      "Behavioral Segmentation & Base Health",
      "Product & Post-Sales Improvement Prioritization"
    ],
    technicalArsenal: [
      "Importância Derivada vs. Declarada (Derived vs. Stated Importance)",
      "Modelagem Longitudinal & Dados em Painel (Painéis Contínuos)",
      "Importance-Performance Analysis (IPA)",
      "Penalty-Reward Contrast Analysis (Impacto Assimétrico)",
      "Penalty-Reward Analysis (Análise de Fatores Críticos e Encantadores)",
      "Modelos de Duração em Tempo Acelerado (AFT)",
      "Modelagem de Equações Estruturais (SEM para Construtos de Satisfação)",
      "Cadeias de Transição e Modelos de Estados Latentes (Ciclo de Engajamento)"
    ],
    technicalArsenalEn: [
      "Derived vs. Stated Importance Modeling",
      "Longitudinal & Panel Data Modeling (Continuous Panels)",
      "Importance-Performance Analysis (IPA)",
      "Penalty-Reward Contrast Analysis (Asymmetric Impact)",
      "Penalty-Reward Analysis (Delighters & Critical Hygiene Factors)",
      "Accelerated Failure Time Models (AFT)",
      "Structural Equation Modeling (SEM for Satisfaction Constructs)",
      "Transition Chains & Latent State Models (Engagement Cycle)"
    ],
    relatedProjectIds: ["collinearity-suppression-ppm"]
  },
  {
    id: "marketing-science-brand-attribution",
    number: 4,
    title: "Marketing, Marca & Impacto",
    titleEn: "Marketing, Brand & Impact",
    tagline: "Decomposição de Shapley, Key Driver Analysis e diagnóstico de multicolinearidade",
    taglineEn: "Shapley decomposition, Key Driver Analysis, and strict multicollinearity diagnosis",
    icon: "presentation-chart",
    businessImpact: "Analisar perceção de marca, preferência e desempenho de marketing para apoiar decisões sobre comunicação e investimento.",
    businessImpactEn: "Analyse brand perception, preference and marketing performance to support communications and investment decisions.",
    marketTerms: [
      "Marketing Mix Modeling (MMM)",
      "Atribuição Causal & Eficácia de Canais",
      "Key Driver Analysis (Drivers de Marca & NPS)",
      "Mapas de Posicionamento de Marca ou Produto",
      "Otimização & Alocação de Orçamento de Mídia",
      "Curvas de Saturação & Retornos Decrescentes",
      "Mensuração de Incrementalidade (Brand Lift)",
      "Diagnóstico de Brand Equity & Migração de Marca",
      "Auditoria de Efeito Carregado de Mídia (Adstock)"
    ],
    marketTermsEn: [
      "Marketing Mix Modeling (MMM)",
      "Causal Attribution & Channel Effectiveness",
      "Key Driver Analysis (Brand Drivers & NPS)",
      "Brand & Product Positioning Maps",
      "Media Budget Optimization & Allocation",
      "Saturation Curves & Diminishing Returns",
      "Incrementality Measurement (Brand Lift)",
      "Brand Equity & Migration Diagnostics",
      "Media Carryover Audit (Adstock)"
    ],
    technicalArsenal: [
      "Decomposição de Shapley (LMG / Dominance Analysis)",
      "Transformações de Adstock (Decaimento Geométrico & Weibull)",
      "Curvas de Saturação Não-Lineares (Função de Hill)",
      "Diagnóstico de Multicolinearidade (VIF & Matriz de Condição)",
      "Análise de Correspondência Múltipla (MCA)",
      "Regressão Regularizada Penalizada (Ridge, Lasso & ElasticNet)",
      "Modelos Aditivos Generalizados (GAM)",
      "Modelagem de Equações Estruturais (SEM)"
    ],
    technicalArsenalEn: [
      "Shapley Decomposition (LMG / Dominance Analysis)",
      "Adstock Transformations (Geometric & Weibull Decay)",
      "Non-Linear Saturation Curves (Hill Function)",
      "Multicollinearity Diagnosis (VIF & Condition Matrix)",
      "Multiple Correspondence Analysis (MCA)",
      "Penalized Regularized Regression (Ridge, Lasso & ElasticNet)",
      "Generalized Additive Models (GAM)",
      "Structural Equation Modeling (SEM)"
    ],
    relatedProjectIds: ["collinearity-suppression-ppm"],
    relatedStudyIds: ["product-choice", "concept-evaluation"]
  },
  {
    id: "time-series-structural-forecasting",
    number: 5,
    title: "Séries Temporais & Previsão Estrutural",
    titleEn: "Time Series & Structural Forecasting",
    tagline: "Modelos de espaço de estados, filtro de Kalman e detecção de quebras estruturais",
    taglineEn: "State-space models, Kalman filtering, and structural break detection",
    icon: "trending-up",
    businessImpact: "Analisar tendências, sazonalidade e alterações estruturais para apoiar projeções e planeamento com incerteza explícita.",
    businessImpactEn: "Analyse trends, seasonality and structural changes to support forecasting and planning with explicit uncertainty.",
    marketTerms: [
      "Previsão de Demanda & Capacidade",
      "Dimensionamento Operacional & Recursos",
      "Detecção de Anomalias & Incidentes",
      "Monitoramento de Tendências Estruturais",
      "Identificação de Quebras de Regime",
      "Planejamento Orçamentário & Métricas de Produto",
      "Decomposição de Sinal vs. Ruído",
      "Extração de Sensibilidade Dinâmica"
    ],
    marketTermsEn: [
      "Demand & Capacity Forecasting",
      "Operational & Resource Sizing",
      "Anomaly & Incident Detection",
      "Structural Trend Monitoring",
      "Regime Shift Detection",
      "Budget Planning & Product Metrics",
      "Signal vs. Noise Decomposition",
      "Dynamic Sensitivity Extraction"
    ],
    technicalArsenal: [
      "Modelos em Espaço de Estados (SSM)",
      "Filtro e Suavizador de Kalman (RTS)",
      "Modelos Estruturais / Componentes Não Observados",
      "Parâmetros Variantes no Tempo (TVP)",
      "Sazonalidade Trigonométrica (Harmônicos de Fourier)",
      "Tendência Amortecida (Damped Trend)",
      "Família ARIMA / SARIMAX",
      "Intervalos de Predição Analíticos"
    ],
    technicalArsenalEn: [
      "State-Space Models (SSM)",
      "Kalman Filter & RTS Smoother",
      "Structural / Unobserved Components Models (UCM)",
      "Time-Varying Parameters (TVP)",
      "Trigonometric Seasonality (Fourier Harmonics)",
      "Damped Trend",
      "ARIMA / SARIMAX Family",
      "Analytical Prediction Intervals"
    ],
    relatedProjectIds: ["conjoint-portfolio-optimization"]
  },
  {
    id: "predictive-ml-risk-modeling",
    number: 6,
    title: "Machine Learning",
    titleEn: "Machine Learning",
    tagline: "Arquiteturas supervisionadas, redes neurais, predição calibrada e Explainable AI",
    taglineEn: "Supervised architectures, neural networks, calibrated prediction, and Explainable AI",
    icon: "shield-check",
    businessImpact: "Aplicar modelos preditivos à classificação e deteção de anomalias, avaliando desempenho, calibração e custos de decisão.",
    businessImpactEn: "Apply predictive models to classification and anomaly detection, evaluating performance, calibration and decision costs.",
    marketTerms: [
      "Explainable AI",
      "Modelagem Preditiva",
      "Aprendizado Supervisionado",
      "Score de Risco",
      "Detecção de Fraudes",
      "Classificação Binária e Multiclasse",
      "Calibração de Probabilidades"
    ],
    marketTermsEn: [
      "Explainable AI (XAI)",
      "Predictive Modeling",
      "Supervised Learning",
      "Risk Scoring",
      "Fraud Detection",
      "Binary & Multiclass Classification",
      "Probability Calibration"
    ],
    technicalArsenal: [
      "XGBoost",
      "Random Forest",
      "Redes Neurais Densas (MLP)",
      "Regularização Esparsa e Contração",
      "Platt Scaling",
      "Brier Score",
      "Threshold Tuning",
      "Valores de Shapley (SHAP)",
      "Gráficos de Dependência Parcial (PDP)"
    ],
    technicalArsenalEn: [
      "XGBoost",
      "Random Forest",
      "Dense Neural Networks (MLP)",
      "Sparse Regularization & Shrinkage",
      "Platt Scaling",
      "Brier Score",
      "Threshold Tuning",
      "Shapley Additive Explanations (SHAP)",
      "Partial Dependence Plots (PDP)"
    ],
    relatedProjectIds: ["collinearity-suppression-ppm", "quantificador-semantico-app"]
  },
  {
    id: "text-intelligence-unstructured-data",
    number: 7,
    title: "Processamento de Texto",
    titleEn: "Text Processing",
    tagline: "Mineração de texto, embeddings, busca semântica e extração estruturada de dados",
    taglineEn: "Text mining, embeddings, semantic search, and structured data extraction",
    icon: "document-text",
    businessImpact: "Transformar comentários, avaliações e documentos em informação estruturada e indicadores para apoiar decisões.",
    businessImpactEn: "Turn feedback, reviews and documents into structured information and indicators that support decisions.",
    marketTerms: [
      "Text Mining",
      "Information Extraction (IE)",
      "Named Entity Recognition (NER)",
      "Topic Modeling",
      "Semantic Search",
      "Aspect-Based Sentiment Analysis (ABSA)",
      "Document Classification",
      "Intent Recognition",
      "Hybrid Search (Dense + Sparse)",
      "Feature Extraction from Unstructured Data"
    ],
    marketTermsEn: [
      "Text Mining",
      "Information Extraction (IE)",
      "Named Entity Recognition (NER)",
      "Topic Modeling",
      "Semantic Search",
      "Aspect-Based Sentiment Analysis (ABSA)",
      "Document Classification",
      "Intent Recognition",
      "Hybrid Search (Dense + Sparse)",
      "Feature Extraction from Unstructured Data"
    ],
    technicalArsenal: [
      "Modelos de Linguagem & Embeddings",
      "Classificação & Extração Estruturada",
      "NER / Sequence Tagging",
      "Modelos Cross-Encoder",
      "Pipelines de Sanitização Morfológica",
      "Tratamento de Dados Ruidosos de OCR/HTML",
      "Extração Semântica de Entidades-Chave"
    ],
    technicalArsenalEn: [
      "Language Models & Vector Embeddings",
      "Classification & Structured Extraction",
      "NER / Sequence Tagging",
      "Cross-Encoder Architectures",
      "Morphological Sanitization Pipelines",
      "Noisy OCR/HTML Data Cleaning",
      "Semantic Key Entity Extraction"
    ],
    relatedProjectIds: ["nlp-text-intelligence", "quantificador-semantico-app"]
  },
  {
    id: "assumptions-auditing-bias-correction",
    number: 8,
    title: "Auditoria de Premissas, Correção de Viés e Estimação Consistente em Dados Reais",
    titleEn: "Assumption Auditing, Bias Correction & Consistent Estimation in Real Data",
    tagline: "Diagnósticos de premissas, correção de viés de não-resposta e estimadores robustos",
    taglineEn: "Assumption diagnostics, non-response bias correction, and robust estimators",
    icon: "shield-check",
    businessImpact: "Avaliar pressupostos, viés de seleção e qualidade dos dados, aplicando diagnósticos e correções estatísticas adequadas.",
    businessImpactEn: "Assess assumptions, selection bias and data quality, applying appropriate statistical diagnostics and corrections.",
    marketTerms: [
      "Isolamento de Elasticidade sem Distorções",
      "Correção de Viés de Não-Resposta & Abandono",
      "Calibração de Cotas & Amostras Desbalanceadas",
      "Quantificação de Incerteza para Decisão Executiva",
      "Auditoria Metodológica Independente",
      "Demonstração de Qualidade de Modelos"
    ],
    marketTermsEn: [
      "Distortion-Free Elasticity Isolation",
      "Non-Response & Attrition Bias Correction",
      "Quota Calibration & Imbalanced Sample Weighting",
      "Uncertainty Quantification for Executive Decision-Making",
      "Independent Methodological Auditing",
      "Model Quality & Robustness Demonstration"
    ],
    technicalArsenal: [
      "Matrizes de covariância sanduíche consistentes (Huber-White / HC0, HC1, HC2 e HC3) e estimadores HAC (Newey-West)",
      "Diagnósticos Espectrais de Multicolinearidade (VIF)",
      "Teste de Supressão de Conger",
      "Regressão Censurada e Truncada (Tobit)",
      "Pós-estratificação iterativa (Raking / IPW)",
      "Pesos Inversos de Probabilidade (IPW)",
      "Testes formais de homocedasticidade, normalidade residual e linearidade funcional"
    ],
    technicalArsenalEn: [
      "Consistent Sandwich Covariance Matrices (Huber-White / HC0-HC3) & HAC Estimators (Newey-West)",
      "Spectral Multicollinearity Diagnostics (VIF)",
      "Conger's Suppression Test",
      "Censored & Truncated Regression (Tobit Models)",
      "Iterative Post-Stratification (Raking / IPW)",
      "Inverse Probability Weighting (IPW)",
      "Formal Tests for Homoskedasticity, Residual Normality & Functional Linearity"
    ],
    relatedProjectIds: ["collinearity-suppression-ppm", "bayesian-promotions"],
    relatedStudyIds: ["concept-evaluation", "product-choice"]
  }
];

