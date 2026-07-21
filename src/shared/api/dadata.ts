import { create } from 'apisauce';

// Настройки заголовков и базового url
export const dadataApiWrapper = create({
  baseURL: `${import.meta.env.VITE_DADATA_API_URL}/suggestions/api/4_1/rs/`,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: `Token ${import.meta.env.VITE_DADATA_API_KEY}`
  },
  fetchOptions: {
    mode: 'cors'
  }
});

export const DADATA_API_URLS = {
  suggestions: 'suggest/party'
};
