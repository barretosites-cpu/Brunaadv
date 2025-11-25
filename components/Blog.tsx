import React from 'react';
import { BLOG_POSTS } from '../constants';
import { Calendar } from 'lucide-react';

const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-20 bg-white scroll-mt-32">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-gold-600 font-bold tracking-wider uppercase text-sm">Conteúdo</span>
            <h2 className="text-3xl font-serif text-navy-900 mt-2">Blog Jurídico</h2>
          </div>
          <a href="#" className="hidden md:block text-navy-900 font-bold hover:text-gold-600 transition-colors">
            Ver todos os artigos &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <div className="overflow-hidden rounded-lg mb-4 h-48">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                <Calendar size={12} />
                {post.date}
              </div>
              <h3 className="font-bold text-navy-900 text-lg mb-2 group-hover:text-gold-600 transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                {post.summary}
              </p>
              <span className="text-gold-600 text-sm font-bold border-b border-gold-600 pb-0.5">Ler mais</span>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
           <a href="#" className="text-navy-900 font-bold hover:text-gold-600 transition-colors">
            Ver todos os artigos &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;