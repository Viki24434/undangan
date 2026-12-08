import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const pages = new Map([
  ['/', {
    title: 'Ciptala — Undangan Digital untuk Pernikahan dan Acara',
    description: 'Buat undangan digital untuk pernikahan dan acara bersama Ciptala. Pilih desain, sesuaikan isi undangan, dan bagikan tautannya ke tamu.',
  }],
  ['/katalog', {
    title: 'Katalog Template Undangan Digital | Ciptala',
    description: 'Jelajahi template undangan digital Ciptala untuk pernikahan dan acara. Lihat contoh desain sebelum memilih template undanganmu.',
  }],
  ['/panduan', {
    title: 'Panduan Membuat Undangan Digital | Ciptala',
    description: 'Pelajari cara memilih template, mengisi data acara, dan membagikan undangan digital Ciptala ke tamu.',
  }],
]);

export default function SiteMetadata() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = pages.get(path);

  useEffect(() => {
    if (!page) return;
    const title = document.querySelector('title');
    const description = document.querySelector('meta[name="description"]');
    const previousTitle = title?.textContent;
    const previousDescription = description?.content;
    if (title) title.textContent = page.title;
    if (description) description.content = page.description;

    return () => {
      if (title) title.textContent = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, [page]);

  if (page) return <link rel="canonical" href={`https://ciptala.com${path}`} />;
  if (/^\/(?:admin|edit|preview)(?:\/|$)/.test(path)) {
    return <meta name="robots" content="noindex" />;
  }
  return null;
}
