import { Scheme, SchemeCategory } from '../../src/types';
import { SCHEMES_DATABASE } from '../../src/data/schemes';

export interface VectorChunk {
  id: string;
  schemeId: string;
  schemeCode: string;
  schemeName: string;
  category: SchemeCategory;
  text: string;
  metadata: {
    officialUrl: string;
    sourceAuthority: string;
    lastUpdated: string;
    minAge?: number;
    maxAge?: number;
    maxAnnualIncome?: number;
    allowedAreaTypes?: string[];
  };
  vector?: number[];
}

export class LocalVectorStore {
  private chunks: VectorChunk[] = [];
  private vocabulary: string[] = [];
  private isInitialized = false;

  constructor() {
    this.initializeStore();
  }

  private initializeStore() {
    const vocabSet = new Set<string>();

    SCHEMES_DATABASE.forEach(scheme => {
      // Chunk 1: General & Eligibility Chunk
      const chunk1Text = `Scheme: ${scheme.nameEn} (${scheme.nameHi}) [${scheme.code}]. Ministry: ${scheme.ministryEn}. Category: ${scheme.category}. Objectives: ${scheme.plainSummaryEn} ${scheme.objectiveEn}. Age: ${scheme.rules.minAge ?? 0} to ${scheme.rules.maxAge ?? 'No limit'}. Area: ${scheme.rules.allowedAreaTypes?.join(', ') || 'All'}. Income ceiling: ${scheme.rules.maxAnnualIncome ? `₹${scheme.rules.maxAnnualIncome}` : 'None'}.`;
      
      // Chunk 2: Benefits & Documents Chunk
      const chunk2Text = `Scheme: ${scheme.nameEn} [${scheme.code}]. Benefits: ${scheme.benefitsEn.title} - ${scheme.benefitsEn.amount || 'Financial Grant'}. Details: ${scheme.benefitsEn.description}. Documents: ${scheme.requiredDocumentsEn.join(', ')}.`;

      // Chunk 3: Application Process Chunk
      const chunk3Text = `Scheme: ${scheme.nameEn} [${scheme.code}]. Apply at: ${scheme.applicationProcessEn.nearestOfficeType}. Steps: ${scheme.applicationProcessEn.steps.join(' ')}. Offline Procedure: ${scheme.applicationProcessEn.offlineProcedure}. Official Portal: ${scheme.officialSourceUrl}.`;

      [chunk1Text, chunk2Text, chunk3Text].forEach((text, i) => {
        const tokens = this.tokenize(text);
        tokens.forEach(t => vocabSet.add(t));

        this.chunks.push({
          id: `${scheme.id}_chunk_${i + 1}`,
          schemeId: scheme.id,
          schemeCode: scheme.code,
          schemeName: scheme.nameEn,
          category: scheme.category,
          text,
          metadata: {
            officialUrl: scheme.officialSourceUrl,
            sourceAuthority: scheme.sourceAuthority,
            lastUpdated: scheme.lastUpdated,
            minAge: scheme.rules.minAge,
            maxAge: scheme.rules.maxAge,
            maxAnnualIncome: scheme.rules.maxAnnualIncome,
            allowedAreaTypes: scheme.rules.allowedAreaTypes,
          },
        });
      });
    });

    this.vocabulary = Array.from(vocabSet);

    // Build TF-IDF Vectors
    this.chunks.forEach(chunk => {
      chunk.vector = this.vectorizeText(chunk.text);
    });

    this.isInitialized = true;
  }

  private tokenize(text: string): string[] {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2);
  }

  private vectorizeText(text: string): number[] {
    const tokens = this.tokenize(text);
    const tfMap: Record<string, number> = {};
    tokens.forEach(t => (tfMap[t] = (tfMap[t] || 0) + 1));

    return this.vocabulary.map(term => tfMap[term] || 0);
  }

  private cosineSimilarity(vecA: number[], vecB: number[]): number {
    let dot = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < vecA.length; i++) {
      dot += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }

    if (normA === 0 || normB === 0) return 0;
    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  public similaritySearch(
    query: string,
    topK = 5,
    filter?: { category?: SchemeCategory; minAge?: number; maxAnnualIncome?: number }
  ): { chunk: VectorChunk; score: number }[] {
    const queryVector = this.vectorizeText(query);

    let candidates = this.chunks;

    if (filter) {
      if (filter.category) {
        candidates = candidates.filter(c => c.category === filter.category);
      }
      if (filter.maxAnnualIncome !== undefined) {
        candidates = candidates.filter(
          c => !c.metadata.maxAnnualIncome || c.metadata.maxAnnualIncome >= (filter.maxAnnualIncome ?? 0)
        );
      }
    }

    const results = candidates.map(chunk => ({
      chunk,
      score: chunk.vector ? this.cosineSimilarity(queryVector, chunk.vector) : 0,
    }));

    results.sort((a, b) => b.score - a.score);

    return results.slice(0, topK);
  }
}

export const globalVectorStore = new LocalVectorStore();
