import React from 'react';
import { Hero } from '../components/Hero';
import { ProductCatalog } from '../components/ProductCatalog';
import { ValueProp, FounderSection, DocumentationSection } from '../components/TrustSection';

export const HomePage = () => {
  return (
    <>
      <Hero />
      <ValueProp />
      <FounderSection />
      <ProductCatalog />
      <DocumentationSection />
    </>
  );
};
