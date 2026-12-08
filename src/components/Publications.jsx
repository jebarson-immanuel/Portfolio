import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight } from 'lucide-react';

const Publications = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@jebarsonimmanuel');
                const data = await response.json();
                if (data.status === 'ok') {
                    const processedPosts = data.items.slice(0, 3).map(item => {
                        let image = item.thumbnail;
                        if (!image) {
                            const imgMatch = item.description.match(/<img[^>]+src="([^">]+)"/);
                            if (imgMatch) image = imgMatch[1];
                        }
                        return { ...item, thumbnail: image };
                    });
                    setPosts(processedPosts);
                }
            } catch (error) {
                console.error("Error fetching Medium posts:", error);
                setPosts([
                    {
                        title: "Understanding OWASP Top 10",
                        pubDate: "2024-01-15",
                        link: "https://jebarsonimmanuel.medium.com/",
                        thumbnail: ""
                    },
                    {
                        title: "Bug Bounty Hunting 101",
                        pubDate: "2023-11-20",
                        link: "https://jebarsonimmanuel.medium.com/",
                        thumbnail: ""
                    }
                ]);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    const getTextPreview = (html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return doc.body.textContent || "";
    };

    return (
        <section id="publications" className="py-12 md:py-20 relative overflow-hidden">
            <div className="bokeh-orb bokeh-orb-2 top-0 -left-24"></div>
            <div className="bokeh-orb bokeh-orb-4 -bottom-10 right-0" style={{opacity: 0.08}}></div>
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="mb-10"
                >
                    <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-charcoal tracking-tight">
                        Publications
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {loading ? (
                        Array(3).fill(0).map((_, i) => (
                            <div key={i} className="bg-brand-card rounded-2xl h-80 animate-pulse shadow-card"></div>
                        ))
                    ) : (
                        posts.map((post, index) => (
                            <motion.article
                                key={index}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08, duration: 0.4 }}
                                className="group"
                            >
                                <div className="bg-brand-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col h-full">
                                    <div className="h-44 overflow-hidden bg-brand-light relative">
                                        {post.thumbnail ? (
                                            <img
                                                src={post.thumbnail}
                                                alt={post.title}
                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                onError={(e) => { e.target.style.display = 'none'; }}
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <BookOpen size={36} className="text-brand-border" />
                                            </div>
                                        )}
                                        <div className="absolute top-3 right-3 bg-brand-card px-3 py-1 rounded-full text-xs font-medium text-brand-muted shadow-card">
                                            Medium
                                        </div>
                                    </div>

                                    <div className="p-5 flex flex-col flex-1">
                                        <div className="text-brand-muted text-xs font-medium mb-2">
                                            {new Date(post.pubDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                                        </div>
                                        <h3 className="text-base font-bold text-brand-charcoal mb-2 line-clamp-2">
                                            {post.title}
                                        </h3>
                                        <p className="text-brand-muted text-sm mb-4 line-clamp-3 flex-1 leading-relaxed">
                                            {getTextPreview(post.description || post.content)}
                                        </p>

                                        <a
                                            href={post.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center text-amber-700 text-sm font-semibold gap-1.5 hover:gap-3 transition-all duration-200"
                                        >
                                            Read article <ArrowRight size={14} />
                                        </a>
                                    </div>
                                </div>
                            </motion.article>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default Publications;
