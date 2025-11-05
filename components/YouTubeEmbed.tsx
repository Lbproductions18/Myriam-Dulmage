
import React from 'react';

type YouTubeEmbedProps = {
  srcOrId: string;
  className?: string;
  autoplay?: boolean;
};

/**
 * Extrait l'identifiant d'une vidéo YouTube à partir de différentes sources : ID, URL, code d'intégration.
 * @param {string} input - La chaîne d'entrée (ID, URL, ou <iframe>).
 * @returns {string | null} L'identifiant de la vidéo ou null s'il n'est pas trouvé.
 */
const extractYouTubeId = (input: string): string | null => {
  if (!input) return null;

  // Expression régulière pour trouver l'ID dans différents formats d'URL ou dans un <iframe>
  const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/;
  const match = input.match(regex);

  if (match && match[1]) {
    return match[1];
  }

  // Si aucune URL n'est trouvée, on suppose que l'entrée est directement l'ID
  if (input.length === 11 && /^[a-zA-Z0-9_-]+$/.test(input)) {
    return input;
  }

  return null;
};

export const YouTubeEmbed = ({ srcOrId, className = '', autoplay = false }: YouTubeEmbedProps) => {
  const videoId = extractYouTubeId(srcOrId);

  if (!videoId) {
    return (
      <div className={`w-full h-full flex items-center justify-center bg-black text-white ${className}`}>
        <p>Vidéo invalide.</p>
      </div>
    );
  }
  
  // Utiliser l'URL d'intégration standard pour une compatibilité maximale
  const embedUrl = new URL(`https://www.youtube.com/embed/${videoId}`);

  // Paramètres communs pour une apparence plus propre
  embedUrl.searchParams.set('rel', '0'); // Masquer les vidéos suggérées d'autres chaînes
  embedUrl.searchParams.set('iv_load_policy', '3'); // Masquer les annotations
  embedUrl.searchParams.set('modestbranding', '1'); // Réduire la marque YouTube

  if (autoplay) {
    embedUrl.searchParams.set('autoplay', '1');
    embedUrl.searchParams.set('mute', '1'); // L'autoplay nécessite que la vidéo soit en sourdine
    embedUrl.searchParams.set('loop', '1');
    embedUrl.searchParams.set('playlist', videoId); // La boucle nécessite l'ID de la vidéo dans la playlist
    embedUrl.searchParams.set('controls', '0'); // Masquer les contrôles pour un effet de vidéo d'arrière-plan
  }

  return (
    <iframe
      className={`w-full h-full ${className}`}
      src={embedUrl.toString()}
      title={`Vidéo YouTube : ${videoId}`}
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    ></iframe>
  );
};
