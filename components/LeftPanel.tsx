import React from 'react';
import ModuleSelector from './ModuleSelector';
import GenderSelector from './GenderSelector';
import ConceptSelector from './ConceptSelector';
import CommonInputs from './CommonInputs';
import Actions from './Actions';
import { ModuleId, GenderId } from '../types';

interface LeftPanelProps {
  module: ModuleId;
  setModule: (module: ModuleId) => void;
  gender: GenderId;
  setGender: (gender: GenderId) => void;
  category: string;
  setCategory: (category: string) => void;
  conceptId: number;
  setConceptId: (id: number) => void;
  portraitFile: File | null;
  setPortraitFile: (file: File | null) => void;
  productFile: File | null;
  setProductFile: (file: File | null) => void;
  faceLock: boolean;
  setFaceLock: (locked: boolean) => void;
  outputSizeId: string;
  setOutputSizeId: (id: string) => void;
  description: string;
  setDescription: (desc: string) => void;
  onGenerate: () => void;
  onRegenerate: () => void;
  onVariations: () => void;
  isLoading: boolean;
  resultsGenerated: boolean;
}

const LeftPanel: React.FC<LeftPanelProps> = (props) => {
  return (
    <div className="space-y-6 bg-slate-800/50 backdrop-blur-md p-6 rounded-2xl border border-slate-700">
      <ModuleSelector module={props.module} setModule={props.setModule} />
      <GenderSelector
        gender={props.gender}
        setGender={props.setGender}
        category={props.category}
        setCategory={props.setCategory}
      />
      <ConceptSelector 
        conceptId={props.conceptId} 
        setConceptId={props.setConceptId} 
        setDescription={props.setDescription}
        category={props.category} 
      />
      <CommonInputs
        module={props.module}
        portraitFile={props.portraitFile}
        setPortraitFile={props.setPortraitFile}
        productFile={props.productFile}
        setProductFile={props.setProductFile}
        faceLock={props.faceLock}
        setFaceLock={props.setFaceLock}
        outputSizeId={props.outputSizeId}
        setOutputSizeId={props.setOutputSizeId}
        description={props.description}
        setDescription={props.setDescription}
      />
      <Actions 
        onGenerate={props.onGenerate}
        onRegenerate={props.onRegenerate}
        onVariations={props.onVariations}
        isLoading={props.isLoading}
        resultsGenerated={props.resultsGenerated}
        isGenerateDisabled={!props.portraitFile || (props.module === 'product' && !props.productFile)}
      />
    </div>
  );
};

export default LeftPanel;