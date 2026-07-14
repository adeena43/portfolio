import { useEffect, useState } from 'react';

export function useTypingEffect(words: string[], delay = 1400) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.slice(0, text.length + 1));
        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), delay);
        }
      } else {
        setText(currentWord.slice(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setWordIndex((index) => index + 1);
        }
      }
    }, isDeleting ? 52 : 92);

    return () => window.clearTimeout(timeout);
  }, [delay, isDeleting, text, wordIndex, words]);

  return text || '\u00a0';
}