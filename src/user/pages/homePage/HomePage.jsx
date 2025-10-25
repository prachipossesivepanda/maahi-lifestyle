import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../commonComponents/Layout';
import FashionThatCares from './FashionThatCares';
import CompleteWardrobe from './CompleteYourWardrobe';
import TryBefore from './TryBefore';
import Everydaytoevent from './Everydaytoevent';
import TurnHeads from './TurnHeads';
import MostBought from './MostBought';
import Hero from './Hero';
import { homePageApi, getAllSectionsWithItems } from '../../services/homePageApi';
import '../../services/testHomePageApi'; // For testing API integration
import MaahiMoments from './MaahiMoments';

const HomePage = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomePageData = async () => {
      try {
        console.log('🏠 HomePage: Fetching homepage data...');
        setLoading(true);
        
        const sectionsWithItems = await getAllSectionsWithItems();
        console.log('🏠 HomePage: Homepage data fetched:', sectionsWithItems);
        
        setSections(sectionsWithItems);
        setError(null);
      } catch (error) {
        console.error('❌ HomePage: Error fetching homepage data:', error);
        setError(error.message);
        setSections([]);
      } finally {
        setLoading(false);
        console.log('🏁 HomePage: Homepage data fetching completed');
      }
    };

    fetchHomePageData();
  }, []);

  // Find sections by name
  const mostBoughtSection = sections.find(s => s.sectionName === 'MostBought');
  const turnHeadsSection = sections.find(s => s.sectionName === 'TurnHeads');
  const everydayToEventSection = sections.find(s => s.sectionName === 'Everydaytoevent');

  console.log('🏠 HomePage: Rendering with sections:', {
    mostBought: !!mostBoughtSection,
    turnHeads: !!turnHeadsSection,
    everydayToEvent: !!everydayToEventSection,
    totalSections: sections.length,
    loading,
    error
  });

  return (
    <Layout>
      <Hero />
      <MaahiMoments />
      {/* Dynamic Sections - Only render if they exist and are active */}
      {loading ? (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading homepage...</p>
          </div>
        </div>
      ) : error ? (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Homepage</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
            >
              Retry
            </button>
          </div>
        </div>
      ) : (
        <>
          {mostBoughtSection && (
            <MostBought sectionData={mostBoughtSection} />
          )}
          
          {turnHeadsSection && (
            <TurnHeads sectionData={turnHeadsSection} />
          )}
          
          {everydayToEventSection && (
            <Everydaytoevent sectionData={everydayToEventSection} />
          )}
        </>
      )}

      {/* Static sections that don't need dynamic data */}
      <TryBefore />
      <CompleteWardrobe />
      <FashionThatCares />
    </Layout>
  );
};

export default HomePage;
