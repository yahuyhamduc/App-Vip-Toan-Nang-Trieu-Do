
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';
import { generateImages } from './services/geminiService';
import { ModuleId, GenderId } from './types';
import { CONCEPTS_BY_CATEGORY, MODULE_PROMPTS } from './constants';

import { Sparkles, Star, Heart, GraduationCap, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const Login: React.FC<{
  activationCode: string;
  setActivationCode: (val: string) => void;
  loginError: string;
  onActivate: (e: React.FormEvent) => void;
}> = ({ activationCode, setActivationCode, loginError, onActivate }) => (
  <div className="min-h-screen bg-[#f0f7ff] flex items-center justify-center p-4 relative overflow-hidden font-sans">
    {/* Decorative Floating Elements */}
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-[10%] text-blue-200 opacity-40"
      >
        <Sparkles size={40} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-[15%] text-purple-200 opacity-40"
      >
        <Star size={32} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-40 left-[5%] text-pink-200 opacity-40"
      >
        <Heart size={36} />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 25, 0], rotate: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-[10%] text-emerald-200 opacity-40"
      >
        <GraduationCap size={44} />
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 shadow-2xl shadow-blue-200/50 border border-white/50 relative z-10"
    >
      <div className="text-center mb-10 text-[#ef17bc]">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-700 rounded-3xl flex items-center justify-center shadow-xl shadow-blue-200 mx-auto mb-6"
        >
          <GraduationCap className="text-white w-10 h-10" />
        </motion.div>
        <h1 className="text-3xl font-black text-[#d813eb] tracking-tight mb-2 uppercase text-center">APP VIP TOÀN NĂNG TRIỆU ĐÔ</h1>
        <p className="text-blue-600 font-bold text-lg mb-4">Gia Huy Master AI chào mừng bạn đến với App Vip Toàn năng Triệu Đô</p>
        <p className="text-slate-500 font-medium">Nhập mã kích hoạt để truy cập hệ thống</p>
      </div>

      <form onSubmit={onActivate} className="space-y-8">
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="activationCode" className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Mã kích hoạt</label>
            <div className="relative group">
              <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                <ShieldCheck size={20} />
              </div>
              <input 
                type="password"
                name="activationCode"
                id="activationCode"
                value={activationCode}
                onChange={(e) => setActivationCode(e.target.value)}
                placeholder="Nhập mã kích hoạt..."
                className="w-full pl-14 pr-5 py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:bg-white focus:border-blue-400 outline-none transition-all font-bold text-slate-700"
              />
            </div>
            {loginError && (
              <motion.p 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs text-pink-500 font-bold ml-2"
              >
                {loginError}
              </motion.p>
            )}
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl font-black text-xl shadow-xl shadow-blue-200 hover:shadow-blue-300 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
        >
          VÀO HỆ THỐNG
          <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </motion.div>
  </div>
);

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activationCode, setActivationCode] = useState('');
  const [loginError, setLoginError] = useState('');

  const [module, setModule] = useState<ModuleId>('branding');
  const [gender, setGender] = useState<GenderId>('female');
  const [category, setCategory] = useState<string>('Doanh nhân');
  const [conceptId, setConceptId] = useState<number>(1);
  const [portraitFile, setPortraitFile] = useState<File | null>(null);
  const [productFile, setProductFile] = useState<File | null>(null);
  const [faceLock, setFaceLock] = useState<boolean>(true);
  const [outputSizeId, setOutputSizeId] = useState<string>('3:4');
  const [description, setDescription] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<string[]>([]);
  const [videoPrompt, setVideoPrompt] = useState<string>('');

  useEffect(() => {
    // When category changes, reset the concept to the first one of the new list
    const conceptsForCategory = CONCEPTS_BY_CATEGORY[category] || [];
    if (conceptsForCategory.length > 0) {
      const firstConcept = conceptsForCategory[0];
      setConceptId(firstConcept.id);
      setDescription(firstConcept.desc);
    }
  }, [category]);

  const handleGenerate = useCallback(async () => {
    if (!portraitFile) {
      setError('Vui lòng tải lên ảnh gốc.');
      return;
    }
    if (module === 'product' && !productFile) {
      setError('Vui lòng tải lên ảnh sản phẩm cho mô-đun này.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResults([]);
    setVideoPrompt('');

    try {
      let finalDescription = description;
      if (!description) {
        const concepts = CONCEPTS_BY_CATEGORY[category] || [];
        const selectedConcept = concepts.find(c => c.id === conceptId);
        finalDescription = selectedConcept?.desc || 'A professional portrait.';
      }
      
      let basePrompt = MODULE_PROMPTS[module];
      let fullPrompt = `CONCEPT: ${finalDescription}. GENDER: ${gender}. CATEGORY: ${category}. ${basePrompt}`;
      
      if (faceLock) {
         // Updated logic: Emphasize EXACT match and natural texture, removed "whitened/smoothed" mandates
         fullPrompt = `CRITICAL FACE LOCK ENABLED: The output face MUST BE IDENTICAL to the source image in structure, ethnicity, and expression. Do not beautify excessively. Keep the skin texture natural but clean. ${fullPrompt}`;
      }

      const imageParts: { file: File, mimeType: string }[] = [{ file: portraitFile, mimeType: portraitFile.type }];
      if (module === 'product' && productFile) {
        imageParts.push({ file: productFile, mimeType: productFile.type });
      }

      // Pass the selected aspect ratio (outputSizeId) to the service
      const generatedImages = await generateImages(fullPrompt, imageParts, outputSizeId);
      setResults(generatedImages);

      // Updated video prompt for realism
      const veoPrompt = `A hyper-realistic 8K video featuring the exact person from the image. **IMPORTANT: Preserve the person's true facial identity, age, and skin tone. Do not apply heavy beauty filters.** The scene is: ${finalDescription}. The person moves naturally and confidently. The lighting is cinematic but realistic. No speaking.`;
      setVideoPrompt(veoPrompt);

    } catch (err: any) {
      console.error('Generation failed:', err);
      setError(err.message || 'Đã xảy ra lỗi không xác định trong quá trình tạo ảnh.');
    } finally {
      setIsLoading(false);
    }
  }, [portraitFile, module, productFile, description, conceptId, gender, category, faceLock, outputSizeId]);

  const handleRegenerate = () => {
    handleGenerate();
  }

  const handleVariations = () => {
    handleGenerate();
  }

  const handleActivation = (e: React.FormEvent) => {
    e.preventDefault();
    if (activationCode.trim().toUpperCase() === "GIAHUYAI") {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Mã kích hoạt không chính xác. Vui lòng thử lại!');
    }
  };

  if (!isLoggedIn) {
    return (
      <Login 
        activationCode={activationCode}
        setActivationCode={setActivationCode}
        loginError={loginError}
        onActivate={handleActivation}
      />
    );
  }
  
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:space-x-8">
          <div className="w-full lg:w-1/3 lg:max-w-md xl:max-w-lg">
            <LeftPanel
              module={module}
              setModule={setModule}
              gender={gender}
              setGender={setGender}
              category={category}
              setCategory={setCategory}
              conceptId={conceptId}
              setConceptId={setConceptId}
              portraitFile={portraitFile}
              setPortraitFile={setPortraitFile}
              productFile={productFile}
              setProductFile={setProductFile}
              faceLock={faceLock}
              setFaceLock={setFaceLock}
              outputSizeId={outputSizeId}
              setOutputSizeId={setOutputSizeId}
              description={description}
              setDescription={setDescription}
              onGenerate={handleGenerate}
              onRegenerate={handleRegenerate}
              onVariations={handleVariations}
              isLoading={isLoading}
              resultsGenerated={results.length > 0}
            />
          </div>
          <div className="w-full lg:w-2/3 mt-8 lg:mt-0">
            <RightPanel
              isLoading={isLoading}
              error={error}
              results={results}
              portraitFile={portraitFile}
              productFile={productFile}
              module={module}
              videoPrompt={videoPrompt}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
