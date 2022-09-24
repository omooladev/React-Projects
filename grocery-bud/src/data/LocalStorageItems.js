const getLocalStorageItems = () => {
  let items = localStorage.getItem(
    "grocery-items"
  );
  if (items) {
    items = JSON.parse(items);
    return items;
  }

  return [];
};

export default getLocalStorageItems;
