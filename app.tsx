import React, { useState, useEffect, useCallback } from 'react';
import { ConverterPanel } from './components/ConverterPanel';
import { SwapButton } from './components/SwapButton';
import { FormatType } from './types';
import { convert } from './services/conversionService';

const App: React.FC = () => {
  const [inputFormat, setInputFormat] = useState<FormatType>(FormatType.Reference);
  const [outputFormat, setOutputFormat] = useState<FormatType>(FormatType.Hyperlink);
  const [inputText, setInputText] = useState<string>('John 3:16; 1 Nephi 3:7');
  const [outputText, setOutputText] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isConverting, setIsConverting] = useState<boolean>(false);

  const handleSwap = () => {
    setInputFormat(outputFormat);
    setOutputFormat(inputFormat);
    setInputText(outputText);
  };

  const runConversion = useCallback(() => {
    if (!inputText.trim()) {
      setOutputText('');
      setError(null);
      return;
    }

    if (inputFormat === outputFormat) {
      setOutputText(inputText);
      setError(null);
      return;
    }

    setIsConverting(true);
    setError(null);

    // Use a timeout to allow the UI to update to the "isConverting" state
    setTimeout(() => {
      try {
        const result = convert(inputText, inputFormat, outputFormat);
        setOutputText(result);
        setError(null);
      } catch (e: unknown) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        setError(`Conversion failed: ${errorMessage}`);
        setOutputText('');
      } finally {
        setIsConverting(false);
      }
    }, 10);
  }, [inputText, inputFormat, outputFormat]);

  useEffect(() => {
    runConversion();
  }, [runConversion]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-5xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Scripture Reference Converter</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mt-2">Instantly convert scripture references between text, URLs, and data formats.</p>
        </header>

        <main className="bg-white dark:bg-slate-800 shadow-2xl rounded-2xl p-4 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-start md:space-x-4">
            <div className="flex-1">
              <ConverterPanel
                format={inputFormat}
                onFormatChange={setInputFormat}
                value={inputText}
                onValueChange={setInputText}
                isInput={true}
                isLoading={false}
              />
            </div>

            <div className="flex justify-center items-center my-4 md:my-0 md:py-16">
              <SwapButton onClick={handleSwap} />
            </div>

            <div className="flex-1">
              <ConverterPanel
                format={outputFormat}
                onFormatChange={setOutputFormat}
                value={outputText}
                isInput={false}
                isLoading={isConverting}
                error={error}
              />
            </div>
          </div>
        </main>
        <footer className="text-center mt-8 text-slate-500 dark:text-slate-400">
            <p>Built with React, TypeScript, and Tailwind CSS.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;