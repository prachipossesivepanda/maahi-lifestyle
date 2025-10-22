import React, { useState, useEffect } from 'react';
import Layout from '../../commonComponents/Layout';
import { homePageApi, getAllSectionsWithItems } from '../../services/homePageApi';
import FashionThatCares from './FashionThatCares';
import CompleteWardrobe from './CompleteYourWardrobe';
import TryBefore from './TryBefore';
import Hero from './Hero';

// Dynamic component that renders based on backend configuration
const DynamicSection = ({ sectionData, Component }) => {
  if (!sectionData || !sectionData.isActive) {
    return null;
  }

  return (
    <Component 
      title={sectionData.title}
      subtitle={sectionData.subtitle}
      description={sectionData.description}
      items={sectionData.items || []}
      campaign={sectionData.campaign}
      theme={sectionData.theme}
      config={sectionData.config}
    />
  );
};

const HomePageDynamic = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomePageData = async () => {
      try {
        console.log('🏠 Fetching homepage data...');
        setLoading(true);
        
        const sectionsWithItems = await getAllSectionsWithItems();
        console.log('🏠 Homepage data fetched:', sectionsWithItems);
        
        setSections(sectionsWithItems);
        setError(null);
      } catch (error) {
        console.error('❌ Error fetching homepage data:', error);
        setError(error.message);
        setSections([]);
      } finally {
        setLoading(false);
        console.log('🏁 Homepage data fetching completed');
      }
    };

    fetchHomePageData();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading homepage...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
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
      </Layout>
    );
  }

  // Find sections by name
  const mostBoughtSection = sections.find(s => s.sectionName === 'MostBought');
  const turnHeadsSection = sections.find(s => s.sectionName === 'TurnHeads');
  const everydayToEventSection = sections.find(s => s.sectionName === 'Everydaytoevent');

  console.log('🏠 Rendering homepage with sections:', {
    mostBought: !!mostBoughtSection,
    turnHeads: !!turnHeadsSection,
    everydayToEvent: !!everydayToEventSection,
    totalSections: sections.length
  });

  return (
    <Layout>
      <Hero />
      
      {/* Dynamic Sections - Only render if they exist and are active */}
      {mostBoughtSection && (
        <DynamicSection 
          sectionData={mostBoughtSection} 
          Component={MostBoughtDynamic} 
        />
      )}
      
      {turnHeadsSection && (
        <DynamicSection 
          sectionData={turnHeadsSection} 
          Component={TurnHeadsDynamic} 
        />
      )}
      
      {everydayToEventSection && (
        <DynamicSection 
          sectionData={everydayToEventSection} 
          Component={EverydayToEventDynamic} 
        />
      )}

      {/* Static sections that don't need dynamic data */}
      <TryBefore />
      <CompleteWardrobe />
      <FashionThatCares />
    </Layout>
  );
};

// Dynamic MostBought Component
const MostBoughtDynamic = ({ title, subtitle, description, items, campaign, theme, config }) => {
  console.log('📦 Rendering MostBought with:', { title, itemsCount: items.length, campaign });
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-gray-600 mb-2">{subtitle}</p>
          )}
          {description && (
            <p className="text-gray-500 max-w-2xl mx-auto">{description}</p>
          )}
          {campaign?.isActive && campaign?.name && (
            <div className="mt-4">
              <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                {campaign.name}
              </span>
            </div>
          )}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item) => (
              <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-w-1 aspect-h-1">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-gray-900">
                        ₹{item.discountedPrice || item.MRP}
                      </span>
                      {item.discountedPrice && item.MRP > item.discountedPrice && (
                        <span className="text-sm text-gray-500 line-through ml-2">
                          ₹{item.MRP}
                        </span>
                      )}
                    </div>
                    {item.discountPercentage > 0 && (
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium">
                        {item.discountPercentage}% OFF
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No items available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
};

// Dynamic TurnHeads Component
const TurnHeadsDynamic = ({ title, subtitle, description, items, campaign, theme, config }) => {
  console.log('👑 Rendering TurnHeads with:', { title, itemsCount: items.length, campaign });
  
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-gray-600 mb-2">{subtitle}</p>
          )}
          {description && (
            <p className="text-gray-500 max-w-2xl mx-auto">{description}</p>
          )}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-w-1 aspect-h-1">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-gray-900">
                        ₹{item.discountedPrice || item.MRP}
                      </span>
                      {item.discountedPrice && item.MRP > item.discountedPrice && (
                        <span className="text-sm text-gray-500 line-through ml-2">
                          ₹{item.MRP}
                        </span>
                      )}
                    </div>
                    {item.discountPercentage > 0 && (
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium">
                        {item.discountPercentage}% OFF
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No statement pieces available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
};

// Dynamic EverydayToEvent Component
const EverydayToEventDynamic = ({ title, subtitle, description, items, campaign, theme, config }) => {
  console.log('👔 Rendering EverydayToEvent with:', { title, itemsCount: items.length, campaign });
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-gray-600 mb-2">{subtitle}</p>
          )}
          {description && (
            <p className="text-gray-500 max-w-2xl mx-auto">{description}</p>
          )}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {items.map((item) => (
              <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-w-1 aspect-h-1">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-gray-900">
                        ₹{item.discountedPrice || item.MRP}
                      </span>
                      {item.discountedPrice && item.MRP > item.discountedPrice && (
                        <span className="text-sm text-gray-500 line-through ml-2">
                          ₹{item.MRP}
                        </span>
                      )}
                    </div>
                    {item.discountPercentage > 0 && (
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium">
                        {item.discountPercentage}% OFF
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No versatile pieces available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default HomePageDynamic;
