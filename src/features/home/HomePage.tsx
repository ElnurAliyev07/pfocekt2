"use client";

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';
import Hero from './components/Hero';
import Search from './components/Search';
import LatestPosts from './components/LatestPosts';
import Videos from './components/Videos';
import PopularPosts from './components/PopularPosts';
import FAQs from './components/FAQs';
import Categories from './components/Categories';
import Doctors from './components/Doctors'; 
import News from './components/News';
import Campaigns from './components/Campaigns';
import CampaignBanner from './components/CampaignBanner';

import { Home } from '@/lib/types/home.type';


interface Props {
  home: Home;
}

export default function HomePage({ home }: Props) {
 
  return (
    <>
      <Hero featuredPosts={home.hero_sliders} />

      {/* Campaign Banner - Takes 1/3 of screen height */}
      {home.latest_campaigns && home.latest_campaigns.length > 0 && (
        <CampaignBanner campaigns={home.latest_campaigns} />
      )}

      <Search categories={home.blog_categories} />

      <LatestPosts latestPosts={home.latest_blogs} />
      
      <Campaigns campaigns={home.latest_campaigns} />
      
      <News news={home.latest_news} />
      
      <Categories categories={home.blog_categories} />

      <Doctors doctors={home.featured_doctors} />

      <Videos videos={home.latest_videos} />

      <PopularPosts popularPosts={home.popular_blogs} />

      <FAQs faqs={home.faqs} />
    </>
  );
}
