import { apiClient } from './apiClient';

export interface EvaluationMetrics {
  retrievalSuccessRate: number | null;
  citationCoverage: number | null;
  groundedResponseRate: number | null;
  unsupportedClaimRate: number | null;
  averageLatencyMs: number | null;
  knowledgeBaseUsageRate: number | null;
  humanEvaluationScore: number | null;
  accuracy: number | null;
  precision: number | null;
  recall: number | null;
  f1: number | null;
  citationAccuracy: number | null;
  translationAccuracy: number | null;
  voiceRecognition: number | null;
  legalReliability: number | null;
}

export interface EvaluationTrend {
  month: string;
  accuracy: number | null;
  f1: number | null;
  retrieval: number | null;
  grounded: number | null;
  count: number;
}

export interface EvaluationCategory {
  label: string;
  value: number;
  count: number;
}

export interface EvaluationDashboardData {
  count: number;
  metrics: EvaluationMetrics;
  monthlyTrend: EvaluationTrend[];
  categories: EvaluationCategory[];
}

export const evaluationService = {
  async getMetrics(): Promise<EvaluationDashboardData> {
    return apiClient.get<EvaluationDashboardData>('/evaluation/metrics');
  }
};
