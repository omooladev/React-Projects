import React from "react";

export const AuthContext = React.createContext({
  items: [],
  showModal: false,
  isEditing: false,
  message: {},
  editInfo: {},
  onShowModal: () => {},
  onIsEditing: () => {},
  onEditing: () => {},
  onEdit: () => {},
  onEditItem: () => {},
  onGetItem: () => {},
  onGetError: () => {},
  onGetFilteredItems: () => {},
  onReceiveMessage: () => {},
  onClearItems: () => {},
});
