// src/components/NewsApp.tsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface News {
  title: string;
  summary: string;
  publishedAt: string;
  url: string;
  imageUrl: string;
}

const NewsApp: React.FC = () => {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get('https://api.spaceflightnewsapi.net/v4/articles?limit=10');
        console.log(response.data);
        if (response.data && Array.isArray(response.data.results)) {
          setNews(response.data.results.map((article: any) => ({
            title: article.title,
            summary: article.summary,
            publishedAt: article.published_at,
            url: article.url,
            imageUrl: article.image_url,
          })));
        } else {
          setNews([]);
        }
      } catch (error) {
        console.error('Error fetching news', error);
        setError('There was an error fetching the news.');
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return <p>Loading news...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!news || news.length === 0) {
    return <p>No news available at the moment.</p>;
  }

  return (
    <div>
      <h2>Space Flight News</h2>
      {news.map((article, index) => (
        <div key={index} style={{ marginBottom: '20px' }}>
          <h3>{article.title}</h3>
          {article.imageUrl && <img src={article.imageUrl} alt={article.title} width="200" />}
          <p>{article.summary}</p>
          <p>
            <a href={article.url} target="_blank" rel="noopener noreferrer">Read more</a>
          </p>
          <p><strong>Published on: </strong>{new Date(article.publishedAt).toLocaleDateString()}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default NewsApp;
