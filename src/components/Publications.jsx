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
                            if (imgMatch) {
                                image = imgMatch[1];
                            }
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
                        thumbnail: "https://miro.medium.com/max/1400/1*m5RYM_WftjzOzTyviQ5iyg.png"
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
        <section id="publications" className="py-12 md:py-20 relative border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="mb-12"
                >
                    <h2 className="text-2xl md:text-5xl font-bold mb-6 text-white">
                        <span className="text-cyber-green font-normal mr-3">05</span> — PUBLICATIONS
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl">
                        Sharing knowledge and research with the community via Medium.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {loading ? (
                        Array(3).fill(0).map((_, i) => (
                            <div key={i} className="bg-white/[0.02] border border-white/[0.06] rounded-xl h-96 animate-pulse"></div>
                        ))
                    ) : (
                        posts.map((post, index) => (
                            <motion.article
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative"
                            >
                                <div className="relative bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden transition-all duration-300 flex flex-col h-full hover:border-cyber-green/20">
                                    <div className="h-48 overflow-hidden bg-black relative">
                                        {post.thumbnail ? (
                                            <img
                                                src={post.thumbnail}
                                                alt={post.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                onError={(e) => { e.target.style.display = 'none'; }}
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-white/[0.02]">
                                                <BookOpen size={48} className="text-gray-600" />
                                            </div>
                                        )}
                                        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur px-3 py-1 rounded-full text-xs text-cyber-green border border-cyber-green/20">
                                            MEDIUM
                                        </div>
                                    </div>

                                    <div className="p-6 flex flex-col flex-1">
                                        <div className="text-gray-500 text-xs font-mono mb-3">
                                            {new Date(post.pubDate).toLocaleDateString()}
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyber-green transition-colors line-clamp-2">
                                            {post.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm mb-6 line-clamp-3 flex-1">
                                            {getTextPreview(post.description || post.content)}
                                        </p>

                                        <a
                                            href={post.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center text-cyber-green font-semibold text-sm tracking-wide gap-2 group-hover:gap-4 transition-all"
                                        >
                                            READ_ARTICLE <ArrowRight size={16} />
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
