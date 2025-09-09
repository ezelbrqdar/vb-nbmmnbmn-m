
import React, { useState } from 'react';
import { WordEntry } from '../../types';
import PlusIcon from '../icons/PlusIcon';
import TrashIcon from '../icons/TrashIcon';
import EditIcon from '../icons/EditIcon';

const initialWords: WordEntry[] = [
  { id: 1, arabic: 'مرحبا', ezidi: 'Silav', example: 'Silav, çawa yî? (Hello, how are you?)' },
  { id: 2, arabic: 'شكرا', ezidi: 'Spas', example: 'Spas ji bo alîkariya te. (Thanks for your help.)' },
  { id: 3, arabic: 'كلب', ezidi: 'Kûçik', example: 'Kûçikê min pir delal e. (My dog is very cute.)' },
  { id: 4, arabic: 'ماء', ezidi: 'Av', example: 'Ez avê vedixwim. (I am drinking water.)' }
];

const WordManager: React.FC = () => {
  const [words, setWords] = useState<WordEntry[]>(initialWords);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingWord, setEditingWord] = useState<WordEntry | null>(null);
  
  const [arabic, setArabic] = useState('');
  const [ezidi, setEzidi] = useState('');
  const [example, setExample] = useState('');
  
  const resetForm = () => {
      setArabic('');
      setEzidi('');
      setExample('');
      setEditingWord(null);
      setIsFormVisible(false);
  }

  const handleEdit = (word: WordEntry) => {
    setEditingWord(word);
    setArabic(word.arabic);
    setEzidi(word.ezidi);
    setExample(word.example);
    setIsFormVisible(true);
    window.scrollTo(0, 0);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this word?')) {
        setWords(words.filter(word => word.id !== id));
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!arabic || !ezidi || !example) return;

      if (editingWord) {
          // Update word
          setWords(words.map(w => w.id === editingWord.id ? { ...w, arabic, ezidi, example } : w));
      } else {
          // Add new word
          const newWord: WordEntry = {
              id: Date.now(),
              arabic,
              ezidi,
              example
          };
          setWords([newWord, ...words]);
      }
      resetForm();
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Manage Words</h2>
        <button
          onClick={() => { setIsFormVisible(!isFormVisible); setEditingWord(null); }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition duration-300"
        >
          <PlusIcon className="w-5 h-5"/>
          <span>{isFormVisible ? 'Cancel' : 'Add New Word'}</span>
        </button>
      </div>

      {isFormVisible && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg space-y-4">
          <h3 className="text-lg font-semibold">{editingWord ? 'Edit Word' : 'Add a New Word'}</h3>
          <div>
            <label className="block mb-1 text-sm font-medium">Arabic Word</label>
            <input type="text" value={arabic} onChange={e => setArabic(e.target.value)} required className="w-full p-2 bg-white dark:bg-slate-700 rounded-md"/>
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium">Ezidi Word</label>
            <input type="text" value={ezidi} onChange={e => setEzidi(e.target.value)} required className="w-full p-2 bg-white dark:bg-slate-700 rounded-md"/>
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium">Example Sentence</label>
            <textarea value={example} onChange={e => setExample(e.target.value)} required className="w-full p-2 bg-white dark:bg-slate-700 rounded-md h-24"></textarea>
          </div>
           <div>
            <label className="block mb-1 text-sm font-medium">Audio Pronunciation (Optional)</label>
            <input type="file" accept="audio/*" className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 dark:file:bg-slate-700 dark:file:text-slate-200 dark:hover:file:bg-slate-600"/>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-green-700">{editingWord ? 'Update Word' : 'Save Word'}</button>
            <button type="button" onClick={resetForm} className="bg-slate-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-slate-600">Cancel</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-100 dark:bg-slate-700">
            <tr>
              <th className="p-3">Arabic</th>
              <th className="p-3">Ezidi</th>
              <th className="p-3">Example</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {words.map(word => (
              <tr key={word.id} className="border-b border-slate-200 dark:border-slate-700">
                <td className="p-3 font-medium text-indigo-700 dark:text-indigo-400">{word.arabic}</td>
                <td className="p-3 font-medium text-amber-700 dark:text-amber-400">{word.ezidi}</td>
                <td className="p-3 text-sm text-slate-600 dark:text-slate-400 italic">{word.example}</td>
                <td className="p-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleEdit(word)} className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300" title="Edit">
                        <EditIcon className="w-5 h-5"/>
                    </button>
                    <button onClick={() => handleDelete(word.id!)} className="p-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300" title="Delete">
                        <TrashIcon className="w-5 h-5"/>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WordManager;