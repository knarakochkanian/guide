import { Organization, OrganizationFormData } from './types';

export const createOrganization = (formData: OrganizationFormData): Organization => ({
  id: generateId(),
  name: formData.name,
  directorName: formData.directorName,
  phoneNumber: formData.phoneNumber,
  address: {
    city: formData.city,
    street: formData.street,
    house: formData.house,
  },
});

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const formatAddress = (address: Organization['address']): string => {
  return `г. ${address.city}, ул. ${address.street}, д. ${address.house}`;
};

export const validateFormData = (formData: OrganizationFormData): boolean => {
  return !!(
    formData.name.trim() &&
    formData.directorName.trim() &&
    formData.phoneNumber.trim() &&
    formData.city.trim() &&
    formData.street.trim() &&
    formData.house.trim()
  );
};
