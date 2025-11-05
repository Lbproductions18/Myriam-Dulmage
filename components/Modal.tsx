
import React, { useState, useEffect } from 'react';
import { Button } from './Button';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const Modal = ({ isOpen, onClose }: ModalProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  useEffect(() => {
    // Reset form on close
    if (!isOpen) {
      setTimeout(() => {
        setName('');
        setEmail('');
        setPhone('');
        setIsSubmitted(false);
        setError('');
      }, 300); // Wait for closing animation
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    // Basic email validation
    if (!/\S+@\S+\.\S+/.test(email)) {
        setError('Veuillez entrer une adresse courriel valide.');
        return;
    }
    setError('');
    console.log({ name, email, phone });
    setIsSubmitted(true);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-aubergine/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative bg-cream rounded-lg shadow-2xl w-full max-w-md m-4 transform transition-transform duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-aubergine/50 hover:text-aubergine"
          aria-label="Fermer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <div className="p-8 md:p-12">
          {isSubmitted ? (
            <div className="text-center">
              <h3 id="modal-title" className="text-3xl font-serif text-aubergine mb-4">Merci !</h3>
              <p className="text-aubergine/80 mb-6">Myriam vous contactera sous peu pour planifier votre consultation. Votre transformation commence maintenant.</p>
              {/* FIX: Explicitly pass children prop to fix TypeScript error regarding missing 'children' property. */}
              <Button onClick={onClose} variant="primary" children="Fermer" />
            </div>
          ) : (
            <>
              <h3 id="modal-title" className="text-3xl font-serif text-aubergine mb-2">Commençons votre transformation.</h3>
              <p className="text-aubergine/80 mb-6">Laissez vos coordonnées et je vous contacterai pour une première consultation gratuite.</p>
              <form onSubmit={handleSubmit} noValidate>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-aubergine/80">Nom complet</label>
                    <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-camel/30 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-camel focus:border-camel" required />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-aubergine/80">Courriel</label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-camel/30 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-camel focus:border-camel" required />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-aubergine/80">Téléphone</label>
                    <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-camel/30 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-camel focus:border-camel" required />
                  </div>
                </div>
                {error && <p className="text-red-600 text-sm mt-4 text-center">{error}</p>}
                <div className="mt-8 text-center">
                  {/* FIX: Explicitly pass children prop to fix TypeScript error regarding missing 'children' property. */}
                  <Button onClick={() => {}} className="w-full" children="Envoyer" />
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
