const API_URL = 'http://localhost:5000/api/plants';

export const getAllPlants = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const createPlant = async (plantData) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(plantData),
  });
  return res.json();
};

export const updatePlant = async (id, plantData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(plantData),
  });
  return res.json();
};

export const deletePlant = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  return res.json();
};