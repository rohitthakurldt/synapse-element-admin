import dataProvider from "./dataProvider";
import mockDataProvider from "./mockDataProvider";

// Configuration to switch between mock and real data provider
export const USE_MOCK_DATA = process.env.NODE_ENV === 'development' && process.env.REACT_APP_USE_MOCK_DATA === 'true';

export const getDataProvider = () => {
  if (USE_MOCK_DATA) {
    console.log("Using mock data provider for testing");
    return mockDataProvider;
  }
  
  console.log("Using real Synapse data provider");
  return dataProvider;
};

export default getDataProvider();