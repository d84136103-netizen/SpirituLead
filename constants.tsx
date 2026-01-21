
import React from 'react';
import { EvidenceRecord, PatientProfile } from './types';

export const EVIDENCE_DATA: EvidenceRecord[] = [
  {
    id: '1',
    title: 'Spirituality and Mortality: A Meta-analysis',
    author: 'Chida et al.',
    year: 2009,
    snippet: 'Analysis of 15,000+ subjects shows spiritual well-being correlates with an 18% reduction in mortality.',
    impact: 'Lower Mortality'
  },
  {
    id: '2',
    title: 'Impact of Spiritual History on Depression in Oncology',
    author: 'Puchalski et al.',
    year: 2014,
    snippet: 'Cancer patients who underwent FICA assessments reported 30% fewer depressive symptoms.',
    impact: 'Mental Health'
  },
  {
    id: '3',
    title: 'Interprofessional Spiritual Care Education (ISPEC)',
    author: 'GWISH',
    year: 2020,
    snippet: '92% of participants felt significantly more confident in leading spiritual care after structured training.',
    impact: 'Confidence'
  }
];

export const PATIENT_PROFILES: PatientProfile[] = [
  {
    id: 'p1',
    name: '林先生 (Mr. Lin)',
    background: '65歲，末期肺癌患者，虔誠佛教徒。',
    spirituality: 'Religious',
    scenario: '他正在擔心因住院無法參加寺廟的早課，感到心靈不安。'
  },
  {
    id: 'p2',
    name: 'Sarah',
    background: '32歲，慢性疼痛患者，表示「有靈性但不屬任何宗教」。',
    spirituality: 'SBNR',
    scenario: '她透過冥想和瑜伽尋找意義，但醫療團隊之前一直忽視這點。'
  },
  {
    id: 'p3',
    name: '巴奈 (Panay)',
    background: '50歲，原住民部落長老，糖尿病併發症。',
    spirituality: 'Indigenous',
    scenario: '她希望能連結祖靈（Alifu）的力量，並諮詢部落傳統儀式的可能性。'
  }
];
