import React, { useState } from 'react';
import { FormatType } from '../types';

interface ConverterPanelProps {
  format: FormatType;
  onFormatChange: (newFormat: FormatType) => void;
  value: string;
  onValueChange?: (newValue: string) => void;
  isInput: boolean;
  isLoading: boolean;
  error?: string | null;
}

const CopyIcon: React.FC<{ copied: boolean }> = ({ copied }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    {copied ? (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    ) : (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    )}
  </svg>
);

const ClearIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


export const ConverterPanel: React.FC<ConverterPanelProps> = ({ format, onFormatChange, value, onValueChange, isInput, isLoading, error }) => {
    const [copied, setCopied] = useState(false);
    
    const handleCopy = () => {
        if (value) {
            navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };
    
    return (
        <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-700">
            <div className="p-2 border-b border-slate-200 dark:border-slate-700">
                 <select
                    value={format}
                    onChange={(e) => onFormatChange(e.target.value as FormatType)}
                    className="bg-transparent font-semibold text-slate-700 dark:text-slate-300 focus:outline-none p-2 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                    aria-label={`Format selector. Current format: ${format}`}
                >
                    {Object.values(FormatType).map(f => <option key={f} value={f}>{f}</option>)}
                </select>
            </div>
            <div className="relative flex-grow">
                 <textarea
                    readOnly={!isInput}
                    value={value}
                    onChange={isInput ? (e) => onValueChange!(e.target.value) : undefined}
                    placeholder={isInput ? 'Enter scripture reference...' : 'Conversion result...'}
                    className={`w-full h-64 sm:h-80 p-4 bg-transparent resize-none focus:outline-none text-lg ${isInput ? 'text-slate-800 dark:text-slate-100' : 'text-slate-600 dark:text-slate-300'}`}
                    aria-label={isInput ? 'Input scripture reference' : 'Output scripture reference'}
                />
                 {isLoading && (
                    <div className="absolute inset-0 bg-slate-200/50 dark:bg-slate-800/50 flex items-center justify-center" aria-label="Converting">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                    </div>
                )}
            </div>
            <div className="p-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between min-h-[52px]">
                {error && <span className="text-red-500 text-sm px-2" role="alert">{error}</span>}
                <div className="flex-grow"></div>
                 {isInput ? (
                    value && <button 
                        onClick={() => onValueChange!('')} 
                        className="flex items-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-medium py-1 px-3 rounded-md transition-colors"
                        aria-label="Clear input text"
                    >
                       <ClearIcon /> Clear
                    </button>
                ) : (
                    value && <button 
                        onClick={handleCopy}
                        className={`flex items-center font-medium py-1 px-3 rounded-md transition-colors ${copied ? 'text-green-500' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
                        aria-label="Copy output text"
                    >
                        <CopyIcon copied={copied} /> {copied ? 'Copied!' : 'Copy'}
                    </button>
                )}
            </div>
        </div>
    );
};